/**
 * Provenance: how we came to believe something.
 *
 * Two axes that vary independently: **who** supplied a value (`source`) and
 * **how** it was produced (`method`). A value can be EXTRACTED from an ERP
 * message or from a customer email; a bank and a billing run can both SUPPLY.
 *
 * `capturedAt` is when *we learned it*, never when it became true and never
 * when it took effect. That distinction is what makes "what was known at T"
 * answerable. See corpus/precedents/record-time-vs-occurrence-time.md.
 *
 * Classification: CORE candidate for the shape `{ source, method, capturedAt,
 * basis? }` and for the rule that a DERIVED or INFERRED value names the
 * version of the rule or model that produced it (two unrelated corpora, the
 * refusal mutation-tested in both).
 *
 * The method vocabulary is library-grade, not CORE. SUPPLIED, MANUALLY_ENTERED,
 * OBSERVED and DERIVED were re-justified independently in ledger-lab;
 * EXTRACTED, INFERRED, CONFIRMED and SIMULATOR_GENERATED have a single corpus
 * of witnesses (Situation Room). The vocabulary is closed in code because three
 * factories branch on it (`provenance` here, `attribute` and `link` in the
 * library) and an open string would remove witnessed refusals; that is a
 * machinery reason, not a semantic one, and the kernel is shaped by it. How a
 * model adds a method these eight do not name (attested, adjudicated,
 * translated, imputed) is unspecified: corpus/open-questions.md, Q19. Which
 * methods need a version is also one corpus's asymmetry: an extractor and an
 * instrument have versions too, and nothing here asks for them.
 * See corpus/precedents/provenance-source-and-method.md.
 */

import type { Instant } from "./time.js";
import type { SourceRef, SubjectRef } from "./refs.js";

export const PROVENANCE_METHODS = [
  /** Handed to us directly as a structured value. */
  "SUPPLIED",
  /** A human typed it. */
  "MANUALLY_ENTERED",
  /** A device or sensor measured it. */
  "OBSERVED",
  /**
   * Parsed out of unstructured content: text, a document, an image.
   *
   * What an extracted value establishes is the caller's decision, recorded in
   * the authority class beside it. Situation Room's extracted email references
   * establish a reference and not a fact; an OCR of a laboratory report may
   * establish the fact. The method says how; it does not say what it licenses.
   */
  "EXTRACTED",
  /** Deterministically computed from other facts. Reproducible. */
  "DERIVED",
  /** Produced by a model or heuristic. May be wrong. */
  "INFERRED",
  /** A human affirmed a value that had been proposed. */
  "CONFIRMED",
  /**
   * Produced by a simulator standing in for the outside world.
   *
   * This is *not* `AuthorityClass.SIMULATION`. A simulator-generated CRM
   * request is an AUTHORITATIVE_FACT inside a scenario's world; a
   * counterfactual "what if we moved OP-30" is a SIMULATION. How a value was
   * produced and whether it describes reality are different axes.
   */
  "SIMULATOR_GENERATED",
] as const;

export type ProvenanceMethod = (typeof PROVENANCE_METHODS)[number];

export interface Provenance {
  /** Who or what supplied this. */
  readonly source: SourceRef;
  /** How it was produced. */
  readonly method: ProvenanceMethod;
  /**
   * Version of the rule, model or resolver responsible.
   *
   * Required for DERIVED and INFERRED: "a rule computed this" is not an
   * explanation unless you can say which rule, and reproducing a past
   * situation depends on knowing the version that ran.
   */
  readonly methodVersion?: string;
  /** When we learned it, not when it became true. */
  readonly capturedAt: Instant;
  /**
   * What it was derived or extracted from.
   *
   * A flat list. One hop. Both corpora are fed by structured systems, so
   * neither needed to say who said it versus who recorded it; a provenance
   * chain (agent, activity, entity) has no witness here.
   */
  readonly basis?: readonly SubjectRef[];
  readonly note?: string;
}

const VERSION_REQUIRED: ReadonlySet<ProvenanceMethod> = new Set(["DERIVED", "INFERRED"]);

export interface ProvenanceInput {
  readonly source: SourceRef;
  readonly method: ProvenanceMethod;
  readonly capturedAt: Instant;
  readonly methodVersion?: string | undefined;
  readonly basis?: readonly SubjectRef[] | undefined;
  readonly note?: string | undefined;
}

export function provenance(input: ProvenanceInput): Provenance {
  if (VERSION_REQUIRED.has(input.method) && input.methodVersion === undefined) {
    throw new Error(
      `Provenance method ${input.method} requires a methodVersion: ` +
        `"a rule produced this" is not an explanation without naming the rule.`,
    );
  }

  return {
    source: input.source,
    method: input.method,
    capturedAt: input.capturedAt,
    ...(input.methodVersion === undefined ? {} : { methodVersion: input.methodVersion }),
    ...(input.basis === undefined ? {} : { basis: input.basis }),
    ...(input.note === undefined ? {} : { note: input.note }),
  };
}
