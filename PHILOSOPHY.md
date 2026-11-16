# Philosophy

`semantic-core` starts from a simple proposition: **software has meaning before it has an implementation.** A business concept is not a database row. A user role is not a TypeScript interface. A decision is not a REST endpoint, a permission is not a JWT claim, and a deadline is not a date picker. Those things may represent parts of the same idea, but none of them is the idea itself.

`semantic-core` tries to model that meaning explicitly, make enough of it executable to be challenged, and project it into forms that different people can understand. Its goal is not to produce the final application. Its goal is to make the proposed application concrete early enough that we can discover where we are wrong.

## Meaning is the source

The semantic specification is authoritative. SQL schemas, API definitions, diagrams, generated code, wireframes, documentation and other artifacts are perspectives on that specification, not alternative sources of truth. We deliberately avoid round-trip engineering between these representations.

If generated SQL reveals a bad relationship, change the semantic model. If a wireframe reveals a missing action, change the semantic model. If an API projection exposes an ambiguous lifecycle, change the semantic model. Then regenerate. **Generated perspectives are disposable. Meaning is not.**

## A perspective is not another model

Different professions have developed different ways of seeing software. A database developer sees tables, relationships, constraints and queries. A user or UX team sees information, actions, interruptions and consequences. An integration engineer sees contracts, events, identities and failures. A systems engineer may see states and requirements. A developer may simply want types that compile.

None of these perspectives needs to contain the entire truth. A useful perspective is allowed to be incomplete; it only needs to preserve enough meaning for its audience to reason about the proposed system. Whenever practical, it should also work in the real tools of that audience. A DBA should be able to query it, a developer should be able to compile it, a user should be able to click it, and an API engineer should be able to validate it.

The output does not need to be production-ready. It needs to be real enough to provoke useful criticism.

## A perspective is not a format

A perspective is a reading of the model for an audience. A format is how that reading reaches them: a page, a wiki, an issue comment, a printable file. Keep them apart for the same reason round-tripping is refused. If the reading and the format are one thing, every new destination reads the model again, and the readings drift. One reading, delivered many ways; one deliverer per format, never one renderer per pair.

## Concrete models beat elegant abstractions

Abstraction is useful because it removes irrelevant detail. It is dangerous because it can also remove evidence that the abstraction is wrong. `semantic-core` therefore prefers a repeated movement between abstraction and concrete examples: meaning becomes a model, the model produces scenarios and perspectives, those perspectives produce observations and disagreement, and those observations improve the model.

We do not expect a semantic model to become trustworthy merely by becoming more abstract. We expect it to become more trustworthy by surviving increasingly concrete perspectives. A beautifully consistent ontology that produces absurd screens is probably wrong. A sophisticated entity model that produces an obviously broken relational structure deserves another look. A permission model that cannot explain what a real user experiences in a realistic scenario is unfinished.

**Explore before you converge.** Early modeling should be allowed to produce competing interpretations, awkward scenarios, duplicated concepts and perspectives that disagree. Premature consistency is not the goal. A richer search space gives us more evidence about which distinctions actually matter.

Convergence comes later. We compare alternatives, look for repeated shapes, construct counterexamples, remove accidental distinctions and keep the smallest abstractions that survive. Those abstractions are not final. A new domain, perspective, pack, assurance question or executable counterexample may expand the search space again.

The working rhythm is:

> **diverge → make concrete → challenge → converge → encode → diverge again**

Strong reasoning is especially valuable at convergence points. A convenient abstraction chosen there may otherwise turn a local assumption into a rule inherited by every future model.

## If a distinction matters, make it matter

Semantic models are particularly vulnerable to concepts that sound important but have no observable consequences. We therefore prefer semantic distinctions that can eventually affect something executable or inspectable. If two levels of visibility are semantically different, a scenario or perspective should be capable of demonstrating that difference. If something is deferred until tomorrow, today's view of the world should differ from tomorrow's. If an action is forbidden, some attempted scenario should fail.

This does not mean everything must immediately have machinery behind it. It means we should remain entitled to ask: **if this semantic distinction matters, where could we observe the difference?** If there is no convincing answer, perhaps the distinction does not belong in the model.

## Scenarios are part of the model

Entities describe what can exist; scenarios describe what can happen. Both matter. Real software lives through sequences of events: information arrives late, users change their minds, external systems fail, permissions differ, deadlines pass, two things happen at once, and yesterday's correct decision becomes today's problem.

Scenarios make these assumptions visible and give humans and agents something concrete to attack. Instead of asking whether a model is complete, we can ask whether someone can construct a realistic case where a rule produces the wrong result, what happens when information arrives after a decision, or whether there is a valid state in which the intended user has no sensible next action. The scenario that breaks the model is often more valuable than another diagram explaining it.

## Different people find different mistakes

A user or UX reviewer may discover a problem in a wireframe. A database developer may discover the same underlying problem in a foreign key. An integration engineer may notice it in an event contract. A domain expert may notice it in a story. An agent may discover it by generating a state nobody thought to test.

This is why `semantic-core` supports multiple perspectives. The objective is not to make every perspective look identical. The objective is to expose the same meaning to different kinds of scrutiny.

> **Model the meaning once. See it from every angle.**

## Universal does not mean everything

There is a temptation in semantic modeling to discover that everything is ultimately a `Thing`, connected to another `Thing`, participating in a `Process`. This is rarely useful.

`semantic-core` should have a small semantic vocabulary. Domain concepts belong to domains, opinionated reusable concepts may belong in reusable packs, and implementation concepts belong in machinery. A concept is not universal merely because many applications contain something vaguely similar. Concepts should move toward the core only when their meaning survives removal of the domain and product assumptions that produced them.

The core earns abstractions through use. It does not collect them speculatively.

**Promotion is reversible.** A concept that survived two substantial models may fail in a third. A new counterexample may split one concept into several independent axes, weaken a universal rule into an opinionated pack, or reveal that apparent semantics were machinery all along. Downgrading an abstraction is progress.

We keep what survives — and remain willing to challenge it again.

## Large examples matter

Toy examples are useful for teaching syntax, but they are poor evidence for abstractions. A three-entity CRUD example can make almost any modeling approach look elegant. Real systems contain authorization, provenance, temporal rules, external systems, conflicting responsibilities, incomplete information, interruptions and awkward exceptions.

`semantic-core` should therefore be tested against substantial models as well as small examples. The examples are not decorations for the framework; **they are evidence against it**. If an abstraction works beautifully in a tutorial but becomes unnatural in a substantial system, the abstraction should be questioned. If unrelated domains repeatedly need the same semantic distinction, perhaps that distinction deserves promotion. This is deliberately empirical.

The number of examples matters less than their independence. Ten scenarios deliberately constructed around the same abstraction are not ten independent reasons to believe it. A counterexample from an unrelated domain may tell us more than another successful example from the world that produced the abstraction.

## Different challenges test different things

Not every challenge to a semantic model comes from another application.

A **reference corpus** asks whether an abstraction survives a substantial concrete world.

An **opinionated pack** introduces a reusable but deliberately non-universal way of reasoning — for example Zero Trust or risk management — and asks whether the existing semantics can express it without erasing the distinctions that make that way of thinking useful.

An **assurance profile** applies an external normative framework and asks what the model can establish, what evidence is missing, what assumptions become questionable, and what requires qualified judgment.

These have different authority. A regulation does not become our ontology because it uses a particular noun. A pack does not become core because it is useful. A corpus does not prove universality because it contains many scenarios.

All three can nevertheless expose weaknesses in the model.

An assurance profile may reveal that a supposedly general correction rule fails under legally conferred authority. A risk-management pack may reveal that two concepts previously ordered by strength are actually different modalities. A new corpus may reveal that a rule only made sense because every previous model viewed the world from inside one organisation.

Such findings reopen the model. They create new alternatives, questions and counterexamples, and convergence begins again.

**Assurance does not certify the model. It gives the model another serious way to be wrong.**

Where an assurance question requires legal, regulatory, security, audit or other qualified judgment, the model should expose the question rather than invent the answer. AI is useful here not because it can replace the specialist, but because it can identify what needs to be asked, why it matters, what evidence is relevant, and what parts of the model the answer would change.

## Machinery keeps us honest

`semantic-core` is not intended to be a general ontology accompanied by attractive prose. It contains machinery because machinery creates consequences. A relational projection can be loaded into SQLite, a query can execute, a TypeScript projection can compile, an OpenAPI document can validate, a scenario can run, and a wireframe can be clicked.

A generated application skeleton may compile while doing almost nothing useful. That is still valuable. A dead screen in a real target environment can reveal more than a paragraph describing what the screen might someday contain.

The machinery does not prove that the semantic model is correct. **It gives the model more opportunities to be wrong.** That is the point.

An executable model is a constructed oracle for a narrow slice of a domain: a small world an agent can run, where a scenario has a deterministic outcome and a screen either earns its labels or does not. Coding agents are good at code because code answers back; this is how a domain is made to answer back too.

What is delivered is held to the same standard as what is recorded. Where a projection is authored rather than generated, machinery checks what it can, identifiers and standings, and the rest stays visibly judgment. A hedge that survives into the document and dies in the summary is a claim the model does not support, made where someone will act on it.

## Agents are participants, not authorities

Modern coding agents make this approach practical. An agent can read a semantic model, create scenarios, implement a perspective, run the machinery, mutate examples, inspect failures and challenge assumptions. It can also confidently misunderstand the entire domain.

The semantic specification is therefore not authoritative because an AI wrote it. It is authoritative because the project has chosen it as the place where meaning is reconciled. Agents help us move between intent, semantics and evidence. Deterministic machinery should take over whenever a useful observation can become a repeatable rule.

An agent may first notice that a displayed field has no declared source. If that observation proves generally useful, eventually the machinery should report it automatically. **AI discovers patterns; the framework should capture the good ones.**

Different stages may also benefit from different kinds of agent work. Exploration can be broad and comparatively cheap. Convergence requires stronger judgment because it decides which local observations become reusable abstractions. Once that judgment has been encoded as semantics, precedents, tests and machinery, later agents should not have to rediscover it from scratch.

## Methods can be opinionated too

`semantic-core` does not only preserve meaning about software. It can also preserve deliberately opinionated ways of investigating, modeling and challenging software.

A coding agent already knows how to search a repository, read code, follow references and propose changes. An opinionated method should not try to replace those capabilities with a script of instructions. It should shape how they are used: what counts as evidence, which shortcuts deserve suspicion, when uncertainty should remain visible, what deserves deeper investigation, and what must be established before moving on.

Reconnaissance is one example. Its method prefers evidence over plausible inference, keeps contradictions visible, builds understanding on demand rather than reconstructing an entire system, propagates uncertainty through dependent conclusions, and asks deeper investigation to purchase confidence where the proposed change actually depends on it. These are not universal laws of reverse engineering. They are engineering choices, made explicit so that they can be challenged and improved.

The skill is the delivery mechanism. The opinionated method is the thing being delivered.

This distinction matters because a good method should bias the reasoning process rather than prescribe the answer. It may teach an agent to ask what permits a transition, trace every meaningful entry point, distinguish durable understanding from change-specific analysis, or refuse an estimate whose assumptions are still hidden. It should not tell the agent what it is supposed to discover in an unfamiliar system.

Like semantic abstractions, methods should earn their place through use. A method that works on one repository is a precedent, not a universal recipe. Different agents, models, domains and engineering tasks may expose where its opinions help, where they merely add ceremony, and where they actively mislead.

Wherever an opinion can become a useful deterministic refusal, machinery should eventually enforce it. What remains judgment should remain visibly opinionated rather than being disguised as a law of software engineering.

A method learns from real runs the way the model learns from scenarios. A finding travels back as a neutral scenario and an open question, never as the system that produced it. The method improves without remembering where it was.

## Writing something down confers nothing

A model is one kind of statement a repository holds. Around it live others: a decision, an open question, an observation, a plan, a review finding, a status. Each is a claim, and none acquires authority by being written. A proposal that reads like a requirement will be built as one; a reconstruction that reads like a decision will be defended as one. What confers authority is a step somebody took: an approval, a ruling, an acceptance by a person with standing over the rule. So every record says at the top what kind of claim it is and, for anything that binds, which step made it so. Most documents, honestly stamped, bind nobody. That is not a weakness of the documents; it is the truth about them, made legible.

The same honesty applies to how a record came to be. A specification written after the code describes intended behaviour and accidental behaviour in one voice, because finished code cannot say which of its behaviours anybody chose. A working model can partly restore the voices: documentation asserts an intention, a test demonstrates a behaviour, an implementation only shows what is built, a name only suggests, and a sentence written from a standing can speak in the voice it has earned. What no evidence restores is a decision nobody recorded. A record laid out after the fact therefore says that it was, from what, and when; it does not invent the meeting at which the decision would have been taken. Nothing is deleted, corrections stay visible beside what they correct, and a status is a falsifiable claim with its evidence named, for the same reason: a reader has to be able to trust what a record says about itself before trusting what it says about the world.

Rules are records too. A rule that carries the failure it was written against can be re-examined when the failure is no longer possible; a rule without its reason cannot be told from a habit, and gets worked around. Writing the reason beside the rule is how a method stays challengeable after the people who felt the failure have moved on.

## The method should be extensible

We cannot know every useful perspective in advance. One technology community may want executable SQL and database annotations. Another may want a formal systems model. Another may want code that compiles in its normal toolchain. Someone working in an unfamiliar ecosystem may need something none of the maintainers has considered.

That should not require expanding the semantic kernel with target-specific concepts. Instead, the project should teach agents and humans how to create new perspectives. A useful perspective identifies an audience or engineering concern, preserves the semantics relevant to that audience, uses familiar artifacts and real tooling where practical, makes information loss visible, and never silently becomes a new source of truth.

Useful experimental machinery can later become maintained machinery. The core should not need to predict the future ecosystem around it.

## Language is part of meaning

`semantic-core` is distributed in English. A model does not have to be.

The language used to work with an agent, the language of canonical model concepts, and the language shown to users are separate choices. The framework should not mistake its distribution language for the language of the domain. This decision should be established before an empty model begins accumulating names and descriptions, and the machinery should respect it thereafter.

## Do not generate the architecture by accident

A semantic model may be capable of generating a database schema. That does not make the generated schema the correct production database architecture. It may generate application types, but that does not determine aggregate boundaries, transaction strategy or persistence technology. It may generate an API, but that does not settle deployment topology, authentication protocols or integration architecture.

Generated artifacts are proposals, sketches and perspectives unless explicitly stated otherwise. `semantic-core` should resist becoming an application framework simply because agents make generating applications increasingly easy. There is value in stopping one level earlier.

## Useful disagreement is success

The purpose of a perspective is not to confirm that the model looks reasonable. It is to create an opportunity for someone to notice that it is not.

A generated screen that makes a user say, “I would never work like this,” has done useful work. A schema that makes a database developer say, “These cannot possibly have that lifecycle,” has done useful work. A scenario that reveals there is no valid transition from a particular state has done useful work. A specialist who says, “Your model cannot answer the question this regulation requires us to ask,” has done useful work too.

These are not failures of generation. They are feedback about meaning, discovered while changing the model is still cheap.

## What we are trying to build

`semantic-core` is not an attempt to describe all software. It is an attempt to create a small environment in which an idea about software can become concrete enough to receive serious feedback.

The semantic specification provides the **common meaning**. Scenarios put that meaning **in motion**. Perspectives expose it to **different kinds of reasoning**. Corpora provide **substantial precedent and counterexamples**. Opinionated packs introduce new **ways of thinking**. Opinionated methods preserve **engineering judgment** worth applying again. Assurance profiles ask **questions imposed from outside the model**. Machinery makes the **consequences tangible**. Humans and agents **challenge the result**.

Then we reconcile what we learned and do it again.

There is some ontology here. There is perhaps even a little philosophy. But eventually somebody should be able to run the SQL.

> **Model meaning. Make it executable. Challenge it. Keep what survives.**
>
> Then challenge what survived.
