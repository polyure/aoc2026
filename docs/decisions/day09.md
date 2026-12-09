# Day 9: Peaceful Parlor

Retrospective account written December 9, 2026, from the recorded session and
committed implementation. Elapsed time, tokens, and approval counts are not measured.

## Decision

Propagate trace-shape domains; reject optional edges that close a loop before it contains every trace.

## Verification

Official layouts and totals, 64 rectangular cases, invalid boards, and a separate traversal of the personal board. See [Python tests](../../days/day09/python/test_solution.py) and
[TypeScript tests](../../days/day09/typescript/solution.test.ts).
Both languages agreed on personal input and both submissions were accepted.

## Change or limitation observed

A test incorrectly required local and global deductions to yield equal totals on every rectangle. It was replaced with a known final-layout check.

## Human involvement

Requested the next day and supplied browser access; the agent corrected its own test assumption. This is not a quantified intervention count or a claim of manual code review.

## Result

- Part 1: `7906983895`
- Part 2: `8636768232`
- [Python](../../days/day09/python/solution.py) · [TypeScript](../../days/day09/typescript/solution.ts)
- [Puzzle](https://adventofcode.com/2026/day/9)

Acceptance is based on observed browser responses in the session. Public fixtures
reproduce tests, not the ignored personal input.
