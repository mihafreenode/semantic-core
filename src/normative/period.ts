/**
 * A period: closed at its start, open at its end, and optionally open-ended.
 *
 * The convention is SQL:2011's closed-open period ("all times starting from
 * and including the start time, continuing to but excluding the end time";
 * docs/deductive-database-precedents-2026-09-24.md, F19), so adjacent periods
 * compose and "until further notice" is an absent end rather than a sentinel.
 * A period is valid time: when something holds or is in force in the modelled
 * world. When it was learned is the provenance's `capturedAt`, transaction
 * time, and is never a period here (corpus/precedents/record-time-vs-occurrence-time.md).
 *
 * What this module deliberately does not do: civil arithmetic. It adds no
 * months, counts no working days, knows no calendar and no public holiday.
 * A window that some rule computed ("one year before the reading", "72 hours
 * after awareness") arrives as a period with the rule's name beside it
 * (`normative.ts`, `Window`), and the machinery compares instants only. The
 * reason is recorded in docs/normative-sources-stage-2-reconciliation-2026-09-24.md,
 * section 3: a civil rule needs a named rule, a time zone for day boundaries
 * and a holiday calendar, and whether a given rule governs a given act is a
 * specialist's question.
 *
 * Classification: EARNED_LIBRARY candidate, one designed witness family (the
 * section 8 world of the normative-sources record). It lives in this module,
 * not in the kernel, until a second family needs it.
 */

import type { Instant } from "../kernel/time.js";
import { compareInstants, instant } from "../kernel/time.js";

export interface Period {
  readonly start: Instant;
  /** Exclusive. Absent: the period is open-ended. */
  readonly end?: Instant;
}

export interface PeriodInput {
  readonly start: string;
  readonly end?: string | undefined;
}

export function period(what: string, input: PeriodInput): Period {
  if (input === undefined || typeof input !== "object" || typeof input.start !== "string") {
    throw new Error(`${what} needs a period with a start instant, and an end unless it is open-ended`);
  }
  const start = instant(input.start);
  if (input.end === undefined) return { start };
  const end = instant(input.end);
  if (compareInstants(end, start) <= 0) {
    throw new Error(`${what} ends at ${end}, not after its start ${start}. A closed-open period holds from its start up to, and excluding, its end.`);
  }
  return { start, end };
}

/** Whether the instant lies in the period: at or after the start, and before the end if there is one. */
export function contains(p: Period, at: Instant): boolean {
  return compareInstants(p.start, at) <= 0 && (p.end === undefined || compareInstants(at, p.end) < 0);
}

/** The overlap of two periods, or nothing when they share no instant. */
export function intersect(a: Period, b: Period): Period | undefined {
  const start = compareInstants(a.start, b.start) >= 0 ? a.start : b.start;
  const end = a.end === undefined ? b.end : b.end === undefined ? a.end : compareInstants(a.end, b.end) <= 0 ? a.end : b.end;
  if (end !== undefined && compareInstants(end, start) <= 0) return undefined;
  return end === undefined ? { start } : { start, end };
}

/** The periods, merged where they touch or overlap, in order. */
export function union(periods: readonly Period[]): readonly Period[] {
  const sorted = [...periods].sort((a, b) => compareInstants(a.start, b.start));
  const out: Period[] = [];
  for (const next of sorted) {
    const last = out[out.length - 1];
    if (last === undefined) {
      out.push(next);
      continue;
    }
    if (last.end === undefined) continue;
    if (compareInstants(next.start, last.end) <= 0) {
      const end = next.end === undefined ? undefined : compareInstants(next.end, last.end) > 0 ? next.end : last.end;
      out[out.length - 1] = end === undefined ? { start: last.start } : { start: last.start, end };
    } else {
      out.push(next);
    }
  }
  return out;
}

/**
 * The parts of a closed window that the periods do not cover, in order.
 * What no observation covers is reported as uncovered; it is never read as
 * held because nothing recorded an end (F10).
 */
export function uncovered(window: Period & { readonly end: Instant }, covered: readonly Period[]): readonly Period[] {
  const gaps: Period[] = [];
  let cursor = window.start;
  for (const part of union(covered.map((p) => intersect(p, window)).filter((p): p is Period => p !== undefined))) {
    if (compareInstants(part.start, cursor) > 0) gaps.push({ start: cursor, end: part.start });
    if (part.end === undefined || compareInstants(part.end, window.end) >= 0) return gaps;
    if (compareInstants(part.end, cursor) > 0) cursor = part.end;
  }
  if (compareInstants(cursor, window.end) < 0) gaps.push({ start: cursor, end: window.end });
  return gaps;
}

export function formatPeriod(p: Period): string {
  return `[${p.start}, ${p.end ?? "open"})`;
}
