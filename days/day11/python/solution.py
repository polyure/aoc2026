"""Day 11: Sprawling Warehouse."""
from pathlib import Path
import re
import sys


def parse(text):
    program = []
    for line in text.strip().splitlines():
        match = re.fullmatch(r'acc = (?:acc \+ (-?\d+)|(-?\d+) - acc)(?: if acc ([<>]) (-?\d+))?', line)
        if not match:
            raise ValueError('Invalid instruction')
        add, reflect, comparison, threshold = match.groups()
        program.append((1 if add is not None else -1, int(add if add is not None else reflect), comparison, int(threshold) if threshold else None))
    return program


def execute(program, acc):
    for sign, value, comparison, threshold in program:
        if comparison is None or (acc < threshold if comparison == '<' else acc > threshold):
            acc = sign * acc + value
    return acc


def part1(text):
    return execute(parse(text), 2026)


def preimages(program, target=2026):
    intervals = [(target, target)]
    for sign, value, comparison, threshold in reversed(program):
        candidates = []
        for lo, hi in intervals:
            a, b = (lo-value, hi-value) if sign == 1 else (value-hi, value-lo)
            if comparison is None:
                candidates.append((a, b))
                continue
            # The executed branch uses the condition on the PRE-instruction value.
            if comparison == '<':
                b = min(b, threshold-1)
                lo = max(lo, threshold)
            else:
                a = max(a, threshold+1)
                hi = min(hi, threshold)
            if a <= b:
                candidates.append((a, b))
            if lo <= hi:
                candidates.append((lo, hi))
        intervals = []
        for lo, hi in sorted(candidates):
            if intervals and lo <= intervals[-1][1] + 1:
                intervals[-1] = (intervals[-1][0], max(intervals[-1][1], hi))
            else:
                intervals.append((lo, hi))
    return intervals


def part2(text):
    return sum(hi-lo+1 for lo, hi in preimages(parse(text)))


if __name__ == '__main__':
    text = (Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / 'input.txt').read_text()
    print(f'Part 1: {part1(text)}')
    print(f'Part 2: {part2(text)}')
