# Solution notes

## Day 1: Dusty Shed

[Puzzle](https://adventofcode.com/2026/day/1) ·
[Python](../days/day01/python/solution.py) · [TypeScript](../days/day01/typescript/solution.ts)

Part 1 counts each container ID, sorts by frequency, and multiplies the three
most frequent IDs. Part 2 multiplies the three least frequent IDs instead.
Runtime is O(n + k log k), with O(k) space for k distinct IDs.
TypeScript uses `bigint` to preserve exact integer products. Both versions reject
ties across the third-place cutoff because the public instructions do not define
a tie-breaking rule.

```sh
python3 days/day01/python/solution.py days/day01/sample.txt
npm run day01 -- days/day01/sample.txt
```

Both print `Part 1: 186276` and `Part 2: 193050` for the sample.
Omit the input argument to use the day's `input.txt`.
Explicit input paths are relative to the current working directory.

```sh
python3 -m unittest discover -s days/day01/python -p 'test_*.py'
npm test
npm run typecheck
```

Status: both parts implemented in both languages, tested against the official
sample and personal input, and accepted by Advent of Code (two stars).

| Part | Personal answer |
| --- | ---: |
| 1 | 59343240 |
| 2 | 305154080 |

## Day 2: Fulminating Farmland

[Puzzle](https://adventofcode.com/2026/day/2) ·
[Python](../days/day02/python/solution.py) · [TypeScript](../days/day02/typescript/solution.ts)

Part 1 tracks forward movement through a six-color cycle. Repeating the current
color means moving six waypoints, not staying still. Part 2 follows the required
greedy rule: use all remaining instructions of the current color, then choose
the furthest available color. This groups instructions in the order `rvbgyo`,
skipping absent colors. Both parts take O(n) time. Beyond the trimmed input,
the algorithms use constant auxiliary space.

```sh
python3 days/day02/python/solution.py
npm run day02
python3 -m unittest discover -s days/day02/python -p 'test_*.py'
npm test
npm run typecheck
```

Both commands default to the local, ignored `days/day02/input.txt`; an explicit
path can be supplied as for Day 1. Tests cover all published examples, boundary
cases, invalid colors, and all 1,555 programs of length zero through four against
independent step-by-step simulations.

Both parts were accepted by Advent of Code (two stars; four total).

| Part | Personal answer |
| --- | ---: |
| 1 | 3485 |
| 2 | 6013 |

The scheduled background runs lacked authenticated browser access and a working
checkout. Day 2 was completed in the original interactive session instead; the
schedule was disabled to prevent duplicate runs.

## Day 3: Foggy Forest

[Puzzle](https://adventofcode.com/2026/day/3) ·
[Python](../days/day03/python/solution.py) · [TypeScript](../days/day03/typescript/solution.ts)

Part 1 checks the four corners for every grid-aligned square size and position.
Part 2 considers pairs of trees forming a downward-right edge from the topmost
corner, rotates the edge by 90 degrees, and checks the other two corners in a
set. Restricting the edge direction counts each square exactly once, including
grid-aligned squares. Trees inside or along the edges do not affect the count.

For a grid of height H, width W, and T trees, part 1 takes O(HW min(H,W)) time;
part 2 takes O(HW + T²) expected time. Both store the parsed grid; part 2 also
uses O(T) space for tree coordinates.

```sh
python3 days/day03/python/solution.py
npm run day03
python3 -m unittest discover -s days/day03/python -p 'test_*.py'
npm test
npm run typecheck
```

Both runners use the local, ignored `days/day03/input.txt` by default. Tests
cover all 18 published examples, rectangular and empty-of-trees grids, invalid
input, and all 512 possible 3×3 grids against an independent oracle that checks
the six pairwise distances of every four-tree combination.

Both parts were accepted by Advent of Code (two stars; six total).

| Part | Personal answer |
| --- | ---: |
| 1 | 309 |
| 2 | 1321 |

## Day 4: Perilous Pier

[Puzzle](https://adventofcode.com/2026/day/4) ·
[Python](../days/day04/python/solution.py) · [TypeScript](../days/day04/typescript/solution.ts)

For each possible instruction length, the solver groups readable colors by
their position modulo that length. A length works exactly when no group has
conflicting colors; unknown positions impose no constraint. Testing lengths
in increasing order finds the minimum, even when it does not divide the
barcode length. Part 1 sums independent barcodes; part 2 removes whitespace
and solves the combined barcode. Worst-case time is O(n²) per barcode, with
O(n) auxiliary space.

```sh
python3 days/day04/python/solution.py
npm run day04
python3 -m unittest discover -s days/day04/python
npm test
npm run typecheck
```

Tests cover both official examples, unknown-color conflicts, line endings,
invalid colors, and all 363 barcodes of length one through five over `rg?`
against a brute-force printer-pattern oracle. Both implementations agree on
the personal input, and both answers were accepted (two stars; eight total).

| Part | Personal answer |
| --- | ---: |
| 1 | 7936 |
| 2 | 1532 |

## Day 5: Rhythmic Factory

[Puzzle](https://adventofcode.com/2026/day/5) ·
[Python](../days/day05/python/solution.py) · [TypeScript](../days/day05/typescript/solution.ts)

Both parts search a graph whose vertices are displayed numbers and whose edges
are button presses. Part 1 explores three breadth-first layers and sums distinct
values. Part 2 explores until no new value is found, rejecting transitions above
9999 because those presses leave the display unchanged. Each state is expanded
once; part 2 uses at most 10,000 states and O(10,000 × B) button applications for
B buttons. Python integers and TypeScript `bigint` keep calculations exact.

```sh
python3 days/day05/python/solution.py
npm run day05
python3 -m unittest discover -s days/day05/python
npm test
npm run typecheck
```

Tests cover both official examples, every button type, exact large integers,
four-digit overflow, cycles, malformed buttons, and agreement with exhaustive
short button sequences. Both answers were accepted (two stars; ten total).

| Part | Personal answer |
| --- | ---: |
| 1 | 14502 |
| 2 | 41934935 |

## Day 6: Obscured Airfield

[Puzzle](https://adventofcode.com/2026/day/6) ·
[Python](../days/day06/python/solution.py) · [TypeScript](../days/day06/typescript/solution.ts)

The connections form an undirected square grid. Part 1 finds its four degree-two
corners and uses breadth-first distances to identify the unique center. Part 2
recovers grid coordinates from distances to two adjacent corners, then tests all
eight rotations/reflections and a translation against the three supplied anchor
lights. Both parts take O(V + E) time and space.

```sh
python3 days/day06/python/solution.py
npm run day06
python3 -m unittest discover -s days/day06/python
npm test
npm run typecheck
```

Part 2 defaults to the personal puzzle's anchor coordinates and target 2026.
The exported function accepts custom anchors and a target for the official
sample. Tests cover both examples, duplicate/reversed edges, inconsistent
anchors, and every target in generated 3×3, 5×5, and 9×9 grids under all eight
orientations with translation. Both answers were accepted (twelve stars total).

| Part | Personal answer |
| --- | ---: |
| 1 | 827 |
| 2 | 43,36 |

## Day 7: Lava Flows

[Puzzle](https://adventofcode.com/2026/day/7) ·
[Python](../days/day07/python/solution.py) · [TypeScript](../days/day07/typescript/solution.ts)

Each instruction becomes a linear equation for a pair of coordinates. The
solver first propagates equations with one unknown in either direction, then
uses sparse Gaussian elimination to resolve cycles. Symbolic free variables
allow it to distinguish a uniquely determined target from an ambiguous one.
Repeated definitions remain separate constraints. Python uses `Fraction` and
TypeScript uses normalized `bigint` fractions to avoid rounding errors.
Part 1 locates SHOVEL; part 2 locates X. Worst-case elimination takes O(N³)
arithmetic operations and O(N²) storage for N locations (with O(MN) initial
propagation for M instructions); sparse equations generally require less.

```sh
python3 days/day07/python/solution.py
npm run day07
python3 -m unittest discover -s days/day07/python
npm test
npm run typecheck
```

Tests cover the official part 1 example, reverse deductions, cyclic systems,
fractions, large integers, repeated variables, ambiguity, contradictions, and
147 generated cycles with known coordinates. Both implementations agree on the
personal input, and both answers were accepted (fourteen stars total).

| Part | Personal answer |
| --- | ---: |
| 1 | 10976,14391 |
| 2 | 14912,13324 |

## Day 8: Word Pass

[Puzzle](https://adventofcode.com/2026/day/8) ·
[Python](../days/day08/python/solution.py) · [TypeScript](../days/day08/typescript/solution.ts)

The length after step n is the seed length plus n(n+1)/2. For each requested
character, find the step that appended it and map its offset backward through
that step's reversal. Repeat until the position lies in the seed. Python finds
the step with an exact integer square root; TypeScript uses `bigint` binary
search. Part 2 adds 100 trillion to the starting position. Neither solver builds
the expanded string. Each backward mapping reduces large indices to roughly
their square root, requiring O(log log P) mappings per character at position P;
TypeScript uses O(log P) total search iterations per character. These bounds
exclude variable-size integer arithmetic costs. Output storage is O(L) for a
password of length L.

```sh
python3 days/day08/python/solution.py
npm run day08
python3 -m unittest discover -s days/day08/python
npm test
npm run typecheck
```

Tests cover both official examples, every character of 100 literal expansion
steps for four seeds, substring boundaries, invalid parameters, and exact
boundaries at step 10³⁰. Both answers were accepted (sixteen stars total).

| Part | Personal answer |
| --- | --- |
| 1 | cjnrskcjnpwnrwcj |
| 2 | npwsknjnpwskcjrn |

## Day 9: Peaceful Parlor

[Puzzle](https://adventofcode.com/2026/day/9) ·
[Python](../days/day09/python/solution.py) · [TypeScript](../days/day09/typescript/solution.ts)

Each damaged tile starts with six possible trace shapes. A work queue removes
shapes whose connections cannot agree with neighboring tiles or board edges.
Part 1 counts only uniquely determined tiles. Part 2 also joins forced edges
into components and forbids optional edges that would close a loop before it
contains every trace. Alternating these deductions completely resolves the
personal board without guessing. The solver reports an error if deductions
stall with unresolved tiles, rather than choosing an arbitrary repair.

Local propagation uses O(N) time and space for N tiles because each tile has
only six possible shapes and four neighbors. Part 2 rebuilds components between
propagation rounds; its runtime depends on the number of rounds. Print costs
use the position factor 1 + row + 1000 × column, with zero-based coordinates.

```sh
python3 days/day09/python/solution.py
npm run day09
python3 -m unittest discover -s days/day09/python
npm test
npm run typecheck
```

Tests verify all official totals and repaired layouts, 64 damaged rectangular
loops, invalid boards, obstructions, and rejection of disconnected closed loops.
An independent traversal also confirmed that every trace on the repaired personal
board belongs to one loop with reciprocal connections. Both answers were
accepted (eighteen stars total).

| Part | Personal answer |
| --- | ---: |
| 1 | 7906983895 |
| 2 | 8636768232 |

## Day 10: Icy Expanse

[Puzzle](https://adventofcode.com/2026/day/10) ·
[Python](../days/day10/python/solution.py) · [TypeScript](../days/day10/typescript/solution.ts)

Part 1 searches each disconnected component independently, counting one robot
move per instruction. States contain the occupied positions, so collisions are
excluded even in shared components. With one robot per area this is ordinary BFS.

Part 2 precomputes directional transitions, including staying still against a
wall and leaving shelters when instructed. Reverse BFS computes exact distances
for every pair of robots. A* uses the maximum pair distance as an admissible lower
bound for the full group: any solution must also solve each pair. With two robots,
the pair table directly gives the answer. Broadcast search requires isolated robot
areas with exactly one shelter each, and explicitly rejects other layouts.

For area sizes n_i, pair tables use O(sum over i<j of n_i n_j) space and time.
The full search can still explore a product-sized state space in the worst case;
the heuristic improves practical search, not its worst-case guarantee.
TypeScript uses bigint for the product of regional instruction counts.

```sh
python3 days/day10/python/solution.py
npm run day10
npm run verify
```

Tests cover all regional example totals in both modes, collisions in a shared
corridor, unreachable shelters, line endings, malformed input, and comparison
against exhaustive search on 216 small broadcast configurations. Both answers
were accepted (twenty stars total).

| Part | Personal answer |
| --- | ---: |
| 1 | 53528903680 |
| 2 | 1182799800 |

## Day 11: Sprawling Warehouse

[Puzzle](https://adventofcode.com/2026/day/11) ·
[Python](../days/day11/python/solution.py) · [TypeScript](../days/day11/typescript/solution.ts)

Part 1 interprets additions and reflections, evaluating each optional condition
before changing the accumulator. Part 2 reverses the program from output 2026.
Possible inputs are disjoint inclusive integer intervals. For each instruction,
invert its affine operation and intersect with the condition's true domain;
retain unchanged outputs in the false domain. Merge the resulting intervals
before processing the preceding instruction, then sum their integer lengths.
This accounts for arbitrarily large positive and negative inputs without a
bounded search. TypeScript uses bigint throughout.

Part 1 takes O(N) operations. If K_i intervals enter reverse step i, part 2 takes
O(sum K_i log(K_i + 1)) operations and O(max K_i) auxiliary space, excluding the
stored program and integer bit costs. K_i can grow exponentially.

```sh
python3 days/day11/python/solution.py
npm run day11
npm run verify
```

Tests verify the example output and exact set of 40 initial values, compare
1512 small program/target cases against forward enumeration, and cover strict
boundaries, duplicate branches, malformed instructions, and large negative
values. Both answers were accepted (twenty-two stars total).

| Part | Personal answer |
| --- | ---: |
| 1 | 5227723 |
| 2 | 165854596323440 |

## Day 12: Unfathomable Workshop

[Puzzle](https://adventofcode.com/2026/day/12) ·
[Python](../days/day12/python/solution.py) · [TypeScript](../days/day12/typescript/solution.ts)

Compute mundane-room distances with BFS, then combine four-door summaries into
weighted graphs for each recursive template. Adjacent rooms cost one additional
step to cross. Four Dijkstra searches summarize the next level. Perform nine
compositions: the initial recursive deployment plus eight further expansions.

Each level checks that every noncentral exterior doorway has no connection to
another exterior doorway. These components are dead ends, so they cannot shorten
any route through a containing room. Inputs violating this invariant are rejected
rather than silently approximated. Mundane doors must be centered and all room
diagrams must have the same odd side length.

For R room types, template side n, and L composition levels, the algorithm takes
O(L R n² log n) time and O(R n²) space including parsed templates, excluding
arbitrary-precision integer bit costs. It never builds the full expanded maze.

```sh
python3 days/day12/python/solution.py
npm run day12
npm run verify
```

Tests include official results, an independent fully expanded multi-source BFS
at depths 0–2, rejection of unsafe compression, disconnected rooms, exact large
integer distances, and cost-one edges between adjacent rooms.

| Part | Result |
| --- | --- |
| 1 | `951767742853854` — accepted |
| 2 | Final star collected with “Deliver The Supplies”; no additional coding puzzle |

Completed December 13, 2026: all twelve days and twenty-four stars.
