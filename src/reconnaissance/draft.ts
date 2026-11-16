/**
 * A check over an authored functional draft, against the model it claims to
 * be written from.
 *
 * The evidence pages and the sketch are generated, and machinery refuses a
 * malformed record, a colliding identifier or an invented standing on the
 * way. The functional draft and its differences are authored by an agent
 * from the model, and until this module nothing checked them at all: a draft
 * could cite a rule that does not exist, promote a claimed proposition to a
 * fact, resolve a conflict the model records as undecided, leave a settled
 * rule's diverging implementation out of the differences, or assert a
 * consequence nothing in the model supports. Each of those was forbidden by
 * guidance and none was detectable; the first real run produced two of them,
 * and the second run, with this check in place, caught roughly sixty more
 * across five drafts that had already been handed over.
 *
 * This is a check over identifiers and standings, not over meaning. Its unit
 * is a **unit of prose**: a paragraph, a list item with its continuation
 * lines, or a table row (a table cell where the table has a "Why it matters"
 * column). A qualifier must share the unit with the claim it qualifies, so a
 * hard-wrapped sentence is read as one. It can see what the draft cites and
 * what the model holds about it; it cannot see whether a sentence is true.
 * The convention it relies on is small and documented in the skill: a
 * proposition, conflict or concept is cited as `[[ID]]`; the differences live
 * under a heading that contains "Current implementation differences"; a
 * consequence is a unit beginning "Why it matters:" or a cell under a column
 * so named.
 *
 * Findings, by kind:
 *
 *   UNKNOWN_CITATION             `[[X]]` is not a proposition, conflict or concept (or is an evidence id, which the draft does not cite)
 *   UNQUALIFIED_WEAK_CLAIM       an unsettled CLAIMED, SUSPECTED, UNSUPPORTED or CONTRADICTED proposition is cited in a unit with no qualifier
 *   FALSE_SETTLEMENT             a unit calls a proposition settled and the model holds no acceptance for it
 *   UNRESOLVED_CONFLICT_OMITTED  an open conflict in the area is never cited, so the draft may have resolved it silently
 *   DIFFERENCES_SECTION_MISSING  propositions need the differences section and no heading contains the phrase; reported once
 *   DIFFERENCE_OMITTED           a settled MEANING proposition with contradicting evidence, or a CONTRADICTED one, is not cited under the differences heading; only a settled rule contradicted by what runs or was built is called diverging (`isSettledRuleDivergence`)
 *   CONSEQUENCE_UNSUPPORTED      a "Why it matters" neither cites a proposition nor says the consequence is not established
 *
 * A settled proposition is exempt from the weak-claim rule whatever its
 * standing: a product owner's decision resting on testimony is told as
 * decided, and its standing stays visible where standings belong, on the
 * page. A CONSTRUCTION proposition (how the system is built) is never a
 * product difference and is not demanded in the differences.
 *
 * The result says, per rule, how many candidates it examined, and beside
 * that how many subjects the model holds in the area for the rule to be
 * about. A rule that examined nothing reports the same zero findings as a
 * rule that passed, and the two counts together say what the silence means:
 * zero examined of zero subjects is an area with nothing for the rule to
 * check (no open conflict, no unsettled weak proposition), and zero examined
 * of eleven subjects is a draft that never mentioned eleven things. On a
 * mature model the first is the common case and prints on every run; only
 * the second is worth a warning, and a report that could not tell them apart
 * printed the same sentence for both until nobody read it.
 *
 * Subjects, by rule: the citable identifiers in the area (propositions,
 * conflicts touching them, concepts); the unsettled propositions of weak
 * standing; the settled propositions; the open conflicts; the diverging or
 * contradicted MEANING propositions, once for the section and once per
 * omission; and the same diverging propositions again for consequences,
 * since each difference owes the reader a "Why it matters".
 *
 * The adversarial pass is a stage, not advice, and the check carries the part
 * of it that can be mechanical. Every draft says whether it was read against
 * the source by someone who did not write it: "Unreviewed against source."
 * or "Reviewed against source at revision X: N claims traced, M held, K
 * corrected." (REVIEW_LINE_MISSING). Given the review record (`input.review`,
 * the Markdown the reviewer wrote, citing `[[ID]]` with "held" or
 * "corrected"), the check reads back which cited propositions were traced,
 * compares the draft's line with the record (REVIEW_LINE_STALE), and reports
 * the must-trace classes the pass left untraced: propositions cited under
 * the differences, settled propositions, enforcement relationships and
 * diverging ones (REVIEW_COVERAGE_INCOMPLETE). The reading itself is the
 * reviewer's; what the check adds is that "reviewed" becomes a count rather
 * than a claim, and that the classes with the highest failure rate in the
 * first review cannot be sampled.
 *
 * Deterministic: a function of the model, the draft, the roots and the
 * review record. A clean check means the draft is consistent with the
 * model's identifiers and standings as far as the rules that fired; it does
 * not mean the draft is right.
 *
 * Classification: MACHINERY. The check enforces the drafting rules of the
 * reconnaissance skill's documentation workflow that can be enforced.
 */

import { documentationScope } from "./document.js";
import { isEnforcementClaim, isSettledRuleDivergence, openConflicts, standing } from "./model.js";
import type { WorkingModel } from "./model.js";

export const DRAFT_FINDING_KINDS = [
  "UNKNOWN_CITATION",
  "UNQUALIFIED_WEAK_CLAIM",
  "FALSE_SETTLEMENT",
  "UNRESOLVED_CONFLICT_OMITTED",
  "DIFFERENCES_SECTION_MISSING",
  "DIFFERENCE_OMITTED",
  "CONSEQUENCE_UNSUPPORTED",
  "REVIEW_LINE_MISSING",
  "REVIEW_LINE_STALE",
  "REVIEW_COVERAGE_INCOMPLETE",
] as const;

export type DraftFindingKind = (typeof DRAFT_FINDING_KINDS)[number];

export interface DraftFinding {
  readonly kind: DraftFindingKind;
  /** 1-based line in the draft where the unit begins; 0 when the finding is about the draft as a whole. */
  readonly line: number;
  readonly message: string;
}

export interface DraftCheck {
  /** Every id cited as `[[id]]`, in order of first appearance. */
  readonly citations: readonly string[];
  readonly findings: readonly DraftFinding[];
  /** How many candidates each rule examined. Zero means the rule never ran on this draft, not that it passed. */
  readonly examined: Readonly<Record<DraftFindingKind, number>>;
  /** How many subjects the model holds in the area for each rule. Zero examined of zero is healthy; zero examined of many is a draft that ignored them. */
  readonly subjects: Readonly<Record<DraftFindingKind, number>>;
  /**
   * Every proposition cited in more than one passage, with the sentences that
   * cite it, so the author can read them side by side. Not contradiction
   * detection, which the check cannot do; the re-reading nobody does over a
   * six-thousand-word draft, made small enough to do. Three of fourteen
   * findings in one adversarial review were two passages of one document
   * telling incompatible stories about one identifier, and every sentence
   * had passed.
   */
  readonly concordance: readonly Concordance[];
  /** What the draft says about its review: the line read back, or undefined when it carries none. */
  readonly stamp?: ReviewStamp;
  /** The review record read against the draft; present only when one was given. */
  readonly review?: ReviewCoverage;
}

export interface Concordance {
  readonly id: string;
  readonly passages: readonly { readonly line: number; readonly text: string }[];
}

/** The review line a draft carries. */
export type ReviewStamp =
  | { readonly reviewed: false }
  | { readonly reviewed: true; readonly revision: string; readonly traced: number; readonly held: number; readonly corrected: number };

export type ReviewVerdict = "HELD" | "CORRECTED" | "TRACED";

/** What a review record says about the draft's citations. */
export interface ReviewCoverage {
  /** The revision the record says the target was read at, when it says. */
  readonly revision?: string;
  /** Every proposition the record cites, with the verdict its passage carries, in order of first appearance. */
  readonly traced: readonly { readonly id: string; readonly verdict: ReviewVerdict; readonly line: number }[];
  /** Propositions the draft cites that the record never mentions. */
  readonly untraced: readonly string[];
  /** The untraced propositions in the classes the pass traces in full: cited under the differences, settled, enforcement, diverging. */
  readonly required: readonly string[];
}

export interface DraftInput {
  /** The area the draft documents; the same roots as its page file. */
  readonly roots: readonly string[];
  /** The review record, when the draft has been read against the source: the reviewer's Markdown, citing `[[ID]]` with "held" or "corrected". */
  readonly review?: string | undefined;
}

/**
 * The ways a unit may say that a claim is not established, matched by stem
 * so that "that person's word" and "a person's word" are one qualifier. A
 * check over words, not meaning: a writer can qualify wrongly and pass.
 */
export const QUALIFIER_PATTERNS: readonly RegExp[] = [
  /\bnot\s+(?:yet\s+)?established\b/i,
  /\bunestablished\b/i,
  /\b(?:un|not\s+(?:yet\s+)?)confirmed\b/i,
  /\bclaim(?:s|ed|ing)?\b/i,
  /\bsuspect(?:s|ed|ing)?\b/i,
  /\b(?:un|not\s+)supported\b/i,
  /\bnothing\s+bears\b/i,
  /\bperson's\s+word\b|\bword\s+(?:alone|only)\b/i,
  /\bname\s+(?:alone|only)\b|\bonly\s+(?:a|the)\s+name\b/i,
  /\b(?:un|not\s+)settled\b/i,
  /\bundecided\b/i,
  /\bunresolved\b/i,
  /\bdisput(?:e|ed|es|ing)\b/i,
  /\bcontradict(?:s|ed|ion|ing)?\b/i,
  /\bdisagree(?:s|d|ment)?\b/i,
  /\bdiverg(?:e|es|ed|ent|ence|ing)\b/i,
];

/** The qualifier words, for messages and documentation. */
export const QUALIFIERS: readonly string[] = [
  "not established",
  "unconfirmed",
  "claimed",
  "suspected",
  "unsupported",
  "nothing bears",
  "a person's word",
  "only a name",
  "not settled",
  "undecided",
  "unresolved",
  "disputed",
  "contradicted",
  "evidence disagrees",
  "diverges",
];

const WEAK: ReadonlySet<string> = new Set(["CLAIMED", "SUSPECTED", "UNSUPPORTED"]);
const CITATION = /\[\[([^\[\]\s]+)\]\]/g;
const HEADING = /^#{1,6}\s/;
const DIFFERENCES_PHRASE = /current implementation differences/i;
const LIST_ITEM = /^\s*(?:[-*+]|\d+[.)])\s+/;
const TABLE_ROW = /^\s*\|/;
const TABLE_SEPARATOR = /^\s*\|?\s*:?-{3,}/;
const CONSEQUENCE = /^\s*(?:[-*+]|\d+[.)])?\s*(?:\*\*|__)?\s*why it matters\s*(?:\*\*|__)?\s*[:.]/i;
const CONSEQUENCE_CELL = /^\s*(?:\*\*|__)?\s*why it matters\s*(?:\*\*|__)?\s*$/i;
const SETTLED = /\bsettled\b/i;
const REVIEWED_LINE = /\bReviewed against source at revision\s+`?([^\s`:]+)`?:\s*(\d+)\s+claims?\s+traced,\s*(\d+)\s+held,\s*(\d+)\s+corrected\./;
const UNREVIEWED_LINE = /\bUnreviewed against source\./;
const REVIEW_REVISION = /\b(?:read|reviewed|traced)\s+at\s+revision\s+`?([^\s`.,;]+)`?/i;
const HELD = /\bheld\b/i;
const CORRECTED = /\bcorrect(?:ed|ion)\b|\bwithdrawn\b/i;

/** The review line a draft carries, read back. */
export function readReviewStamp(draft: string): ReviewStamp | undefined {
  const reviewed = REVIEWED_LINE.exec(draft);
  if (reviewed !== null) {
    return { reviewed: true, revision: reviewed[1] ?? "", traced: Number(reviewed[2]), held: Number(reviewed[3]), corrected: Number(reviewed[4]) };
  }
  return UNREVIEWED_LINE.test(draft) ? { reviewed: false } : undefined;
}

/** The review line a draft should carry for a record, so the writer can paste it. */
export function reviewLine(coverage: ReviewCoverage): string {
  const held = coverage.traced.filter((entry) => entry.verdict === "HELD").length;
  const corrected = coverage.traced.filter((entry) => entry.verdict === "CORRECTED").length;
  return `Reviewed against source at revision ${coverage.revision ?? "unknown"}: ${coverage.traced.length} claims traced, ${held} held, ${corrected} corrected.`;
}
const NOT_SETTLED = /\b(?:not|never)\s+settled\b|\bunsettled\b/i;

/** Whether the prose of a unit, with its citations removed, qualifies its claim. An id such as P-CLAIM is not a hedge. */
function qualified(text: string): boolean {
  const prose = text.replace(CITATION, " ");
  return QUALIFIER_PATTERNS.some((pattern) => pattern.test(prose));
}

/** A unit of prose: what a qualifier must share with the claim it qualifies. */
interface Unit {
  readonly line: number;
  readonly text: string;
  readonly inDifferences: boolean;
  /** True for a "Why it matters" unit or cell. */
  readonly consequence: boolean;
}

function cells(row: string): string[] {
  const trimmed = row.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((cell) => cell.trim());
}

/** Cut the draft into units, noting which fall under the differences heading and which are consequences. */
function units(lines: readonly string[]): { readonly units: readonly Unit[]; readonly differencesHeading: number; readonly nearMiss?: string } {
  const out: Unit[] = [];
  let differencesHeading = -1;
  let nearMiss: string | undefined;
  let current: { line: number; parts: string[] } | undefined;
  let consequenceColumn = -1;
  const flush = () => {
    if (current !== undefined) {
      const text = current.parts.join(" ");
      out.push({ line: current.line, text, inDifferences: differencesHeading !== -1 && current.line > differencesHeading + 1, consequence: CONSEQUENCE.test(text) });
      current = undefined;
    }
  };
  lines.forEach((raw, index) => {
    const line = raw.replace(/\s+$/, "");
    const number = index + 1;
    if (line.trim() === "") {
      flush();
      consequenceColumn = -1;
      return;
    }
    if (HEADING.test(line)) {
      flush();
      consequenceColumn = -1;
      if (differencesHeading === -1 && DIFFERENCES_PHRASE.test(line)) differencesHeading = index;
      else if (differencesHeading === -1 && /difference/i.test(line)) nearMiss = line.trim();
      return;
    }
    if (TABLE_ROW.test(line)) {
      flush();
      if (TABLE_SEPARATOR.test(line)) return;
      const row = cells(line);
      const next = lines[index + 1];
      const isHeader = next !== undefined && TABLE_SEPARATOR.test(next);
      const inDifferences = differencesHeading !== -1 && index > differencesHeading;
      if (isHeader) {
        consequenceColumn = row.findIndex((cell) => CONSEQUENCE_CELL.test(cell));
        return;
      }
      const consequenceCell = consequenceColumn === -1 ? undefined : row[consequenceColumn];
      if (consequenceCell !== undefined) {
        out.push({ line: number, text: consequenceCell, inDifferences, consequence: true });
        const rest = row.filter((_, column) => column !== consequenceColumn).join(" | ");
        out.push({ line: number, text: rest, inDifferences, consequence: false });
        return;
      }
      const first = row[0];
      if (first !== undefined && CONSEQUENCE_CELL.test(first)) {
        out.push({ line: number, text: row.slice(1).join(" | "), inDifferences, consequence: true });
        return;
      }
      out.push({ line: number, text: row.join(" | "), inDifferences, consequence: false });
      return;
    }
    if (LIST_ITEM.test(line) || current === undefined) {
      flush();
      current = { line: number, parts: [line.trim()] };
      return;
    }
    current.parts.push(line.trim());
  });
  flush();
  return { units: out, differencesHeading, ...(nearMiss === undefined ? {} : { nearMiss }) };
}

export function checkDraft(model: WorkingModel, draft: string, input: DraftInput): DraftCheck {
  const scope = documentationScope(model, input.roots);
  const inScope = new Set([...scope.relationships, ...scope.statements].map((proposition) => proposition.id));
  const lines = draft.replace(/\r\n/g, "\n").split("\n");
  const parsed = units(lines);
  const hasDifferences = parsed.differencesHeading !== -1;

  const findings: DraftFinding[] = [];
  const citations: string[] = [];
  const cited = new Set<string>();
  const citedInDifferences = new Set<string>();
  const passages = new Map<string, { line: number; text: string }[]>();
  const examined: Record<DraftFindingKind, number> = {
    UNKNOWN_CITATION: 0,
    UNQUALIFIED_WEAK_CLAIM: 0,
    FALSE_SETTLEMENT: 0,
    UNRESOLVED_CONFLICT_OMITTED: 0,
    DIFFERENCES_SECTION_MISSING: 0,
    DIFFERENCE_OMITTED: 0,
    CONSEQUENCE_UNSUPPORTED: 0,
    REVIEW_LINE_MISSING: 0,
    REVIEW_LINE_STALE: 0,
    REVIEW_COVERAGE_INCOMPLETE: 0,
  };

  for (const unit of parsed.units) {
    const hedged = qualified(unit.text);
    // "Settled" is a strong word and is read at the sentence, not the paragraph: a decision
    // named in one sentence must not make every citation in the paragraph a settlement claim.
    const sentences = unit.text.split(/(?<=[.!?])\s+/);
    let citesSomething = false;
    for (const match of unit.text.matchAll(CITATION)) {
      const id = match[1];
      if (id === undefined) continue;
      const sentence = sentences.find((entry) => entry.includes(match[0])) ?? unit.text;
      const saysSettled = SETTLED.test(sentence) && !NOT_SETTLED.test(sentence);
      citesSomething = true;
      examined.UNKNOWN_CITATION += 1;
      if (!cited.has(id)) {
        cited.add(id);
        citations.push(id);
      }
      if (unit.inDifferences) citedInDifferences.add(id);
      const seen = passages.get(id) ?? [];
      if (!seen.some((entry) => entry.line === unit.line && entry.text === sentence)) seen.push({ line: unit.line, text: sentence });
      passages.set(id, seen);

      if (model.propositions.has(id)) {
        const grade = standing(model, id);
        const weakStanding = WEAK.has(grade.summary) || (grade.summary === "CONTRADICTED" && !unit.inDifferences);
        if (weakStanding && !grade.settled) {
          examined.UNQUALIFIED_WEAK_CLAIM += 1;
          if (!hedged) {
            findings.push({
              kind: "UNQUALIFIED_WEAK_CLAIM",
              line: unit.line,
              message: `${id} stands ${grade.summary} and nobody has settled it; the unit states it without a qualifier. Say that it is not established, or move it to the differences.`,
            });
          }
        }
        if (saysSettled) {
          examined.FALSE_SETTLEMENT += 1;
          if (!grade.settled) findings.push({ kind: "FALSE_SETTLEMENT", line: unit.line, message: `${id} is called settled; the model holds no acceptance for it.` });
        }
      } else if (model.conflicts.some((conflict) => conflict.id === id) || model.concepts.has(id)) {
        // A conflict or a concept: citable as such.
      } else if (model.evidence.has(id)) {
        findings.push({
          kind: "UNKNOWN_CITATION",
          line: unit.line,
          message: `${id} is an evidence id; the draft cites propositions, conflicts and concepts and leaves artefacts to the evidence pages.`,
        });
      } else {
        findings.push({ kind: "UNKNOWN_CITATION", line: unit.line, message: `${id} is not a proposition, conflict or concept in the model.` });
      }
    }
    if (unit.consequence && unit.inDifferences) {
      examined.CONSEQUENCE_UNSUPPORTED += 1;
      if (!citesSomething && !hedged) {
        findings.push({
          kind: "CONSEQUENCE_UNSUPPORTED",
          line: unit.line,
          message: "a consequence is a claim about the system: cite the proposition it rests on, or say that it is not established.",
        });
      }
    }
  }

  for (const conflict of openConflicts(model)) {
    if (!conflict.between.some((id) => inScope.has(id))) continue;
    examined.UNRESOLVED_CONFLICT_OMITTED += 1;
    if (cited.has(conflict.id)) continue;
    findings.push({
      kind: "UNRESOLVED_CONFLICT_OMITTED",
      line: 0,
      message: `open conflict ${conflict.id} (${conflict.between.join(" versus ")}) is never cited; the model records it as undecided and the draft may not decide it.`,
    });
  }

  const diverging: string[] = [];
  let weak = 0;
  let settled = 0;
  for (const id of [...inScope].sort()) {
    const grade = standing(model, id);
    if (grade.settled) settled += 1;
    else if (WEAK.has(grade.summary) || grade.summary === "CONTRADICTED") weak += 1;
    const proposition = model.propositions.get(id);
    if (proposition === undefined || proposition.subject === "CONSTRUCTION") continue;
    // A declaration nothing reaches is a difference too: the layer says one thing and nothing
    // running does it, which the reader must be told rather than shown as a disagreement.
    if ((grade.settled && grade.contradicts.length > 0) || grade.summary === "CONTRADICTED" || grade.supports.declares.length > 0) diverging.push(id);
  }
  const conflictsInScope = model.conflicts.filter((conflict) => conflict.between.some((id) => inScope.has(id)));
  const subjects: Record<DraftFindingKind, number> = {
    UNKNOWN_CITATION: inScope.size + conflictsInScope.length + scope.concepts.length,
    UNQUALIFIED_WEAK_CLAIM: weak,
    FALSE_SETTLEMENT: settled,
    UNRESOLVED_CONFLICT_OMITTED: examined.UNRESOLVED_CONFLICT_OMITTED,
    DIFFERENCES_SECTION_MISSING: diverging.length > 0 ? 1 : 0,
    DIFFERENCE_OMITTED: diverging.length,
    CONSEQUENCE_UNSUPPORTED: diverging.length,
    REVIEW_LINE_MISSING: 1,
    REVIEW_LINE_STALE: input.review === undefined ? 0 : 1,
    REVIEW_COVERAGE_INCOMPLETE: 0,
  };
  if (diverging.length > 0) {
    examined.DIFFERENCES_SECTION_MISSING = 1;
    if (!hasDifferences) {
      const near = parsed.nearMiss === undefined ? "" : ` A heading reads "${parsed.nearMiss}"; it must contain "Current implementation differences".`;
      findings.push({
        kind: "DIFFERENCES_SECTION_MISSING",
        line: 0,
        message: `${diverging.length} proposition(s) in the area diverge or are contradicted (${diverging.join(", ")}) and no heading contains "Current implementation differences".${near}`,
      });
    } else {
      for (const id of diverging) {
        examined.DIFFERENCE_OMITTED += 1;
        if (citedInDifferences.has(id)) continue;
        const grade = standing(model, id);
        const how =
          grade.settled && grade.contradicts.length > 0
            ? isSettledRuleDivergence(model, id)
              ? "settled with diverging evidence"
              : "settled and contradicted"
            : grade.summary === "CONTRADICTED"
              ? "contradicted"
              : `declared by an artefact nothing reaches (${grade.supports.declares.join(", ")})`;
        findings.push({
          kind: "DIFFERENCE_OMITTED",
          line: 0,
          message: `${id} is ${how} and is not cited under "Current implementation differences".`,
        });
      }
    }
  }

  // The adversarial pass: every draft says whether it was read against the source, and a
  // review record turns "reviewed" into counts the check can compare and a coverage it can name.
  const stamp = readReviewStamp(draft);
  examined.REVIEW_LINE_MISSING = 1;
  if (stamp === undefined) {
    findings.push({
      kind: "REVIEW_LINE_MISSING",
      line: 0,
      message: 'the draft does not say whether it was read against the source. Add "Unreviewed against source." or the line the review record yields ("Reviewed against source at revision X: N claims traced, M held, K corrected.").',
    });
  }
  let review: ReviewCoverage | undefined;
  if (input.review !== undefined) {
    review = coverage(model, input.review, citations, { citedInDifferences, diverging });
    examined.REVIEW_LINE_STALE = stamp === undefined ? 0 : 1;
    if (stamp !== undefined) {
      const expected = reviewLine(review);
      const actual = stamp.reviewed ? `Reviewed against source at revision ${stamp.revision}: ${stamp.traced} claims traced, ${stamp.held} held, ${stamp.corrected} corrected.` : "Unreviewed against source.";
      if (actual !== expected) {
        findings.push({ kind: "REVIEW_LINE_STALE", line: 0, message: `the draft says "${actual}" and the review record says "${expected}". Paste the record's line.` });
      }
    }
    const required = new Set([...citedInDifferences, ...diverging].filter((id) => model.propositions.has(id) && cited.has(id)));
    for (const id of citations) {
      if (!model.propositions.has(id)) continue;
      const grade = standing(model, id);
      const proposition = model.propositions.get(id);
      if (grade.settled || (proposition !== undefined && isEnforcementClaim(model.concepts, proposition))) required.add(id);
    }
    subjects.REVIEW_COVERAGE_INCOMPLETE = required.size;
    examined.REVIEW_COVERAGE_INCOMPLETE = required.size;
    if (review.required.length > 0) {
      findings.push({
        kind: "REVIEW_COVERAGE_INCOMPLETE",
        line: 0,
        message: `${review.required.length} of ${required.size} must-trace proposition(s) were not traced by the review (${review.required.join(", ")}): a difference, a settled rule, an enforcement or a diverging proposition is traced in full, never sampled.`,
      });
    }
  }

  findings.sort((a, b) => a.line - b.line || a.kind.localeCompare(b.kind) || a.message.localeCompare(b.message));
  const concordance: Concordance[] = [...passages.entries()]
    .filter(([id, entries]) => entries.length > 1 && model.propositions.has(id))
    .map(([id, entries]) => ({ id, passages: entries }))
    .sort((a, b) => a.id.localeCompare(b.id));
  return {
    citations,
    findings,
    examined,
    subjects,
    concordance,
    ...(stamp === undefined ? {} : { stamp }),
    ...(review === undefined ? {} : { review }),
  };
}

/** What a review record says about the draft's citations: which it traced, with what verdict, and which must-trace classes it missed. */
function coverage(
  model: WorkingModel,
  record: string,
  citations: readonly string[],
  classes: { readonly citedInDifferences: ReadonlySet<string>; readonly diverging: readonly string[] },
): ReviewCoverage {
  const lines = record.replace(/\r\n/g, "\n").split("\n");
  const parsed = units(lines);
  const traced: { id: string; verdict: ReviewVerdict; line: number }[] = [];
  const seen = new Map<string, number>();
  for (const unit of parsed.units) {
    const verdict: ReviewVerdict = CORRECTED.test(unit.text) ? "CORRECTED" : HELD.test(unit.text) ? "HELD" : "TRACED";
    for (const match of unit.text.matchAll(CITATION)) {
      const id = match[1];
      if (id === undefined || !model.propositions.has(id)) continue;
      const index = seen.get(id);
      if (index === undefined) {
        seen.set(id, traced.length);
        traced.push({ id, verdict, line: unit.line });
      } else {
        // A proposition traced in several passages: corrected wins over held, held over a bare mention.
        const current = traced[index];
        if (current !== undefined && rank(verdict) > rank(current.verdict)) traced[index] = { ...current, verdict };
      }
    }
  }
  const untraced = citations.filter((id) => model.propositions.has(id) && !seen.has(id));
  const required = untraced.filter((id) => {
    if (classes.citedInDifferences.has(id) || classes.diverging.includes(id)) return true;
    const grade = standing(model, id);
    const proposition = model.propositions.get(id);
    return grade.settled || (proposition !== undefined && isEnforcementClaim(model.concepts, proposition));
  });
  const revision = REVIEW_REVISION.exec(record)?.[1];
  return { ...(revision === undefined ? {} : { revision }), traced, untraced, required };
}

function rank(verdict: ReviewVerdict): number {
  return verdict === "CORRECTED" ? 2 : verdict === "HELD" ? 1 : 0;
}
