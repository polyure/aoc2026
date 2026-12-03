"""Day 1: Dusty Shed."""

from collections import Counter
from math import prod
from pathlib import Path
import re
import sys


def frequency_product(text: str, *, most_common: bool) -> int:
    """Multiply three IDs ranked by frequency; reject an ambiguous cutoff."""
    tokens = text.split()
    if any(re.fullmatch(r"[0-9]+", token) is None for token in tokens):
        raise ValueError("IDs must be non-negative integers")
    counts = sorted(Counter(map(int, tokens)).items(), key=lambda item: item[1], reverse=most_common)
    if len(counts) < 3:
        raise ValueError("At least three distinct IDs are required")
    if len(counts) > 3 and counts[2][1] == counts[3][1]:
        raise ValueError("Tie at the third-place frequency cutoff")
    return prod(identifier for identifier, _ in counts[:3])


def part1(text: str) -> int:
    return frequency_product(text, most_common=True)


def part2(text: str) -> int:
    return frequency_product(text, most_common=False)


if __name__ == "__main__":
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent.joinpath("input.txt")
    text = path.read_text()
    print(f"Part 1: {part1(text)}")
    print(f"Part 2: {part2(text)}")
