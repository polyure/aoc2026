# Unattended daily solving

The saved task runs daily at 09:30 Europe/Helsinki in this checkout. Local
execution requires the computer to be awake, the agent host/app running, and
network access. A schedule is not a guarantee of completion: expired credentials,
service outages, policy restrictions, or an unsolved puzzle can still block it.

## One-time AoC login

The interactive browser login is not inherited by scheduled agents. Instead,
use the repository's [AoC client](scripts/aoc.py):

```sh
python3 scripts/aoc.py login
```

In a browser signed into Advent of Code as `polyure`, open Developer Tools,
then Application/Storage → Cookies → `https://adventofcode.com`. Copy the value
of the `session` cookie into the terminal's hidden prompt. Do not paste it into
chat, a command argument, or a tracked file. The client verifies the account and
saves the cookie with mode 600 under `.local/`, which Git ignores. An `AOC_SESSION`
environment variable is also supported, but must be available to the scheduled
process. Re-run login if the cookie expires.

```sh
python3 scripts/aoc.py status 5
python3 scripts/aoc.py puzzle 5
python3 scripts/aoc.py input 5
```

`status` reports accepted parts. `puzzle` prints the actual unlocked statements.
`input` caches personal input in the day's ignored `input.txt`.

## Daily run

1. Check the date and actual completion status, including missed earlier days.
2. Read the released puzzle with the client and fetch its input.
3. Implement Python and TypeScript solutions and tests in the existing layout.
4. Run tests and type-checking, then submit with `python3 scripts/aoc.py submit DAY PART`.
5. Read the newly unlocked part 2 and repeat. Update the README, commit, and push.

The submit command runs the day's tests in both languages and type-checking,
executes both solvers, and requires identical numeric answers before posting.
It skips already accepted parts, serializes submissions, and records each attempt
before sending it so uncertain network delivery cannot silently cause a duplicate.
If an answer is rejected or delivery is uncertain, inspect `.local/submissions.json`
and the server's status; do not delete the ledger and blindly retry. Respect any
server cooldown. The command never auto-retries a POST.

GitHub access uses the host's existing `gh` login for `polyure`. A sandboxed
session may not see the host keyring or network even though the login is valid;
check access in the actual scheduled execution environment. Never copy GitHub
tokens into the repository. Keep `polyure/aoc2026` private.

## Permission and readiness checks

Scheduled agents must have permission to execute the AoC client with network
access, run local tests, and commit/fetch/push this repository. Use the host's
automation approval settings or narrowly scoped persistent command approvals;
do not disable organization policy or assume a login error means the host is
logged out. A change to the saved prompt alone cannot grant missing permissions.

Before relying on the schedule, verify all of these from its execution context:

```sh
python3 scripts/aoc.py status 5
gh api user --jq .login
gh repo view polyure/aoc2026 --json isPrivate
git ls-remote origin HEAD
python3 -m unittest discover -s scripts -p 'test_*.py'
```

The status must show two accepted parts, GitHub must report `polyure` and a private
repository, and the remote must be reachable. Failed prerequisites should produce
a precise blocker report rather than a false success. Future runs should retry
unfinished work. Once all 12 days are accepted and pushed, runs should do no work.
