# Core modeling principles

These influence almost every semantic-modeling task. Everything else in this skill is a worked case of one of them. They are the reusable method. The precedent corpus's *stances*, which an unrelated model may reject, are collected separately in `examples/precedent-epistemology.md` and are not principles.

## 1. The semantic specification is the source

Meaning is reconciled in one place: the semantic model. SQL, APIs, diagrams, wireframes, generated code and documentation are perspectives on it. When a perspective reveals a problem, change the model and regenerate. Never round-trip a fix from a perspective back into another perspective. Generated perspectives are disposable; meaning is not.

## 2. Evidence is not truth

Inputs (notes, transcripts, spreadsheets, emails, code, another system's API) are evidence. Record what each says, who said it, how it was produced and when you learned it. A value that asserts something about the world names its source and what that licenses you to conclude. Authority is contextual to the sentence, not a ranking of speakers: the same source may be authoritative about one proposition and a claimant about the next, and an assertion beyond a source's standing is a claim.

What gives a source standing is a question for the domain. The precedent corpus met two sources of standing, owning a state and directly observing it, and its rule is written in those terms; institutional domains run on a third, conferred standing (a court, an auditor, a physician), which no corpus here has witnessed. Decide which your domain has before writing the rule down. See `examples/precedent-epistemology.md`.

## 3. Preserve uncertainty; do not guess it away

When evidence conflicts or is silent, the model can hold the disagreement or the gap explicitly. Record what is unknown or conflicting, which evidence exposed it, which parts of the model depend on it, whether it blocks useful work, and who or what has the authority or expertise to resolve it. Do not use AI to guess what somebody else has the authority or expertise to answer. Use it to work out what needs to be asked, why it matters, and what the answer will change. See `examples/deciding-when-to-ask.md`.

## 4. Scenarios are part of the model

Entities describe what can exist; scenarios describe what can happen. A concept enters the model when a scenario's sentence becomes false or unsayable without it, not when it seems likely to be needed. A scenario should be able to fail. The happy path should be quiet: a model in which every scenario raises an alert has failed its purpose.

## 5. If a distinction matters, make it matter

For every semantic distinction, ask where the difference could be observed: a scenario that fails, a perspective that renders differently, a factory that refuses. If there is no convincing answer, the distinction probably does not belong in the model yet. A predicate nothing consumes, a field nothing reads and an enum value every consumer treats alike are distinctions carried only by a name.

A derived summary of several facts is computed when asked and never stored as data, because a stored summary has to choose which fact is *the* fact and stops being true when a story adds a way things can move. A status word that is itself the primary fact an owner asserts (a case is closed, a rule governs) is a fact, and the corpus stores those too; the refusal is of *derived* summaries, not of status words.

## 6. The core stays small; concepts earn their place

Domain concepts belong to domains. Reusable but opinionated concepts belong in packs. Implementation mechanisms belong in machinery. A concept moves toward the core only when its meaning survives removal of the domain and product assumptions that produced it, witnessed by scenarios in unrelated contexts. Usage or import fan-in is implementation evidence, not semantic generality. When unsure, classify UNCLEAR rather than promote. See `examples/classifying-concepts.md`.

## 7. Substantial examples are evidence against abstractions

A concept with one executable witness is a precedent, not a truth. Two witnesses in one corpus establish a pattern worth watching. A witness from an unrelated corpus is what begins to justify generality. Scenarios built by one world builder are one family, not several witnesses, and a scenario designed to exercise a concept cannot also be independent evidence for it; where a designed scenario *contradicted* the concept, that is the strong evidence. When two concepts look like one, record the question and keep them apart until a third case either repeats the shape or breaks it; merging destroys the evidence that independent stories arrived at one shape. See `examples/premature-abstraction.md`.

## 8. Deterministic validation replaces guidance where it can

When an observation proves generally useful (a displayed field has no declared source, a derived value outranks its inputs, a record predates its occurrence), turn it into a factory refusal, a type, a schema constraint or a test. Prefer a check that would fail a deliberate mutation. Guidance is for what machinery cannot yet enforce, and an invariant that is stated but not enforced should say so where it is stated.

## 9. Generated artefacts use real tooling and never become authority

A database perspective should execute; generated code should compile; an API description should validate; a page should open. Executability does not make a perspective authoritative. Derived information (counts, coverage, fit) is generated from the executable model; authored interpretation (patterns, invariants, negative space) is deliberately asserted and visibly marked as such. Where generated documentation and the executable model disagree, the model wins. "Authored" means asserted, not human-written: this project is AI-generated and human-directed.

## 10. Situation Room is a reference implementation, not a template

The precedent corpus records why distinctions exist, what must never become true, and how many independent scenarios witness each shape. Use it to ask "have we seen this shape before?" and to borrow a principle. Do not borrow its vocabulary, its worldview (an operational shared layer between business systems, written from inside a first-person organisation that is not the system of record) or its concepts by default. Before borrowing any rule that says "ours" or "theirs", decide whether your model has a first person at all. Load the smallest precedent that answers the question, and read its known limitations before its shape.

## 11. Language is established before the first concept is named

Before the first semantic model is created in an uninitialised project, establish and record three choices: the working language (how humans and agents talk about the work), the canonical semantic-model language (the language of concept names and descriptions in the model), and the presentation language or languages (what generated perspectives show to users). Do not assume English because semantic-core is distributed in English. Once recorded (see `templates/language-policy.md`), respect it and do not ask again. The kernel admits identifiers in any script; a policy that names another language is not blocked by the machinery.

## 12. Agents are builders, not authorities

The model is authoritative because the project chose it as the place where meaning is reconciled, not because an agent wrote it. Humans provide intent, evidence, criticism and acceptance; agents turn those into models, scenarios, tests, machinery and perspectives, and challenge the result. An agent's interpretation is never evidence for anything, including its own later conclusions.
