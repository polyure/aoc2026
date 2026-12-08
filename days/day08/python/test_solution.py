from pathlib import Path
import unittest
from solution import password, part1, part2


class SolutionTests(unittest.TestCase):
    def test_examples(self):
        text = (Path(__file__).resolve().parent.parent / 'sample.txt').read_text()
        self.assertEqual(part1(text), 'dceacbed')
        self.assertEqual(part2(text), 'edebcaac')

    def test_against_literal_expansion(self):
        for seed in ('ab', 'abc', 'abcde', 'spwrnjck'):
            expanded = seed
            for n in range(1, 101):
                expanded += expanded[n-1:2*n-1][::-1]
            self.assertEqual(password(seed, 1, len(expanded)), expanded)
            for start in range(1, 200, 3):
                self.assertEqual(password(seed, start, 17), expanded[start-1:start+16])

    def test_huge_step_boundaries(self):
        seed = 'abcde'
        n = 10**30
        start = len(seed) + n * (n-1) // 2 + 1
        self.assertEqual(password(seed, start, 1), password(seed, 2*n-1, 1))
        self.assertEqual(password(seed, start+n-1, 1), password(seed, n, 1))

    def test_validation(self):
        self.assertEqual(password('ab', 1, 0), '')
        for seed, start, length in [('a', 1, 2), ('ab', 0, 2), ('ab', 1, -1)]:
            with self.assertRaises(ValueError):
                password(seed, start, length)
        with self.assertRaises(ValueError):
            part1('bad input')
