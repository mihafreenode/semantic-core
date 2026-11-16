# Precedent

Use when an executable scenario forces a distinction that no existing precedent in `corpus/precedents/` records. Write the scenario's sentence first. Register the scenario in a `corpus/sources/*.md` file before citing it. Run `npm run corpus` after saving; the validator refuses a precedent missing any section or citing an unregistered scenario.

In a project that pins a released snapshot, the precedent is the project's and belongs in the repository that contains the pin, wherever that project's `AGENTS.md` says its precedents live; the pin's `corpus/` records what the source corpora witnessed and is read, never written. See `docs/adoption.md`.

```markdown
---
id: <kebab-case, equal to the filename>
title: <the shape in one sentence, free of source-project terminology>
shape: concept | rule | distinction | pattern | mechanism
classification: CORE | EARNED_LIBRARY | OPINIONATED_PACK | DOMAIN | MACHINERY | CORPUS | UNCLEAR
confidence: high | medium | low
witnesses:
  - <corpus-id>/<scenario-id>
related:
  - <precedent-id>
sources:
  - <path or section in the source corpus>
---

## Shape

<the semantic shape in a few lines>

## Meaning

<what it says, concisely>

## Witnesses

- `<corpus>/<scenario>`: <the sentence that becomes false or unsayable without it>

## Observable consequence

<where the difference can be seen: a failing scenario, a refusing factory, a different rendering>

## Invariants

- <stated so a test could fail>

## Deliberate negative space

- <what was refused, and what would force it>

## Evidence concentration

<how many unrelated corpora and domains, in words; the numbers are derived>

## Known limitations

<where it is weak, contradicted or untested>

## Classification

<the working category, the confidence, and the challenge against at least two different contexts where possible; prefer UNCLEAR over forcing>

## Sources

- <where to read the original reasoning>
```

A witness is a scenario that would become dishonest without the concept, not one that merely uses a type. If the new precedent may be a manifestation of an existing one, record the question in `corpus/open-questions.md` and keep both.
