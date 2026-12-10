from pathlib import Path
import unittest
from solution import parse, minimum_instructions, part1


class SolutionTests(unittest.TestCase):
    def test_examples(self):
        sample = (Path(__file__).resolve().parent.parent / 'sample.txt').read_text()
        self.assertEqual([minimum_instructions(r) for r in parse(sample)], [28, 36, 48])
        self.assertEqual(part1(sample), 48384)
        self.assertEqual(part1(sample.replace('\n', '\r\n')), 48384)

    def test_shared_corridor(self):
        self.assertEqual(part1('@@SS'), 4)
        self.assertEqual(part1('@.S'), 2)
        self.assertEqual(part1('@S#@..S'), 4)

    def test_unreachable_and_invalid(self):
        for text in ('@#S', '@@S', '', '@\nSS', 'x'):
            with self.assertRaises(ValueError):
                part1(text)

    def test_broadcast_examples(self):
        from solution import minimum_broadcast, part2
        sample = (Path(__file__).resolve().parent.parent / 'sample.txt').read_text()
        self.assertEqual([minimum_broadcast(b) for b in sample.strip().split('\n\n')], [21, 16, 34])
        self.assertEqual(part2(sample), 11424)

    def test_broadcast_against_small_exhaustive_search(self):
        from collections import deque
        from itertools import product
        from solution import minimum_broadcast
        for lengths in product((2, 3, 4), repeat=3):
            for flips in product((False, True), repeat=3):
                width = max(lengths)
                rows = []
                for length, flip in zip(lengths, flips):
                    row = '@' + '.' * (length-2) + 'S'
                    rows.extend([(row[::-1] if flip else row).ljust(width, '#'), '#' * width])
                start = tuple(length-1 if flip else 0 for length, flip in zip(lengths, flips))
                goal = tuple(0 if flip else length-1 for length, flip in zip(lengths, flips))
                queue, seen = deque([(start, 0)]), {start}
                while queue:
                    state, distance = queue.popleft()
                    if state == goal:
                        break
                    for delta in (-1, 1):
                        nxt = tuple(max(0, min(length-1, x+delta)) for x, length in zip(state, lengths))
                        if nxt not in seen:
                            seen.add(nxt)
                            queue.append((nxt, distance+1))
                else:
                    distance = None
                if distance is None:
                    with self.assertRaises(ValueError):
                        minimum_broadcast('\n'.join(rows))
                else:
                    self.assertEqual(minimum_broadcast('\n'.join(rows)), distance)
