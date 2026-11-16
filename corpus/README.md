# The precedent corpus

This directory lets an agent ask **"have we seen a semantic problem with this shape before?"** and find one focused precedent without loading an entire source project.

It is derived from two executable corpora that live elsewhere and remain authoritative for their own worlds: Open Situation Room (`ecosystem-lab`) and its independent replication `ledger-lab`. Neither is copied here. What is recorded is the *reasoning*: which semantic distinctions exist, which scenarios witness them, what they make observable, what must never become true, and how thin the evidence still is.

## Layout

| path | contents | authored or derived |
| --- | --- | --- |
| `sources/*.md` | one file per executable corpus: location, commands, registered scenario ids, witness families, designed scenarios | authored |
| `precedents/*.md` | one file per semantic shape, with frontmatter and fixed sections | authored, with derived counts computed from the frontmatter |
| `vocabulary.md` | the classification, confidence, shape and gap vocabularies used by every precedent | authored |
| `negative-space.md` | what the source corpora deliberately refused to build, and why | authored |
| `open-questions.md` | unresolved classifications and "are these two concepts one?" questions | authored |
| `INDEX.md` | counts, single-witness list, scenario load | **generated**; never edit |

"Authored" means deliberately asserted rather than mechanically derived. It does not mean written by a human. This repository is AI-generated and human-directed, and its precedents were extracted by an agent from the source corpora's own code, tests and guidance.

## Reading a precedent

Every precedent has the same sections, and the validator refuses one that lacks any of them:

1. **Shape**: the semantic shape in a few lines, free of source-project terminology where possible.
2. **Meaning**: what the shape says, concisely.
3. **Witnesses**: the executable scenarios that would become dishonest without it, and *why* each one needs it. Import fan-in is not a witness.
4. **Observable consequence**: where the distinction can be seen to matter, in a scenario or a perspective.
5. **Invariants**: what must hold, stated so a test could fail.
6. **Deliberate negative space**: what was refused, and what would force it.
7. **Evidence concentration**: how many unrelated corpora and domains stand behind it, in words; the numbers are derived.
8. **Known limitations**: where the shape is known to be weak, contradicted or untested.
9. **Classification**: the working category and confidence, with the challenge against at least two different contexts where possible.
10. **Sources**: where to read the original reasoning in the source corpus.

The frontmatter carries the machine-readable half: `id`, `title`, `shape`, `classification`, `confidence`, `witnesses` (as `corpus/scenario`), optional `related` precedent ids and `sources`. Run `npm run corpus` to validate; `npm run corpus:write` regenerates `INDEX.md`; `npm run site` renders a browsable site into `site/`.

## Witness discipline

A **witness** is an executable scenario in which some sentence becomes false or unsayable without the concept. A scenario that merely *uses* a type is not a witness. Two witnesses from one corpus establish a precedent inside that corpus's worldview; a witness from a second, unrelated corpus is what begins to justify generality. Many precedents here have one corpus. The index says which, and nothing in this repository should make them look more established than that.

Scenarios are not independent evidence either. A **family** is the set of scenarios one world builder produces; two readings of one world (`external-signature` and `signature-lifecycle` both call `signatureWorld`) are one family. A **designed** scenario is one its source authored to exercise the kernel (Situation Room's three vertical stories and the day that composes them); such a scenario cannot also be an independent witness for the concepts it was written around, and a kernel-aware author picks stories the kernel can tell. Where a designed story *contradicted* the kernel, that is strong evidence; where it left a concept unchanged, weak. Sources declare `families` and `designed` in their frontmatter and the index derives family counts, family concentration and the designed share for every precedent beside the scenario counts.

Every precedent's **Known limitations** section is where the counterexamples, the withheld witnesses and the shared assumptions live. Read it before applying the precedent; the adversarial review of 2026-09-12 found that the loading order otherwise never shows an agent a lab contradicting a precedent.

The witness counts are derived from authored frontmatter, not from the running labs. Where the labs and this record disagree, the labs win. Closing that gap (a witness manifest emitted by each lab and cross-checked here) is the first item in the reconciliation plan in `docs/situation-room-semantic-extraction.md`.

## Adding a precedent

Add one only when an executable scenario forces a distinction that no existing precedent records. Write the scenario's sentence first, then the precedent. Prefer amending an existing precedent's witnesses over creating a near-duplicate. If two precedents look like manifestations of one smaller concept, record the question in `open-questions.md` instead of merging them.
