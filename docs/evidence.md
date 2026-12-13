# Evidence and metrics

Snapshot: December 13, 2026. This is a retrospective, agent-authored account of a
supervised solving experiment, not a controlled benchmark.

| Measure | Recorded value | Evidence and limits |
| --- | --- | --- |
| Completed days | 12 | Browser acceptance responses, recorded in per-day logs |
| Stars | 24 | 23 computational answers plus Day 12’s completion action; all puzzles finished |
| Implementation languages | Python and TypeScript | Tracked code for every completed day |
| Reproducible checks | `npm run verify` | Public fixtures, generated cases, mocked helper tests, typechecking |
| Example algorithm revision | Day 7 propagation → exact elimination | Recorded failures, code, tests, and acceptance |
| Example test correction | Day 9 rectangle assertion | Recorded failure and revised structural oracle |
| Human interventions | Qualitative descriptions only | Access, approvals, scope and organization choices; no reliable total count |
| End-to-end time | Not measured | Tool durations are not equivalent to complete working time |
| Token usage or financial cost | Not measured | No complete usage record available |
| Wrong submissions / first-try rate | Not quantified | Do not infer a full history from selected successful responses |
| Unattended completion rate | Not established | Schedule configuration and mocked tests are insufficient evidence |

## Evidence hierarchy

- Tracked code, tests, and Git history are inspectable artifacts.
- Browser responses in the conversation establish observed personal-answer
  acceptance; private inputs are not published, so outsiders cannot reproduce
  those specific runs solely from the repo.
- The logs and case studies summarize the conversation. Days 1–5 have less detailed
  retained context than Days 6–9. No absent detail has been filled in with invented
  prompts or performance numbers.
- Shared algorithms and agent-authored tests can share mistakes. Independent
  brute-force and structural checks reduce this risk but do not eliminate it.

## Recording future work

For each new day, record the initial approach, part-2 changes, actual failed checks,
validation, and human contributions. If measuring time, specify whether it includes
approval waits and setup. If recording tokens or cost, cite the provider report and
its scope. Link CI runs and commits when available; distinguish configured checks
from observed successful runs.
