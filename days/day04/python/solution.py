"""Day 4: Perilous Pier."""
from pathlib import Path
import sys


def minimum_period(barcode: str) -> int:
    if not barcode or set(barcode) - set("roygbv?"):
        raise ValueError("Expected a nonempty barcode of colors and ?")
    for period in range(1, len(barcode) + 1):
        slots = {}
        for index, color in enumerate(barcode):
            if color == "?":
                continue
            residue = index % period
            if residue in slots and slots[residue] != color:
                break
            slots[residue] = color
        else:
            return period
    raise AssertionError("Full barcode length is always a valid period")


def part1(text: str) -> int:
    return sum(minimum_period(line) for line in text.strip().splitlines())


def part2(text: str) -> int:
    return minimum_period("".join(text.split()))


if __name__ == "__main__":
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / "input.txt"
    text = path.read_text()
    print(f"Part 1: {part1(text)}")
    print(f"Part 2: {part2(text)}")
