---
id: situation-room
title: Open Situation Room (ecosystem-lab)
location: the source repository, directory ecosystem-lab/ (untracked worktree files at extraction time, 2026-09-12)
domains: [manufacturing, logistics, contracts, crm, integration, attention]
scenarios:
  - agent-cannot-finish
  - agents-disagree
  - approval-outside-mandate
  - day-in-the-world
  - erp-replaced
  - external-signature
  - failed-delivery
  - failed-delivery-after-purge
  - handed-over-not-picked-up
  - machine-failure
  - machine-reverse-impact
  - order-change-refused
  - order-on-plan
  - route-on-plan
  - route-with-one-failure
  - signature-lifecycle
  - snoozed-then-worse
  - supplier-eta-corrected
families:
  - signature: external-signature, signature-lifecycle
  - delivery: failed-delivery, failed-delivery-after-purge
  - machine: machine-failure
  - approval: approval-outside-mandate
  - order: order-on-plan
  - composite: day-in-the-world
  - route: route-on-plan, route-with-one-failure
  - agent: agent-cannot-finish, agents-disagree
  - attention: snoozed-then-worse, handed-over-not-picked-up
  - integration: order-change-refused, supplier-eta-corrected
  - dependency: machine-reverse-impact
  - identity: erp-replaced
designed:
  - external-signature
  - signature-lifecycle
  - failed-delivery
  - failed-delivery-after-purge
  - machine-failure
  - day-in-the-world
---

# Open Situation Room

A deterministic, executable operational world whose single job is to hold the gap between **what was expected** and **what is claimed to have happened**, preserving for every claim who asserted it and what that licenses you to conclude. It renders that gap identically to humans, tests, simulators and agents.

At extraction time it held 18 registered scenarios, 888 test cases, a SQLite reference persistence, a text renderer and CLI, and a generated UX share pack (Atlas). Its own guide is `ecosystem-lab/AGENTS.md`; its design basis is `docs/design/operational-ecosystem/conceptual-reconstruction.md` and the Situation Room concept board under `ecosystem-lab/docs/design/situation-room/`.

Situation Room remains authoritative for its own executable world. This record describes it; it does not redefine it.

## Commands, in the source repository

```
cd ecosystem-lab
npm install
npm run check                      # typecheck + 888 tests
npm run lab -- scenario failed-delivery
npm run lab -- why machine-failure ORDER-42
npm run lab -- known-at day-in-the-world 2026-09-10T10:50:00Z
npm run atlas                      # writes the UX share pack to ux/
```

## Scenarios

| id | title | what it is about |
| --- | --- | --- |
| `external-signature` | A contract change goes out for signature and the signer is late | expectation, waiting on another party, extracted references, disclosure |
| `signature-lifecycle` | One overdue signature, evaluated three times | concern lifecycle, silence, evaluation vs observation |
| `failed-delivery` | A delivery fails, and the customer disagrees | claim vs record of claim, evidence relation, disagreement, options, decision gap |
| `failed-delivery-after-purge` | The same delivery, months later, with raw telemetry purged | absences, derived facts outliving raw sources |
| `machine-failure` | A machine stops and a customer commitment comes under threat | observation vs claim vs diagnosis, forecast resting on a stated return, R1 |
| `order-on-plan` | An order that needs nobody | silence: four evaluations, zero observations |
| `route-on-plan` | A route that needs nobody | no derived status word; four stops, four silences |
| `route-with-one-failure` | A stop fails and the route carries on | a fact and a concern kept apart, unowned commitment renders as NOBODY |
| `approval-outside-mandate` | An approval granted beyond the decider's mandate | decision, validity and effect as three sentences |
| `order-change-refused` | A decision nobody could fault, and a change that never happened | we requested it is never they changed it; capability REQUIRED |
| `supplier-eta-corrected` | Expedited on a report the supplier later withdrew | correction never overwrites; only the author corrects |
| `agent-cannot-finish` | A watch that could not find out, and said so | INCOMPLETE vs PASS; not claimed vs unavailable |
| `agents-disagree` | Two watches, one world, opposite conclusions | interpretations are not evidence; disagreement stays visible |
| `snoozed-then-worse` | Put aside until after the run, and it got worse first | deferral suppresses repetition, not material change |
| `handed-over-not-picked-up` | Handed over at 10:35, taken on at 14:02 | responsibility transfers on acceptance; append-only accountability |
| `machine-reverse-impact` | CNC-04 stopped. What does that reach, and how do we know? | dependency as explanation; multi-hop is derivation; incomplete is not "no impact" |
| `erp-replaced` | The ERP was replaced. What was this order called in 2026? | system is a role; bindings are recorded facts; no current binding |
| `day-in-the-world` | One day: a machine, a delivery and a contract, all at once | briefing composition; omission may not close over; communication obligation |

## Families and designed scenarios

The frontmatter groups scenarios by the world builder that produces them (`ecosystem-lab/src/world/scenarios.ts` and its neighbours): `signatureWorld` serves both signature scenarios, `deliveryWorld` serves both delivery scenarios with two flags, `machineWorld` composes `orderWorld`, and `day-in-the-world` composes the signature, delivery, machine and approval worlds. Two readings of one world are one family.

The `designed` list names the scenarios that section F of the design record ("Three vertical stories", written "so the abstractions can be compared") authored to exercise the kernel: F.1 (signature), F.2 (delivery), F.3 (machine), and the day that composes them. Those stories cannot also be independent witnesses for the concepts they were written around. The remaining scenarios arrived in later waves as adversarial or feature-driven stories.

## What this corpus is, and is not

It is an executable precedent corpus for one worldview: an operational shared layer between business systems that owns expectations, attribution, attention, decisions and accountability, and refuses to become a second system of record for anybody else's object. That worldview is coherent and opinionated. Many of its concepts are reusable; that does not make them universal. It also stores the status words of the lifecycles it *does* own (`CASE_STATES`, `ROUTE_STATES`, `MACHINE_STATES`, `CONCERN_LIFECYCLES`): what it refuses is a derived summary stored as data, not a status word as such.

It is not a template. An agent should identify the principle a scenario demonstrates, separate it from Situation Room's terminology (Situation, Concern, Atlas), and apply it to a new model only when that model independently requires it. It is written from inside a first-person organisation with a boundary; see `corpus/negative-space.md`, "Assumptions the corpora share".
