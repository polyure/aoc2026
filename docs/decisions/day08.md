# Day 8: Word Pass

Retrospective account written December 9, 2026, from the recorded session and
committed implementation. Elapsed time, tokens, and approval counts are not measured.

## Decision

Trace requested positions backward through reversed appended blocks. Python uses integer square root; TypeScript uses bigint binary search.

## Verification

Both examples, 100 literal expansion steps for four seeds, substring checks, and boundaries at step 10³⁰. See [Python tests](../../days/day08/python/test_solution.py) and
[TypeScript tests](../../days/day08/typescript/solution.test.ts).
Both languages agreed on personal input and both submissions were accepted.

## Change or limitation observed

The original index-tracing strategy already handled the large offset introduced in part 2.

## Human involvement

Requested the next day and supplied browser access; no algorithm correction appears in the exchange. This is not a quantified intervention count or a claim of manual code review.

## Result

- Part 1: `cjnrskcjnpwnrwcj`
- Part 2: `npwsknjnpwskcjrn`
- [Python](../../days/day08/python/solution.py) · [TypeScript](../../days/day08/typescript/solution.ts)
- [Puzzle](https://adventofcode.com/2026/day/8)

Acceptance is based on observed browser responses in the session. Public fixtures
reproduce tests, not the ignored personal input.
