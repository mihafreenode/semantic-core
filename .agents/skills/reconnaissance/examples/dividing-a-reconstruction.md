# Dividing a reconstruction between several readers

Load when a reconstruction is large enough that more than one reader, person or agent, will read at once and their findings will be merged into one working model. The output is the same `WorkingModelInput` files as `discovering-semantics.md`, one per reader, merged by `mergeModelInputs` and checked by the same factory.

## The division that collides, and why it is the obvious one

The anchoring convention makes the layer the first segment of every anchor (`ui/...`, `app/...`, `db/...`), so the natural way to split a big reading is by layer: one reader for the schema, one for the application, one for the contracts, one for the interface. Three collisions follow from that division, and every one of them is predictable:

- **One artefact, two readers.** A component that sits between two layers, or a listing an earlier pass already read, gets two evidence records. The factory refuses two records for one artefact at one revision, correctly, after the work is done.
- **One edge, two readers.** The schema reader and the application reader both find that a customer has account managers, and each states it as a proposition. Since 2026-09-17 the factory refuses two propositions that state one edge; before that nothing did, and the model silently held the edge twice with doubled corroboration.
- **One concept, two readers.** Two readers name one thing differently, or one name for two things. Nothing refuses this, and the page renders both.

## Divide by area first, by layer only where you must

A reader who owns an area reads every layer of it, states each edge once and lets each layer's evidence bear on it, which is what the method asks of any reader. Divide by area (the root concepts a page will have) when the system has areas; give one reader the whole vertical of each. Divide by layer only when a layer needs a specialist, and then apply the rules below without exception, because the collisions above are the cost of that choice.

## Rules for any division

1. **Concept creation is partitioned, never shared.** Before anybody reads, publish a concept ledger: the concepts already known, by id and name, and which reader may create new concepts of which area or kind. Every other reader references concepts by the ledger's ids and proposes additions to the ledger, not to the model. A concept created by two readers is two concepts, and merging them afterwards destroys the evidence that they were ever distinguished.
2. **Every reader has an identifier prefix** for evidence and propositions (`E-DB-...`, `P-DB-...`), so a collision of ids is impossible and a merged file says who found what.
3. **One artefact has one owner.** Where two readers must read one artefact, one of them records the evidence and the other adds bearings that cite that evidence id. The ledger says who owns the shared artefacts before reading starts.
4. **An edge found twice becomes one proposition with a bearing from each layer.** Agree the rule before reading: the reader whose layer *enforces* the edge (the schema for a `HAS`, the policy for a `REQUIRES`) owns the proposition; the other reader records a bearing on it. When both found it independently and neither owns it, the merge keeps one proposition and both bearings and deletes nothing else; the factory's refusal of a duplicate edge is what tells you it happened.
5. **A finding of absence names its layer** (`discovering-semantics.md`, "Scope a finding of absence"), because two readers' absences are exactly where "there is no history" and "there is a history" collide without a contradiction.
6. **The merge is a planned step, not a surprise.** Run `node tools/recon.mjs validate` over the merged inputs and expect refusals: duplicate artefacts, duplicate edges, unknown ids. Each refusal is a collision the division produced, and resolving them is part of the plan's time, not overtime. Then read the page: a concept with two names, or a statement about a layer that another layer contradicts as two propositions, is the collision the factory cannot see.

## What one reader still does alone

Deciding the roots of each page, triaging stakeholder material, writing the functional draft and its differences, and running the draft check. Dividing the reading does not divide the reading of the result.
