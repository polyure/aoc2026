"""Historical cookie-client experiment, abandoned for daily solving.

See AUTOMATION.md. Retained for inspection and mocked tests, not current setup.
"""
import argparse
from datetime import datetime
import getpass
import fcntl
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
STATE = ROOT / ".local"
SESSION = STATE / "aoc-session"
BASE = "https://adventofcode.com"
YEAR = 2026


class ArticleText(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.depth = 0
        self.chunks = []

    def handle_starttag(self, tag, attrs):
        if tag == "article":
            self.depth += 1
        if self.depth and tag in ("p", "pre", "h2", "li", "br"):
            self.chunks.append("\n")

    def handle_endtag(self, tag):
        if tag == "article":
            self.depth -= 1
        if self.depth and tag in ("p", "pre", "h2", "li"):
            self.chunks.append("\n")

    def handle_data(self, data):
        if self.depth:
            self.chunks.append(data)


def article_text(html):
    parser = ArticleText()
    parser.feed(html)
    return "".join(parser.chunks).strip()


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise RuntimeError("Unexpected redirect; renew the AoC login if it expired")


def token():
    value = os.environ.get("AOC_SESSION")
    if not value:
        if not SESSION.exists():
            raise RuntimeError("AoC login missing. Run: python3 scripts/aoc.py login")
        if SESSION.stat().st_mode & 0o077:
            raise RuntimeError("AoC session file must be private: chmod 600 .local/aoc-session")
        value = SESSION.read_text().strip()
    if not re.fullmatch(r"[A-Za-z0-9]+", value):
        raise RuntimeError("Invalid AoC session cookie format")
    return value


def request(path, data=None, session=None):
    headers = {"Cookie": "session=" + (session or token()),
               "User-Agent": "polyure/aoc2026 personal puzzle client"}
    body = urllib.parse.urlencode(data).encode() if data else None
    req = urllib.request.Request(BASE + path, data=body, headers=headers)
    try:
        with urllib.request.build_opener(NoRedirect()).open(req, timeout=30) as response:
            return response.read().decode()
    except urllib.error.HTTPError as error:
        raise RuntimeError(f"AoC HTTP {error.code}; no automatic submission retry") from None
    except urllib.error.URLError:
        raise RuntimeError("AoC network unavailable; retry on a later run") from None


def save_private(path, contents):
    STATE.mkdir(mode=0o700, exist_ok=True)
    os.chmod(STATE, 0o700)
    fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w") as stream:
        os.fchmod(stream.fileno(), 0o600)
        stream.write(contents)


def login():
    if not sys.stdin.isatty():
        raise RuntimeError("Run login in your own interactive terminal; do not paste cookies into chat")
    value = getpass.getpass("AoC session cookie (hidden): ").strip()
    if not re.fullmatch(r"[A-Za-z0-9]+", value):
        raise RuntimeError("Invalid session cookie format")
    html = request(f"/{YEAR}", session=value)
    if "polyure" not in html or "/auth/logout" not in html:
        raise RuntimeError("Login did not authenticate the expected polyure account")
    save_private(SESSION, value + "\n")
    print("AoC login saved locally with mode 600; excluded from Git.")


def puzzle(day):
    html = request(f"/{YEAR}/day/{day}")
    if "/auth/logout" not in html or "polyure" not in html:
        raise RuntimeError("AoC login expired or wrong account; run login again")
    return html


def completed(html):
    return len(re.findall(r"Your puzzle answer was", html))


def command(args):
    result = subprocess.run(args, cwd=ROOT, text=True, capture_output=True)
    if result.returncode:
        raise RuntimeError(f"Command failed: {' '.join(args)}\n{result.stdout}\n{result.stderr}")
    return result.stdout


def submit(day, part):
    html = puzzle(day)
    if completed(html) >= part:
        print("Part already accepted; no submission made.")
        return
    if completed(html) != part - 1:
        raise RuntimeError("Complete the previous part first")
    folder = f"days/day{day:02d}"
    if not (ROOT / folder / "input.txt").exists():
        raise RuntimeError("Fetch personal input before submitting")
    command(["python3", "-m", "unittest", "discover", "-s", folder + "/python"])
    command(["node", "--import", "tsx", "--test", folder + "/typescript/solution.test.ts"])
    command(["npm", "run", "typecheck"])
    outputs = [command(["python3", folder + "/python/solution.py"]),
               command(["node", "--import", "tsx", folder + "/typescript/solution.ts"])]
    answers = [re.findall(rf"^Part {part}: ([0-9]+)$", output, re.MULTILINE) for output in outputs]
    if len(answers[0]) != 1 or answers[0] != answers[1]:
        raise RuntimeError("Python and TypeScript must print the same numeric answer")
    answer = answers[0][0]
    ledger_path = STATE / "submissions.json"
    ledger = json.loads(ledger_path.read_text()) if ledger_path.exists() else {}
    key = f"{day}:{part}:{answer}"
    if key in ledger:
        raise RuntimeError("This answer was already attempted; inspect the local ledger and AoC status")
    # Record before the network call, so uncertain delivery never causes a duplicate.
    ledger[key] = {"status": "pending", "at": datetime.now().isoformat()}
    save_private(ledger_path, json.dumps(ledger, indent=2))
    response = article_text(request(f"/{YEAR}/day/{day}/answer", {"level": part, "answer": answer}))
    ledger[key]["status"] = response
    save_private(ledger_path, json.dumps(ledger, indent=2))
    print(response)
    if "That's the right answer" not in response:
        raise RuntimeError("Answer was not confirmed accepted; inspect response before continuing")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["login", "status", "puzzle", "input", "submit"])
    parser.add_argument("day", type=int, nargs="?")
    parser.add_argument("part", type=int, nargs="?", choices=[1, 2])
    args = parser.parse_args()
    if args.action == "login":
        login()
        return
    if args.day is None or not 1 <= args.day <= 12:
        parser.error("a day between 1 and 12 is required")
    now = datetime.now(ZoneInfo("America/New_York"))
    if now < datetime(YEAR, 12, args.day, tzinfo=now.tzinfo):
        raise RuntimeError("Puzzle has not been released")
    if args.action in ("status", "puzzle"):
        html = puzzle(args.day)
        print(json.dumps({"day": args.day, "accepted_parts": completed(html)}))
        if args.action == "puzzle":
            print(article_text(html))
    elif args.action == "input":
        path = ROOT / f"days/day{args.day:02d}/input.txt"
        if path.exists():
            print(f"Using cached input: {path}")
            return
        puzzle(args.day)  # Verify the account before fetching personal input.
        text = request(f"/{YEAR}/day/{args.day}/input")
        if "<html" in text.lower() or "please log in" in text.lower():
            raise RuntimeError("AoC did not return puzzle input")
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text)
        print(f"Saved input: {path}")
    else:
        if args.part is None:
            parser.error("submit requires part 1 or 2")
        STATE.mkdir(mode=0o700, exist_ok=True)
        with (STATE / "submit.lock").open("w") as lock:
            try:
                fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except BlockingIOError:
                raise RuntimeError("Another submission is running; retry later") from None
            submit(args.day, args.part)


if __name__ == "__main__":
    try:
        main()
    except (RuntimeError, OSError) as error:
        print(str(error), file=sys.stderr)
        sys.exit(1)
