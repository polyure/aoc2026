"""Day 5: Rhythmic Factory."""
from pathlib import Path
import re
import sys


def parse(text: str) -> list[str]:
    tokens = text.split()
    if not tokens or any(re.fullmatch(r"\[(?:[0-9]+|\*[0-9]+|/[1-9][0-9]*|[0-9]+->[0-9]+|oct|bksp)\]", t) is None for t in tokens):
        raise ValueError("Invalid microwave buttons")
    return [t[1:-1] for t in tokens]


def press(value: int, button: str) -> int:
    if button == "oct":
        return int(format(value, "o"))
    if button == "bksp":
        return value // 10
    if button.startswith("*"):
        return value * int(button[1:])
    if button.startswith("/"):
        return value // int(button[1:])
    if "->" in button:
        old, new = button.split("->")
        return int(str(value).replace(old, new))
    return int(str(value) + button)


def reachable(text: str, limit: int) -> set[int]:
    buttons = parse(text)
    seen = {0}
    frontier = {0}
    for _ in range(limit):
        frontier = {press(value, button) for value in frontier for button in buttons} - seen
        seen.update(frontier)
    return seen


def part1(text: str) -> int:
    return sum(reachable(text, 3))


def part2(text: str) -> int:
    buttons = parse(text)
    seen = {0}
    queue = [0]
    for value in queue:
        for button in buttons:
            result = press(value, button)
            # Overflow is a self-loop, so it cannot discover a new state.
            if result <= 9999 and result not in seen:
                seen.add(result)
                queue.append(result)
    return sum(seen)


if __name__ == "__main__":
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / "input.txt"
    text = path.read_text()
    print(f"Part 1: {part1(text)}")
    print(f"Part 2: {part2(text)}")
