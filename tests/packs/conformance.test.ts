/**
 * The packs' conformance corpora, run: every case in packs/<pack>/conformance
 * and every cross-pack case in packs/witness/cases, each a JSON record of
 * inputs and observable readings, run through the frozen normative
 * machinery and checked field by field. No case is written in TypeScript.
 */

import { describe, expect, it } from "vitest";

import { casesDir, loadCases, loadPack, loadWorld, runCase } from "../../packs/bind.js";
import type { Case } from "../../packs/bind.js";
import type { Expected } from "./expect.js";
import { checkExpected } from "./expect.js";

const COMPLIANCE = /complian|complies|satisf|violat|conform/i;
const PACKS = ["dora", "gdpr", "nis2", "eu-2025-301"] as const;
const world = loadWorld();
const packs = new Map(PACKS.map((id) => [id, loadPack(id)] as const));

function runAll(cases: readonly Case[]): void {
  for (const c of cases) {
    it(`${c.id}: ${c.shows}`, () => {
      if (c.refused !== undefined) {
        expect(() => runCase(c, world, packs)).toThrow(new RegExp(c.refused.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
        return;
      }
      const evaluations = runCase(c, world, packs);
      expect(evaluations.map((e) => e.id).sort()).toEqual(c.requests.map((r) => r.id).sort());
      for (const [id, expected] of Object.entries(c.expected ?? {})) {
        const evaluation = evaluations.find((e) => e.id === id);
        expect(evaluation, `case ${c.id} expects ${id}`).toBeDefined();
        checkExpected(evaluation!, expected as Expected);
      }
      // No compliance word is produced by any reading of any pack.
      expect(JSON.stringify(evaluations)).not.toMatch(COMPLIANCE);
    });
  }
}

for (const id of PACKS) {
  describe(`${id} conformance corpus`, () => {
    const cases = loadCases(casesDir(id, "conformance"));
    it("holds at least one case per expectation and one refusal", () => {
      const pack = packs.get(id)!;
      for (const e of pack.expectations) {
        expect(cases.some((c) => c.requests.some((r) => r.expectation === e.point)), `${id} ${e.point} has a case`).toBe(true);
      }
      expect(cases.some((c) => c.refused !== undefined)).toBe(true);
    });
    runAll(cases);
  });
}

describe("cross-pack corpus", () => {
  runAll(loadCases(casesDir("witness", "cases")));
});
