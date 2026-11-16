/**
 * Typed relations between subjects, carrying how they were established.
 *
 * Two invariants live here rather than in documentation:
 *
 *   reference observed  !=  entity resolved  !=  business link confirmed
 *   correlation         !=  causation
 *
 * This is not a universal entity graph. It is a small, closed set of
 * epistemic and causal relations between typed references. A reference
 * extracted from text is *not yet* a subject: "regarding order 1842" gives
 * you the string "1842", and the model must be able to hold that without
 * pretending it is `ERP/SalesOrder/SO-1842`.
 *
 * Two known limits, recorded rather than closed. The CAUSED_BY guard checks
 * the *method* that established the cause, not the *standing* of the source:
 * a clerk manually entering that a machine they neither own nor observe caused
 * a failure is accepted, because no standing model exists in this code. And
 * `confidence` is a bare 0..1 that does not say what it is a confidence of,
 * which a stricter single-corpus shape (`received-assessment-before-produced`)
 * refuses; the two are unreconciled (corpus/open-questions.md, Q20).
 *
 * Classification: EARNED LIBRARY for the three resolution states and for
 * "correlation is not causation"; the seven relations are Situation Room's
 * vocabulary and library-grade at most. Single corpus: witnessed by Situation
 * Room's `external-signature` (extracted references resolving to a contract)
 * and `failed-delivery` (vehicle presence CORRELATED_WITH a failure, never
 * CAUSED_BY). ledger-lab did not copy it: nothing there extracts references
 * from prose, although its disputed-line story refuses to relate a customer's
 * words to a billed item by substring, which is the same rule stated as a
 * refusal. See corpus/precedents/reference-resolution-and-causation.md.
 */

import type { Provenance } from "../kernel/provenance.js";
import type { SubjectRef } from "../kernel/refs.js";

export const LINK_RELATIONS = [
  /** This is fundamentally about that. */
  "ABOUT",
  /** This mentions that. */
  "REFERENCES",
  /** This is a reply to that. */
  "RESPONDS_TO",
  /** This supersedes a value on that. */
  "UPDATES",
  /** This was computed or extracted from that. */
  "DERIVED_FROM",
  /** These co-occur. Says nothing about why. */
  "CORRELATED_WITH",
  /** That brought this about. Requires a demonstrated basis; see below. */
  "CAUSED_BY",
] as const;

export type LinkRelation = (typeof LINK_RELATIONS)[number];

export const RESOLUTION_STATUSES = ["REFERENCED", "RESOLVED", "CONFIRMED"] as const;
export type ResolutionStatus = (typeof RESOLUTION_STATUSES)[number];

export type LinkTarget =
  | { readonly kind: "UNRESOLVED"; readonly text: string }
  | {
      readonly kind: "AMBIGUOUS";
      readonly text: string;
      readonly candidates: readonly SubjectRef[];
    }
  | { readonly kind: "RESOLVED"; readonly subject: SubjectRef };

export const unresolved = (text: string): LinkTarget => ({ kind: "UNRESOLVED", text });

export const ambiguous = (text: string, candidates: readonly SubjectRef[]): LinkTarget => ({
  kind: "AMBIGUOUS",
  text,
  candidates,
});

export const resolvedTo = (subject: SubjectRef): LinkTarget => ({
  kind: "RESOLVED",
  subject,
});

export interface Link {
  readonly from: SubjectRef;
  readonly relation: LinkRelation;
  readonly target: LinkTarget;
  readonly resolution: ResolutionStatus;
  readonly confidence?: number;
  readonly provenance: Provenance;
}

export interface LinkInput {
  readonly from: SubjectRef;
  readonly relation: LinkRelation;
  readonly target: LinkTarget;
  readonly resolution: ResolutionStatus;
  readonly provenance: Provenance;
  readonly confidence?: number | undefined;
}

/**
 * Causation may be stated only when something demonstrated it.
 *
 * Excluded on purpose:
 *   INFERRED             a model noticing a pattern is the definition of
 *                        turning correlation into certainty
 *   OBSERVED             a sensor can record that two things happened, never
 *                        that one caused the other
 *   EXTRACTED            text asserting causation is a claim, not a finding
 *   SIMULATOR_GENERATED  the simulator knows ground truth; handing it to the
 *                        model for free is what would make the correlation
 *                        rules untestable
 */
const CAUSATION_METHODS: ReadonlySet<Provenance["method"]> = new Set([
  "DERIVED",
  "CONFIRMED",
  "MANUALLY_ENTERED",
  "SUPPLIED",
]);

export function link(input: LinkInput): Link {
  const { relation, target, resolution, provenance: source, confidence } = input;

  if (resolution === "REFERENCED" && target.kind === "RESOLVED") {
    throw new Error(
      "A REFERENCED link points at unresolved or ambiguous text. " +
        "Once a subject has been identified the resolution is RESOLVED or CONFIRMED.",
    );
  }
  if (resolution !== "REFERENCED" && target.kind !== "RESOLVED") {
    throw new Error(
      `A ${resolution} link must point at a resolved subject, not ${target.kind} text. ` +
        "Preserve the ambiguity instead of silently choosing a candidate.",
    );
  }
  if (resolution === "CONFIRMED" && source.method === "INFERRED") {
    throw new Error(
      "An INFERRED match does not confirm a business link. " +
        "Confirmation needs a deterministic match, an exact identifier, or a human.",
    );
  }

  if (target.kind === "AMBIGUOUS" && target.candidates.length < 2) {
    throw new Error(
      `An AMBIGUOUS target needs at least two candidates: received ${target.candidates.length}. ` +
        "One candidate is RESOLVED; none is UNRESOLVED.",
    );
  }

  if (relation === "CAUSED_BY") {
    if (!CAUSATION_METHODS.has(source.method)) {
      throw new Error(
        `CAUSED_BY cannot be established by provenance method ${source.method}. ` +
          "Use CORRELATED_WITH, which claims only that the two co-occur.",
      );
    }
    if (source.basis === undefined || source.basis.length === 0) {
      throw new Error(
        "CAUSED_BY requires a provenance basis naming the facts that demonstrated it. " +
          "An unexplainable cause chain is not evidence.",
      );
    }
  }

  if (confidence !== undefined) {
    if (!(confidence >= 0 && confidence <= 1)) {
      throw new Error(`Link confidence must be between 0 and 1: received ${confidence}`);
    }
    if (resolution === "CONFIRMED") {
      throw new Error(
        "A CONFIRMED link does not carry a confidence. " +
          "If the match is uncertain the resolution is RESOLVED.",
      );
    }
  }

  const base = {
    from: input.from,
    relation,
    target,
    resolution,
    provenance: source,
  };
  return confidence === undefined ? base : { ...base, confidence };
}
