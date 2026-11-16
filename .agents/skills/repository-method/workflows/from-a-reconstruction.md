# Lay out the records from a reconstruction

Load when a reconnaissance has done its work and the repository that owns it is to carry the method's records: the specification the working model supports, the decisions actually taken, the open questions, the differences, the review, and the work that follows; laid out as the repository would hold them if it had been run this way from the start, and honest about the fact that it was not.

The request usually sounds like "set this repository up as if we had built it with agents from the beginning", "turn the reconstruction into the project's documentation", or "give this codebase the spec, decisions and backlog it never had". The temptation in each is the same: to write the records the repository should have had. Write only the ones the evidence supports, and stamp each with how it came to be.

## Preconditions

- **The working model is validated and the drafts are reviewed.** `validate` passes; the pages, sketch and portal are rendered from the current model; the functional draft and its differences pass `check-draft`; a review against the source has been made and the draft carries its review line (`.agents/skills/reconnaissance/workflows/document.md`, "Review the drafts against the source"). Records laid out from an unreviewed reconstruction inherit its errors with the authority of a repository behind them, and the first adversarial pass over a good reconstruction found ten material errors. Do not skip the stage to get to the records.
- **The destination is the repository that owns the semantic work** (`docs/adoption.md`, "Which repository owns the semantic work"). For a reconnaissance that is the workspace holding the model, the evidence and the pin, and the records go there. They go into the observed system's own repository only when its owner has declared that repository the maintained project, in its own working agreement, on the person directing the work's word; from then on it is no longer under observation, and the reconnaissance rule that made it read-only has been retired for it deliberately, not forgotten. The narrower thing one workspace let cross into an observed repository, its open questions and pointers to them, is not this workflow; `docs/adoption.md`, "One crossing, recorded as a case", says what it was and what it was not.
- **The brief plan is confirmed before editing**: which records will be created, from which model files at which digest, and which existing documents in the destination will be kept and linked.

## What is reconstructed, and what is not

Principle 7 of the method says a specification reconstructed from finished code describes intended and accidental behaviour in one voice. The working model is what lets this workflow proceed anyway: every proposition carries a standing that says which voice it speaks in, and the records carry that standing into words. That is the whole licence, and it has a boundary:

| may be laid out from the model | may not be written at all |
| --- | --- |
| a descriptive specification, sentence by sentence with its standing | a normative specification; only an approval promotes it |
| a decision row for each recorded acceptance and resolution, dated from its provenance | a decision row for a decision nobody is recorded as having taken |
| an open row for each open conflict and each weak proposition, with who could settle it | an answer inferred to be what the owners would have decided |
| an observations entry for each OBSERVATION record | an observation nobody made |
| a finding for each difference, in the review that found it | a task marked done because the behaviour exists |
| work orders from change analyses, `Not started`, evidence `—` | an estimate copied out of its brief without its arithmetic and assumptions |
| the reconstruction itself as the first plan, dated today | plans, session logs, meetings or changelog entries for the past |
| a research archive consisting of the evidence records as read | an amended evidence record |

Every reconstructed record opens with a provenance block, and the check that the pages already carry is what it names:

```markdown
> Reconstructed YYYY-MM-DD from the working model at `sha256:…` (`model/working-model.json`,
> `model/findings-*.json`), evidence read at revision <rev> of the system. Descriptive; nothing
> here is approved. Rendered pages: `docs/…/`; `check-artefacts` and `check-draft` passed on
> YYYY-MM-DD. Review against the source: `docs/reviews/YYYYMMDD-review.md`.
```

## The mapping

What each record is filled from. Identifiers are cited as `[[ID]]` wherever a reviewer will need to point at the sentence, so `check-draft` can read the authored records against the model exactly as it reads the functional draft.

| record | filled from | authority stamp |
| --- | --- | --- |
| `docs/product-spec.md` (or one spec per area) | the functional draft: purpose, concepts, relationships, rules, permissions, workflows, screens, exceptions; each rule keeps its `[[P-…]]` and, where its standing is weak, its qualifier | *Descriptive, reconstructed*; `Proposed` once an owner is reading it for approval; `Approved: <date>` only after the step |
| `docs/architecture.md` | propositions whose `subject` is CONSTRUCTION: what the system is built on, versions, layers, the enforcement-layer matrix as prose | *Descriptive* |
| `docs/engineering/domain-rules.md` | propositions about facts that are not the project's to change (a standard, a vendor format, the shape of real data): each with *how established* written from its licences (asserted by a named section, demonstrated by a named test, implemented and nothing more), and *why it had to be asked* where only TESTIMONY bears on it | facts with provenance; a rule that stands CLAIMED says so |
| `docs/planning/open-decisions.md`, ruled rows | each `Acceptance`: the proposition it settles, the date from its provenance, the owner as the role of `acceptedBy`, the note as the one-line ruling; each `Resolution`: the refined proposition as the ruling, the conflict it closed named | *Ruled YYYY-MM-DD*; the full section records what the ruling deliberately does not do, from the acceptance's note and nothing else |
| `docs/planning/open-decisions.md`, open rows | each open conflict: the two propositions as the options, the conflict's note as the description, the layer that must move as the impact, the role that could settle it as the owner | *Open*; never narrowed by the agent |
| open-questions tables in the spec | every UNSUPPORTED, CLAIMED and SUSPECTED proposition in the area, every thread the walk left, and every entry in the reconnaissance's open-questions record, each with who could settle it and the cheapest rule where one is obvious | open; a struck-through row only where the model holds the acceptance that answered it |
| `docs/design/observations.md` (or the project's log) | each OBSERVATION record: date from `capturedAt`, who from the provenance source, the screen from the anchor, the excerpt as the entry; a proposition INFERRED from reading a rule, where the project wants it noticed, opens with *Derived* | ungated; `open` |
| `docs/reviews/YYYYMMDD-review.md` | the review against the source, in the report shape: each finding `F<n>` with the draft claim, the independent reading, the trace, where the derivation failed, the correction, the confidence; each entry in the differences that survived review as a finding with severity and classification, pointing at its row; the held table and the not-read inventory | archival; the shared finding-number space begins here |
| `docs/planning/tasks/<epic>.md` | each change analysis: the delta as the goal, the work items as work orders `T-<epic>-<n>` with `Not started` and evidence `—`, the blast surface's responsibilities as the layer line, the assumptions as constraints, the open decision it waits on as *Blocked by*; the estimator brief cited from *References*, its figures not copied | authoritative for task status from now on |
| `plans/YYYYMMDD-reconstruction.md` | the reconstruction as it was done: scope (the roots and one relationship away), evidence inspected by kind and layer and what was not read, the model files and digest, the checks run with their results, the review, and this laying-out as its last phase; the completion report of `.agents/skills/reconnaissance/workflows/document.md` is most of it | operational; archived when the owners have read the spec |
| `docs/research/<reconstruction>/` | the working model and findings files as read, the rendered pages as rendered, the review record: verbatim, dated, never amended; the area documents beside them are the spec and the architecture, each claim linked to `[[ID]]` | archival |
| `docs/wiki/README.md` | each published page: its page file, the model digest it carries, its parent page, its publish state; the spec listed with its stamp; what is deliberately not mirrored (the differences as work, the review, the estimator brief) with the reason | derived manifest |
| `docs/engineering/`, per-layer `AGENTS.md` | only where a difference shows a rule already broken (a dead declaration, a path where every layer read placed no constraint): the rule, the finding that found it, and the test that would fail if it were broken again, once one exists; until then the row says *no test yet* | rules already broken |

What has no source in the model is not written. There is no epic catalog until the owners name epics; the spec's areas are the candidate list and the register carries the question. There is no roadmap. There is no changelog, because nothing has been versioned yet; the first version number is cut when the owners approve the first area, forward only, and earlier states are deliberately not retro-numbered.

## Voice, sentence by sentence

The specification is where principle 7 bites, so each rule is written in the voice its standing licenses, and the standing is legible in the sentence, not only in the page beside it:

| standing | the sentence says | example |
| --- | --- | --- |
| settled (an acceptance exists) | what was decided, by which role, when | "An order may be approved only by a user holding the approver role [[P-APPROVED-1]]; decided by the product owner, 2026-09-10." |
| DEMONSTRATED, corroborated | what the system does, as a rule | "An approved order cannot be edited [[P-IMMUTABLE-1]]." |
| DEMONSTRATED or ASSERTED, one kind | the rule, and which kind bears it | "The manual states that … [[P-…]]; no test exercises it." / "A test demonstrates that … [[P-…]]; the documentation is silent." |
| INFERRED | what the implementation appears to do, as implementation | "The implementation rejects … [[P-…]]; nothing states or tests that this is intended." |
| CLAIMED | who said it | "The team lead reports that … [[P-…]]; nothing in the system bears it out." |
| SUSPECTED, or declared and unreached | the name or the declaration, and its weight | "A routine named for archiving exists [[P-…]]; nothing was found to reach it, searched by references over the data layer." |
| CONTRADICTED, unsettled | both sides, briefly, and that nobody has decided | "The documentation says … and the endpoint does …; unresolved (conflict [[…]]), for the product owner." |
| settled and diverging | the decided meaning here; the divergence under the differences and as a finding | as the settled row, plus "the implementation differs; see F<n>." |

`check-draft` holds the spec to the same rules as the functional draft: every citation resolves, every weak proposition carries its qualifier in the same paragraph, nothing is called settled without an acceptance, every open conflict in the area is carried, and the differences section is present with its rows. Run it on the spec before the spec is committed, and run `--concordance` over it, because a specification laid out from several drafts is exactly where two passages tell incompatible stories about one identifier.

## What the review becomes

The reconnaissance's review against the source is the repository's first review, and it is laid out in the report shape without being rewritten: the findings keep their numbers and become `F1…Fn` of the shared space; the held table and the not-read inventory are carried whole; the verdict is written from the severity table. The differences that survived review are findings too, classified as *Undocumented deviation* where the settled rule and the implementation differ, *Ungoverned* where no rule exists and the composed path shows unanimous permissiveness, *Conforms, worth recording* for a withdrawn difference. A finding's decision cell stays empty until an owner decides; the agent proposes a remedy document and does not rule.

The remediation briefing (`method.md`, 10.3) is written only when the owners ask for the work to be done, and it maps findings onto the work orders created from the change analyses; findings live in the review, work lives in the backlog.

## What the model becomes

The working model stays the source for meaning, and the records are its projections. This does not change with the laying-out; it becomes the rule of the repository: a correction to a rule goes into the model (a TESTIMONY, an acceptance, a bearing, a conflict), the pages are regenerated, the spec is rewritten from the model, `check-draft` is re-run, the spec's revisions table gets its line, and the wiki is re-synced. A correction written into the spec first is the method's third principle broken twice: a derived copy edited before its source, and a source now wrong in a way nothing shows.

The working agreement says this in its *source of truth* section: what the system means is the working model; the spec, the pages and the wiki are derived from it in that order; the decision register is authoritative for what was decided and the model carries each decision as an acceptance; the backlog is authoritative for task status. It also says which of the two disciplines governs a marker when both could: the standing is the source, and the method's markers are how it reads (`method.md`, "Where the two vocabularies meet").

## Refusals

This workflow does not:

- stamp any reconstructed document `Normative` or `Approved`;
- create a decision row without an acceptance, a resolution, or a documented decision cited by its section;
- close an open question with an inferred answer, however plausible;
- mark a task done, or create a task for behaviour that exists;
- write a plan, session log, meeting record, changelog entry or version number for anything before today;
- copy an estimate's figure without its arithmetic and its assumptions beside it;
- amend an evidence record, a review finding or a rendered page;
- write into the pinned tree, or into a system still under observation.

Each refusal is the method's own rule applied to its adoption. Where the person directing the work asks for one of these anyway, say which principle it breaks and what the record will then be unable to say about itself; if they confirm, do it and record the deviation in the working agreement's revisions table, dated, so the next reader knows.

## Completion report

1. The records created, each with its stamp and the model digest it names.
2. What was not written because the model did not support it, in one line each.
3. The results of `check-draft` on every authored record, `check-artefacts` on every rendered one, and `validate` on the model.
4. The decision register as it stands: how many ruled rows (from acceptances), how many open (from conflicts), and the roles they wait on.
5. The first plan, and the line in the working agreement that now says where meaning lives and how corrections flow.
6. Any finding about the method itself: a record the model could not fill, a stamp the vocabulary lacked, a place where the two disciplines disagreed. Record it as an open question for semantic-core, as a neutral scenario, never as the case that produced it.
