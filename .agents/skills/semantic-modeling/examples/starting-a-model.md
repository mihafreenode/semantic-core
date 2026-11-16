# Starting a model

Load when a project has no semantic model yet, or when you receive a first description of a system.

## Before the first concept

0. **Where the model lives, and who owns it.** If this project is a semantic-core fork, anywhere; the experiment owns the whole tree. If semantic-core is a pinned release in a subdirectory, the model, its scenarios, its evidence, its open questions and its precedents belong to the repository containing that directory, not inside it: read the project's own `AGENTS.md` for where. Paths named below resolve inside the pin and are read; what this skill tells you to record is written in the project. `docs/adoption.md` says why.
1. **Language policy.** If `docs/language-policy.md` (or the project's equivalent) does not exist, establish the working language, the canonical model language and the presentation language(s) with the user, record them using `templates/language-policy.md`, and do not ask again. Do not assume English. The kernel admits identifiers in any script.
2. **Standpoint.** Decide, and write down, whether the model has a first person (an organisation with a boundary whose deeds and counterparties these are), whether it is the system of record for anything, what sources of standing the domain recognises, and what time looks like in it (instants from systems, civil dates, approximate dates). These decide which precedents are sayable in this model at all. See `precedent-epistemology.md`.
3. **Evidence inventory.** List what you were given (a description, notes, a spreadsheet, an API, code) as evidence with a source and a date. None of it is truth yet.
4. **The first scenarios, not the first entities.** Write three to five concrete stories in the working language: a routine one that should produce no alarm, an awkward one (information arrives late, a party changes its mind, an external system fails), and one that crosses whatever boundary the domain has. Each is a sequence of things that happen, with who said so.

## The first concepts

Introduce a concept only when a scenario sentence cannot be said without it. Something to refer to things, something that records who told us what and when, and the events the scenarios name usually arrive early in any domain with evidence from more than one source; do not assume even those before a sentence needs them. Resist everything else.

Ask, for each candidate concept:

- Which scenario sentence becomes false or unsayable without it?
- Does it belong to this domain (a repair, a shipment, a policy) or is it about knowing (a claim, an expectation, an absence)?
- Is it a derived summary of several facts? If so, model the facts and derive the summary. Is it the primary fact an owner asserts (a status the domain itself confers)? Then it is a fact.
- Does a corpus precedent have this shape? If so, read its known limitations first. If your domain is named there, the precedent does not apply; write your own sentence.

## What not to start with

- The concepts of any precedent corpus. Situation Room has expectations, concerns, decisions, accountability, attention, options, bindings. A new model has none of these until its own scenario forces one. Check `corpus/INDEX.md` for a shape when a scenario forces something; read one precedent; borrow the principle, not the name.
- The corpus's stances (`precedent-epistemology.md`): two sources of standing, no status word, disagreement beats numbers, our deed versus their receipt. Decide each; do not inherit.
- A universal base type, an entity DSL, a workflow engine, a rules language.
- Perspectives. Generate the first one (usually a scenario timeline or a clickable sketch) only after two or three scenarios run.

## A worked start, in miniature: a first-person domain

Description: a small equipment repair company; customers bring devices; some repairs are under warranty, some need customer approval; spare parts can delay work; customers call asking for status.

Standpoint: the shop is a first person with a boundary (customers and suppliers are outside it) and it *is* the system of record for its own repair jobs. That makes the corpus's rules about outside parties sayable and its "no status word" refusal wrong for the job itself.

Scenarios first: a warranty repair that finishes on time and needs nobody; a repair waiting on a part with a promised date that the supplier later moves; a repair where the customer says they approved the quote by phone and the record shows nothing.

Concepts these force, in the scenarios' own words: a repair job with a lifecycle the shop owns (domain; its status, "waiting for part", is the shop's own fact and is stored as one); a customer and a supplier (domain); a promised date the shop gave the customer and a date the supplier gave the shop, which the second scenario shows are two different kinds of thing because a moved supplier date does not move the promise by itself; a supplier's date that was later moved, where the first date must stay readable because the shop planned on it; and a customer's statement that they approved, which the record can hold as their statement without holding that the approval happened.

Only now check the corpus. `expectation-direction` has the two-dates shape and says it presupposes a first person, which this model has; borrow the principle (direction relative to the shop), not the kinds. `corrections-never-overwrite` covers the moved date; its "only the author corrects" fits here because the supplier is the author. `claim-vs-record-of-assertion` covers the phone approval. Each was reached from the scenario and then checked, not pattern-matched from the description. Not forced: accountability registers, attention, options, briefings, bindings.

Record what the scenarios could not settle (does a moved supplier date change our promise to the customer?) as open questions with the party who can answer (the owner, probably), rather than choosing.

## A second start, sketched: a domain the corpus does not cover

Description: a journal's manuscript flow between authors, reviewers and editors. This sketch has **no witness in any corpus**; it is here to show where the precedents stop, not to supply a model.

Standpoint: the journal is the system of record for the manuscript's editorial status (submitted, under review, revise, accepted, rejected), and those statuses are decisions the editor makes, not summaries of other facts. Reviewers assert about work they do not own, and their reports are authoritative for the journal's process because the process **confers** that standing on them. A publication date is a civil date. There is a first person (the journal), but most of what it records is between third parties.

What that does to the corpus: the editorial status is a stored fact, so `several-facts-not-one-status` in its "no status word" reading is unsayable here and its "derive summaries" reading still holds (do not store "stalled"; derive it from dates). The source-domain rule's two sources of standing miss the reviewer; write the journal's own rule and record conferred standing as what forced it (and note Q16). "Our deed is not their receipt" applies to the journal's emails and not to the reviewer's report, which is *their* deed. The time model needs a civil date the kernel does not have (Q17). Nothing here is a reason to bend a precedent; each is a reason to write a scenario and, if it forces a concept, to name it in this model's terms and record what the corpus could not say.
