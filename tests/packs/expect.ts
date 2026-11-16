/**
 * What a conformance case may expect of an evaluation, and how it is checked:
 * observable readings only, never a TypeScript detail. A future independent
 * implementation checks the same fields from the same JSON.
 */

import { expect } from "vitest";

import type { Evaluation } from "../../src/normative/index.js";

export interface Expected {
  readonly applicability?: string;
  readonly expectationReading?: string;
  /** proposition -> condition state */
  readonly conditions?: Readonly<Record<string, string>>;
  readonly requirement?: string;
  /** proposition -> standing */
  readonly leaves?: Readonly<Record<string, string>>;
  readonly population?: { readonly standing?: string; readonly counts?: Readonly<Record<string, number>>; readonly members?: Readonly<Record<string, string>> };
  readonly time?: { readonly reading?: string; readonly standing?: string; readonly members?: Readonly<Record<string, string>>; readonly uncovered?: readonly (readonly [string, string])[] };
  readonly parameters?: readonly { readonly name: string; readonly state: string }[];
  readonly priority?: Readonly<Partial<Record<"conflicts" | "displacedBy" | "prevailsOver" | "unsettled" | "readAgainst" | "atOtherMoments", readonly string[]>>>;
  readonly restsOn?: readonly string[];
  readonly notRestsOn?: readonly string[];
  /** Each must be a substring of at least one qualification. */
  readonly qualifications?: readonly string[];
  readonly notQualifications?: readonly string[];
  /** Each must be a substring of the summary. */
  readonly summary?: readonly string[];
}

export function checkExpected(evaluation: Evaluation, expected: Expected): void {
  const where = `evaluation ${evaluation.id}`;
  if (expected.applicability !== undefined) expect(evaluation.applicability.reading, `${where} applicability`).toBe(expected.applicability);
  if (expected.expectationReading !== undefined) expect(evaluation.expectationReading.standing, `${where} expectation reading`).toBe(expected.expectationReading);
  for (const [proposition, state] of Object.entries(expected.conditions ?? {})) {
    const condition = evaluation.applicability.conditions.find((c) => c.proposition === proposition);
    expect(condition, `${where} condition ${proposition}`).toBeDefined();
    expect(condition?.state, `${where} condition ${proposition}`).toBe(state);
  }
  if (expected.requirement !== undefined) expect(evaluation.requirement?.standing, `${where} requirement`).toBe(expected.requirement);
  for (const [proposition, standing] of Object.entries(expected.leaves ?? {})) {
    expect(evaluation.requirement?.leaves.find((l) => l.proposition === proposition)?.standing, `${where} leaf ${proposition}`).toBe(standing);
  }
  if (expected.population !== undefined) {
    if (expected.population.standing !== undefined) expect(evaluation.population?.standing, `${where} population`).toBe(expected.population.standing);
    for (const [summary, count] of Object.entries(expected.population.counts ?? {})) {
      expect(evaluation.population?.counts[summary as keyof typeof evaluation.population.counts], `${where} population count ${summary}`).toBe(count);
    }
    for (const [member, standing] of Object.entries(expected.population.members ?? {})) {
      expect(evaluation.population?.members.find((m) => m.member === member)?.standing, `${where} member ${member}`).toBe(standing);
    }
  }
  if (expected.time !== undefined) {
    if (expected.time.reading !== undefined) expect(evaluation.time?.reading, `${where} time reading`).toBe(expected.time.reading);
    if (expected.time.standing !== undefined) expect(evaluation.time?.standing, `${where} time standing`).toBe(expected.time.standing);
    for (const [member, reading] of Object.entries(expected.time.members ?? {})) {
      expect(evaluation.time?.members?.find((m) => m.member === member)?.reading, `${where} time member ${member}`).toBe(reading);
    }
    if (expected.time.uncovered !== undefined) {
      expect(evaluation.time?.uncovered.map((p) => [p.start, p.end]), `${where} uncovered`).toEqual(expected.time.uncovered.map((p) => [p[0], p[1]]));
    }
  }
  if (expected.parameters !== undefined) {
    expect(evaluation.parameters.map((p) => ({ name: p.name, state: p.state })), `${where} parameters`).toEqual(expected.parameters);
  }
  for (const [field, ids] of Object.entries(expected.priority ?? {})) {
    expect(evaluation.priority[field as keyof Evaluation["priority"]], `${where} priority.${field}`).toEqual(ids);
  }
  for (const id of expected.restsOn ?? []) expect(evaluation.restsOn, `${where} rests on ${id}`).toContain(id);
  for (const id of expected.notRestsOn ?? []) expect(evaluation.restsOn, `${where} must not rest on ${id}`).not.toContain(id);
  for (const text of expected.qualifications ?? []) {
    expect(evaluation.qualifications.some((q) => q.includes(text)), `${where} qualification containing: ${text}\n${evaluation.qualifications.join("\n")}`).toBe(true);
  }
  for (const text of expected.notQualifications ?? []) {
    expect(evaluation.qualifications.some((q) => q.includes(text)), `${where} must carry no qualification containing: ${text}`).toBe(false);
  }
  for (const text of expected.summary ?? []) expect(evaluation.explanation.summary, `${where} summary`).toContain(text);
}
