/**
 * Nominal typing helper.
 *
 * Used sparingly, and only where a plain primitive would silently accept a
 * wrong value that the type system could otherwise have caught: an `Instant`
 * that is really a local-time string, or a `Duration` that is really an epoch
 * timestamp.
 *
 * Classification: MACHINERY. Extracted from Situation Room
 * and independently re-justified in `ledger-lab`.
 */
declare const BRAND: unique symbol;

export type Brand<T, K extends string> = T & { readonly [BRAND]: K };
