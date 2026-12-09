import json
from pathlib import Path
import unittest
from solution import deduce, repair, part1, part2, SHAPES

CASES = json.loads((Path(__file__).resolve().parent.parent / 'examples.json').read_text())


def render(board):
    width, domains = board
    names = {mask: tile for tile, mask in SHAPES.items()}
    tiles = [names[next(iter(d))] if len(d) == 1 else '.' for d in domains]
    return '\n'.join(''.join(tiles[i:i+width]) for i in range(0, len(tiles), width)) + '\n'


def check_loop(test, board):
    width, domains = board
    masks = [next(iter(d)) for d in domains]
    active = {i for i, mask in enumerate(masks) if mask}
    visited, stack = set(), [next(iter(active))]
    while stack:
        i = stack.pop()
        if i in visited:
            continue
        visited.add(i)
        for d, step in enumerate((-width, 1, width, -1)):
            if masks[i] & (1 << d):
                j = i + step
                test.assertTrue(0 <= j < len(masks))
                test.assertTrue(masks[j] & (1 << ((d+2) % 4)))
                stack.append(j)
    test.assertEqual(visited, active)


class SolutionTests(unittest.TestCase):
    def test_examples(self):
        for case in CASES:
            self.assertEqual(part1(case['input']), case['part1'])
            self.assertEqual(part2(case['input']), case['part2'])
            self.assertEqual(render(deduce(case['input'])), case['partial'])
            self.assertEqual(render(repair(case['input'])), case['full'])
            check_loop(self, repair(case['input']))

    def test_damaged_rectangular_loops(self):
        for width in range(2, 10):
            for height in range(2, 10):
                text = '\n'.join(['.' * width] + ['.' + '#' * (width-2) + '.'] * (height-2) + ['.' * width])
                check_loop(self, repair(text))
                full = '\n'.join(['F' + '-' * (width-2) + '7'] + ['|' + '#' * (width-2) + '|'] * (height-2) + ['L' + '-' * (width-2) + 'J'])
                self.assertEqual(render(repair(text)), full + '\n')

    def test_invalid_and_multiple_loops(self):
        for text in ('', '.', '..\n.', 'x', 'FJ\nLJ'):
            with self.assertRaises(ValueError):
                part1(text)
        with self.assertRaises(ValueError):
            part2('F7F7\nLJLJ')
        self.assertEqual(part1('##\n##'), 0)
