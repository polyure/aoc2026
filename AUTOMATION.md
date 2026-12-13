# Scheduling and human access

All 12 days were completed on December 13, 2026 (24 stars). There are no
remaining 2026 challenges to run. The workflow below records the solving process;
this completion note does not change any scheduler configuration.

The intended daily schedule is 09:30 Europe/Helsinki. Scheduling starts an attempt;
it does not guarantee completion. The working flow uses an authenticated browser
shared by the human. If access or required tools are missing, the agent reports
the blocker and asks for help. Local scheduled execution also depends on the
computer and agent host being available. This document describes the workflow,
not a live assertion that a particular scheduler is healthy.

## Current workflow

1. Check actual completion status before submitting anything.
2. Read the released puzzle and obtain personal input through the shared browser.
3. Implement and test Python and TypeScript solutions.
4. Compare outputs and submit verified answers through the browser; inspect the
   response before continuing. Do not blindly retry an uncertain submission.
5. Update documentation, commit, fetch, and push with the required tool approvals.

The human handles login, browser sharing, and approvals. Do not extract session
cookies or attempt to inherit browser credentials into background processes.
Keep personal inputs ignored and the repository private until explicitly changed.

## Abandoned cookie-client experiment

[The client](scripts/aoc.py) and [its mocked tests](scripts/test_aoc.py) are retained
as historical code. They are **not the current workflow**, and there is no setup
step asking users to copy cookies. Do not use the client for new daily runs.
Its numeric-answer submission parser also does not support later puzzles' coordinate
or text answers. Keeping the tests passing does not certify it for production use.

Background runs lacked browser access; a command-line client was attempted to
remove that dependency. Unattended network and approval behavior was not verified.
The user then explicitly abandoned cookie-based access while retaining the daily
schedule. No credential contents are included in these records. Existing ignored
local credential files have not been inspected or removed by this documentation change.

See the [automation case study](docs/case-studies/automation.md) for what this
experiment demonstrates and what it does not.
