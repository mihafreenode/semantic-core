---
name: architecture
description: "Use when an agent designs, reviews or changes the architecture of a system: choosing how state is stored, derived, verified, exchanged, recovered, migrated and tested, whether the system is being built forward from a semantic model or an existing one is being changed. Holds cross-cutting design concerns that apply to any system regardless of domain; the first is design for incrementality, which asks of every operation over growing state whether its cost follows the change or the accumulated history."
---

# Architecture

A semantic model says what a system means. It does not say how the system stays affordable, checkable and recoverable as it runs for years. This skill holds design concerns that cut across every domain and that an agent is expected to raise without being asked.

It is not an architecture textbook. A concern earns a place here when it is a question a capable agent tends not to ask unprompted, and when asking it changes the first design. Each concern opens with that question.

One concern is written so far: **incrementality** (`incrementality.md`): *what happens after an operation succeeds ten million times?* Other concerns are candidates only, recorded in `docs/architecture-skill-direction-2026-12-28.md`; nothing in this skill should be read as covering them.

Read this file, then only the guidance that matches the decision in front of you.

## When this applies

- An architecture is being proposed: components, stores, derived views, indexes, caches, pipelines, protocols between participants, jobs.
- An operation is being designed or reviewed that reads, checks, writes, exchanges, restores, converts or tests state that grows while the system is in use.
- A change to an existing system is being analysed and the question is what it costs to keep doing as the data ages.
- A design is being reviewed and somebody has to say which of its costs will be discovered only in the third year.

It does not apply to deciding what the system means (`.agents/skills/semantic-modeling/`), or to understanding a system that already exists (`.agents/skills/reconnaissance/`), though both feed it: the model names what is derived from what, and a reconnaissance shows what an existing system actually does on its routine paths.

## Load order

1. This file.
2. `incrementality.md` whenever state grows and anything is computed, verified, persisted, synchronised, recovered, migrated or tested over it. In practice: almost always.
3. [Testing an intermittent failure](intermittent-failure.md) when designing how to observe and reproduce a lifecycle transition. An optional testability question, still a candidate.
4. [Which booking changed?](../reconnaissance/examples/choosing-an-observation.md#which-booking-changed) When designing records for a consequential action, could a reviewer compare the authorised target with the actual change and detect even a temporary change to its neighbour? An optional design question, still a candidate.

## Three rules that override everything else in this skill

**A concern is raised at design time or paid for at retrofit time.** The questions here are cheap before the first line is written and expensive after the data exists. Raise them in the first architecture, and record the answer even when the answer is "not now".

**Preserve the option; do not build the mechanism.** A concern here asks a design to keep a door open (a stable identity, a declared dependency, a deterministic rule, a version), not to build what nothing yet needs. A first implementation that does the simple thing is fine. A first implementation that makes the better thing impossible without redesign is the failure.

**A departure is recorded with its reason, where the next reader will find it.** Every concern here has legitimate exceptions. An exception that is stated, bounded and visible is a design decision. One that is silent is a defect waiting for enough data.

## Portability

This skill carries design questions, not a history. Its examples are generic and synthetic; no system it was distilled from is named. A finding from a real design travels back as a neutral scenario and an open question, as for every other skill here.
