# Day 12: Unfathomable Workshop

Recorded December 13, 2026 during completion of the task, from the puzzle,
repository checks, and authenticated browser responses.

## Decision

The fully expanded maze is too large to materialize. Compute shortest distances
between the four doorways of each mundane room with BFS. At each recursive level,
replace each child room by its doorway-distance graph, join adjacent doorways
with cost-one edges, and use Dijkstra to obtain the parent's doorway distances.
Nine compositions implement the initial recursive deployment plus eight expansions.

A four-door summary is only sound if other exterior doorways cannot provide
through routes. Connectivity inspection found that every noncentral exterior
doorway belongs to a component with no other exterior doorway. The implementation
checks this invariant for every room at every level and rejects unsupported
layouts. Dropping these dead ends preserves paths between retained doors. At the
outermost level, only the retained doors can participate in a left-to-right path.
Distances use Python integers and TypeScript bigint.

## Verification

Both languages reproduce the official 40-step unexpanded example and 19472200-step
fully expanded example. A separate literal grid expansion and multi-source BFS
checks depths zero, one, and two, including arbitrary left-edge starting positions.
Additional tests reject unsafe compression, unreachable destinations, malformed
inputs, and unknown room references. A synthetic three-room corridor verifies
exact distances beyond the JavaScript safe integer range and the two extra steps
needed to cross room boundaries. Line endings and invalid depth are covered.

[Python tests](../../days/day12/python/test_solution.py) ·
[TypeScript tests](../../days/day12/typescript/solution.test.ts)

## Failure and correction

No rejected submission or runtime solver-test failure was observed. The final
typecheck caught an overly narrow inferred `0n` type in a synthetic test matrix;
annotating its entries as `bigint | undefined` fixed the fixture. Initial
investigation explicitly checked boundary connectivity before committing to
four-door compression.
The final part was an event-completion action rather than another numeric problem;
no second solver or invented answer was added.

## Human involvement

The human requested completion of missed days and supplied an authenticated shared
browser. No puzzle hint or credential extraction was needed. Existing permission
covered Git operations; host execution approvals remain separate. Total working
time, token usage, and cost were not measured.

## Result and limitations

The answer `951767742853854` was accepted. Activating “Deliver The Supplies” awarded
the final star; the site confirmed all 12 days complete, with 24 stars. There is
no Day 13 challenge in this event.

This is not a general recursive-maze solver: diagrams must have matching odd
sizes and centered mundane doors, and the checked boundary invariant must hold.
Cross-language agreement alone is not independent proof.

[Python](../../days/day12/python/solution.py) ·
[TypeScript](../../days/day12/typescript/solution.ts)
