# Recording what an investigation found, and noticing when the repository moved

Load when a repository agent has reported back against an investigation brief, or when the repository has changed since the evidence was read.

## Findings extend the model, not the analysis

A finding is evidence plus a bearing, sometimes plus a concept or a proposition, sometimes plus a conflict. Write it in a findings file with the same shape as the working model (see `docs/reconnaissance/example/investigation-findings.json`) and merge it: `node tools/recon.mjs validate model.json findings.json`. The same factory checks it, so an unresolved reference or an inferred "evidence" record is refused here as it would be in the model.

Map the report's headings onto records:

| the agent reported | you record |
| --- | --- |
| a reconnaissance finding confirmed | a new bearing SUPPORTS from the artefact it cited; the standing rises on its own |
| a finding rejected | a bearing CONTRADICTS from the artefact, and if the agent stated the opposite, that opposite as a proposition with the artefact supporting it, and a conflict |
| a finding refined | the refined proposition; if it resolves a conflict, a resolution naming it, and the conflict stays |
| missing blast surface | the new concepts and the relationships that reach them, each with its evidence |
| predicted surface found irrelevant | nothing to delete: a bearing CONTRADICTS on the relationship that predicted it, with the note saying why |
| a new relationship | a RELATIONSHIP proposition with the artefact bearing on it; INFERRED until a test or document also does |
| a new unknown | a thread you carry into the next brief as an assumption with `settledBy`, or a proposition marked UNSUPPORTED so the model shows the hole |
| an estimate-changing finding | a change to the work breakdown in the analysis, with the finding's evidence id cited |

Never edit a bearing to make a finding fit. If the agent found the handler does not do what the model said, the old supporting bearing stays and a contradicting one arrives; standing becomes CONTRADICTED and the conflict is visible until refined.

## Acceptance

If a person with standing over the code (the team's lead engineer, the product owner for a business rule) affirms an INFERRED relationship, record an acceptance with provenance method CONFIRMED and their reference. It becomes accepted for propagation while its standing stays INFERRED, and the brief shows who accepted it. An agent does not accept; it proposes.

## Walk again

After merging, run `investigate` or `estimate` again. Reach grows where findings added relationships; threads shrink where weak edges were confirmed; new frontier appears behind what was found. The example's first walk reaches four concepts and stops at production release; after findings it reaches ten and the frontier is planning demand and the customer notification. That growth is the loop working.

## When the repository moves

Evidence is version-aware: each record carries the revision it was read at. When the repository is at a new revision, list what changed and ask:

```
node tools/recon.mjs stale model.json findings.json --system orders --revision <new> --changed OrderValidator,ProductionReleaseHandler
```

The machinery names the evidence a changed artefact touches and every proposition resting on it, with the evidence that did not change beside it. That is REQUIRES_REEVALUATION in effect. It does not say the proposition is now false; deciding that is reading, and it is yours. Re-read the changed artefact, record a new evidence record at the new revision, and bear it on the proposition, SUPPORTS or CONTRADICTS. The old record stays; the history of what was believed at each revision is part of the model.

## What not to record

- Your own reasoning as evidence. It is refused, and it should be.
- A summary word ("this area is well understood") as a stored fact. Standing and confidence are derived; the brief renders them.
- Findings about parts of the repository no walk reached and no request asked about. Demand-driven applies to findings too; note the area in the brief's "what I did not examine" and move on.
