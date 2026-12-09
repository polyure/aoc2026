# Day 9: a test can encode the wrong assumption

Part 1 deduces local trace shapes. Part 2 adds a global condition: every trace must
belong to one closed loop. The agent used local domain reduction for part 1 and
rejected premature cycles with forced-edge components for part 2.

A generated-board test initially asserted that both parts must have equal totals
on every damaged rectangular loop. It failed:

```text
AssertionError: 20108 != 24128
```

The test's assumption was wrong. In a narrow board, local constraints can leave
choices unresolved; requiring a single loop resolves additional traces. The agent
replaced the equality assertion with the independently constructed perimeter
layout and checked connectedness and reciprocal edges. This preserved the intended
verification instead of adjusting an expected numeric answer to match the code.

The final tests cover all official repaired layouts, 64 rectangular cases, invalid
boards, and disconnected loops. A separate traversal verified that every trace on
the personal board belonged to one loop. Both personal answers were accepted.
The implementation explicitly errors if these deduction rules stall; it is not a
general exhaustive solver for every possible board.

The human requested the next day and supplied browser access. The failed assumption
and its correction were agent-generated. This is why a portfolio should show test
reasoning and failures: having tests is not enough if their premises are mistaken.

[Decision log](../decisions/day09.md) ·
[Python tests](../../days/day09/python/test_solution.py) ·
[TypeScript tests](../../days/day09/typescript/solution.test.ts)
