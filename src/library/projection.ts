/**
 * Projections: deterministic computation that must explain itself.
 *
 * A projector is a pure function over recorded state. No optimisation, no
 * search, no solver. It never chooses; it computes what follows from what is
 * already recorded. Every projection carries three things beyond its value:
 *
 *   authority            what the result licenses you to conclude
 *   calculationVersion   which arithmetic produced it
 *   explanation          why it came out that way, in terms a person can check
 *
 * The explanation is not decoration. A read model that returns an unexplained
 * boolean is unusable to a human deciding what to do and to an agent deciding
 * whether to speak. Both need the terms the answer rests on.
 *
 * R1 is enforced here: a projector declares what it consumed via `restsOn`,
 * and the contract throws when the declared authority *outranks* any input.
 * `outranks` is a partial order (kernel/authority.ts): a DERIVED_FACT resting
 * on a FORECAST is refused; a FORECAST resting on SIMULATION inputs, or the
 * reverse, is not, because the kernel does not order the two modalities.
 *
 * Omitting `restsOn` when a projection was consumed is the one way to defeat
 * the rule, and no test or mutation can catch it: R1 is an honour system at
 * this seam, and that is recorded as a known limitation rather than hidden.
 *
 * "A projector never chooses and never interprets" is a stance about what a
 * derived value may be. It excludes optimisers and language-model summaries by
 * construction; useful, and not universal.
 *
 * Classification: EARNED LIBRARY, two corpora. Situation Room's projectors
 * (responsibility, deadline standing, commitment exposure, planning impact)
 * and ledger-lab's settlement projector share this contract unchanged;
 * ledger-lab placed R1 in its bootstrap because "subtracting two numbers
 * deterministically does not turn a report into a fact" is a statement about
 * knowing, not about planning. See corpus/precedents/projection-explains-itself.md.
 */

import type { AuthorityClass } from "../kernel/authority.js";
import { outranks } from "../kernel/authority.js";
import type { Instant } from "../kernel/time.js";
import type { SubjectRef } from "../kernel/refs.js";

/** One input the answer rests on. */
export interface ExplanationTerm {
  readonly label: string;
  readonly value: string;
  /** What to open in order to check it. */
  readonly evidence?: SubjectRef;
}

export interface Explanation {
  /** One line. Must state the whole answer, never a favourable part of it. */
  readonly summary: string;
  readonly because: readonly ExplanationTerm[];
}

export interface Projection<T> {
  readonly value: T;
  readonly authority: AuthorityClass;
  readonly calculationVersion: string;
  readonly calculatedAt: Instant;
  readonly explanation: Explanation;
  /**
   * The projections this one was computed over, by calculation version.
   *
   * Present only when a projector consumed another projector's output. It is
   * what makes R1 checkable after the fact and lets a "why?" traversal walk a
   * chain rather than stopping at the first derived value.
   */
  readonly restsOn?: readonly string[];
}

/** Anything carrying an authority class can be rested on. A `Projection` fits. */
export interface RestingOn {
  readonly authority: AuthorityClass;
  readonly calculationVersion?: string | undefined;
}

/**
 * A projector computes; it does not observe, and it does not interpret.
 *
 * `AUTHORITATIVE_FACT` and `EXTERNAL_OBSERVATION` are excluded because
 * arithmetic over records cannot establish a new fact about the world.
 * `AI_INTERPRETATION` is excluded because a projector is deterministic;
 * anything that guesses is not one.
 */
const PROJECTOR_AUTHORITIES: ReadonlySet<AuthorityClass> = new Set([
  "DERIVED_FACT",
  "FORECAST",
  "SIMULATION",
]);

export interface Projector<TInput, TOutput> {
  readonly version: string;
  readonly authority: AuthorityClass;
  project(input: TInput, at: Instant, restsOn?: readonly RestingOn[]): Projection<TOutput>;
}

export interface DefineProjectorInput<TInput, TOutput> {
  readonly version: string;
  readonly authority: AuthorityClass;
  compute(
    input: TInput,
    at: Instant,
  ): { readonly value: TOutput; readonly explanation: Explanation };
}

export function defineProjector<TInput, TOutput>(
  definition: DefineProjectorInput<TInput, TOutput>,
): Projector<TInput, TOutput> {
  if (!PROJECTOR_AUTHORITIES.has(definition.authority)) {
    throw new Error(
      `A projector cannot produce ${definition.authority}. Arithmetic over records ` +
        `yields a DERIVED_FACT, a FORECAST or a SIMULATION; it does not establish facts ` +
        `about the world and it does not interpret.`,
    );
  }
  if (definition.version.trim() === "") {
    throw new Error("A projector must name its calculation version");
  }

  return {
    version: definition.version,
    authority: definition.authority,
    project(
      input: TInput,
      at: Instant,
      restsOn: readonly RestingOn[] = [],
    ): Projection<TOutput> {
      for (const source of restsOn) {
        if (!outranks(definition.authority, source.authority)) continue;
        throw new Error(
          `Projector ${definition.version} declares ${definition.authority} but rests on ` +
            `${source.authority}${source.calculationVersion === undefined ? "" : ` (${source.calculationVersion})`}. ` +
            `A derivation is never more authoritative than its weakest input (R1).`,
        );
      }

      const { value, explanation } = definition.compute(input, at);
      if (explanation.summary.trim() === "") {
        throw new Error(
          `Projector ${definition.version} produced a value with no explanation. ` +
            `An unexplained derived value cannot be checked by anyone.`,
        );
      }

      const cited = restsOn
        .map((source) => source.calculationVersion)
        .filter((version): version is string => version !== undefined);

      return {
        value,
        authority: definition.authority,
        calculationVersion: definition.version,
        calculatedAt: at,
        explanation,
        ...(cited.length === 0 ? {} : { restsOn: cited }),
      };
    },
  };
}

export function term(label: string, value: string, evidence?: SubjectRef): ExplanationTerm {
  return evidence === undefined ? { label, value } : { label, value, evidence };
}
