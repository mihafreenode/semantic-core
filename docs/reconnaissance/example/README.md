# Worked example: finance approval above a threshold

A fictional order-management application, reconnoitred for one change request: *orders above EUR 50,000 require finance approval before they may proceed to fulfilment.* The evidence anchors (symbols, tests, sections, columns) are realistic and invented; the investigation was simulated. This is the single witness for `src/reconnaissance`, and the loop it demonstrates is the one `.agents/skills/reconnaissance/method.md` describes.

| file | what it is | authored or generated |
| --- | --- | --- |
| `working-model.json` | the initial reconstruction: concepts, propositions, evidence read at revision `a1b2c3d` and manual `v7`, bearings. Durable; grows with each investigation. Includes an inventory and a ledger corner that nothing connects to approval, to show the walk never touches them. | authored (by an agent reading the fictional system) |
| `investigation-findings.json` | what the repository investigation directed by the first brief found: the release handler and what it triggers, the ERP job and contract, the report query, the notification handler the template name had only suggested, the single approver column, and the administration endpoint that contradicts the immutability rule. Same shape as the model; merged by the same factory. | authored |
| `change-analysis.json` | one change: the request verbatim, the semantic delta, the budget, and the work breakdown with assumptions, adjustments, scenarios and a planning estimate. Belongs to this change. | authored |
| `investigation-brief.md` | rendered from the initial model and the delta: what a repository agent would receive before the investigation. Note the frontier at production release. | **generated**; `npm run recon` fails if stale |
| `estimator-brief.md` | rendered from the model plus findings and the breakdown: the blast surface, the work items, the arithmetic beside the judgement, the assumptions, the scenarios, the contradiction, and the chain from every estimate to the request. | **generated** |
| `documentation.json` | one product-documentation page: a title and the root concepts that name the area (order approval). No change in it. | authored |
| `product-documentation.md` | rendered from the model plus findings and the page file, with the change request listed under requested changes: concepts, relationships, rules, permissions with the enforcement-layer matrix, workflows, screens, discrepancies, unknowns, evidence. What a reconstruction hands to the people who know the system, and what a wiki page is generated from. | **generated** |
| `product-documentation.html` | the same page document delivered as one self-contained HTML page with a table of contents: the product-model portal for an area. Same sections, same sentences, same gaps; only the format differs. | **generated** |
| `product-model.html` | the page and the sketch published as one self-contained portal for the area: the page's sections, then the screens, then one evidence index, with a table of contents across all of them. A composition of the two perspectives; it says nothing they do not. What an area is handed over as. | **generated** |
| `proposal.json` | a stakeholder's design proposal for an approval workspace: what it would show and offer, the master-detail structure it assumes, its layout claims. A request; nothing in it is a fact about the system. | authored |
| `proposal-check.md` | the proposal answered from the model: each label RESOLVED, CANDIDATE, NAMED or MISSING; the Reject button the model does not know; the two relationships the layout assumes and nothing records; the layout claims set apart as presentation only. Nothing entered the model. | **generated** |
| `wireframe.html` | rendered from the same model and page file: one low-fidelity screen per VIEW in the area, what it shows as labelled fields, what it offers as buttons that jump to their consequences, what each action requires and when it is forbidden, every label with its standing, every absence as a dashed box in words. Self-contained; opens from the file system. | **generated** |

Regenerate with `npm run recon:write`. Read the standings with:

```bash
node tools/recon.mjs validate docs/reconnaissance/example/working-model.json docs/reconnaissance/example/investigation-findings.json
```

Render the documentation page for another area by changing the roots, and choose the format at the command line:

```bash
node tools/recon.mjs document docs/reconnaissance/example/documentation.json docs/reconnaissance/example/working-model.json docs/reconnaissance/example/investigation-findings.json --request docs/reconnaissance/example/change-analysis.json
node tools/recon.mjs document docs/reconnaissance/example/documentation.json docs/reconnaissance/example/working-model.json docs/reconnaissance/example/investigation-findings.json --as html
node tools/recon.mjs portal docs/reconnaissance/example/documentation.json docs/reconnaissance/example/working-model.json docs/reconnaissance/example/investigation-findings.json --request docs/reconnaissance/example/change-analysis.json
```

What to notice:

- the first walk reaches four concepts and stops at production release; after findings it reaches ten;
- `Approved triggers Customer approval notification` is SUSPECTED from a template file name, then INFERRED once the handler is read, and still not accepted;
- `Approved orders cannot be edited` is DEMONSTRATED by documentation, a validator and a test, then CONTRADICTED by the administration endpoint; the three supports are still listed, the conflict is open, and the regression work item is forced to low confidence because it protects the contradicted rule;
- the ERP is three hops away through two INFERRED edges, so the ERP work item may claim low confidence and no more, and its assumption carries the scenario that changes the estimate most;
- the mechanical aggregate is 7 to 15 engineering days, of which 6 to 13 changes the system and 1 to 2 verifies what must not change; the planning estimate of 6 to 11 is shown beside it with the sentence that justifies the difference; nothing replaced the arithmetic;
- the changed concepts are not trusted by default: `Approved` is understood at best DEMONSTRATED with part of it contradicted, so it licenses medium, and W1 stands exactly at that ceiling; `ApprovalRecord` is understood from implementation alone and licenses medium;
- the three relationships the change proposes are followed at every budget and listed apart from anything declined; nothing the walk examined is dropped, and where a concept is reached by more than one edge the brief says so;
- the sketch renders the approval screen's Shows region as a gap: the implementation excerpt says the screen shows the approver and the time, but no `READS` to the approval record was ever recorded, and the sketch renders what the model holds rather than what the excerpt hints. It also lists Edit order, Production release and the customer notification as actions no screen in the area shows, which is a question, not a finding.
