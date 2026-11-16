---
name: semantic-modeling
description: Use when creating, extending, challenging or reviewing a semantic model in a semantic-core project: starting a model from evidence, reconciling conflicting or missing evidence, deciding what to ask and whom, classifying a concept as core, library, pack or domain, designing scenarios, choosing or building a perspective, or when a generated perspective exposes a gap in the model.
---

# Semantic modeling

This skill is loaded progressively. Read this file, then `core.md`, then only the example that matches the problem in front of you. Do not load the whole `examples/` directory, and do not load the source corpora (Open Situation Room, ledger-lab) when one focused precedent in `corpus/precedents/` is sufficient.

## When this applies

- The task creates or changes a semantic model: concepts, values, relationships, rules, actions, events, states, provenance, authority, expectations, scenarios.
- The task turns evidence (notes, transcripts, spreadsheets, emails, screenshots, documentation, code) into a model or into questions.
- The task builds, chooses or reviews a perspective (a database, API, wireframe, diagram, document or code projection of the model).
- The task classifies a concept as CORE, EARNED LIBRARY, OPINIONATED PACK, DOMAIN, MACHINERY, CORPUS or UNCLEAR.

It does not apply to ordinary engineering on the machinery (build tooling, site generator) except where that machinery encodes a semantic rule.

## Load order

1. `core.md`: the principles that influence almost every semantic-modeling task. Always.
2. One example from `examples/`, chosen by the table below. At most two.
3. One precedent from `corpus/precedents/` when the example points at one, or when `corpus/INDEX.md` shows a shape like yours. Read the precedent, not the source project, and read its **Known limitations** section before its Shape: that is where the counterexamples, the withheld witnesses and the assumptions it rests on are recorded. A precedent whose limitation names your domain does not apply to it.
4. A template from `templates/` when you are about to record a language policy, an open question, or a new precedent.

## Which example

| the problem in front of you | load |
| --- | --- |
| an uninitialised project, or a first description of a system | `examples/starting-a-model.md` |
| two pieces of evidence disagree | `examples/conflicting-evidence.md` |
| the evidence does not say | `examples/missing-information.md` |
| you are about to guess, or about to ask the user | `examples/deciding-when-to-ask.md` |
| the answer belongs to a customer, vendor, lawyer, engineer, product owner or system | `examples/authority-and-question-routing.md` |
| a value, link or classification is about to be stored bare | `examples/preserving-provenance.md` |
| two things look the same and you want one type | `examples/premature-abstraction.md` |
| deciding whether a concept is core, library, pack or domain | `examples/classifying-concepts.md` |
| a distinction sounds important and nothing depends on it | `examples/making-distinctions-observable.md` |
| writing or reviewing a scenario | `examples/scenario-design.md` |
| choosing which perspective to generate, or building a new one | `examples/choosing-a-perspective.md` |
| a sketch of screens is to be generated or hand-built, or alternative organisations of a screen are to be explored | `examples/wireframe-perspective.md` |
| a generated screen, schema or contract wants something the model cannot say | `examples/perspective-exposes-a-gap.md` |
| you are about to borrow a rule from the corpus that says "ours", "theirs", "status", "disputed" or "never" | `examples/precedent-epistemology.md` |
| the system already exists and the evidence is its own code, tests and documentation, or a change to it must be analysed and roughly sized | `.agents/skills/reconnaissance/SKILL.md` (a separate skill; `core.md` still binds) |

## Three rules that override everything else in this skill

**Situation Room is evidence, not a template.** Identify the principle a precedent demonstrates, separate it from Situation Room terminology (Situation, Concern, Atlas, the five origins by name), and apply it to a new model only when that model independently requires it. A new model should not acquire a concept because a precedent has one.

**The corpus has a standpoint, and your model may not share it.** Both source corpora are written from inside a first-person organisation that is not the system of record for the objects it summarises, fed by systems that emit precise instants. Several precedents are unsayable outside that standpoint rather than false. `corpus/negative-space.md`, "Assumptions the corpora share", lists them; decide which your model shares before borrowing.

**Prefer the smallest relevant reference.** One precedent over the index; the index over the extraction record; the extraction record over the source corpus. Load the source corpus only to check a precedent against its executable scenario. Where a precedent and its executable scenario disagree, the scenario wins and the disagreement is a finding.
