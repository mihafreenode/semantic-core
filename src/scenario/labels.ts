/**
 * A screen declares labels; a run resolves them. Labels, never values.
 *
 * This is the label-declaring resolver the corpus records
 * (corpus/precedents/perspective-declares-labels-not-values.md), over a
 * scenario run. A screen says which labels it wants to show and, for each,
 * which viewers it is withheld from and what kind of gap it would be if the
 * model never says it. At a moment of a run, each label resolves to exactly
 * one of four availabilities, and none is ever collapsed into another:
 *
 *   RESOLVED   the model says this, at this moment, with the authority it licenses
 *   NOT_YET    the model can say this, and nobody knew it yet: a later moment of the same run answers it
 *   MISSING    nothing in this run ever says it: either no view declares the label, or the view never answers
 *   WITHHELD   a presentation judgement for this viewer that the model does not enforce
 *
 * Collapsing NOT_YET into MISSING invents gaps at every early frame;
 * collapsing the other way leaks the ending into the beginning; collapsing
 * WITHHELD into either claims an access rule the model does not have. The
 * tests and the mutations hold each apart.
 *
 * The gap register reads several runs together. A label MISSING in one run
 * and RESOLVED in another is a **fixture gap**: this story does not build the
 * thing that would say it. A label MISSING in every run is a **modelling
 * gap**: the model cannot say it at all. Printing the two as one list sends
 * fixture gaps to the modelling table, which is the mistake the precedent
 * records. Gaps are ranked by how many independent scenarios hit them; one
 * is a wish, several from unrelated stories are the evidence a concept needs.
 * The gap's *kind* is authored on the screen, never inferred here.
 *
 * Classification: MACHINERY.
 */

import type { Answer, Run } from "./world.js";

export const AVAILABILITIES = ["RESOLVED", "NOT_YET", "MISSING", "WITHHELD"] as const;
export type Availability = (typeof AVAILABILITIES)[number];

/** From corpus/vocabulary.md, "Gap kinds". Authored on the screen; the machinery only carries it. */
export const GAP_KINDS = [
  "MISSING_DOMAIN_FACT",
  "MISSING_SEMANTIC_PROJECTION",
  "MISSING_PROVENANCE",
  "MISSING_AUTHORIZATION_RULE",
  "MISSING_TEMPORAL_RECONSTRUCTION",
  "UX_ONLY_PRESENTATION",
] as const;
export type GapKind = (typeof GAP_KINDS)[number];

export interface ScreenLabel {
  readonly label: string;
  /** Viewers this label is withheld from. A presentation judgement; the model does not enforce it. */
  readonly withheldFrom?: readonly string[] | undefined;
  /** What kind of gap it is when the model never says it. Authored. */
  readonly ifMissing?: GapKind | undefined;
}

export interface Screen {
  readonly id: string;
  readonly name: string;
  readonly labels: readonly ScreenLabel[];
}

export type LabelAvailability =
  | { readonly label: string; readonly availability: "RESOLVED"; readonly answer: Answer }
  | { readonly label: string; readonly availability: "NOT_YET"; readonly knownFrom: string }
  | { readonly label: string; readonly availability: "MISSING"; readonly reason: "NO_VIEW" | "NEVER_ANSWERED"; readonly ifMissing?: GapKind }
  | { readonly label: string; readonly availability: "WITHHELD"; readonly from: string };

export interface ScreenResolution {
  readonly screen: Screen;
  readonly scenario: string;
  readonly moment: number;
  readonly at: string;
  readonly viewer?: string;
  readonly labels: readonly LabelAvailability[];
}

function checkScreen(screen: Screen): void {
  if (screen.id.trim() === "" || screen.name.trim() === "") throw new Error("A screen needs an id and a name");
  const seen = new Set<string>();
  for (const entry of screen.labels) {
    if (entry.label.trim() === "") throw new Error(`Screen "${screen.id}" declares an empty label`);
    if (seen.has(entry.label)) throw new Error(`Screen "${screen.id}" declares "${entry.label}" twice`);
    seen.add(entry.label);
    if (entry.ifMissing !== undefined && !GAP_KINDS.includes(entry.ifMissing)) {
      throw new Error(`Screen "${screen.id}" label "${entry.label}" names gap kind "${entry.ifMissing}"; one of ${GAP_KINDS.join(", ")}`);
    }
  }
}

/** Resolve a screen's labels at one moment of a run, for a viewer. */
export function resolveScreen<S>(run: Run<S>, screen: Screen, moment: number, viewer?: string): ScreenResolution {
  checkScreen(screen);
  const current = run.moments[moment];
  if (current === undefined) throw new Error(`Run of "${run.scenario.id}" has no moment ${moment}; it has ${run.moments.length}`);
  const labels: LabelAvailability[] = screen.labels.map((declared) => {
    const label = declared.label;
    if (viewer !== undefined && (declared.withheldFrom ?? []).includes(viewer)) {
      return { label, availability: "WITHHELD", from: viewer };
    }
    if (!(label in run.domain.views)) {
      return { label, availability: "MISSING", reason: "NO_VIEW", ...(declared.ifMissing === undefined ? {} : { ifMissing: declared.ifMissing }) };
    }
    const answer = current.answers[label];
    if (answer !== undefined) return { label, availability: "RESOLVED", answer };
    const later = run.moments.slice(moment + 1).find((entry) => entry.answers[label] !== undefined);
    if (later !== undefined) return { label, availability: "NOT_YET", knownFrom: later.at };
    return { label, availability: "MISSING", reason: "NEVER_ANSWERED", ...(declared.ifMissing === undefined ? {} : { ifMissing: declared.ifMissing }) };
  });
  return {
    screen,
    scenario: run.scenario.id,
    moment,
    at: current.at,
    ...(viewer === undefined ? {} : { viewer }),
    labels,
  };
}

export interface GapEntry {
  readonly screen: string;
  readonly label: string;
  /** MODELLING: no run ever says it. FIXTURE: some run does, this one does not. */
  readonly kind: "MODELLING" | "FIXTURE";
  readonly ifMissing?: GapKind;
  /** Whether no view declares the label at all (a modelling gap by construction). */
  readonly noView: boolean;
  /** Scenario ids in which the label is missing at the final moment. */
  readonly hitBy: readonly string[];
  /** Scenario ids in which the label resolves at some moment. */
  readonly resolvedIn: readonly string[];
}

/**
 * Gaps across several runs of one domain, ranked by how many independent
 * scenarios hit them. Read at the final moment of each run, so NOT_YET never
 * counts as a gap.
 */
export function gapRegister<S>(runs: readonly Run<S>[], screens: readonly Screen[]): readonly GapEntry[] {
  const out: GapEntry[] = [];
  for (const screen of screens) {
    checkScreen(screen);
    for (const declared of screen.labels) {
      const hitBy: string[] = [];
      const resolvedIn: string[] = [];
      let noView = false;
      for (const run of runs) {
        const last = run.moments.length - 1;
        if (last < 0) continue;
        const resolution = resolveScreen(run, screen, last).labels.find((entry) => entry.label === declared.label);
        if (resolution === undefined) continue;
        if (resolution.availability === "RESOLVED") resolvedIn.push(run.scenario.id);
        else if (resolution.availability === "MISSING") {
          hitBy.push(run.scenario.id);
          if (resolution.reason === "NO_VIEW") noView = true;
        }
      }
      if (hitBy.length === 0) continue;
      out.push({
        screen: screen.id,
        label: declared.label,
        kind: resolvedIn.length === 0 ? "MODELLING" : "FIXTURE",
        ...(declared.ifMissing === undefined ? {} : { ifMissing: declared.ifMissing }),
        noView,
        hitBy: [...hitBy].sort(),
        resolvedIn: [...resolvedIn].sort(),
      });
    }
  }
  return out.sort((a, b) => b.hitBy.length - a.hitBy.length || a.kind.localeCompare(b.kind) || a.label.localeCompare(b.label) || a.screen.localeCompare(b.screen));
}
