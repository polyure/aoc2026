"""Day 6: Obscured Airfield."""
from collections import deque
from math import isqrt
from pathlib import Path
import sys


def parse(text: str) -> dict[int, set[int]]:
    graph = {}
    for line in text.strip().splitlines():
        if not line.strip():
            continue
        source, targets = line.split('-')
        a = int(source)
        graph.setdefault(a, set())
        for target in targets.split(','):
            b = int(target)
            graph[a].add(b)
            graph.setdefault(b, set()).add(a)
    return graph


def distances(graph: dict[int, set[int]], start: int) -> dict[int, int]:
    result = {start: 0}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        for neighbor in graph[node]:
            if neighbor not in result:
                result[neighbor] = result[node] + 1
                queue.append(neighbor)
    return result


def part1(text: str) -> int:
    graph = parse(text)
    side = isqrt(len(graph))
    corners = [node for node in graph if len(graph[node]) == 2]
    if side * side != len(graph) or side % 2 != 1 or len(corners) != 4:
        raise ValueError('Expected an odd square grid')
    maps = [distances(graph, corner) for corner in corners]
    centers = [node for node in graph if all(d.get(node) == side - 1 for d in maps)]
    if len(centers) != 1:
        raise ValueError('Expected a unique grid center')
    return centers[0]


def part2(text: str, anchors=None, target: int = 2026) -> str:
    if anchors is None:
        anchors = {1: (47, 30), 2: (29, 59), 3: (56, 35)}
    graph = parse(text)
    side = isqrt(len(graph))
    corners = [node for node in graph if len(graph[node]) == 2]
    origin = corners[0]
    a = distances(graph, origin)
    adjacent = next(c for c in corners if a[c] == side - 1)
    b = distances(graph, adjacent)
    coords = {}
    for node in graph:
        x = (a[node] - b[node] + side - 1) // 2
        coords[node] = (x, a[node] - x)
    matches = set()
    for swap in (False, True):
        for sx in (-1, 1):
            for sy in (-1, 1):
                def transform(node):
                    x, y = coords[node]
                    return (sx * y, sy * x) if swap else (sx * x, sy * y)
                first = next(iter(anchors))
                x, y = transform(first)
                dx, dy = anchors[first][0] - x, anchors[first][1] - y
                if all((transform(n)[0] + dx, transform(n)[1] + dy) == point
                       for n, point in anchors.items()):
                    x, y = transform(target)
                    matches.add((x + dx, y + dy))
    if len(matches) != 1:
        raise ValueError('Anchors do not determine unique target coordinates')
    x, y = matches.pop()
    return f'{x},{y}'


if __name__ == '__main__':
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / 'input.txt'
    text = path.read_text()
    print(f'Part 1: {part1(text)}')
    print(f'Part 2: {part2(text)}')
