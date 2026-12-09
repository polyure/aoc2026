# Curated interaction excerpts

Selected verbatim excerpts from the available conversation, with retrospective
summaries between them. These are not a complete transcript, signed audit log, or
independent evaluation. Credentials and personal puzzle inputs are excluded.

## Setting the objective

User:
> Advent of Code for this year has started. Finish the first assignment with both python and typescript. Make a reasonable file structure for future assignments.

User, establishing a hosting constraint:
> Just make sure the repository is private for now

The resulting workflow included both implementations, tests, browser submissions,
documentation, and Git operations. Private visibility was an explicit user choice.

## A correction to the scope of automation

User:
> Disregard everything about full automation. I will do it by hand.

After the agent disabled the schedule, user:
> I meant the stuff with cookies etc

The agent restored the schedule and dropped cookie-based access from its prompt.
See the [case study](case-studies/automation.md) for the distinction between
schedule configuration and demonstrated unattended readiness.

## Day 7: observing and responding to a limit

User:
> Run day 7

Tool output:
```text
ValueError: Cannot resolve X by constraint propagation
```

Agent:
> Part 1 is accepted. Part 2 asks for **X**, whose coordinates depend on a cycle of constraints. Simple propagation cannot resolve it, so I’m adding exact linear elimination to both solvers.

The agent added rational elimination, ran example and generated-system tests,
compared outputs, and submitted the result. The browser reported completion of
Day 7. The code and fixtures are linked in the [decision log](decisions/day07.md).

## Day 9: correcting a test, not hiding a failure

Tool output:
```text
AssertionError: 20108 != 24128
```

The failed assertion equated local-only and single-loop deductions. The agent
replaced it with a known perimeter layout check, reran tests, and independently
traversed the repaired personal board before submitting part 2.
See the [case study](case-studies/day09.md) for the reasoning and final checks.
