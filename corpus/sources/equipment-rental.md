---
id: equipment-rental
title: equipment-rental (this repository's synthetic forward witness)
location: examples/equipment-rental/ in this repository, run by src/scenario
domains: [equipment-rental, reservations, damage-reports, decisions]
scenarios:
  - late-return
  - replacement-decided
families:
  - monday-morning: late-return, replacement-decided
designed:
  - late-return
  - replacement-decided
---

# equipment-rental

A synthetic domain written by this repository's own authors to run the founding loop forward: a narrative becomes executable steps, a screen has to earn every label from the run, and what it cannot earn is registered as a gap. A customer reserves a concrete mixer for Monday morning; the previous renter returns it late; an employee records damage; the next reservation can no longer start on time; in one story somebody decides on a replacement and in the other nobody does.

It is public and neutral by construction: nothing in it comes from any system this repository has been pointed at.

## Scenarios

| id | title | what it is about |
| --- | --- | --- |
| `late-return` | a late return and a damaged mixer, no decision recorded | a return time is NOT_YET before the return and RESOLVED after; an employee's report and a technician's confirmation are two recorded assertions and the first is never upgraded into the second; a photograph is evidence that a photograph exists; the expected delay is a FORECAST that explains itself; a screen claiming to know who approved a replacement and why finds the labels MISSING |
| `replacement-decided` | the same morning with a replacement decided | a decision records who, what, from which options, seeing which records, and the reason given; the same screen resolves every decision label; the start becomes a FORECAST on the replacement |

## How to weigh this corpus

As weakly as the method allows, and deliberately so. Both scenarios are one family (one author, one morning, the second story extends the first), and both were designed to exercise the concepts they exercise: FORECAST and R1 across the conjectural tier, the decision shape, and the four availabilities with the fixture-versus-modelling gap. A witness designed to exercise a concept is not independent evidence for it (`core.md`, principle 7); the validator counts these citations as designed, and the derived counts show it. What this corpus adds is not generality but a second *domain* in which each shape could be said without strain, and an executable place where a forward change to the kernel or the library has to survive a story before it lands.

A shape this corpus *could not* say would be the strong evidence. None was found in two stories; that is a statement about two stories.
