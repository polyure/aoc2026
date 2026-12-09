# Day 7: Lava Flows

Retrospective account written December 9, 2026, from the recorded session and
committed implementation. Elapsed time, tokens, and approval counts are not measured.

## Decision

Propagate coordinate equations, then resolve cycles with exact sparse elimination and symbolic free variables.

## Verification

Examples, reversed input order, fractions, large integers, ambiguity, contradictions, and 147 generated cycles. See [Python tests](../../days/day07/python/test_solution.py) and
[TypeScript tests](../../days/day07/typescript/solution.test.ts).
Both languages agreed on personal input and both submissions were accepted.

## Change or limitation observed

Both initial solvers failed to resolve X. Exact elimination supplied the capability missing from propagation.

## Human involvement

Requested Day 7 and provided browser access; no algorithm hint appears in the recorded exchange. This is not a quantified intervention count or a claim of manual code review.

## Result

- Part 1: `10976,14391`
- Part 2: `14912,13324`
- [Python](../../days/day07/python/solution.py) · [TypeScript](../../days/day07/typescript/solution.ts)
- [Puzzle](https://adventofcode.com/2026/day/7)

Acceptance is based on observed browser responses in the session. Public fixtures
reproduce tests, not the ignored personal input.
