import json
from pathlib import Path
import unittest
from solution import locate, part1, part2
ROOT = Path(__file__).resolve().parent.parent


class SolutionTests(unittest.TestCase):
    def test_official_sample(self):
        self.assertEqual(part1((ROOT / 'sample.txt').read_text()), '10185,13797')

    def test_constraints(self):
        for case in json.loads((ROOT / 'examples.json').read_text()):
            with self.subTest(case['name']):
                for lines in (case['text'].splitlines(), list(reversed(case['text'].splitlines()))):
                    text = '\n'.join(lines)
                    if case.get('error'):
                        with self.assertRaises(ValueError):
                            locate(text, case['target'])
                    else:
                        self.assertEqual(locate(text, case['target']), case['expected'])
                        self.assertEqual(part2(text), case['expected'])

    def test_generated_cycles(self):
        for x in range(-10, 11):
            for y in range(-3, 4):
                text = f'A is between B and C\nB is between A and D\nC is at {x-2},{y-4}\nD is at {x+4},{y+8}\nX is +0,+0 from A'
                self.assertEqual(part2(text), f'{x},{y}')
