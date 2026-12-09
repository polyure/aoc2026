# Day 7: changing the algorithm when propagation stalls

The agent initially modeled location instructions as equations and repeatedly
solved equations with one unknown. This supported reverse deductions and repeated
definitions, and produced the accepted SHOVEL coordinates for part 1.

Part 2 asked for X. Both implementations stopped with an explicit failure:

```text
Cannot resolve X by constraint propagation
```

This was a useful limit, not a reason to submit a guessed answer. Cyclic dependencies
can determine coordinates even when no equation has only one unknown. The agent
added sparse Gaussian elimination, using Python fractions and a TypeScript bigint
rational implementation. Symbolic free variables distinguish an unresolved degree
of freedom from a uniquely determined coordinate.

Verification included 147 generated cycles with known solutions, reversed input
order, backward deductions, fractions, large integers, inconsistent constraints,
and ambiguous targets. Both implementations then returned `14912,13324`; the
browser confirmed acceptance. These checks complement the accepted personal answer;
they do not constitute a formal proof of the implementation.

The human's recorded direction was “Run day 7.” No algorithm hint appears in that
exchange. Browser access and tool approvals remained human responsibilities. The
agent selected, implemented, tested, and documented the algorithm change.

This case illustrates a productive agent workflow: preserve a clear failure,
identify the missing capability, change the method, and verify before submission.
It does not establish that the agent can solve every system efficiently.

[Decision log](../decisions/day07.md) ·
[Python implementation](../../days/day07/python/solution.py) ·
[Shared fixtures](../../days/day07/examples.json)
