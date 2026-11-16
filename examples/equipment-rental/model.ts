/**
 * Equipment rental: a synthetic domain, the first forward witness.
 *
 * A customer reserves a concrete mixer for Monday morning. The previous
 * renter returns it late. An employee records some damage. The next
 * reservation can no longer start at the promised time. Somebody may decide
 * on a replacement, and may not.
 *
 * The domain exists to make four distinctions executable rather than only
 * documented, and every one of them is a kernel or library rule this
 * repository already carries:
 *
 *   - an employee saying the motor sounds damaged is a report; a technician
 *     confirming a motor failure is a confirmation. Both are recorded as
 *     facts that somebody said something (claim-vs-record-of-assertion); the
 *     condition view says which it has, and never upgrades the first into
 *     the second;
 *   - a photograph is evidence that a photograph exists, not a diagnosis;
 *   - a projected delay of forty-five minutes is a FORECAST, computed by a
 *     projector that explains itself; a value that rests on it cannot claim
 *     to be a DERIVED_FACT (R1, enforced by the library's projector);
 *   - a decision records who chose, what, from which options, when, seeing
 *     what, and the reason they gave; nothing infers one from a changed
 *     reservation (decision-judged-at-the-time). A screen that claims "Sarah
 *     approved the replacement because it would avoid the delay" earns each
 *     of those labels from a recorded decision or shows them missing.
 *
 * Public and neutral by construction: nothing here comes from any system
 * this repository has been pointed at. It is domain code and lives outside
 * `src/`; the machinery it runs on is `src/scenario`.
 */

import { defineEvent, createEvent } from "../../src/library/events.js";
import type { BusinessEvent } from "../../src/library/events.js";
import { defineProjector, term } from "../../src/library/projection.js";
import { provenance } from "../../src/kernel/provenance.js";
import { subjectRef } from "../../src/kernel/refs.js";
import type { SubjectRef } from "../../src/kernel/refs.js";
import { addDuration, between, instant, minutes } from "../../src/kernel/time.js";
import type { Instant } from "../../src/kernel/time.js";
import type { Answer, Domain, World } from "../../src/scenario/world.js";

// -- state ----------------------------------------------------------------------

export interface Reservation {
  readonly id: string;
  readonly customer: string;
  equipment: string;
  readonly promisedStart: string;
  status: "RESERVED" | "REPLACED";
}

export interface ConditionReport {
  readonly equipment: string;
  readonly kind: "EMPLOYEE_REPORT" | "TECHNICIAN_CONFIRMATION";
  readonly text: string;
  readonly by: string;
  readonly at: string;
}

export interface Decision {
  readonly id: string;
  readonly by: string;
  readonly reservation: string;
  readonly chose: string;
  readonly options: readonly string[];
  readonly reason: string;
  readonly at: string;
  /** Identifiers of the events the decider could see. By reference, so a review opens the same records. */
  readonly saw: readonly string[];
}

export interface RentalState {
  readonly equipment: Record<string, { readonly name: string; dueBack?: string; returnedAt?: string }>;
  readonly reservations: Record<string, Reservation>;
  readonly reports: ConditionReport[];
  readonly photographs: { readonly equipment: string; readonly reference: string; readonly at: string }[];
  readonly decisions: Decision[];
  /** Minutes of inspection and cleaning between a return and the next start. A fixture, not a rule. */
  readonly turnaroundMinutes: number;
}

// -- events -------------------------------------------------------------------

export const ReservationMade = defineEvent<{ readonly reservation: string; readonly equipment: string; readonly customer: string; readonly promisedStart: string }>({
  type: "ReservationMade",
  origin: "HUMAN_ACTIVITY",
  payloadVersion: 1,
});

export const EquipmentReturned = defineEvent<{ readonly equipment: string; readonly dueBack: string }>({
  type: "EquipmentReturned",
  origin: "HUMAN_ACTIVITY",
  payloadVersion: 1,
});

export const DamageReported = defineEvent<{ readonly equipment: string; readonly text: string }>({
  type: "DamageReported",
  origin: "HUMAN_ACTIVITY",
  payloadVersion: 1,
});

export const PhotographTaken = defineEvent<{ readonly equipment: string; readonly reference: string }>({
  type: "PhotographTaken",
  origin: "INDEPENDENT_OBSERVATION",
  payloadVersion: 1,
});

export const DamageConfirmed = defineEvent<{ readonly equipment: string; readonly finding: string }>({
  type: "DamageConfirmed",
  origin: "HUMAN_ACTIVITY",
  payloadVersion: 1,
});

export const ReplacementDecided = defineEvent<{
  readonly decision: string;
  readonly reservation: string;
  readonly chose: string;
  readonly options: readonly string[];
  readonly reason: string;
  readonly saw: readonly string[];
}>({
  type: "ReplacementDecided",
  origin: "HUMAN_ACTIVITY",
  payloadVersion: 1,
});

// -- acts: what a step can do to the world ----------------------------------------

function recordedNow(world: World<RentalState>, method: "MANUALLY_ENTERED" | "OBSERVED", source: SubjectRef) {
  return provenance({ source, method, capturedAt: world.now() });
}

export function reserve(world: World<RentalState>, input: { readonly equipment: string; readonly customer: string; readonly promisedStart: string; readonly by: string }): string {
  const id = world.ids.next("RES");
  world.state.reservations[id] = { id, customer: input.customer, equipment: input.equipment, promisedStart: instant(input.promisedStart), status: "RESERVED" };
  world.record(
    createEvent(ReservationMade, {
      id: world.ids.next("EVT"),
      occurredAt: world.now(),
      provenance: recordedNow(world, "MANUALLY_ENTERED", subjectRef("rental", "Employee", input.by)),
      actor: subjectRef("rental", "Employee", input.by),
      primarySubject: subjectRef("rental", "Reservation", id),
      affectedSubjects: [subjectRef("rental", "Equipment", input.equipment)],
      payload: { reservation: id, equipment: input.equipment, customer: input.customer, promisedStart: instant(input.promisedStart) },
    }),
  );
  return id;
}

export function returned(world: World<RentalState>, input: { readonly equipment: string; readonly dueBack: string; readonly by: string }): void {
  const equipment = world.state.equipment[input.equipment];
  if (equipment === undefined) throw new Error(`Unknown equipment "${input.equipment}"`);
  equipment.dueBack = instant(input.dueBack);
  equipment.returnedAt = world.now();
  world.record(
    createEvent(EquipmentReturned, {
      id: world.ids.next("EVT"),
      occurredAt: world.now(),
      provenance: recordedNow(world, "MANUALLY_ENTERED", subjectRef("rental", "Employee", input.by)),
      actor: subjectRef("rental", "Employee", input.by),
      primarySubject: subjectRef("rental", "Equipment", input.equipment),
      payload: { equipment: input.equipment, dueBack: instant(input.dueBack) },
    }),
  );
}

export function reportDamage(world: World<RentalState>, input: { readonly equipment: string; readonly text: string; readonly by: string }): void {
  world.state.reports.push({ equipment: input.equipment, kind: "EMPLOYEE_REPORT", text: input.text, by: input.by, at: world.now() });
  world.record(
    createEvent(DamageReported, {
      id: world.ids.next("EVT"),
      occurredAt: world.now(),
      provenance: recordedNow(world, "MANUALLY_ENTERED", subjectRef("rental", "Employee", input.by)),
      actor: subjectRef("rental", "Employee", input.by),
      primarySubject: subjectRef("rental", "Equipment", input.equipment),
      payload: { equipment: input.equipment, text: input.text },
    }),
  );
}

export function photograph(world: World<RentalState>, input: { readonly equipment: string; readonly reference: string; readonly device: string }): void {
  world.state.photographs.push({ equipment: input.equipment, reference: input.reference, at: world.now() });
  world.record(
    createEvent(PhotographTaken, {
      id: world.ids.next("EVT"),
      occurredAt: world.now(),
      provenance: recordedNow(world, "OBSERVED", subjectRef("rental", "Device", input.device)),
      primarySubject: subjectRef("rental", "Equipment", input.equipment),
      payload: { equipment: input.equipment, reference: input.reference },
    }),
  );
}

export function confirmDamage(world: World<RentalState>, input: { readonly equipment: string; readonly finding: string; readonly by: string }): void {
  world.state.reports.push({ equipment: input.equipment, kind: "TECHNICIAN_CONFIRMATION", text: input.finding, by: input.by, at: world.now() });
  world.record(
    createEvent(DamageConfirmed, {
      id: world.ids.next("EVT"),
      occurredAt: world.now(),
      provenance: recordedNow(world, "MANUALLY_ENTERED", subjectRef("rental", "Technician", input.by)),
      actor: subjectRef("rental", "Technician", input.by),
      primarySubject: subjectRef("rental", "Equipment", input.equipment),
      payload: { equipment: input.equipment, finding: input.finding },
    }),
  );
}

export function decideReplacement(
  world: World<RentalState>,
  input: { readonly reservation: string; readonly replacement: string; readonly options: readonly string[]; readonly reason: string; readonly by: string },
): void {
  const reservation = world.state.reservations[input.reservation];
  if (reservation === undefined) throw new Error(`Unknown reservation "${input.reservation}"`);
  if (!input.options.includes(input.replacement)) throw new Error(`A decision chooses from its options; "${input.replacement}" is not one of ${input.options.join(", ")}`);
  if (input.reason.trim() === "") throw new Error("A decision records the reason the decider gave; an empty reason is not a reason");
  const id = world.ids.next("DEC");
  const saw = world.events.map((event) => event.id);
  world.state.decisions.push({ id, by: input.by, reservation: input.reservation, chose: input.replacement, options: input.options, reason: input.reason, at: world.now(), saw });
  reservation.equipment = input.replacement;
  reservation.status = "REPLACED";
  world.record(
    createEvent(ReplacementDecided, {
      id: world.ids.next("EVT"),
      occurredAt: world.now(),
      provenance: recordedNow(world, "MANUALLY_ENTERED", subjectRef("rental", "Employee", input.by)),
      actor: subjectRef("rental", "Employee", input.by),
      primarySubject: subjectRef("rental", "Reservation", input.reservation),
      affectedSubjects: [subjectRef("rental", "Equipment", input.replacement)],
      payload: { decision: id, reservation: input.reservation, chose: input.replacement, options: input.options, reason: input.reason, saw },
    }),
  );
}

// -- projections: forecasts that explain themselves -----------------------------

interface DelayInput {
  readonly returnedAt: Instant;
  readonly turnaroundMinutes: number;
  readonly promisedStart: Instant;
}

/** How late the next start will be, if the returned equipment is the one it starts with. A forecast: the turnaround is an estimate. */
export const expectedDelay = defineProjector<DelayInput, number>({
  version: "expected-delay/1",
  authority: "FORECAST",
  compute(input) {
    const ready = addDuration(input.returnedAt, minutes(input.turnaroundMinutes));
    const late = Math.max(0, Math.round(between(input.promisedStart, ready) / 60_000));
    return {
      value: late,
      explanation: {
        summary: late === 0 ? "ready before the promised start" : `ready ${late} minutes after the promised start`,
        because: [
          term("returned at", input.returnedAt),
          term("turnaround", `${input.turnaroundMinutes} minutes, an estimate`),
          term("promised start", input.promisedStart),
        ],
      },
    };
  },
});

// -- the domain -------------------------------------------------------------------

function firstReservation(state: RentalState): Reservation | undefined {
  const ids = Object.keys(state.reservations).sort();
  const id = ids[0];
  return id === undefined ? undefined : state.reservations[id];
}

const fact = (text: string): Answer => ({ text, authority: "AUTHORITATIVE_FACT" });

export const rental: Domain<RentalState> = {
  id: "equipment-rental",
  initial: () => ({
    equipment: { "MIXER-A": { name: "Concrete mixer A" }, "MIXER-B": { name: "Concrete mixer B" } },
    reservations: {},
    reports: [],
    photographs: [],
    decisions: [],
    turnaroundMinutes: 60,
  }),
  views: {
    "reservation.promisedStart": (state) => {
      const reservation = firstReservation(state);
      return reservation === undefined ? undefined : fact(`${reservation.promisedStart} for ${reservation.customer} on ${state.equipment[reservation.equipment]?.name ?? reservation.equipment}`);
    },
    "reservation.status": (state) => {
      const reservation = firstReservation(state);
      return reservation === undefined ? undefined : fact(reservation.status === "REPLACED" ? `replaced: now on ${state.equipment[reservation.equipment]?.name ?? reservation.equipment}` : "reserved on the original equipment");
    },
    "equipment.returnedAt": (state) => {
      const returned = Object.entries(state.equipment).find(([, entry]) => entry.returnedAt !== undefined);
      if (returned === undefined) return undefined;
      const [id, entry] = returned;
      const late = entry.dueBack !== undefined && entry.returnedAt !== undefined && entry.returnedAt > entry.dueBack;
      return fact(`${state.equipment[id]?.name ?? id} returned at ${entry.returnedAt}${late ? `, late (due back ${entry.dueBack})` : ""}`);
    },
    "equipment.condition": (state) => {
      const confirmation = state.reports.find((report) => report.kind === "TECHNICIAN_CONFIRMATION");
      if (confirmation !== undefined) return fact(`${confirmation.text}: confirmed by technician ${confirmation.by}`);
      const report = state.reports.find((entry) => entry.kind === "EMPLOYEE_REPORT");
      if (report !== undefined) return fact(`damage reported by employee ${report.by}: "${report.text}". A report, not a diagnosis.`);
      return undefined;
    },
    "equipment.photograph": (state) => {
      const photo = state.photographs[0];
      return photo === undefined ? undefined : fact(`photograph ${photo.reference} taken at ${photo.at}. Evidence that a photograph exists; not a diagnosis.`);
    },
    "reservation.expectedDelay": (state, at) => {
      const reservation = firstReservation(state);
      if (reservation === undefined) return undefined;
      const equipment = state.equipment[reservation.equipment];
      if (equipment === undefined || equipment.returnedAt === undefined) return undefined;
      const projection = expectedDelay.project({ returnedAt: instant(equipment.returnedAt), turnaroundMinutes: state.turnaroundMinutes, promisedStart: instant(reservation.promisedStart) }, at);
      return {
        text: projection.value === 0 ? "no delay expected" : `${projection.value} minutes`,
        authority: projection.authority,
        because: `${projection.explanation.summary} (${projection.explanation.because.map((entry) => `${entry.label}: ${entry.value}`).join("; ")})`,
      };
    },
    "reservation.startsOnTime": (state, at) => {
      const reservation = firstReservation(state);
      if (reservation === undefined) return undefined;
      if (reservation.status === "REPLACED") return { text: "yes, on the replacement", authority: "FORECAST", because: "the replacement is assumed ready; nothing has been recorded against it" };
      const equipment = state.equipment[reservation.equipment];
      if (equipment === undefined || equipment.returnedAt === undefined) return undefined;
      const projection = expectedDelay.project({ returnedAt: instant(equipment.returnedAt), turnaroundMinutes: state.turnaroundMinutes, promisedStart: instant(reservation.promisedStart) }, at);
      // Rests on a forecast, so it is a forecast. Claiming DERIVED_FACT here is refused by the library (R1); the test shows it.
      return { text: projection.value === 0 ? "yes" : `no, expected ${projection.value} minutes late`, authority: "FORECAST", because: projection.explanation.summary };
    },
    "decision.replacement.by": (state) => {
      const decision = state.decisions[0];
      return decision === undefined ? undefined : fact(`${decision.by}, at ${decision.at}`);
    },
    "decision.replacement.reason": (state) => {
      const decision = state.decisions[0];
      return decision === undefined ? undefined : { text: decision.reason, authority: "AUTHORITATIVE_FACT", because: "the reason as the decider gave it; a claim the moment it asserts anything about the world" };
    },
    "decision.replacement.options": (state) => {
      const decision = state.decisions[0];
      return decision === undefined ? undefined : fact(`chose ${decision.chose} from ${decision.options.join(", ")}, seeing ${decision.saw.length} recorded event(s)`);
    },
  },
};

/** The events a run recorded about one equipment, for tests that read the log. */
export function eventsAbout(events: readonly BusinessEvent[], equipment: string): readonly BusinessEvent[] {
  return events.filter((event) => event.primarySubject.id === equipment || event.affectedSubjects.some((subject) => subject.id === equipment));
}
