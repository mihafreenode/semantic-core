/**
 * Deterministic time.
 *
 * Two semantic commitments and one piece of machinery:
 *
 *   - An instant carries an explicit timezone or it is refused. Without one the
 *     value depends on where the code runs, and "arrived on the due date" would
 *     arrive on different days in different offices.
 *   - Time order is total and lexicographic, because the string form is
 *     normalised to UTC with millisecond precision.
 *   - Nothing in `src/` consults a system clock. A scenario supplies the time
 *     through `Clock`, so two runs of the same scenario are byte-identical.
 *
 * **A lineage assumption, recorded rather than fixed.** `Instant` is the only
 * time type here because both corpora are fed by systems that emit precise
 * instants. Consequences a fork should know before inheriting this module:
 *
 *   - there is no civil date: a date of birth, a publication date or a term
 *     date must be forced into an instant with a timezone or refused;
 *   - there is no approximate or unknown occurrence: "sometime in March" and
 *     "on or about" cannot be said, and every event needs an exact `occurredAt`;
 *   - a `Duration` is a whole number of milliseconds, so `days(30)` added to a
 *     local 09:00 lands at 10:00 local across a clock change; a payment term or
 *     a court deadline computed as civil days is a different arithmetic that
 *     nothing here performs;
 *   - the refusal `occurredAt <= capturedAt` (library, `events.ts`) assumes one
 *     clock: a source whose stamp runs a second ahead of our capture clock is
 *     refused rather than recorded as two stamps from two clocks.
 *
 * None of these has a witness in either corpus, and none has a unique
 * replacement, so they are open (corpus/open-questions.md, Q17) and listed in
 * corpus/negative-space.md rather than patched.
 *
 * Classification: CORE candidate (the first two) and MACHINERY (the clock).
 * Witnesses: every Situation Room scenario and every ledger-lab story; the
 * timezone refusal was re-justified independently in ledger-lab ("a payment
 * that arrived on the due date would arrive on different days in different
 * offices"). See corpus/precedents/record-time-vs-occurrence-time.md for the
 * semantic rule this machinery exists to serve.
 */

import type { Brand } from "./brand.js";

/** A moment in time: strict ISO-8601 UTC with millisecond precision. */
export type Instant = Brand<string, "Instant">;

/** A length of time in milliseconds. Not civil days; see the header. */
export type Duration = Brand<number, "Duration">;

const HAS_TIMEZONE = /(?:Z|[+-]\d{2}:?\d{2})$/i;

/** Parse and normalise an ISO-8601 instant to UTC with millisecond precision. */
export function instant(iso: string): Instant {
  if (!HAS_TIMEZONE.test(iso)) {
    throw new Error(
      `Instant requires an explicit timezone (Z or +hh:mm/-hh:mm): received "${iso}". ` +
        `Without one the value depends on the host timezone.`,
    );
  }
  const parsed = new Date(iso);
  const millis = parsed.getTime();
  if (Number.isNaN(millis)) {
    throw new Error(`Not a valid ISO-8601 instant: "${iso}"`);
  }
  return parsed.toISOString() as Instant;
}

/** Total order over instants. Lexicographic string order agrees with time order. */
export function compareInstants(left: Instant, right: Instant): number {
  return left < right ? -1 : left > right ? 1 : 0;
}

export function isBefore(left: Instant, right: Instant): boolean {
  return compareInstants(left, right) < 0;
}

export function isAfter(left: Instant, right: Instant): boolean {
  return compareInstants(left, right) > 0;
}

export function milliseconds(value: number): Duration {
  if (!Number.isFinite(value) || !Number.isInteger(value)) {
    throw new Error(`Duration must be a whole number of milliseconds: received ${value}`);
  }
  return value as Duration;
}

export const seconds = (value: number): Duration => milliseconds(value * 1_000);
export const minutes = (value: number): Duration => milliseconds(value * 60_000);
export const hours = (value: number): Duration => milliseconds(value * 3_600_000);
/** Exactly 86 400 000 ms per day: elapsed time, not a civil day. */
export const days = (value: number): Duration => milliseconds(value * 86_400_000);

export function addDuration(moment: Instant, duration: Duration): Instant {
  return new Date(new Date(moment).getTime() + duration).toISOString() as Instant;
}

/** Signed distance from `from` to `to`; negative when `to` precedes `from`. */
export function between(from: Instant, to: Instant): Duration {
  return milliseconds(new Date(to).getTime() - new Date(from).getTime());
}

/** The only way anything in `src/` learns what time it is. */
export interface Clock {
  now(): Instant;
}

/**
 * A clock a scenario drives explicitly.
 *
 * Monotonic by construction: moving time backwards throws rather than silently
 * producing an out-of-order history, because an event recorded before the
 * event that caused it is the kind of corruption that is very hard to notice
 * in a snapshot.
 */
export class ScenarioClock implements Clock {
  #current: Instant;

  constructor(start: Instant) {
    this.#current = start;
  }

  now(): Instant {
    return this.#current;
  }

  advanceTo(moment: Instant): Instant {
    if (isBefore(moment, this.#current)) {
      throw new Error(
        `Clock cannot move backwards: current ${this.#current}, requested ${moment}`,
      );
    }
    this.#current = moment;
    return this.#current;
  }

  advanceBy(duration: Duration): Instant {
    if (duration < 0) {
      throw new Error(`Clock cannot advance by a negative duration: ${duration}ms`);
    }
    return this.advanceTo(addDuration(this.#current, duration));
  }
}
