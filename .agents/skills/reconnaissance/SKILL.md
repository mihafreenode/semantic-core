---
name: reconnaissance
description: "Use when the task is to understand or document an existing software system from its documentation, source, tests, schemas, user-interface source, screenshots and stakeholder notes, or to analyse a proposed change to one: reconstruct a working semantic model from evidence, render product documentation and a low-fidelity sketch of its screens over it, derive a semantic delta, follow propagation to a candidate blast surface, write the brief a deeper repository agent will work from, decompose the evidenced impact into work items, and produce a rough, ranged, assumption-bearing estimate for internal judgement."
---

# Reconnaissance

semantic-core run in reverse: first to reconstruct what an existing system means, then to reason about changing it. This skill is loaded progressively: read this file, then `method.md`, then only the example that matches the step you are on. Load the `semantic-modeling` skill's `core.md` as well; every principle there binds here, and this skill adds only what reverse engineering, documentation and change analysis need on top.

## When this applies

- The task is to understand, discuss or document what an existing system means: its concepts, relationships, lifecycles, actions, rules, permissions, obligations, screens, integrations, contradictions and unknowns; and to produce a product page about an area of it that the people who know the system can correct line by line, with a sketch of the area's screens beside it.
- The task is to make sense of mixed material about an existing system: screenshots, annotated screenshots, informal stakeholder notes, questions and requests, beside the repository.
- The task is to analyse a feature request or change proposal against an existing system: what meaning changes, what it may reach, what work it probably needs, roughly how much, and what a deeper investigation should look at.
- The task is to prepare a repository agent for a deep analysis, or to record what such an agent found.

It does not apply to designing a new system from intent (that is the `semantic-modeling` skill), to implementing a change, or to producing a customer-facing analysis, compliance opinion or quotation. Reconnaissance is an internal engineering artefact: hypothesis-rich, evidence-anchored, explicit about uncertainty, and cheap.

## Load order

1. `.agents/skills/semantic-modeling/core.md`: the principles. Always.
2. `method.md`: the loop, the epistemics, and the boundary between what you propose and what machinery does. Always.
3. When the request is to document an existing application, area, feature or workflow, `workflows/document.md`: the order of the steps for that purpose, what the generated documentation contains, how the functional draft and the implementation differences are written from the model, the correction loop and the completion report. It points at the examples below; it does not replace them.
4. One example from `examples/`, chosen by the table below. At most two.
5. The machinery's own documentation when you need a field: the headers of `src/reconnaissance/*.ts`, and `docs/reconnaissance/example/` for a complete worked input and output.
6. A technology note from `technologies/` only when that stack's user interface is in front of you. A note maps a stack's constructs onto the method's rows and adds nothing to the model; the method stays technology-neutral.

## Which example

| the step in front of you | load |
| --- | --- |
| the request is to document how an existing application, area, feature or workflow works, for readers who will not open the repository; or a readable functional draft and a list of what the implementation gets wrong are wanted from a reconstruction | `workflows/document.md` first, then the examples it names for each step |
| reading documentation, code, tests, schemas and proposing what the system means | `examples/discovering-semantics.md` |
| several rules explain the same observations, a new case defeats them all, or a revised rule needs checking | [Choosing the next observation](examples/choosing-an-observation.md) |
| looking for questions our requirements omit by comparing independently developed implementations (optional) | [Comparing implementations](examples/comparing-implementations.md) |
| screenshots, annotated screenshots, stakeholder notes, questions, requests or design proposals are among the inputs; or an area is to be documented and later settled with the people who own it | `examples/reading-stakeholder-material.md` |
| user-interface source, screenshots or a running system's screens are among the evidence; or a sketch of an area's screens is wanted from the model | `examples/reading-screens.md` (and a `technologies/` note if one matches the stack) |
| the reading is large enough that several readers, people or agents, will work at once and merge their findings | `examples/dividing-a-reconstruction.md` |
| authored drafts exist and are to be read against the target's source by someone who did not write them | `workflows/document.md`, "Review the drafts against the source" |
| the reconstruction is done and reviewed, and the repository that owns it is to carry a specification, a decision register, open questions, a backlog and a review laid out from the model | `.agents/skills/repository-method/SKILL.md`, then its `workflows/from-a-reconstruction.md` (a separate, optional skill; this one still binds) |
| a feature request or change proposal, before anyone opens a file | `examples/deriving-a-semantic-delta.md` |
| the walk is done, findings are in, and work items and estimates are wanted | `examples/decomposing-and-estimating.md` |
| the change introduces a gate, approval, permission or threshold | `examples/proposing-a-control.md` |
| a deep-analysis agent has reported back, or the repository has moved on | `examples/recording-findings.md` |

## Five rules that override everything else in this skill

**You propose meaning; machinery keeps it honest.** Every proposition, relationship, delta, work item and estimate you write is checked by `src/reconnaissance` before it exists: unresolved references, inferred "evidence", contradictions quietly dropped, a confidence higher than the evidence licenses, a planning figure that replaces the arithmetic without saying why, all refused. Do not work around a refusal; it is telling you what the reconnaissance has not yet earned.

**Build enough model to answer the question, not the whole system.** Reconstruct the concepts the request names and what the first walk reaches. Let the frontier and the threads the walk exposes tell you where to read next. A change to approval does not need inventory reconstructed. Stop when the major paths are traced, the affected responsibilities are named, the important consumers are examined, remaining unknowns are written down with who could settle them, and more reading is unlikely to change the work decomposition.

**The system under observation is read-only. Strictly.** The working model, its evidence and its analyses belong to the workspace doing the reconnaissance, not to the system under investigation, and nothing flows the other way. Read its source, its tests, its schema and migration files, its configuration and its documentation; write nothing into its tree (no model, no evidence records, no pin, no guidance, no build output, no formatter or tool side effect) and change nothing it owns (no database it connects to, no service it calls, no branch, no commit, no setting). Do not run it, its tests or its migrations against anything it owns: a test suite or a startup path that touches the application's database is a write, whatever the tests are called. If executing something is the only way to establish a piece of evidence, that is a decision for the person directing the work, taken per case, on a copy outside the target directory with a disposable database, and the OBSERVATION record names that environment. Prefer a mechanical guard to your own discipline: a read-only checkout or filesystem permission on the target directory, and a read-only database login where a connection is unavoidable. A reconstruction is our proposition about a system, never something the system now carries. Where semantic-core is a pinned release, the workspace containing the pin owns the model; `docs/adoption.md`, "Which repository owns the semantic work", has the shape. One narrow crossing has been made on a person's recorded decision, questions and pointers and nothing else, and the same section records it as a case with the failure to watch for; it is not a licence, and you do not make it.

**The skill is portable and reveals nothing about where it was used.** It operates from its own files in the semantic-core tree it ships with, plus the evidence available in the workspace where it is invoked, and from nothing else: no other repository, conversation, workspace, link or artefact, and in particular nothing from any system it was previously pointed at. Its examples, notes and worked cases are synthetic or generic and contain no name, path, address, identifier, screenshot, business fact or distinctive terminology copied from a real system. Nothing you generate names, links to or hints at another system the skill was used on, and nothing about the system in front of you is written back into the skill, its examples or semantic-core's records: a finding about the method travels as a neutral scenario and an open question, never as the case that produced it. A system under observation is confidential by default, whatever its licence says.

**Keep the durable model apart from the change.** Concepts, propositions, evidence, bearings, conflicts and acceptances describe the product and outlive any request; write them to the working model. A delta, its propagation, its work items, assumptions, scenarios and estimates belong to one proposed change; write them to that change's analysis. Findings from an investigation extend the model, not the analysis. A stakeholder's *request* is a delta, not a proposition about the system, however firmly it is worded.

## Commands

```bash
node tools/recon.mjs validate <model.json> [findings.json ...]                 # standings, open conflicts
node tools/recon.mjs document <page.json> <model.json> [findings ...] [--request <analysis.json> ...] [--as markdown|html]  # product page for an area
node tools/recon.mjs wireframe <page.json> <model.json> [findings ...]        # low-fidelity sketch of the area's screens, as HTML
node tools/recon.mjs portal <page.json> <model.json> [findings ...] [--request <analysis.json> ...]  # page and sketch published as one product-model portal, as HTML
node tools/recon.mjs check-draft <draft.md> <page.json> <model.json> [findings ...]  # an authored functional draft against the model's identifiers and standings
node tools/recon.mjs propose <proposal.json> <model.json> [findings ...]      # a proposed screen answered label by label from the model; gaps exposed, nothing recorded
node tools/recon.mjs investigate <analysis.json> <model.json> [findings ...]  # brief for the repository agent
node tools/recon.mjs estimate <analysis.json> <model.json> [findings ...]     # estimator brief
node tools/recon.mjs stale <model.json> --system <role> --revision <rev> --changed <a,b>
node tools/recon.mjs check-artefacts <model.json> [findings ...] --in <folder>  # which rendered documents rest on a model or snapshot that has since changed
npm run recon                                                                 # the worked example is current
```

**The rendered document is the deliverable.** `document` renders the page for an area of the product and `wireframe` the sketch of its screens, from the same page file; `portal` publishes both as one self-contained page per area, which is what an area is handed over as; `investigate` and `estimate` render the briefs for a change. The page is delivered as Markdown for a wiki or a repository and, with `--as html`, as one self-contained page that opens from the file system; a perspective is a reading of the model and a format is how it reaches people, so choose the format for the audience and never rebuild the reading for it. Each carries its own evidence: the standings, the enforcement-layer matrix, the discrepancies, the gaps in words, the propagation, the frontier, the weak edges, the assumptions with what falsifies them, the arithmetic beside the planning figure. Hand one of those over. Do not summarise it into a reply that points back at `model/`, `evidence/` or the machinery by path — those resolve only in this workspace, and a reader who has the target system and nothing else cannot check a single claim. In a trial where that happened, the reviewer marked the estimate unsupported for citing files it could not see, while the evidence that would have answered it sat in the workspace unread. And when you do summarise a document, every qualification it carries survives into the summary: a hedge that dies between the artefact and the reply is a claim the model does not support, made where the recipient will act on it. An authored draft is checked against the model before it is handed over (`check-draft`); a summary has no checker, so it is held to the rule by you.
