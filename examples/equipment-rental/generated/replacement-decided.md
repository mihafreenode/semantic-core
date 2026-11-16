# A late return, a damaged mixer, and a replacement decided

*Scenario replacement-decided, run against the equipment-rental model*

> Generated from running the scenario against the executable model. Every value shown carries what it licenses: a fact recorded because it happened or somebody with standing said so, a derived fact computed from records, a forecast that may be wrong without anything being broken. A label the model cannot answer is shown as not yet (a later moment answers it), missing (nothing in this run ever says it) or withheld (kept from this viewer, and not enforced by the model). Not a specification.

## The story

The same Monday morning. After the technician confirms the failure, Sarah decides to put the customer on mixer B rather than wait or cancel, because it avoids the customer's delay, and says so.

## 2026-02-27T09:00:00.000Z: On Friday a customer reserves concrete mixer A for Monday at eight.

Recorded:

- ReservationMade (HUMAN_ACTIVITY) by Employee Jan about Reservation RES-1, occurred 2026-02-27T09:00:00.000Z

### Reservation desk as seen by employee

- reservation.promisedStart: 2026-03-02T07:00:00.000Z for Novak Building on Concrete mixer A [AUTHORITATIVE_FACT]
- reservation.status: reserved on the original equipment [AUTHORITATIVE_FACT]
- equipment.returnedAt: NOT_YET; the model can say this; it is first known at 2026-03-02T06:45:00.000Z
- equipment.condition: NOT_YET; the model can say this; it is first known at 2026-03-02T06:50:00.000Z
- equipment.photograph: NOT_YET; the model can say this; it is first known at 2026-03-02T06:50:00.000Z
- reservation.expectedDelay: NOT_YET; the model can say this; it is first known at 2026-03-02T06:45:00.000Z
- reservation.startsOnTime: NOT_YET; the model can say this; it is first known at 2026-03-02T06:45:00.000Z
- decision.replacement.by: NOT_YET; the model can say this; it is first known at 2026-03-02T07:15:00.000Z
- decision.replacement.reason: NOT_YET; the model can say this; it is first known at 2026-03-02T07:15:00.000Z
- decision.replacement.options: NOT_YET; the model can say this; it is first known at 2026-03-02T07:15:00.000Z
- customer.telephone: MISSING; nothing in the model ever says this (MISSING_DOMAIN_FACT)

## 2026-03-02T06:45:00.000Z: On Monday at a quarter to eight the previous renter returns mixer A, due back Sunday evening.

Recorded:

- EquipmentReturned (HUMAN_ACTIVITY) by Employee Jan about Equipment MIXER-A, occurred 2026-03-02T06:45:00.000Z

### Reservation desk as seen by employee

- reservation.promisedStart: 2026-03-02T07:00:00.000Z for Novak Building on Concrete mixer A [AUTHORITATIVE_FACT]
- reservation.status: reserved on the original equipment [AUTHORITATIVE_FACT]
- equipment.returnedAt: Concrete mixer A returned at 2026-03-02T06:45:00.000Z, late (due back 2026-03-01T17:00:00.000Z) [AUTHORITATIVE_FACT]
- equipment.condition: NOT_YET; the model can say this; it is first known at 2026-03-02T06:50:00.000Z
- equipment.photograph: NOT_YET; the model can say this; it is first known at 2026-03-02T06:50:00.000Z
- reservation.expectedDelay: 45 minutes [FORECAST]
  because ready 45 minutes after the promised start (returned at: 2026-03-02T06:45:00.000Z; turnaround: 60 minutes, an estimate; promised start: 2026-03-02T07:00:00.000Z)
- reservation.startsOnTime: no, expected 45 minutes late [FORECAST]
  because ready 45 minutes after the promised start
- decision.replacement.by: NOT_YET; the model can say this; it is first known at 2026-03-02T07:15:00.000Z
- decision.replacement.reason: NOT_YET; the model can say this; it is first known at 2026-03-02T07:15:00.000Z
- decision.replacement.options: NOT_YET; the model can say this; it is first known at 2026-03-02T07:15:00.000Z
- customer.telephone: MISSING; nothing in the model ever says this (MISSING_DOMAIN_FACT)

## 2026-03-02T06:50:00.000Z: Jan hears the motor and records that it sounds damaged, and photographs the drum.

Recorded:

- DamageReported (HUMAN_ACTIVITY) by Employee Jan about Equipment MIXER-A, occurred 2026-03-02T06:50:00.000Z
- PhotographTaken (INDEPENDENT_OBSERVATION) about Equipment MIXER-A, occurred 2026-03-02T06:50:00.000Z

### Reservation desk as seen by employee

- reservation.promisedStart: 2026-03-02T07:00:00.000Z for Novak Building on Concrete mixer A [AUTHORITATIVE_FACT]
- reservation.status: reserved on the original equipment [AUTHORITATIVE_FACT]
- equipment.returnedAt: Concrete mixer A returned at 2026-03-02T06:45:00.000Z, late (due back 2026-03-01T17:00:00.000Z) [AUTHORITATIVE_FACT]
- equipment.condition: damage reported by employee Jan: "motor sounds damaged". A report, not a diagnosis. [AUTHORITATIVE_FACT]
- equipment.photograph: photograph IMG-0417 taken at 2026-03-02T06:50:00.000Z. Evidence that a photograph exists; not a diagnosis. [AUTHORITATIVE_FACT]
- reservation.expectedDelay: 45 minutes [FORECAST]
  because ready 45 minutes after the promised start (returned at: 2026-03-02T06:45:00.000Z; turnaround: 60 minutes, an estimate; promised start: 2026-03-02T07:00:00.000Z)
- reservation.startsOnTime: no, expected 45 minutes late [FORECAST]
  because ready 45 minutes after the promised start
- decision.replacement.by: NOT_YET; the model can say this; it is first known at 2026-03-02T07:15:00.000Z
- decision.replacement.reason: NOT_YET; the model can say this; it is first known at 2026-03-02T07:15:00.000Z
- decision.replacement.options: NOT_YET; the model can say this; it is first known at 2026-03-02T07:15:00.000Z
- customer.telephone: MISSING; nothing in the model ever says this (MISSING_DOMAIN_FACT)

## 2026-03-02T07:10:00.000Z: The technician confirms a motor failure.

Recorded:

- DamageConfirmed (HUMAN_ACTIVITY) by Technician Petra about Equipment MIXER-A, occurred 2026-03-02T07:10:00.000Z

### Reservation desk as seen by employee

- reservation.promisedStart: 2026-03-02T07:00:00.000Z for Novak Building on Concrete mixer A [AUTHORITATIVE_FACT]
- reservation.status: reserved on the original equipment [AUTHORITATIVE_FACT]
- equipment.returnedAt: Concrete mixer A returned at 2026-03-02T06:45:00.000Z, late (due back 2026-03-01T17:00:00.000Z) [AUTHORITATIVE_FACT]
- equipment.condition: motor failure: confirmed by technician Petra [AUTHORITATIVE_FACT]
- equipment.photograph: photograph IMG-0417 taken at 2026-03-02T06:50:00.000Z. Evidence that a photograph exists; not a diagnosis. [AUTHORITATIVE_FACT]
- reservation.expectedDelay: 45 minutes [FORECAST]
  because ready 45 minutes after the promised start (returned at: 2026-03-02T06:45:00.000Z; turnaround: 60 minutes, an estimate; promised start: 2026-03-02T07:00:00.000Z)
- reservation.startsOnTime: no, expected 45 minutes late [FORECAST]
  because ready 45 minutes after the promised start
- decision.replacement.by: NOT_YET; the model can say this; it is first known at 2026-03-02T07:15:00.000Z
- decision.replacement.reason: NOT_YET; the model can say this; it is first known at 2026-03-02T07:15:00.000Z
- decision.replacement.options: NOT_YET; the model can say this; it is first known at 2026-03-02T07:15:00.000Z
- customer.telephone: MISSING; nothing in the model ever says this (MISSING_DOMAIN_FACT)

## 2026-03-02T07:15:00.000Z: Sarah decides on mixer B as the replacement, from waiting, replacing or cancelling, because it avoids the customer's delay.

Recorded:

- ReplacementDecided (HUMAN_ACTIVITY) by Employee Sarah about Reservation RES-1, occurred 2026-03-02T07:15:00.000Z

### Reservation desk as seen by employee

- reservation.promisedStart: 2026-03-02T07:00:00.000Z for Novak Building on Concrete mixer B [AUTHORITATIVE_FACT]
- reservation.status: replaced: now on Concrete mixer B [AUTHORITATIVE_FACT]
- equipment.returnedAt: Concrete mixer A returned at 2026-03-02T06:45:00.000Z, late (due back 2026-03-01T17:00:00.000Z) [AUTHORITATIVE_FACT]
- equipment.condition: motor failure: confirmed by technician Petra [AUTHORITATIVE_FACT]
- equipment.photograph: photograph IMG-0417 taken at 2026-03-02T06:50:00.000Z. Evidence that a photograph exists; not a diagnosis. [AUTHORITATIVE_FACT]
- reservation.expectedDelay: MISSING; the model has a view for this and nothing in this run ever answers it
- reservation.startsOnTime: yes, on the replacement [FORECAST]
  because the replacement is assumed ready; nothing has been recorded against it
- decision.replacement.by: Sarah, at 2026-03-02T07:15:00.000Z [AUTHORITATIVE_FACT]
- decision.replacement.reason: it avoids the customer's delay [AUTHORITATIVE_FACT]
  because the reason as the decider gave it; a claim the moment it asserts anything about the world
- decision.replacement.options: chose MIXER-B from wait for repair, MIXER-B, cancel, seeing 5 recorded event(s) [AUTHORITATIVE_FACT]
- customer.telephone: MISSING; nothing in the model ever says this (MISSING_DOMAIN_FACT)

## What the model could not say by the end

- Reservation desk: reservation.expectedDelay is missing at the end of the story; the view never answered.
- Reservation desk: customer.telephone is missing at the end of the story; nothing in the model ever says it.

---

Generated by node tools/scenario.mjs from the executable model. Disposable: regenerate rather than edit. Where this story and the executable model disagree, the model wins; where the model and the domain disagree, the scenario that shows it is the finding.
