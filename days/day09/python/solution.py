"""Day 9: Peaceful Parlor."""
from collections import deque
from pathlib import Path
import sys

# North, east, south, west connection bits.
SHAPES = {'|': 5, '-': 10, 'F': 6, '7': 12, 'L': 3, 'J': 9, '#': 0}
COST = {5: 2, 10: 3, 6: 5, 12: 7, 3: 11, 9: 13, 0: 0}
DIRECTIONS = ((0, -1), (1, 0), (0, 1), (-1, 0))


def deduce(text: str):
    rows = text.strip().splitlines()
    if not rows or not rows[0] or any(len(row) != len(rows[0]) for row in rows):
        raise ValueError('Expected a rectangular board')
    width, height = len(rows[0]), len(rows)
    domains = []
    for row in rows:
        for tile in row:
            if tile == '.':
                domains.append(set(COST) - {0})
            elif tile in SHAPES:
                domains.append({SHAPES[tile]})
            else:
                raise ValueError('Invalid tile')
    propagate(width, domains)
    return width, domains


def propagate(width, domains):
    height = len(domains) // width
    queue = deque(range(len(domains)))
    pending = set(queue)
    while queue:
        index = queue.popleft()
        pending.remove(index)
        x, y = index % width, index // width
        choices = domains[index].copy()
        neighbors = []
        for direction, (dx, dy) in enumerate(DIRECTIONS):
            nx, ny = x + dx, y + dy
            neighbor = ny * width + nx if 0 <= nx < width and 0 <= ny < height else None
            other = domains[neighbor] if neighbor is not None else {0}
            choices = {mask for mask in choices if any(bool(mask & (1 << direction)) == bool(m & (1 << ((direction+2) % 4))) for m in other)}
            if neighbor is not None:
                neighbors.append(neighbor)
        if not choices:
            raise ValueError('Board has incompatible traces')
        if choices != domains[index]:
            domains[index] = choices
            for neighbor in neighbors:
                if neighbor not in pending:
                    queue.append(neighbor)
                    pending.add(neighbor)


def part1(text: str) -> int:
    width, domains = deduce(text)
    return sum(COST[next(iter(options))] * (1 + i // width + 1000 * (i % width))
               for i, options in enumerate(domains) if len(options) == 1)


def repair(text: str):
    width, domains = deduce(text)
    total = sum(options != {0} for options in domains)
    while True:
        parent = list(range(len(domains)))
        size = [1] * len(domains)
        def find(a):
            while parent[a] != a:
                parent[a] = parent[parent[a]]
                a = parent[a]
            return a
        for i, options in enumerate(domains):
            forced = 15
            for mask in options:
                forced &= mask
            for direction, neighbor in ((1, i + 1), (2, i + width)):
                if forced & (1 << direction):
                    a, b = find(i), find(neighbor)
                    if a == b:
                        if size[a] != total:
                            raise ValueError('Premature closed loop')
                    else:
                        parent[b] = a
                        size[a] += size[b]
        changed = False
        for i, options in enumerate(domains):
            for direction, neighbor in ((1, i + 1), (2, i + width)):
                bit, opposite = 1 << direction, 1 << ((direction + 2) % 4)
                if any(m & bit for m in options) and not all(m & bit for m in options):
                    if find(i) == find(neighbor) and size[find(i)] < total:
                        domains[i] = {m for m in domains[i] if not m & bit}
                        domains[neighbor] = {m for m in domains[neighbor] if not m & opposite}
                        changed = True
        if not changed:
            if any(len(options) != 1 for options in domains):
                raise ValueError('Single-loop deductions did not uniquely resolve the board')
            return width, domains
        propagate(width, domains)


def part2(text: str) -> int:
    width, domains = repair(text)
    return sum(COST[next(iter(options))] * (1 + i // width + 1000 * (i % width))
               for i, options in enumerate(domains))


if __name__ == '__main__':
    text = (Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / 'input.txt').read_text()
    print(f'Part 1: {part1(text)}')
    print(f'Part 2: {part2(text)}')
