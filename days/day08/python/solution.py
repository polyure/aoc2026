"""Day 8: Word Pass. Trace appended characters back to the seed."""
from math import isqrt
from pathlib import Path
import re
import sys


def password(seed: str, start: int, length: int) -> str:
    if len(seed) < 2 or start < 1 or length < 0:
        raise ValueError('Expected at least two seed letters, positive start, and nonnegative length')
    result = []
    for position in range(start - 1, start - 1 + length):
        while position >= len(seed):
            offset = position - len(seed)
            # Step n owns zero-based offsets T(n-1) through T(n)-1.
            n = (isqrt(8 * offset + 1) + 1) // 2
            position = 2 * n - 2 - (offset - n * (n - 1) // 2)
        result.append(seed[position])
    return ''.join(result)


def solve(text: str, offset: int = 0) -> str:
    match = re.fullmatch(r'Seed: ([a-z]+)\s+Password start: (\d+)\s+Password length: (\d+)\s*', text.strip())
    if not match:
        raise ValueError('Invalid password parameters')
    seed, start, length = match.groups()
    return password(seed, int(start) + offset, int(length))


def part1(text: str) -> str:
    return solve(text)


def part2(text: str) -> str:
    return solve(text, 100_000_000_000_000)


if __name__ == '__main__':
    text = (Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / 'input.txt').read_text()
    print(f'Part 1: {part1(text)}')
    print(f'Part 2: {part2(text)}')
