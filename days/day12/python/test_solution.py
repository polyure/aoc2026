from collections import deque
from pathlib import Path
import unittest
from solution import compose, parse, solve

SAMPLE = (Path(__file__).resolve().parent.parent/'sample.txt').read_text()


def expanded_distance(text, expansions):
    rooms = parse(text)
    grid = rooms['T'][0]
    n = len(grid)
    for _ in range(expansions):
        grid = [''.join(rooms[ch][0][i] for ch in row) for row in grid for i in range(n)]
    grid = [''.join(rooms[ch][1][i] for ch in row) for row in grid for i in range(n)]
    size = len(grid)
    queue = deque((r,0,0) for r in range(size) if grid[r][0] == '.')
    seen = {(r,c) for r,c,_ in queue}
    while queue:
        r,c,d = queue.popleft()
        if c == size-1:
            return d
        for x,y in ((r-1,c),(r+1,c),(r,c-1),(r,c+1)):
            if 0 <= x < size and 0 <= y < size and grid[x][y] == '.' and (x,y) not in seen:
                seen.add((x,y));queue.append((x,y,d+1))
    return None


class Tests(unittest.TestCase):
    def test_example_and_explicit_expansion(self):
        self.assertEqual(solve(SAMPLE), 19472200)
        self.assertEqual(solve(SAMPLE,0), 40)
        for depth in range(3):
            self.assertEqual(solve(SAMPLE,depth), expanded_distance(SAMPLE,depth))

    def test_reject_unsafe_compression(self):
        matrix = [[0 if a == b else 2 for b in range(4)] for a in range(4)]
        with self.assertRaisesRegex(ValueError, 'through route'):
            compose(['TTT']*3, {'T':matrix})

    def test_large_exact_distance_and_boundary_crossing_cost(self):
        isolated = [[0 if a == b else None for b in range(4)] for a in range(4)]
        horizontal = [row[:] for row in isolated]
        weight = 10**20
        horizontal[1][3] = horizontal[3][1] = weight
        matrix = compose(['III','HHH','III'], {'I':isolated, 'H':horizontal})
        self.assertEqual(matrix[3][1], 3*weight+2)

    def test_unreachable_and_invalid(self):
        isolated = 'Room "T":\n\nTTT\nTTT\nTTT\n\n#.#\n.#.\n#.#\n'
        with self.assertRaisesRegex(ValueError,'unreachable'): solve(isolated,0)
        for text in ['', SAMPLE.replace('92tt9','X2tt9',1), SAMPLE.replace('##.##','#####',1)]:
            with self.assertRaises(ValueError): solve(text,0)
        with self.assertRaises(ValueError): solve(SAMPLE,-1)
        self.assertEqual(solve(SAMPLE.replace('\n','\r\n'),0),40)


if __name__ == '__main__': unittest.main()
