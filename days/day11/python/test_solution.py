from pathlib import Path
from itertools import product
import unittest
from solution import parse, execute, preimages, part1, part2


class SolutionTests(unittest.TestCase):
    def test_examples(self):
        text = (Path(__file__).resolve().parent.parent / 'sample.txt').read_text()
        self.assertEqual(part1(text),3545)
        self.assertEqual(part2(text),40)
        expected = [412,415,416,421,422,423,424,429,430,433,438,441,442,447,448,449,450,455,456,459,460,463,464,469,470,471,472,477,478,481,486,489,490,495,496,497,498,503,504,507]
        self.assertEqual([x for a,b in preimages(parse(text)) for x in range(a,b+1)],expected)

    def test_exhaustive_short_programs(self):
        instructions = ['acc = acc + -2','acc = 3 - acc','acc = acc + 2 if acc < 0','acc = -1 - acc if acc > 1','acc = acc + 0 if acc > 0','acc = 0 - acc if acc < -1']
        for lines in product(instructions,repeat=3):
            program=parse('\n'.join(lines))
            for target in range(-3,4):
                actual={x for a,b in preimages(program,target) for x in range(a,b+1)}
                # Three instructions change absolute magnitude by at most nine.
                expected={x for x in range(-12,13) if execute(program,x)==target}
                self.assertEqual(actual,expected)

    def test_boundaries_and_large_integers(self):
        p=parse('acc = acc + 10 if acc < 100')
        self.assertEqual(execute(p,100),100)
        self.assertEqual(preimages(p,100),[(90,90),(100,100)])
        self.assertEqual(preimages(parse('acc = acc + 0 if acc > 0'),1),[(1,1)])
        self.assertEqual(preimages(parse('acc = acc + 9007199254740993'),0),[(-9007199254740993,-9007199254740993)])
        with self.assertRaises(ValueError):
            parse('acc *= 2')
