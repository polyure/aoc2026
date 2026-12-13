# Advent of Code 2026: working with an AI coding agent

An experiment in directing an agent to solve Advent of Code in **Python
and TypeScript**, validate its work, submit answers, and maintain a repository.
Completed December 13: **all 12 days finished, 24 stars**. Day 12’s second
star is the event-completion action, with no additional coding puzzle.

The human sets the goal and constraints, provides authenticated browser access,
and handles tool approvals. The agent reads puzzles, selects algorithms, writes
code and tests, diagnoses failures, submits answers, documents results, and commits
and pushes changes. This is AI-generated puzzle solving, not unaided human contest
performance or a demonstration of fully unattended operation.

## Start with the evidence

- [Decision logs and results](docs/decisions/README.md): all twelve days, with links to code and tests.
- [Day 7: changing the algorithm](docs/case-studies/day07.md): a cyclic dependency forces exact linear elimination.
- [Day 9: correcting a test assumption](docs/case-studies/day09.md): distinguishing local deductions from a global loop constraint.
- [Automation: recognizing an access boundary](docs/case-studies/automation.md): an abandoned approach and the user's correction.
- [Curated interaction excerpts](docs/interactions.md): selected instructions, corrections, and observed outcomes.
- [Evidence and metrics](docs/evidence.md): what is measured, what is reported, and what remains unknown.
- [Solution notes](docs/solutions.md): algorithms, commands, and accepted answers for each day.

These records were written retrospectively by the agent from the available
conversation and repository. They are summaries, not immutable contemporaneous
logs or an independently audited benchmark. No missing prompts, timings, or
usage figures have been invented.

## Reproduce the verification

Use Python 3.10+ and Node.js 22.18+ (CI uses Python 3.12 and Node 24):

```sh
npm ci
npm run verify
```

The single verification command runs each day's Python tests in a separate
process, mocked historical-client tests, TypeScript tests, and typechecking.
It requires no personal input, browser session, AoC credentials, or GitHub secrets.
Dependency installation requires network access. The [CI workflow](.github/workflows/verify.yml)
runs the same command on pushes and pull requests.

Examples validate published behavior. Generated cases, brute-force oracles, and
structural checks add evidence beyond comparing implementations. Two languages
can share the same mistaken algorithm, and an agent can write a mistaken test;
agreement alone is not proof. Accepted submissions confirm the personal answers,
not correctness for every possible input. Some solvers explicitly reject cases
outside their supported deduction strategy.

## Working agreement

The human chose the two languages, separate language directories, private hosting,
and browser-based account access. The agent owns implementation and verification,
with the human able to redirect or stop work. Routine approvals authorize actions;
they do not constitute human review of every algorithm or line of code.

Daily work follows: read → implement → test → compare → submit → inspect the
response → document → commit and push. Part 2 is read only after it is unlocked.
The intended schedule is 09:30 Helsinki; completion can require human access.
See [the current automation policy](AUTOMATION.md).

## Layout

```text
days/dayNN/
  python/solution.py
  python/test_solution.py
  typescript/solution.ts
  typescript/solution.test.ts
  sample.txt
  examples*.json       # optional shared fixtures
  input.txt            # ignored personal input
docs/decisions/         # evidence-based per-day records
docs/case-studies/      # selected deeper analyses
scripts/verify.py       # one verification entry point
```

Run a solution with `python3 days/day09/python/solution.py` or `npm run day09`.
Both default to that day's ignored personal input; supply a path for another
input. Public examples may not contain the parameters required by both parts;
use the tests to reproduce all official examples.

Personal inputs and local credentials are ignored by Git. Puzzle statements
remain on [Advent of Code](https://adventofcode.com/2026). Curated excerpts exclude
credentials and personal inputs. The repository remains private; these changes
do not publish it. The [historical cookie client](scripts/aoc.py) is retained but
is no longer part of the solving workflow.

## Continue the experiment

For each new day, add solutions and meaningful tests, run `npm run verify`, and
complete the [decision-log template](docs/decisions/TEMPLATE.md). Record failures
and human interventions as they happen. Add timing or usage metrics only when an
actual measurement is available, with its source and scope.
