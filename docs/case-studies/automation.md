# Automation: an access boundary and a user correction

The user wanted the daily challenge completed at 09:30 with fewer prompts.
Background attempts encountered missing browser access and execution-environment
limitations. A browser-independent client was added to read a locally stored
session credential. Mocked tests checked aspects of its behavior, but successful
unattended execution was never established.

The user said: “Disregard everything about full automation. I will do it by hand.”
The agent interpreted that as cancelling the schedule and disabled it. The user
then clarified: “I meant the stuff with cookies etc”. The agent restored the
schedule and changed its instructions to use shared browser access and ask for help
when needed. Subsequent days were completed in the interactive session.

There are two distinct lessons. First, a saved prompt cannot grant unavailable
browser tools, network access, or approvals. Second, an agent can misread scope:
“stop this approach” did not mean “cancel the whole objective.” The human correction
was consequential and belongs in the record.

The current policy is documented in [AUTOMATION.md](../../AUTOMATION.md). Historical
client code remains labeled as abandoned. No session credentials or private inputs
are reproduced here, and CI does not authenticate to AoC or submit answers.

This is evidence of supervised tool use with explicit limits. It is not evidence
of reliable autonomous operation while the user's machine is asleep or unavailable.
