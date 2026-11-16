/**
 * Determinism is a property of the whole repository, not of any one module.
 *
 * Two guards, extracted from Situation Room:
 *   1. a lint: nothing in `src/` may reach for a nondeterministic source.
 *      Situation Room exempts its `src/world/` simulator; this repository has
 *      no world yet, so nothing is exempt.
 *   2. a reproducibility check: the same sequence run twice is byte-identical.
 */

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { createIds } from "../src/kernel/ids.js";
import { ScenarioClock, instant, minutes } from "../src/kernel/time.js";
import { attribute } from "../src/library/attributed.js";
import { provenance } from "../src/kernel/provenance.js";
import { subjectRef } from "../src/kernel/refs.js";
import { sourceFiles } from "./helpers/files.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const BANNED: ReadonlyArray<{ pattern: RegExp; why: string }> = [
  { pattern: /\bDate\.now\s*\(/, why: "Date.now()" },
  { pattern: /\bnew\s+Date\s*\(\s*\)/, why: "new Date() with no argument" },
  { pattern: /\bMath\.random\s*\(/, why: "Math.random()" },
  { pattern: /\brandomUUID\s*\(/, why: "randomUUID()" },
  { pattern: /\brandomBytes\s*\(/, why: "randomBytes()" },
  { pattern: /\bperformance\.now\s*\(/, why: "performance.now()" },
  { pattern: /\bprocess\.hrtime\b/, why: "process.hrtime" },
];

describe("determinism lint", () => {
  it("finds no nondeterministic source in src/, examples/ or packs/", () => {
    const files = [...sourceFiles(path.join(ROOT, "src")), ...sourceFiles(path.join(ROOT, "examples")), ...sourceFiles(path.join(ROOT, "packs"))];
    expect(files.length).toBeGreaterThan(0);

    const offences: string[] = [];
    for (const file of files) {
      const contents = readFileSync(file, "utf8");
      for (const { pattern, why } of BANNED) {
        if (pattern.test(contents)) offences.push(`${path.relative(ROOT, file)}: ${why}`);
      }
    }
    expect(offences).toEqual([]);
  });

  it("would actually catch a leak", () => {
    // Guards the guard: a lint whose patterns silently stopped matching is
    // worse than no lint, because it reports success.
    const leak = "const at = Date.now();\nconst r = Math.random();\nconst d = new Date();";
    const caught = BANNED.filter(({ pattern }) => pattern.test(leak)).map(({ why }) => why);
    expect(caught).toEqual(
      expect.arrayContaining(["Date.now()", "Math.random()", "new Date() with no argument"]),
    );
  });

  it("does not flag a Date constructed from an explicit value", () => {
    const legitimate = 'const parsed = new Date("2026-09-08T14:03:00Z");';
    expect(BANNED.filter(({ pattern }) => pattern.test(legitimate))).toEqual([]);
  });
});

describe("reproducibility", () => {
  function run(): string {
    const clock = new ScenarioClock(instant("2026-09-08T14:03:00Z"));
    const ids = createIds({ startAt: { CASE: 441, SIGN: 42 } });
    const crm = subjectRef("CRM", "System", "crm-mock");

    const steps: unknown[] = [];
    for (const prefix of ["CASE", "SIGN", "CASE"]) {
      clock.advanceBy(minutes(18));
      const id = ids.next(prefix);
      steps.push({
        id,
        at: clock.now(),
        value: attribute(
          id,
          "AUTHORITATIVE_FACT",
          provenance({ source: crm, method: "SUPPLIED", capturedAt: clock.now() }),
        ),
      });
    }
    return JSON.stringify(steps);
  }

  it("produces byte-identical output across runs", () => {
    expect(run()).toBe(run());
  });

  it("produces the identifiers and instants the scenario is written around", () => {
    expect(run()).toContain("CASE-441");
    expect(run()).toContain("SIGN-42");
    expect(run()).toContain("CASE-442");
    expect(run()).toContain("2026-09-08T14:21:00.000Z");
  });
});
