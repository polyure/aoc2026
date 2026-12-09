# Day 4: Perilous Pier

Retrospective account written December 9, 2026, from the recorded session and
committed implementation. Elapsed time, tokens, and approval counts are not measured.

## Decision

Test periods by grouping known colors at equal positions modulo the period. Concatenate barcodes in part 2.

## Verification

Examples and 363 short barcodes checked against brute-force patterns. See [Python tests](../../days/day04/python/test_solution.py) and
[TypeScript tests](../../days/day04/typescript/solution.test.ts).
Both languages agreed on personal input and both submissions were accepted.

## Change or limitation observed

Scheduled access was insufficient; completion happened in the interactive session.

## Human involvement

Requested Day 4 and invited questions when help was needed. This is not a quantified intervention count or a claim of manual code review.

## Result

- Part 1: `7936`
- Part 2: `1532`
- [Python](../../days/day04/python/solution.py) · [TypeScript](../../days/day04/typescript/solution.ts)
- [Puzzle](https://adventofcode.com/2026/day/4)

Acceptance is based on observed browser responses in the session. Public fixtures
reproduce tests, not the ignored personal input.
