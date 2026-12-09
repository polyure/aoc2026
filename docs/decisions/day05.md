# Day 5: Rhythmic Factory

Retrospective account written December 9, 2026, from the recorded session and
committed implementation. Elapsed time, tokens, and approval counts are not measured.

## Decision

Breadth-first search over displayed numbers: three presses in part 1, the finite four-digit state space in part 2.

## Verification

Examples, button types, large integers, overflow, cycles, and exhaustive short sequences. See [Python tests](../../days/day05/python/test_solution.py) and
[TypeScript tests](../../days/day05/typescript/solution.test.ts).
Both languages agreed on personal input and both submissions were accepted.

## Change or limitation observed

A cookie client was built, but unattended operation was not verified. The user abandoned that access approach.

## Human involvement

Requested fewer prompts, supplied browser access, and clarified that abandoning cookies did not cancel the schedule. This is not a quantified intervention count or a claim of manual code review.

## Result

- Part 1: `14502`
- Part 2: `41934935`
- [Python](../../days/day05/python/solution.py) · [TypeScript](../../days/day05/typescript/solution.ts)
- [Puzzle](https://adventofcode.com/2026/day/5)

Acceptance is based on observed browser responses in the session. Public fixtures
reproduce tests, not the ignored personal input.
