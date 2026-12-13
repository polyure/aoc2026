"""Day 12: Unfathomable Workshop — exact doorway graph composition."""
from collections import deque
from heapq import heappop, heappush
from pathlib import Path
import re
import sys


def parse(text):
    rooms = {}
    for block in re.split(r'(?=Room ")', text.strip()):
        if not block.strip():
            continue
        match = re.fullmatch(r'Room "(.)":\s*(.*?)\s*', block, re.S)
        if not match:
            raise ValueError('Invalid room header')
        name, body = match.groups()
        diagrams = re.split(r'\n\s*\n', body.strip())
        if len(diagrams) != 2 or name in rooms:
            raise ValueError('Expected two diagrams and unique room names')
        rooms[name] = tuple(part.splitlines() for part in diagrams)
    if 'T' not in rooms:
        raise ValueError('Missing room T')
    n = len(rooms['T'][0])
    if n < 3 or n % 2 == 0:
        raise ValueError('Expected odd room size >= 3')
    for template, maze in rooms.values():
        if any(len(g) != n or any(len(row) != n for row in g) for g in (template, maze)):
            raise ValueError('Room diagrams must be equally sized squares')
        if any(ch not in rooms for row in template for ch in row):
            raise ValueError('Unknown room reference')
        if any(ch not in '.#' for row in maze for ch in row):
            raise ValueError('Invalid maze character')
        doors = {(0, n//2), (n//2, n-1), (n-1, n//2), (n//2, 0)}
        for r in range(n):
            for c in range(n):
                if r in (0, n-1) or c in (0, n-1):
                    if (maze[r][c] == '.') != ((r, c) in doors):
                        raise ValueError('Expected one centered doorway per side')
    return rooms


def mundane(maze):
    n = len(maze)
    ports = [(0, n//2), (n//2, n-1), (n-1, n//2), (n//2, 0)]
    matrix = []
    for start in ports:
        distances = {start: 0}
        queue = deque([start])
        while queue:
            r, c = queue.popleft()
            for p in ((r-1,c), (r+1,c), (r,c-1), (r,c+1)):
                x, y = p
                if 0 <= x < n and 0 <= y < n and maze[x][y] == '.' and p not in distances:
                    distances[p] = distances[(r,c)] + 1
                    queue.append(p)
        matrix.append([distances.get(p) for p in ports])
    return matrix


def compose(template, matrices):
    n = len(template)
    graph = [[] for _ in range(4*n*n)]
    def edge(a, b, weight):
        graph[a].append((b, weight))
        graph[b].append((a, weight))
    for r, row in enumerate(template):
        for c, name in enumerate(row):
            base = 4*(r*n+c)
            matrix = matrices[name]
            for a in range(4):
                for b in range(a+1, 4):
                    if matrix[a][b] is not None:
                        edge(base+a, base+b, matrix[a][b])
            if c+1 < n:
                edge(base+1, base+7, 1)
            if r+1 < n:
                edge(base+2, base+4*n, 1)
    boundary = {4*c for c in range(n)} | {4*(r*n+n-1)+1 for r in range(n)} | {4*((n-1)*n+c)+2 for c in range(n)} | {4*r*n+3 for r in range(n)}
    ports = [4*(n//2), 4*((n//2)*n+n-1)+1, 4*((n-1)*n+n//2)+2, 4*((n//2)*n)+3]
    # A discarded doorway must not connect to any other exterior doorway.
    # Such components cannot provide a through route in any containing room.
    seen = set()
    for start in boundary:
        if start in seen:
            continue
        stack = [start]
        seen.add(start)
        exits = []
        while stack:
            node = stack.pop()
            if node in boundary:
                exits.append(node)
            for neighbor, _ in graph[node]:
                if neighbor not in seen:
                    seen.add(neighbor)
                    stack.append(neighbor)
        if len(exits) > 1 and any(node not in ports for node in exits):
            raise ValueError('Noncentral doorways form a through route; compression unsupported')
    result = []
    for start in ports:
        distances = {start: 0}
        queue = [(0, start)]
        while queue:
            distance, node = heappop(queue)
            if distance != distances[node]:
                continue
            for neighbor, weight in graph[node]:
                candidate = distance + weight
                if neighbor not in distances or candidate < distances[neighbor]:
                    distances[neighbor] = candidate
                    heappush(queue, (candidate, neighbor))
        result.append([distances.get(p) for p in ports])
    return result


def solve(text, expansions=8):
    if not isinstance(expansions, int) or expansions < 0:
        raise ValueError('Expansion count must be a nonnegative integer')
    rooms = parse(text)
    matrices = {name: mundane(maze) for name, (_, maze) in rooms.items()}
    # Initial recursive deployment is in addition to the requested expansions.
    for _ in range(expansions+1):
        matrices = {name: compose(template, matrices) for name, (template, _) in rooms.items()}
    answer = matrices['T'][3][1]
    if answer is None:
        raise ValueError('Receiving department is unreachable')
    return answer


def part1(text):
    return solve(text, 8)


if __name__ == '__main__':
    text = (Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parent.parent/'input.txt').read_text()
    print(f'Part 1: {part1(text)}')
