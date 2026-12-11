# Day 11: Sprawling Warehouse

Recorded December 11, 2026 during completion of the task, from the conversation,
test results, and browser acceptance responses.

## Decision

Part 1 directly interprets the accumulator program from 2026. Part 2 works
backward from the singleton output 2026, representing possible inputs as a union
of inclusive integer intervals. Each instruction contributes its executed
branch's inverse and, when conditional, its unchanged branch. Conditions apply
to the input of the instruction; strict comparisons exclude the threshold.
Merging overlapping or adjacent intervals avoids duplicate counting.

This covers all integer inputs without guessing a finite search window. Python
integers and TypeScript bigint preserve exact endpoints and counts.

## Verification

Both implementations reproduce the example output 3545 and all 40 example
preimages. Exhaustive forward enumeration independently checks 216 short
programs at seven targets (1512 cases per language). Those fixtures have a proven
finite enumeration bound: three operations change magnitude by at most nine,
and target magnitude is at most three. Tests also cover strict equality
boundaries, conditional identity, malformed input, and a negative preimage
beyond JavaScript's safe integer range.

[Python tests](../../days/day11/python/test_solution.py) ·
[TypeScript tests](../../days/day11/typescript/solution.test.ts)

## Failure and correction

No failed solver check or rejected submission was observed in this run. Part 2
required reversing the program rather than running the part 1 interpreter over
an assumed range of starting values.

## Human involvement

The human requested the next day and provided an already authenticated shared
browser. No algorithm hint was supplied. Git operations remain subject to host
approval rules. Token usage and total elapsed working time were not measured.

## Result and limitations

Both personal answers were accepted: `5227723` and `165854596323440` (22 stars
total). The interval count can grow exponentially in the worst case; compact
interval representation is not a polynomial-time guarantee. Cross-language
agreement alone is not independent proof.

[Python](../../days/day11/python/solution.py) ·
[TypeScript](../../days/day11/typescript/solution.ts)
