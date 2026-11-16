/**
 * Authority class: what a value licenses you to conclude.
 *
 * This answers a different question from provenance ("how do we know?") and
 * from an event's origin ("what kind of occurrence was it?"). The three do not
 * collapse: a deterministic calculation and an ETA model are both produced by
 * us, but one is a DERIVED_FACT and the other a FORECAST.
 *
 * **R1: a derivation is never more authoritative than its weakest input.**
 * R1 consults `outranks`, which is a *partial* order over epistemic
 * commitment, not a ranking of trustworthiness and not a total order:
 *
 *   established     AUTHORITATIVE_FACT, EXTERNAL_OBSERVATION   equal: both
 *                   assert something established; which applies is a question
 *                   about the source, not about strength
 *   derived         DERIVED_FACT                              reproducible
 *                   arithmetic over records; never establishes a new fact
 *   conjectural     FORECAST, SIMULATION                      *incomparable*:
 *                   "what will happen" and "what would happen if" differ in
 *                   modality, not in strength, so neither outranks the other
 *                   and a forecast may rest on simulations (ensemble
 *                   forecasting) as a simulation may rest on a forecast
 *   interpretation  AI_INTERPRETATION                         below everything
 *
 * Subtracting two numbers deterministically does not turn a forecast into a
 * fact: that is the witnessed core of R1, in both corpora. Its extension to
 * the conjectural tier is one corpus's. The earlier total order ranked
 * FORECAST above SIMULATION; the adversarial review of 2026-09-12 showed that
 * order refuses a legitimate derivation and it was replaced by incomparability
 * rather than by the opposite order.
 *
 * Classification: CORE candidate for the distinction established / derived /
 * interpretation and for R1 over established inputs (two unrelated corpora).
 * Library-grade values carried in this enum: FORECAST, SIMULATION and
 * AI_INTERPRETATION have a single corpus of witnesses (ledger-lab copied them
 * unexercised). EXTERNAL_OBSERVATION is kept because both executable corpora
 * carry it and ledger-lab consumes it as a refusal; the review argues it is a
 * provenance-side fact ("the source is outside our boundary") wearing an
 * authority label, and no kernel predicate here distinguishes it from
 * AUTHORITATIVE_FACT. That question is open (corpus/open-questions.md, Q9),
 * as is the absence of any class for an assertion by a party without
 * standing (Q15). A fork should inherit the three-tier distinction and earn
 * the rest. See corpus/precedents/authority-class-and-strength-order.md.
 */

export const AUTHORITY_CLASSES = [
  /** Recorded because it happened, or because a party with standing said so. */
  "AUTHORITATIVE_FACT",
  /** Deterministically computed from other facts. Reproducible. */
  "DERIVED_FACT",
  /** A projection forward. May be wrong without anything being broken. */
  "FORECAST",
  /** Counterfactual: what *would* follow from an input that is not real. */
  "SIMULATION",
  /** Reported by a party outside our boundary about a domain it owns or observes. */
  "EXTERNAL_OBSERVATION",
  /** An interpretation offered by an agent. Never evidence. */
  "AI_INTERPRETATION",
] as const;

export type AuthorityClass = (typeof AUTHORITY_CLASSES)[number];

/**
 * Tiers of epistemic commitment. Classes in one tier do not outrank each
 * other; the kernel does not say whether they are equal (the established
 * tier) or incomparable (the conjectural tier), because nothing in either
 * corpus needed to know.
 */
const TIER: Readonly<Record<AuthorityClass, number>> = {
  AUTHORITATIVE_FACT: 3,
  EXTERNAL_OBSERVATION: 3,
  DERIVED_FACT: 2,
  FORECAST: 1,
  SIMULATION: 1,
  AI_INTERPRETATION: 0,
};

/**
 * Whether `left` claims strictly more epistemic commitment than `right`.
 *
 * The comparison R1 rests on: a derivation is refused when its declared class
 * outranks one of its inputs. Two classes of the same tier never outrank one
 * another, so R1 permits a derivation across them in either direction.
 */
export function outranks(left: AuthorityClass, right: AuthorityClass): boolean {
  return TIER[left] > TIER[right];
}

/**
 * Agent prose is never promoted to evidence merely by being persisted.
 *
 * A property of the authority class, stated here so every place that builds
 * an evidence relation consults one predicate. Its consumer, the evidence
 * relation, is not in this repository (corpus/precedents/evidence-is-a-relation.md
 * is recorded, not extracted); the predicate stays because the rule it states
 * is one the source corpora enforce in types, at runtime and in schema, and
 * no counterexample has changed its value.
 */
export function isCitableAsEvidence(authority: AuthorityClass): boolean {
  return authority !== "AI_INTERPRETATION";
}
