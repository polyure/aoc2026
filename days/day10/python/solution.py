"""Day 10: Icy Expanse."""
from collections import deque
from math import prod
from pathlib import Path
import sys


def parse(text):
    regions = []
    for block in text.strip().split('\n\n'):
        rows = block.splitlines()
        if not rows or not rows[0] or any(len(r) != len(rows[0]) for r in rows):
            raise ValueError('Expected rectangular regions')
        width = len(rows[0])
        paths, robots, shelters = set(), [], set()
        for y, row in enumerate(rows):
            for x, tile in enumerate(row):
                if tile not in '#.@S':
                    raise ValueError('Invalid tile')
                node = y * width + x
                if tile != '#':
                    paths.add(node)
                if tile == '@':
                    robots.append(node)
                if tile == 'S':
                    shelters.add(node)
        graph = {n: [ny * width + nx for nx, ny in ((n % width, n // width - 1), (n % width + 1, n // width), (n % width, n // width + 1), (n % width - 1, n // width))
                     if 0 <= nx < width and 0 <= ny < len(rows) and ny * width + nx in paths] for n in paths}
        regions.append((graph, robots, shelters))
    return regions


def minimum_instructions(region):
    graph, robots, shelters = region
    remaining, total = set(graph), 0
    while remaining:
        component = {remaining.pop()}
        stack = list(component)
        while stack:
            for n in graph[stack.pop()]:
                if n in remaining:
                    remaining.remove(n)
                    component.add(n)
                    stack.append(n)
        start = tuple(sorted(n for n in robots if n in component))
        goals = shelters & component
        if len(goals) < len(start):
            raise ValueError('Not enough reachable shelters')
        queue, seen = deque([(start, 0)]), {start}
        while queue:
            state, steps = queue.popleft()
            if set(state) <= goals:
                total += steps
                break
            for i, node in enumerate(state):
                for neighbor in graph[node]:
                    if neighbor not in state:
                        nxt = tuple(sorted(state[:i] + (neighbor,) + state[i+1:]))
                        if nxt not in seen:
                            seen.add(nxt)
                            queue.append((nxt, steps+1))
        else:
            raise ValueError('Shelters are unreachable')
    return total


def part1(text):
    return prod(minimum_instructions(region) for region in parse(text.replace('\r\n', '\n')))


def minimum_broadcast(block):
    from heapq import heappush, heappop
    graph, robots, shelters = parse(block)[0]
    width = len(block.splitlines()[0])
    transitions, starts, goals, occupied = [], [], [], set()
    for robot in robots:
        nodes, seen = [robot], {robot}
        for node in nodes:
            for neighbor in graph[node]:
                if neighbor not in seen:
                    seen.add(neighbor)
                    nodes.append(neighbor)
        if occupied & seen:
            raise ValueError('Broadcast search requires isolated robot areas')
        occupied |= seen
        targets = shelters & seen
        if len(targets) != 1:
            raise ValueError('Expected one shelter per robot area')
        index = {n: i for i, n in enumerate(nodes)}
        transitions.append([[index[n + delta] if n + delta in graph[n] else index[n]
                             for delta in (-width, 1, width, -1)] for n in nodes])
        starts.append(0)
        goals.append(index[targets.pop()])
    if not robots:
        return 0
    if len(robots) == 1:
        return minimum_instructions((graph, robots, shelters))
    tables = []
    for a in range(len(robots)):
        for b in range(a+1, len(robots)):
            ta, tb = transitions[a], transitions[b]
            reverse = []
            for t in (ta, tb):
                rev = [[[] for _ in range(4)] for _ in t]
                for source, moves in enumerate(t):
                    for d, destination in enumerate(moves):
                        rev[destination][d].append(source)
                reverse.append(rev)
            size = len(tb)
            dist = [-1] * (len(ta) * size)
            goal = goals[a] * size + goals[b]
            dist[goal] = 0
            queue = deque([goal])
            while queue:
                state = queue.popleft()
                x, y = divmod(state, size)
                for d in range(4):
                    for px in reverse[0][x][d]:
                        for py in reverse[1][y][d]:
                            previous = px * size + py
                            if dist[previous] < 0:
                                dist[previous] = dist[state] + 1
                                queue.append(previous)
            tables.append((a, b, size, dist))
    def heuristic(state):
        values = [dist[state[a] * size + state[b]] for a, b, size, dist in tables]
        return -1 if -1 in values else max(values)
    start, goal = tuple(starts), tuple(goals)
    initial = heuristic(start)
    if initial < 0:
        raise ValueError('No broadcast solution')
    if len(robots) == 2:
        return initial
    best = {start: 0}
    heap = [(initial, 0, start)]
    while heap:
        _, negative_steps, state = heappop(heap)
        steps = -negative_steps
        if best.get(state) != steps:
            continue
        if state == goal:
            return steps
        for d in range(4):
            nxt = tuple(transitions[i][p][d] for i, p in enumerate(state))
            if steps + 1 < best.get(nxt, float('inf')):
                h = heuristic(nxt)
                if h >= 0:
                    best[nxt] = steps + 1
                    heappush(heap, (steps + 1 + h, -steps-1, nxt))
    raise ValueError('No broadcast solution')


def part2(text):
    return prod(minimum_broadcast(block) for block in text.strip().replace('\r\n', '\n').split('\n\n'))


if __name__ == '__main__':
    text = (Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / 'input.txt').read_text()
    print(f'Part 1: {part1(text)}')
    print(f'Part 2: {part2(text)}')
