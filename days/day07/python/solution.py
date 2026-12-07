"""Day 7: Lava Flows. Propagate linear coordinate constraints."""
from fractions import Fraction
from pathlib import Path
import re
import sys


def locate(text: str, target: str) -> str:
    equations = []
    for line in text.splitlines():
        if not line.strip():
            continue
        if m := re.fullmatch(r'([A-Z]+) is at ([+-]?\d+),([+-]?\d+)', line):
            a, x, y = m.groups()
            terms, rhs = [(a, 1)], (int(x), int(y))
        elif m := re.fullmatch(r'([A-Z]+) is ([+-]?\d+),([+-]?\d+) from ([A-Z]+)', line):
            a, x, y, b = m.groups()
            terms, rhs = [(a, 1), (b, -1)], (int(x), int(y))
        elif m := re.fullmatch(r'([A-Z]+) is between ([A-Z]+) and ([A-Z]+)', line):
            a, b, c = m.groups()
            terms, rhs = [(a, 2), (b, -1), (c, -1)], (0, 0)
        else:
            raise ValueError(f'Invalid instruction: {line}')
        coefficients = {}
        for name, coefficient in terms:
            coefficients[name] = coefficients.get(name, 0) + coefficient
        equations.append(({n: c for n, c in coefficients.items() if c}, rhs))
    known = {}
    while True:
        progress = False
        for terms, rhs in equations:
            unknown = [n for n in terms if n not in known]
            residual = tuple(Fraction(rhs[i]) - sum(c * known[n][i] for n, c in terms.items() if n in known) for i in (0, 1))
            if not unknown and residual != (0, 0):
                raise ValueError('Contradictory coordinates')
            if len(unknown) == 1:
                n = unknown[0]
                known[n] = tuple(r / terms[n] for r in residual)
                progress = True
        if not progress:
            break
    if target not in known:
        # Sparse row elimination; each pivot is absent from later rows.
        basis = {}
        for terms, rhs in equations:
            row = {n: Fraction(c) for n, c in terms.items() if n not in known}
            value = [Fraction(rhs[i]) - sum(c * known[n][i] for n, c in terms.items() if n in known) for i in (0, 1)]
            for pivot, (other, other_value) in basis.items():
                factor = row.get(pivot, 0)
                if factor:
                    for n, c in other.items():
                        row[n] = row.get(n, 0) - factor * c
                        if not row[n]:
                            del row[n]
                    value = [v - factor * w for v, w in zip(value, other_value)]
            if row:
                pivot = next(iter(row))
                factor = row[pivot]
                basis[pivot] = ({n: c / factor for n, c in row.items()}, [v / factor for v in value])
            elif any(value):
                raise ValueError('Contradictory coordinates')
        # Track free variables symbolically so cancellation can still fix a target.
        expressions = {}
        for pivot, (row, value) in reversed(list(basis.items())):
            free = {}
            value = list(value)
            for n, c in row.items():
                if n == pivot:
                    continue
                terms, offset = expressions.get(n, ({n: Fraction(1)}, [Fraction(0), Fraction(0)]))
                for name, coefficient in terms.items():
                    free[name] = free.get(name, 0) - c * coefficient
                value = [v - c * w for v, w in zip(value, offset)]
            expressions[pivot] = ({n: c for n, c in free.items() if c}, value)
        if target not in expressions or expressions[target][0]:
            raise ValueError(f'Coordinates of {target} are not uniquely determined')
        known[target] = expressions[target][1]
    def display(v):
        if v.denominator == 1:
            return str(v.numerator)
        d, places = v.denominator, 0
        while d % 2 == 0:
            d //= 2
            places += 1
        if d != 1:
            return str(v)
        digits = str(abs(v.numerator) * 5 ** places).zfill(places + 1)
        return ('-' if v < 0 else '') + digits[:-places] + '.' + digits[-places:]
    return ','.join(display(v) for v in known[target])


def part1(text: str) -> str:
    return locate(text, 'SHOVEL')


def part2(text: str) -> str:
    return locate(text, 'X')


if __name__ == '__main__':
    text = (Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / 'input.txt').read_text()
    print(f'Part 1: {part1(text)}')
    print(f'Part 2: {part2(text)}')
