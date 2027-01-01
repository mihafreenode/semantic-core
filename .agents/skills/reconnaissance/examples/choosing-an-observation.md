# Choosing the next observation

*Which observation could change the decision? Which one could prove every explanation on our list wrong?*

Use this when different rules fit the records of one system. Start with evidence already available. If a distinction would require running the system, propose the case under the [read-only rule](../SKILL.md#five-rules-that-override-everything-else-in-this-skill).

## Can we advertise the seat?

A course runs twice a day. The morning session is full. One student requests cancellation. A listings service wants to predict whether the booking page will show a place to the public after the update. In every record so far, the desk confirmed the request immediately, nobody was waiting and the page showed one place.

Two rules fit. The page lists a place **on request** or **on confirmation**. Write down what each predicts before looking up another record. Here are three synthetic observations at the same revision, each after the page caught up and before anyone else booked.

| Case | Cancellation | Waiting list | On request | On confirmation | Page showed a place |
| --- | --- | --- | --- | --- | --- |
| A | Confirmed | Empty | Yes | Yes | Yes |
| B | Pending | Empty | Yes | No | No |
| C | Confirmed | Someone waiting for this session | Yes | Yes | No |

**Separate the rules.** Another A could corroborate the ordinary case. B rules out listing on request with one observation between request and confirmation. Prefer the cheapest available record that could change what the consumer does. Eliminating many alternatives can leave the question unanswered.

**Challenge what they share.** Both rules assume a released seat goes to the public. C changes only the waiting list relative to A. Neither rule fits. Check the actual booking, inputs, timing and completeness of the observation. A missing snapshot leaves the result unknown. If the evidence holds, keep the contradiction and reopen the search. The page alone cannot tell us who got the seat.

## Which booking changed?

Suppose the desk was asked to cancel Bea's booking and keep Ada enrolled. Cancelling Ada instead can produce exactly the same listing. Derive the expected booking and session from the request independently of the code that selected a row. Check four claims separately.

- Did the person acting have authority to cancel that booking?
- Which booking and session did the committed change affect?
- Does the reconstructed history agree with the recorded changes, including any reversal?
- Did Bea's cancellation take effect while Ada stayed enrolled throughout?

A faithful history can expose the wrong cancellation. A final roster cannot exclude a temporary removal. Leave each claim open where its evidence is missing.

## What survives a repair?

“List a place whenever the waiting list is empty” fixes C and breaks B. Keep the observations apart from the rule. For each revision, replay **all applicable cases** against their original expectations. Report restored matches, regressions and cases no longer checked separately, with reasons for any change of scope. Preserve the smallest failure and its context.

Two repairs pass A–C. Both require confirmation. One checks the waiting list for the whole course, the other only for this session. They agree when nobody is waiting. For a prediction about a new case, freeze both answers before opening a record held back from the repair.

> **D.** The morning cancellation is confirmed. Someone is waiting only for the afternoon session. The course rule predicts no public place. The session rule predicts one. The page shows one.

D rules out the course rule here. Once revealed, D belongs in replay. A further independent test needs fresh evidence. When comparing investigators, replay both rules on their combined observations first. Two people may have selected exactly the same records.

## When to stop

Stop when the evidence is sufficient for the stated use. A desk handling only confirmed cancellations with empty lists could have stopped before D. State that limit. Several explanations can agree on the relevant output, and a single survivor can still be wrong.

If disagreement changes the decision and an affordable observation can settle it, pursue it. Otherwise distinguish three reasons for leaving the question open.

- The available observations cannot distinguish the alternatives. Name the missing observation.
- Someone must decide the policy. Name the owner and the question, such as who *should* have priority.
- The budget ran out. Record what remains untested and what depends on it.

Keep predictions as propositions. Attach evidence only to what was observed and [record contrary findings](recording-findings.md) alongside earlier support. The [executable example](../../../../tests/reconnaissance/choosing-an-observation.test.ts) checks these synthetic cases. The choice of observation remains a judgement.
