# semantic-core

*Executable semantic modeling for humans and coding agents.*

**AI-generated, human-directed.** We do not use AI to avoid engineering. We use it to do more engineering than we could realistically maintain by hand, and to apply that engineering more consistently.

## Model the meaning once. See it from every angle.

Software has meaning before it has an implementation.

A business concept is not a database row. A decision is not an API endpoint. A permission is not a JWT claim. A deadline is not a date picker. These are representations of meaning, useful to different people for different reasons.

`semantic-core` is an experiment in making that meaning explicit and executable before committing to a production implementation.

The semantic specification is the source. Scenarios put it in motion. Machinery turns it into concrete perspectives that people and coding agents can inspect, run, query, click, challenge, and change.

A model can become a sketch of screens for a user, a product page for someone who will never open the repository, a scenario timeline for a domain expert, and, in time, an executable schema for a database developer or an API contract for an integration engineer.

These are not competing models. They are different ways of looking at the same one.

## Why?

Requirements become much more interesting when they can fail.

A sentence in a document can look perfectly reasonable while leaving important questions unanswered. Once the same idea has to survive a scenario, a state transition, a database relationship, an API contract and a user interaction, assumptions become harder to hide.

Different people also notice different mistakes. A user may object to a generated screen. A database developer may question a relationship. An integration engineer may find an ambiguity in an event. A coding agent may construct a scenario nobody considered.

That disagreement is useful.

The purpose of `semantic-core` is not to generate the final application. It is to make the proposed application concrete enough to receive serious feedback while changing it is still cheap.

## The philosophy, at a glance

[`PHILOSOPHY.md`](PHILOSOPHY.md) is short and says why the repository has the shape it has. Five of its points are worth having before reading on:

- [**If a distinction matters, make it matter.**](PHILOSOPHY.md#if-a-distinction-matters-make-it-matter) For every semantic distinction we are entitled to ask where the difference could be observed. If there is no convincing answer, perhaps it does not belong in the model.
- [**Explore before you converge.**](PHILOSOPHY.md#concrete-models-beat-elegant-abstractions) The rhythm is diverge, make concrete, challenge, converge, encode, diverge again. Premature consistency is not the goal; a model earns trust by surviving increasingly concrete perspectives, not by becoming more abstract.
- [**Promotion is reversible.**](PHILOSOPHY.md#universal-does-not-mean-everything) A concept that survived two substantial models may fail in a third. Downgrading an abstraction is progress.
- [**Do not generate the architecture by accident.**](PHILOSOPHY.md#do-not-generate-the-architecture-by-accident) A schema the model can generate is not the production database; generated artifacts are proposals unless stated otherwise. There is value in stopping one level earlier.
- [**The skill is the delivery mechanism; the method is the thing delivered.**](PHILOSOPHY.md#methods-can-be-opinionated-too) Opinionated ways of investigating software are preserved, made explicit and challenged the same way the model is, and what can become a deterministic refusal eventually does.

## Where this stands

Early, and honest about it. Version `0.0.0`, no runtime dependencies, TypeScript and a test runner as the only tooling, no release tag cut yet.

What runs today: a small kernel and library of earned concepts; the reverse direction over an existing system, with a product page, a sketch of screens, a portal, a proposal check, an authored-draft check and two briefs for a proposed change; a first forward slice, where a scenario runs over a domain written as ordinary code and a screen has to earn every label; a precedent corpus extracted from one substantial lab; a catalog of external standards and literature with a router over it.

What does not exist yet, on purpose: SQL, API and diagram perspectives, persistence, the assurance profiles, any pack beyond reconnaissance carried as code. Most reusable shapes rest on one witness. The reverse method has one blind trial on record, a tie, and has since been used on real systems that cannot be named; what those runs taught is in `corpus/open-questions.md` from Q21 onward, and every one of them changed the skill or the machinery.

## Where to look

| for | read |
| --- | --- |
| why the repository has this shape | [`PHILOSOPHY.md`](PHILOSOPHY.md) |
| what is here, what is deliberately not, and how to work in it | [`AGENTS.md`](AGENTS.md) |
| modelling a proposed system from evidence | [`.agents/skills/semantic-modeling/`](.agents/skills/semantic-modeling/SKILL.md) |
| understanding, documenting or changing an existing system | [`.agents/skills/reconnaissance/`](.agents/skills/reconnaissance/SKILL.md), worked case in [`docs/reconnaissance/example/`](docs/reconnaissance/example/) |
| turning a private observation into a reusable public question, testing a sanitized handover or deciding to contribute nothing | [upstream-knowledge](.agents/skills/upstream-knowledge/SKILL.md) and [installation](docs/adoption.md#returning-reusable-knowledge) |
| investigating a change before review and writing a PR description or handoff that leads with the evidence that matters | [change assurance](.agents/skills/change-assurance/SKILL.md) and [runnable formal methods examples](docs/formal-methods/counterexamples.mjs) |
| designing or reviewing an architecture: what an agent asks of every operation over growing state | [`.agents/skills/architecture/`](.agents/skills/architecture/SKILL.md) |
| running a repository with people and agents, or laying a reconstruction out as its records | [`.agents/skills/repository-method/`](.agents/skills/repository-method/SKILL.md) |
| before implementing a specification, standard, API contract or design handoff: what governs, what is ambiguous or contradictory, what the SDKs and reference implementations really show, and which clauses are candidates to wait (advisory; frozen 2026-10-10 with a narrowed claim, not an implementation gate) | [`.agents/skills/specification-assurance/`](.agents/skills/specification-assurance/SKILL.md), two synthetic worked cases in its `examples/` |
| the forward slice, with its one witness | [`examples/equipment-rental/`](examples/equipment-rental/), design in [`docs/forward-slice-2026-09-17.md`](docs/forward-slice-2026-09-17.md) |
| forking for an experiment, or pinning a release into a maintained project | [`docs/adoption.md`](docs/adoption.md) |
| the precedents and what they rest on | [`corpus/INDEX.md`](corpus/INDEX.md), generated |
| external standards, by the conditions that make them relevant | [`catalog/ROUTER.md`](catalog/ROUTER.md), generated |

## What does a model contain?

The semantic vocabulary is deliberately small. A model can describe concepts and values, relationships, rules, actions, events, states, provenance, authority, expectations and other semantics that have earned their place.

Scenarios are first-class. Entities describe what can exist; scenarios describe what can happen.

The model can also preserve uncertainty. If two pieces of evidence disagree, the agent should not quietly invent the missing business rule. The disagreement can remain explicit until the appropriate person or system resolves it.

The goal is not to create a universal ontology. Domain concepts belong to domains. Reusable but opinionated concepts can live in packs. Implementation mechanisms belong in machinery. The core should remain small.

## Perspectives

A perspective is a deliberately incomplete representation of the semantic model for a particular audience or engineering concern.

The perspectives that exist today run in both directions, unevenly:

```text
a model reconstructed from an existing system      a domain written as ordinary code
    │                                                  │
    ├── product page for an area                       ├── a scenario run, one clock, every event
    ├── low-fidelity sketch of its screens             ├── a screen that earns each label from the run,
    ├── portal publishing both                         │   or shows it as not yet, missing or withheld
    ├── proposal check for a screen somebody wants     └── a gap register: is the story short, or the model?
    ├── check of an authored functional draft
    └── investigation and estimator briefs for a change
```

The forward half is a first slice with one synthetic witness, an equipment-rental desk on a Monday morning, under `examples/`.

The perspectives that are intended, and the audience each would serve: an executable SQLite schema for a database developer, an API contract for an integration engineer, diagrams for whoever has to explain the system, compiling types for a particular stack. Each should work in that audience's real tools: the database perspective should execute, the code should compile, the contract should validate. None of them is built, and the philosophy says why the kernel must not grow to make them easy.

A perspective is a reading of the model for an audience. How it reaches that audience is a separate decision: the same reading is delivered as Markdown or as one self-contained HTML page, and a wiki, an issue comment or a printable file would be one more deliverer, never a second reading.

A generated perspective does not become authoritative merely because it is executable. If a sketch reveals a missing action, fix the semantic specification and regenerate the sketch; if a schema one day reveals a bad relationship, fix the specification and regenerate the schema.

Generated artifacts are disposable. The meaning is not.

## Ask better questions

A useful model does not only tell us what we know. It makes it easier to see what we do not know, and who might actually know the answer.

Real projects contain questions that a coding agent should not answer by plausible inference. A business rule may need to be confirmed by the customer. An SDK capability may need to be confirmed by the vendor. An architectural boundary may need a senior engineer. A product decision may belong to the product owner. A regulatory interpretation may require a lawyer, DPO, auditor, or other qualified specialist.

`semantic-core` can preserve those uncertainties together with the evidence that exposed them, the parts of the model they affect, and the authority that could resolve them. It can then turn them into focused follow-up questions, customer workshop material, technical enquiries, or specialist review packs.

This is what the planned assurance profiles are for: profiles based on external frameworks such as GDPR, the EU AI Act, NIS2, the Cyber Resilience Act, ISO/IEC 27001, ISO 9001, or DORA, to be built once the method and the precedent base are stable. Their purpose is not to have an AI declare a system compliant. They provide another way to challenge the model: identify relevant evidence, expose missing evidence, and discover questions the project team might not otherwise know to ask.

Instead of sending a specialist a large specification and paying them to reconstruct the system first, the model can provide the relevant scenario, data flow, current interpretation, provenance, unresolved issue, and the concrete question requiring qualified judgment.

The answer then becomes new evidence. The semantic model is reconciled, affected scenarios and perspectives can be regenerated, and the assurance profile can be applied again.

The same pattern works whether the authority is a customer, vendor, engineer, executive, lawyer, auditor, or another system:

> **Do not use AI to guess what somebody else has the authority or expertise to answer. Use it to work out what needs to be asked, why it matters, and what the answer will change.**

## A catalog of external lenses

Those external frameworks are now catalogued rather than assumed. `catalog/` holds one entry per source *edition*: what it is, which institution issued it, whether it is still current, the conditions under which a project should investigate it, what it asks about, which opinionated pack leans on it and why that source rather than a neighbour, what we could not read, and who has to answer the parts we cannot.

Four things are kept apart on purpose, because collapsing them is how this kind of material usually goes wrong:

- an **opinionated pack** is a coherent professional way of reasoning, authored here;
- a **catalog source** is what somebody else published, at a stated version;
- an **assurance profile** will later use selected entries to challenge a concrete model;
- **literature** explains, motivates, criticises or historically grounds a way of thinking.

No entry says a source applies to anybody. Applicability is recorded as conditions with a verdict and a reason that names the source's own trigger, and every entry carries at least one question that belongs to a named specialist. Our reading of a source is marked as ours, and the validator enforces the crude half of that separation: the word `shall` may appear only where a source is being quoted or paraphrased.

The catalog is designed to be large and read in small pieces. An agent loads the router, then at most three entries.

```bash
npm run route -- eu-eea employer controller personal-data-processing special-category-data
```

It also records something the packs discovered and the catalog must not tidy away: established disciplines use the same word for different questions. `authority`, `evidence`, `verification`, `validation`, `finding`, `control`, `risk`, `assurance` and a dozen more collide across traditions. The collisions are catalogued as information, and none of them is resolved into a house definition.

## A substantial worked corpus

`semantic-core` is not developed only against toy examples.

Open Situation Room provides a substantial executable corpus spanning multiple domains and scenarios. It is used to challenge candidate abstractions, record semantic precedents, expose negative space, and distinguish concepts that are broadly evidenced from concepts that merely look general.

The corpus currently makes an important weakness visible: many apparently reusable semantic shapes still rest on one corpus, one world builder, or on stories written to exercise them. They are precedents, not universal truths. An independent adversarial review of the first extraction found it had generalised the corpus's own standpoint (a first-person organisation, not the system of record, fed by timestamped systems) into rules; the reconciliation that followed made the core smaller and recorded the standpoint as a choice a fork must make for itself.

The corpus itself distinguishes concepts justified for an empty bootstrap from concepts that have merely earned a place in the reusable library and concepts that remain application-specific.

Situation Room is evidence, not a template. A new model should not acquire Situation Room concepts simply because they already exist.

## Built for coding agents

This repository is intended to be worked on with coding agents.

The project contains agent guidance and progressively loaded skills that encode the modeling method, common failure modes, and worked precedents. The intention is not to tell an agent every step to perform. It is to give it enough durable reasoning context to know what to do when the obvious next step runs out.

The repository itself remains provider-neutral. Use Claude Code, Codex, OpenCode, Cursor, Antigravity, or another capable coding agent.

The skills are portable and confidential by construction. They travel inside the pinned tree, work from it plus the evidence in the workspace where they are invoked, and never carry or reveal the systems they were used on. What a real run teaches travels back as a neutral scenario and an open question.

The agent is not the authority. It is the primary builder.

Humans provide intent, requirements, evidence, criticism, corrections and acceptance. Agents turn those inputs into semantic models, scenarios, tests, machinery, perspectives and documentation.

That distinction is intentional.

## Understanding what already exists

Most software an engineer is asked about already exists, with incomplete documentation, rules that live only in code, tests that know things the manual does not, and an architecture nobody holds entirely in their head. `semantic-core` can run in reverse over such a system: documentation, source, tests and schemas become evidence; an agent proposes what the system means as propositions; machinery derives how well each stands (demonstrated by a test, asserted by a document, inferred from code alone, suspected from a name, contradicted) and keeps the contradictions visible.

That working model is never a specification. It is enough evidence-backed understanding to make the next engineering decision better, and it is built on demand: a change to approval does not require inventory to be reconstructed first.

Given a proposed change, the same machinery derives what meaning changes, walks the recorded relationships to a candidate blast surface with the weakest edge on every path, writes the brief a deeper repository agent should try to falsify, and, once the investigation reports back, grounds a work decomposition and a rough ranged estimate with its assumptions and scenarios beside the arithmetic. The result is an internal reconnaissance artefact: hypothesis-rich, cheap, explicit about what it does not know, and traceable from every number back to the request. Stages purchase confidence progressively: reconnaissance, then deep repository analysis, then a person's estimate or quotation.

The same model renders a product page for an area and a low-fidelity sketch of the screens it knows there: what each shows, offers and requires, with its standing beside every label and every absence in words. Existing screens are read the other way round as evidence: what a component renders, offers and guards bears on the model, and never becomes a rule by itself.

One reconstruction yields three projections. The generated pages and portal answer why we believe something. An authored functional draft tells the most likely story in product language. A list of current implementation differences says where today's code departs from that story. The draft is checked against the model's identifiers and standings before it is handed over; corrections go into the model, and the documentation is regenerated rather than maintained.

A reconstruction can go one step further. An optional skill, `.agents/skills/repository-method/`, describes how a documentation-driven repository operates with people and coding agents: which documents exist, what authority each has, how decisions, questions, observations, plans and reviews are recorded, and how derived copies stay honest. Given a reviewed working model, it lays out the records the repository would hold if it had been run that way from the start: a specification whose every sentence speaks in the voice its standing licenses, a decision register with one row per recorded acceptance, open questions with who could settle them, the differences as the first review's findings, and a backlog with nothing marked done. It stamps each as reconstructed and refuses to invent the rest.

The skill is `.agents/skills/reconnaissance/`; the machinery is `src/reconnaissance/`; `docs/reconnaissance/example/` is a complete worked case with the generated briefs, page and sketch.

It has been tried once against an unrelated system, with and without semantic-core, adjudicated by a third agent that did not know which analysis was which. The two tied, and the reviewer preferred the one produced without it. The method described what had to change better and read the source worse; both missed the same enforcement gap, and the semantic-core plan named an authority and then stored it somewhere the constrained party could write. `docs/reconnaissance-trial-medusa-2026-09-13.md` records it.

Since then it has been used to document real systems that cannot be named here, and each run came back with findings about the method: a declaration recorded as enforcement when nothing reached it, a negative claim resting on a search by one naming convention, a hedge written where an hour of reading would have settled the question, a consequence the model itself refuted, drafts that passed every check and still contradicted each other. Each travelled back as a neutral scenario and an open question, `corpus/open-questions.md` from Q21 onward, and each changed the skill, the machinery or both. That loop, not the trial, is the evidence the method is worth anything.

### Which observation would change the answer?

A student cancels a place in a full class. Can we advertise it? The [worked example](.agents/skills/reconnaissance/examples/choosing-an-observation.md) follows two plausible rules through a case that separates them, a case that defeats both and a repair that quietly breaks an earlier answer.

Our sister project [semantic-cdc](https://github.com/mihafreenode/semantic-cdc) studies how to recover business events from database changes. Four lessons from its controlled experiments inform the example.

| What to ask | What happened in the lab |
| --- | --- |
| Did the recorded action match the instruction? | A diagnostic replay faithfully showed a [€213 reversal when the task specified €528](https://github.com/mihafreenode/semantic-cdc/blob/a5ff8b1ed732dcb1613d602671ca7f1ced8110c9/research/reports/08.md#two-binding-failures-in-the-best-looking-run). Both paths end with zero due. The [follow-up with two equal payments](https://github.com/mihafreenode/semantic-cdc/blob/a5ff8b1ed732dcb1613d602671ca7f1ced8110c9/research/reports/09.md#what-passed) checked which payment link disappeared and which survived. |
| Which question did the evidence settle? | [One read cut 128 possible policies to 16](https://github.com/mihafreenode/semantic-cdc/blob/a5ff8b1ed732dcb1613d602671ca7f1ced8110c9/research/reports/13.md#acquisition) and answered none of seven questions. Under the supplied model, one carefully chosen quote per company answered all seven in both trials. |
| What could every candidate miss? | [Six four-cent lines](https://github.com/mihafreenode/semantic-cdc/blob/a5ff8b1ed732dcb1613d602671ca7f1ced8110c9/research/reports/14.md#pricing-results) yielded zero tax. A single 20% tax predicted six cents when rounded per line and five when rounded on the total. Two 10% components rounded separately on each line explained the zero. |
| What did replay establish? | [Fixing quote 12 broke quote 10](https://github.com/mihafreenode/semantic-cdc/blob/a5ff8b1ed732dcb1613d602671ca7f1ced8110c9/research/reports/16.md#replay-falsification-and-stopping). Replay caught the regression. All four final pricing strategies matched their earlier observations, and each missed at least one of five unseen quotes. |

The example works offline. For more from the same research programme, see [when to stop investigating](https://github.com/mihafreenode/semantic-cdc/blob/a5ff8b1ed732dcb1613d602671ca7f1ced8110c9/research/phase15-guidance.md#a-practical-stopping-rule).

## Start with what you have

You do not need a formal specification.

Start with a description of the system you want to understand. Or add workshop notes, transcripts, spreadsheets, customer emails, screenshots, existing documentation, API descriptions, or code.

These inputs are evidence, not automatically truth.

A useful first prompt can be very ordinary:

> We are replacing the internal system of a small equipment repair company. Customers bring devices for repair. Some repairs are covered by warranty, some require customer approval, spare parts can delay work, and customers call asking for status. Help me model this system.

Or the system already exists, and the first prompt points at it:

> Document how order approval works in this application, for people who will not read the code. Tell me what the tests prove, what only the code does, and what nobody has decided.

The repository should teach the agent the rest.

Before creating an empty model, the agent will establish the project's language policy. The language used to work together, the canonical language of the semantic model, and the language or languages of generated perspectives do not have to be the same.

From there, let the model grow through concrete scenarios rather than trying to specify everything upfront.

## Fork me

The most useful test of `semantic-core` is not another example designed by its authors. It is an unrelated system.

Fork the repository. Open it with your preferred coding agent. Give it a domain and whatever evidence you already have. Let it build an initial model. Then challenge it.

Ask where information comes from. Give it contradictory evidence. Change a rule. Ask what remains unknown. Ask it to construct an awkward scenario. Show the generated screens to a user. Show the relational perspective to a database developer. Ask someone familiar with the domain what looks wrong.

If the core abstractions do not survive your domain, that is useful evidence too.

Forking is the low-ceremony mode, and it is the right one for experiments, prototypes, agent evaluations and anything that may be thrown away. Divergence is expected. Change the concepts, weaken a rule, delete what does not fit. Nothing here asks an experiment to preserve a clean upstream boundary.

## Pin a release when the project is worth maintaining

A fork is cheap because `semantic-core` is part of the experiment. When you are building something *with* it instead, the arrangement should say so.

> **Fork for experiments. Pin a release for maintained projects.**

A maintained project has its own repository, and the released `semantic-core` tree sits inside it as a directory:

```text
situation-room/                  # the maintained project: owns everything here
  AGENTS.md                      # says what this project means, and routes into the pin
  semantic-core.pin.md           # upstream, tag, resolved commit, date
  model/                         # this project's semantic model
  src/
  tests/

  semantic-core/                 # the pinned release, exactly as tagged; read, never written
```

The tree is the explanation. `semantic-core` is below the project root, physically present and directly traversable: nothing is installed, resolved from a registry, or assumed to be checked out somewhere else. The model is above it, owned by the repository that contains the pin, never inside it and never in a repository of its own that points at `semantic-core` remotely. An agent works across the whole thing locally, reading and running what is in the pin and writing only what belongs to the project.

Copying the exact contents of a released tag into that directory is the baseline and works everywhere; a transparent link to the same exact tree is an equivalent representation of the same pin, not a different dependency model. The pin record sits beside the directory rather than inside it, so that `semantic-core/` is the tag's tree exactly, with no exceptions to remember when verifying or replacing it.

The pin has two guards, and they are the arrangement rather than advice: the directory is made read-only, and the pin's own script (`node semantic-core/tools/check-pin.mjs`) hashes the tree it sits in and compares it with the record beside it, so a file written into the pin is noticed the same day rather than at the next upgrade. Updating is then an engineering change rather than a background sync: select a newer tag, lift the guard, replace the directory whole, record the new hash, restore the guard, read what the semantics actually did between the two, regenerate what the project derives from the pin, run the project's own evidence, and accept the new pin deliberately.

The agent skills belong to the release too. A fork has them where they always were; a maintained project points its own `AGENTS.md` at `semantic-core/.agents/skills/` and keeps no copy, so the method an agent follows is always the one in the pin. Nothing is installed or generated for either mode.

There is no tooling for either mode, and no migration framework between them. A capable coding agent is expected to graduate a successful experimental fork into a maintained project by separating what is project-specific from what is upstream, restoring a clean pinned snapshot, and keeping the executable evidence the experiment produced. `docs/adoption.md` has the mechanics.

That transition has been run once, in September 2026, with a different vendor's agent working from nothing but the pin: it derived the project's structure and ownership boundary, authored the project's own guidance, planned and completed the import, and left the pin unmodified. It also showed where a maintained project drifts back toward a fork without touching the snapshot at all. `docs/adoption.md` records what held and what was challenged.

## Machinery keeps us honest

This project contains machinery because prose alone is too easy to agree with.

Scenarios should execute. Invariants should fail when violated. SQL should run. Generated artifacts should be reproducible. Derived evidence should come from the executable model rather than being manually synchronized with it.

The Situation Room corpus follows this principle: counts, coverage and capability fit are derived from the running lab, while patterns, invariants and deliberate negative space remain explicit authored assertions.

The machinery does not prove that the model is correct.

It gives the model more opportunities to be wrong.

## AI-generated is not unexamined

Everything in this project is intentionally built through AI coding agents.

That does not make generated output authoritative. It makes generation cheap enough that we can afford more scenarios, more tests, more perspectives, more cross-checking, more documentation, and more systematic regeneration than we would realistically maintain by hand.

Consistency does not guarantee correctness either. A wrong rule can be applied very consistently. But consistent assumptions are easier to expose, test, challenge and correct than dozens of slowly diverging hand-maintained representations.

The executable model remains the authority over its generated documentation. The Situation Room corpus states this explicitly: where its generated inventory and the running lab disagree, the lab wins.

That is the engineering bargain.

## Where this is going

The immediate goal is intentionally modest: make semantic modeling useful enough that humans and coding agents can explore a proposed system together before production architecture takes over.

The machinery can grow. New perspectives can be added. Reusable semantic packs can earn their place through additional corpora. Agent skills can improve as new failure modes are discovered, tested and turned into reusable guidance or deterministic validation.

What should not grow casually is the semantic core itself.

`semantic-core` should earn its abstractions through use.

---

**Model the meaning once. See it from every angle.**

Fork it. Give an agent something real. See what it thinks you meant.
