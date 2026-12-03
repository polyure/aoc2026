"""Day 2: Fulminating Farmland."""
from pathlib import Path
import sys

COLORS = "roygbv"


def parse(text: str) -> str:
    program = text.strip()
    if any(color not in COLORS for color in program):
        raise ValueError("Program contains an unknown color")
    return program


def part1(text: str) -> int:
    position = 0
    for color in parse(text):
        target = COLORS.index(color)
        position += (target - position) % 6 or 6
    return position


def part2(text: str) -> int:
    program = parse(text)
    position = 0
    # Exhaust the current color (distance 6), then visit colors backwards.
    for color in "rvbgyo":
        count = program.count(color)
        if count:
            position += (COLORS.index(color) - position) % 6 or 6
            position += 6 * (count - 1)
    return position


if __name__ == "__main__":
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent.joinpath("input.txt")
    text = path.read_text()
    print(f"Part 1: {part1(text)}")
    print(f"Part 2: {part2(text)}")
