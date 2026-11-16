# Deriving a semantic delta from a change request

Load when you have a feature request or change proposal and a working model, before anyone greps the repository. The output is a `SemanticDeltaInput` and a budget; see `docs/reconnaissance/example/change-analysis.json`.

## Meaning first, files never

Do not search the repository for the nouns in the ticket. Ask what *meaning* changes:

- which existing concepts change meaning (MODIFY), and in one sentence how;
- which concepts are new (ADD), with a name and a kind;
- which are removed (REMOVE), and what depended on them;
- which relationships the change would create, with the reason for each.

For "orders above EUR 50,000 require finance approval before fulfilment":

```
ADD    FinanceApproval (OBLIGATION)   a second approval obligation above the threshold
ADD    FinanceAuthority (AUTHORITY)   the right to grant it
MODIFY Approved                       comes to mean fully approved; fulfilment eligibility changes
MODIFY Approve                        may take two stages
NEW    Approved REQUIRES FinanceApproval
NEW    FinanceApproval REQUIRES FinanceAuthority
NEW    FinanceApproval RECORDS_IN ApprovalRecord
```

This is a hypothesis about the system, and the brief says so. The implementation may not use these states at all; the walk and the investigation will tell.

## What the machinery does with it

`semanticDelta(model, input)` refuses a MODIFY of a concept the model lacks, an ADD of one it has, a relationship to a concept nobody defines, and an empty request. It derives the seeds: every modified or removed concept, every existing endpoint of a new relationship, and every added concept. `analyseChange` then walks from the seeds over the model plus the hypothetical new edges, and returns the reach, the frontier, what the budget truncated, what it declined, the conflicts in reach and the threads.

## Choosing the budget

`quick` for a fifteen-minute sizing or a triage conversation; `standard` when you intend to decompose work; `deep` when a fixed-price figure depends on the frontier being empty. Exclude an area explicitly (`exclude: ["Warehouse"]`) when the request rules it out, and say so in the brief.

## Reading the result before you write anything

- **Reach with confidence.** A concept two hops away through an INFERRED edge is medium at most; through a SUSPECTED edge, low. That is what the estimate will be allowed to claim about work touching it. The recorded path is the best one, not the shortest; read `alternatives` for the other edges that also reach the concept, and note that one contradicted alternative makes the whole reach contested.
- **Seeds.** `analysis.seeds` says how well the model understands each concept you are changing. A seed at low is a change to a name; the estimate for work on it will be capped there.
- **Proposed edges.** Followed at every budget and listed in `propagation.proposed`, never among the declined. A reach through one reads PROPOSED and is low: the request asserts the edge; nothing in the system does yet.
- **Frontier.** Reached actions, states, entities, records and obligations the model knows nothing downstream of. Usually the most valuable line in the brief: "Production release is reached and the model records nothing downstream of it" is exactly the thread that finds planning demand and the ERP export.
- **Truncated.** Where the budget stopped with edges onward. If an estimate depends on them, walk again with a larger budget rather than guessing.
- **Contradictions in reach.** A change that lands on an unresolved conflict may need the conflict resolved before a credible estimate exists. Say so.
- **Unstated meaning.** A seed with no statement about it is a change to a name. Reconstruct it first.

## The investigation brief

`node tools/recon.mjs investigate <analysis.json> <model.json>` renders it. It contains only the part of the model the change reaches, the paths with their standing, the threads, fixed investigation instructions, and the shape of the report to return. Hand it to the repository agent substantially intact. Do not pad it with the whole model; the agent is meant to falsify a focused hypothesis, not read an ontology.

## Anti-patterns

- Deriving the delta from the code structure ("there is an `ApprovalStatus` enum, so the delta is a new enum value"). That is implementation, and it arrives later as a work item.
- A delta that MODIFIES everything the request mentions. If the meaning of Customer does not change, Customer is not in the delta; if a report reads Approved, the walk will find the report.
- Writing propagation by hand. If you know a relationship the model lacks, record it in the model with its evidence and walk again.
