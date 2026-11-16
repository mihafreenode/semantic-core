---
name: repository-method
description: Use when a repository is to carry its own operating method for people and coding agents, so that which documents exist, what authority each has, how decisions, questions, observations, plans, reviews and corrections are recorded, and how derived copies stay honest are written down and kept; either to initialise the method in a repository you own, or, after a reconnaissance has reconstructed a working model of an existing system, to lay out the records that repository would hold if it had been run this way from the start, each stamped for what it is.
---

# Repository method

Optional. Nothing in semantic-core requires a project to run this way, and a project that adopts none of it loses nothing the machinery checks. It is here because a repository worked on by several people and several coding agents over months needs a place for every kind of statement, an authority level on each, and a way to be wrong visibly; and because a reconnaissance leaves behind exactly the material such a repository would hold, in a form that can be laid out honestly.

This skill is loaded progressively: read this file, then `method.md`, then the one workflow that matches the situation, then a template when you are about to write a record. Load `.agents/skills/semantic-modeling/core.md` as well when a working model is involved; its principles bind here.

## When this applies

- A repository you own is to be set up, or reorganised, so that people and agents know where each kind of statement lives, who may write it, and what it may be trusted for: a working agreement, plans and session logs, a decision register, open-questions tables, a task backlog whose status is falsifiable, an observations log, dated reviews, facts with provenance, a wiki manifest, commit and naming conventions.
- A reconnaissance has reconstructed a working model of an existing system (`.agents/skills/reconnaissance/`), the pages and the functional draft exist and have been reviewed against the source, and the owner wants the repository that owns that work to carry the method's records: the specification the model supports, the decisions that were actually taken, the questions nobody has answered, the differences the implementation shows, the review that found them, and the work that follows; laid out as if the repository had been run this way from the start, without pretending that it was.
- An existing set of records has decayed (status nobody can act on, derived copies edited first, questions deleted when answered) and is to be brought back under the method.

It does not apply to modelling meaning (that is `semantic-modeling` and `reconnaissance`), to implementing anything, or to the pinned `semantic-core/` tree, which is never written. It is a method for the repository that owns the semantic work; the system a reconnaissance observed is read-only and receives nothing from this skill unless its owner declares it the maintained project, in writing, in that repository.

## Load order

1. `method.md`: the principles, the document topology, the authority levels, and each record's shape with the failure it was written to prevent. Always.
2. One workflow:
   - `workflows/initialise.md` when the repository has no reconnaissance model, or when the method is to be adopted before any model exists;
   - `workflows/from-a-reconstruction.md` when a validated working model, its pages and its reviewed drafts exist and the records are to be laid out from them.
3. `templates/records.md` when writing a record, and `templates/agents-skeleton.md` when writing the working agreement.
4. `modules/design-track.md` only when the project defines its user experience through a prototype that a group reviews and approves in iterations. It is the one part of the method that assumes a particular way of working and it is set apart for that reason.

## Six rules that override everything else in this skill

**The method is the project's, and it is optional.** Copy the parts that fit, adapt the names, drop the rest, and record what was dropped and why so the next reader can tell whether the reason still holds. Directory and file names below are examples; the project's own working agreement is the one place that says where its material actually lives. Every record this skill produces is written in the repository that owns the semantic work: never inside a pinned `semantic-core/` tree, and never into a system under observation.

**Nothing is retro-fabricated.** A record written today about the past says so: reconstructed on a date, from a named working model at its digest, from evidence read at a named revision. No decision row is created for a decision nobody is recorded as having taken; no task is marked done because the feature exists; no plan, session log, meeting or changelog entry is written for an event that was not observed. An unknown date stays unknown. The value of the method is that a reader can trust what a record says about how it came to be, and one fabricated entry costs that for every entry beside it.

**Authority is conferred by a process step, never by having been written down.** A specification reconstructed from an existing system is descriptive until an owner approves it, and its header says which. A proposal that reads like a requirement will be built as one; a reconstruction that reads like a decision will be defended as one. Only an approval, a ruling or an acceptance by someone with standing promotes a document, and the record names the step.

**Say how you know, in the record itself.** Every rule, count and status states how it was established. Where a working model exists, the standing it derives is the answer and it travels into the record as words: demonstrated by a named test, asserted by a named section, implemented and nothing more, suspected from a name, claimed by a person, contradicted. The method's own markers are the same discipline in another vocabulary, and the table in `method.md`, "Where the two vocabularies meet", maps them. Do not invent a third.

**One source of truth per fact; every copy is derived and regenerated.** The working model is the source for what the system means, and the pages rendered from it are derived. An authored specification written from the model is a projection and says so, is checked against the model before it is relied on (`check-draft`), and is rewritten when the model changes. A wiki page mirrors one file. A tracker item mirrors one work order. When two disagree, the source wins and the copy is regenerated, never edited first.

**Every rule states the failure it prevents.** The method was not designed; it accreted, one rule per noticed failure, and the reasons are kept beside the rules so that a later reader can tell whether a rule still applies. When you adapt a rule, keep its reason or drop the rule. A rule whose reason is gone is one people work around, and a rule without a reason cannot be told from a habit.

## Portability

This skill carries a method, not a history. Its examples are generic; no project, product, organisation, tool or person it was distilled from is named, and nothing about the repository it is applied to flows back into it. A finding about the method travels upstream as a neutral scenario and an open question, as for every other skill here.
