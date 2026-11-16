# Decomposing the blast surface into work, and estimating it

Load when the walk has run, findings are recorded, and an estimator brief is wanted. The output is a `WorkBreakdownInput` inside the change analysis; see `docs/reconnaissance/example/change-analysis.json`.

## Work items come from evidenced impact, not from the ticket

Do not write "Add finance approval" as a work item. Read the blast surface: for each reached concept, what responsibility changes, what implementation the evidence locates, and whether that responsibility is the same as a neighbour's. Then write items that name the responsibility:

```
Delay production release until final approval
  impacts   ProductionRelease, PlanningDemand, CustomerNotification
  evidence  OrderApprovedEvent, ProductionReleaseHandler, CannotReleaseUnapprovedOrderTests
```

not "Update OrderService". The title should survive a refactoring of the files under it.

## Coherent responsibilities, not layers and not files

Prefer a vertical decomposition around semantic responsibilities (approval semantics, release eligibility, ERP timing, reporting) and put the layers inside each item. Three implementation aspects of one change (an enum, a handler, its tests) are one item that cites three artefacts. Cross-cutting work that genuinely stands alone (a migration, shared authorization, an integration contract, broad regression) may be its own item. The machinery flags two items whose evidence or whose impacts substantially overlap (the smaller set contained in the larger, or two or more shared and half of the smaller); treat the flag as a question ("one change or two?"), not a refusal. Two items with the same impacts and no evidence are flagged too: double counting hides in the optional field.

## Every item must be grounded, and the machinery checks

- `purpose`: why it exists, or it is refused.
- `kind`: `CHANGE` (changes what the system does or means) or `VERIFICATION` (proves that behaviour outside the change is unchanged: regression, migration checks, contract tests). Required. The two are totalled apart in the brief, because the first question asked of a range is how much of it is which, and verification is where agent assistance moves the number most.
- `impacts`: concepts the change seeds, adds or reaches. An item impacting something the walk never reached is refused: either the model lacks a relationship (record it and walk again) or the item is out of scope.
- `evidence`: ids in the model. Likely implementation locations, attached as evidence, not as identity.
- `dependsOn`: other items; cycles are refused; `schedule()` gives an order.
- `assumptions`: ids from the assumption list.
- `confidence`: may not exceed what the evidence licenses for what the item impacts. For a changed concept it is what the model understands about it (`understandingOf`: best standing, capped at medium if part of it is contradicted); for a reached concept it is the weaker of the propagation path to it and that same understanding; for an added concept it is high, since nothing in the existing system constrains new meaning. `analysis.grounding` lists the ceiling for every concept in the blast surface, and the estimator brief prints it. An item touching a concept reached through a SUSPECTED or contradicted edge, or changing a concept the model knows by name only, is low, however sure you feel. Strengthen the path or the understanding by investigating, or lower the confidence and say why in `why`.
- `uncertainty`: which kind. IMPLEMENTATION (the code is poorly understood), REQUIREMENTS (the business has not decided), EXTERNAL_SYSTEM (a contract is unverified), RECONSTRUCTED_MODEL (the model may be wrong here). A three-to-eight-day item because the code is unknown is a different fact from one because the product owner has not decided; the estimator needs to know which.

## Acceptance implications, regression surface, risks

Derive candidate acceptance implications from the delta and the findings, in given/when/then form, and mark them inferred unless the request stated them. They expose product decisions early: "what happens when an order crosses EUR 50,000 after manager approval?" belongs in `risks` of the domain item, with who decides.

Write the regression surface explicitly: behaviour that must remain unchanged (approval below the threshold stays single-stage; release still follows final approval; existing exports remain compatible; historical report figures keep their meaning). A change with five new lines and a large regression surface costs more than one with much isolated new code.

Where the change alters the meaning of a persisted state, field or event, ask what historical records mean afterwards, whether consumers persist the old value, whether events are replayed, and whether a schema change is additive or meaning-changing. Meaning-changing is higher risk; say so in `risks` and usually in an assumption.

Where the change moves an event in time, list every consumer: their behaviour changes without their code changing. That is behavioural impact, and it is why semantic propagation outperforms dependency search.

## Estimating

Ranges in engineering days, per item, after decomposition. Structural difficulty (behaviours touched, cross-layer propagation, integration boundaries, migration, regression surface, unresolved decisions) comes from the analysis. Delivery throughput (coding agents, test automation, repository quality, familiarity) comes from the environment and belongs in `why` and in the planning adjustment, never in the model.

The machinery sums the serial range. If you judge the items overlap or land as one vertical change, give a planning range and say why; the brief shows both, and a planning figure without an adjustment sentence is refused.

## Assumptions and scenarios

Every estimate rests on assumptions. Write each with `ifFalse` and `settledBy` (product owner, ERP owner, senior engineer, a test). Where an assumption's failure materially changes the work, give it an adjustment (`adds: 3-5 days`) and compose scenarios from failing assumptions; the machinery adds the numbers:

```
base                       7-15
S1  ERP contract changes   10-20  (A3 fails)
S2  ERP and migration      12-24  (A3, A1 fail)
```

An estimator can then say: the understood scope is about X; if assumption Y is false, add Z. `dependentsOfAssumption` tells them which items and scenarios one invalidated assumption reopens.

## Outcomes

When the work is done, record `OutcomeInput`s: the raw actual days, the environment word, the outcome, the surprises. `compareOutcomes` says below, within or above. Do not round the actuals or explain them in the record; the explanation is a separate note, and calibration over many records is a later step this shape leaves room for.
