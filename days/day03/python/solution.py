"""Day 3: Foggy Forest."""
from pathlib import Path
import sys


def parse(text: str) -> list[str]:
    rows = text.strip().splitlines()
    if not rows or not rows[0] or any(len(row) != len(rows[0]) or set(row) - {".", "#"} for row in rows):
        raise ValueError("Expected a nonempty rectangular grid of . and #")
    return rows


def part1(text: str) -> int:
    rows = parse(text)
    height, width = len(rows), len(rows[0])
    return sum(
        rows[y][x] == rows[y][x + size] == rows[y + size][x] == rows[y + size][x + size] == "#"
        for size in range(1, min(height, width))
        for y in range(height - size)
        for x in range(width - size)
    )


def part2(text: str) -> int:
    rows = parse(text)
    trees = {(x, y) for y, row in enumerate(rows) for x, cell in enumerate(row) if cell == "#"}
    total = 0
    for x, y in trees:
        for bx, by in trees:
            dx, dy = bx - x, by - y
            # Unique topmost corner (leftmost for grid-aligned squares).
            if dx > 0 and dy >= 0:
                total += (x - dy, y + dx) in trees and (bx - dy, by + dx) in trees
    return total


if __name__ == "__main__":
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent.joinpath("input.txt")
    text = path.read_text()
    print(f"Part 1: {part1(text)}")
    print(f"Part 2: {part2(text)}")
