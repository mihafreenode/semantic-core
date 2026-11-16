# Record shapes

Copy the shape, keep the field names, adapt the ids to the project's own spaces. Each shape is the smallest that has survived use; add a field when a failure asks for it, and record why beside the field.

## Living-document header and foot

```markdown
# <Title>

| | |
| :--- | :--- |
| **Purpose** | one sentence |
| **Companion to** | the documents beside it, each with what it holds instead |
| **Scope** | what is in, what is out |
| **Status** | Living · Proposed · Approved: v<x.y.z> · Descriptive · Archive · Paused |
| **Date** | created (last updated: see the revisions table) |
```

…and at the foot:

```markdown
## Revisions
| Date | Change |
| :--- | :--- |
```

A reconstructed document adds the provenance block from `workflows/from-a-reconstruction.md` beneath the header.

## Work order

```markdown
### T-<epic>-<n>: <imperative title>
- **Layer:** <which architectural layer or layers>
- **Labels:** F<n>, wave-<n>, [cross-cutting] [blocked] [deferred]
- **Status:** Not started | In progress | Partially done | Done | Superseded
- **Evidence:** what in the code substantiates the status, `(verified)` or `(reported)`; `—` when Not started
- **Tracker:** <KEY-n> | *not yet created*

**Goal**: one sentence, the outcome this task produces.
**Context**: why it exists and what depends on it, one to three sentences.
**Steps**: numbered, concrete actions.
**Expected result**: testable acceptance criteria.
**Constraints**: the specific rules that must hold.
**Blocked by**: (only if blocked) the open decision that must resolve first.
**References**: research anchors, standards sections, served stories, the change analysis and estimator brief where one exists.
```

## Decision-register row

```markdown
| Decision | Description | Impact | Blocking | Owner | Target resolution | Priority | Current status |
|---|---|---|---|---|---|---|---|
| <name> | what is undecided, in one or two sentences | what stays provisional while open | epics / tasks | a role | "before wave 2 completes" | Critical / High / Medium / Low | Open · Open — narrowed · Decided — <one line> · **Ruled YYYY-MM-DD** — <one line>, see the section below |
```

The section beneath the table, once argued or ruled: the reasoning, the options rejected and why, what the ruling deliberately does not do, and any dated amendment beside the original.

## Open-questions row

```markdown
| Question | Owner | Status / notes |
| :--- | :--- | :--- |
| ~~**Closed question**~~ | — | **Answered YYYY-MM-DD:** the answer, and where it is recorded. |
| **Open question** | a role or person | what depends on it; the cheapest rule, proposed |
```

## Observation

```markdown
### O-<n> — <short title, a sentence about the screen or the behaviour>

*<date> · <who> · <screen or area> · `open`*

What you noticed. Why it matters, if it is not obvious.
```

Opens with **Derived — noticed by reading the rules, not on screen; the location is a prediction.** when it was worked out rather than seen.

## Review finding

```markdown
### F<n> — <one-line claim>
- **Severity:** Blocking | Needs argument | Note   (with "settled YYYY-MM-DD; now ordinary work" when it moves)
- **Classification:** Undocumented deviation | Documented deviation | Ungoverned | Conforms, worth recording
- **Documentation required:** the governing text, quoted, at the baseline
- **What was implemented:** the code, with file and line
- **Evidence:** how the reviewer knows: the command run, the count, the diff; for a negative claim, the query and the hit count
- **Decided YYYY-MM-DD:** the ruling and the deciding factor; empty until an owner decides
```

For a finding from a review of drafts against a source, the reconnaissance's finding fields (draft claim, independent reading, trace, where the derivation failed, required correction, confidence) sit between *What was implemented* and *Decided*.

## Changelog entry

```markdown
## `v0.3.0` — YYYY-MM-DD · <design system version> · <data snapshot date>

**Target:** the <date> review. <one line on the iteration>
**Reviewed <date>. Not approved — changes requested.** <what that obliges>
**One thing this version shipped was reversed in the meeting that reviewed it:** …

- <change> — *Affects implementation: yes*
- <change> — *Affects implementation: no*
```

## Meeting record

```markdown
# Review — YYYY-MM-DD
| Meeting | Date | Area | Version demonstrated | Present | Outcome | Comments | Papers |
## Why this file exists            (only when the board and changelog cannot hold it)
## Provenance, and how far to trust this
## What was demonstrated
## Decisions                       (one subsection each, with the reason; pointers to O-<n>)
## Raised and left open
```

## Ask and answer

```markdown
# ask-<topic>
| To | From (serving T-…) | Date | Responds to |
## What this is
## What we settled
## What our own tests have proved
## The one question only you can close
Waiting on the reply: yes / no.
```

```markdown
# answer-<topic>
| To | From | Answers | Date recorded |
## How far this can be trusted
## The answer, quoted
## Point by point
| Asked | Answered? (Yes · Expectation only · Not answered · Answered semantically) | Their reasoning (argument-from-purpose · evidence) |
## What we did about the gap
## Still open
```

## Plan status banner

```markdown
> ## STATUS — PAUSED / RETARGETED (YYYY-MM-DD)
> **This is not the current plan of record.** <one line on why>
> | Still valid | No longer reflects current direction |
> | :--- | :--- |
> | … | … |
```
