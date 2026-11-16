/**
 * Deterministic identifiers.
 *
 * Per-prefix counters, seedable so a scenario can produce the identifiers its
 * story is written around (`CASE-441`, `INV-2026-0412`) rather than `CASE-1`.
 * Nothing here consults a clock or a random source.
 *
 * A prefix is upper-case letters and digits of any script, optionally
 * dash-separated. The upper-case convention presupposes a script with case; a
 * caseless script has no witness in either corpus and would be refused here.
 * Until 2026-09-12 prefixes were ASCII-only (see `refs.ts` for why that was
 * lifted).
 *
 * Classification: MACHINERY. Extracted from Situation Room; the same
 * discipline (identity supplied by the scenario) holds in ledger-lab.
 */

const PREFIX = /^\p{Lu}[\p{Lu}\p{N}]*(?:-[\p{Lu}\p{N}]+)*$/u;

export interface Ids {
  next(prefix: string): string;
}

export interface IdFactoryOptions {
  /** First number issued for a prefix. Defaults to 1. */
  readonly startAt?: Readonly<Record<string, number>>;
}

export function createIds(options: IdFactoryOptions = {}): Ids {
  const counters = new Map<string, number>();

  for (const [prefix, start] of Object.entries(options.startAt ?? {})) {
    assertPrefix(prefix);
    if (!Number.isInteger(start) || start < 1) {
      throw new Error(`Id start for "${prefix}" must be a positive integer: received ${start}`);
    }
    counters.set(prefix, start);
  }

  return {
    next(prefix: string): string {
      assertPrefix(prefix);
      const value = counters.get(prefix) ?? 1;
      counters.set(prefix, value + 1);
      return `${prefix}-${value}`;
    },
  };
}

function assertPrefix(prefix: string): void {
  if (!PREFIX.test(prefix)) {
    throw new Error(
      `Id prefix must be upper-case letters or digits, optionally dash-separated: received "${prefix}"`,
    );
  }
}
