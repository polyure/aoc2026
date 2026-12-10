# Day 10: Icy Expanse

Recorded December 10, 2026 from this day's conversation, tool results, and browser
acceptance responses. This record was written during completion of the task.

## Decision

For individual instructions, search disconnected components independently using
BFS over occupied positions. This handles collisions if robots share an area.
For broadcast mode, search the joint state with A*. Exact two-robot distances
computed by reverse BFS provide a lower bound: take the maximum across pairs.
Shelters are not absorbing states; robots leave them if the next move permits it.

## Verification

Both implementations matched part 1's regional example counts 28, 36, 48 and
part 2's 21, 16, 34. Tests compare the optimized broadcast search to a separate
exhaustive corridor simulator for 216 configurations, including unsolvable ones.
Other tests cover collision avoidance, disconnected regions, invalid input and
unreachable shelters. Cross-language agreement alone is not independent proof.

[Python tests](../../days/day10/python/test_solution.py) ·
[TypeScript tests](../../days/day10/typescript/solution.test.ts)

## Failure and correction

Browser sharing initially blocked access. Once shared, the tab was logged out.
The agent implemented and tested public part 1 while awaiting login. No solver
failure or rejected submission was observed in this run. Part 2 required a new
joint-state algorithm because broadcast moves couple otherwise isolated areas.

## Human involvement

The human requested the next day, asked for status, shared the browser, and logged
in after being told authentication was missing. No algorithm hint was supplied.
Git operations remain subject to the host's approval rules. Token usage and total
elapsed working time were not measured; login waits are not solver runtime.

## Result and limitations

Both personal answers were accepted: `53528903680` and `1182799800` (20 stars total).
The broadcast implementation validates isolated areas with one shelter each;
it is not a general collision-resolution model for broadcasting within shared areas.
Pairwise bounds do not remove exponential worst-case state growth.

[Python](../../days/day10/python/solution.py) ·
[TypeScript](../../days/day10/typescript/solution.ts)
