/**
 * The frozen contract (2026-10-10). After three blind evaluation rounds the skill's claim was narrowed to what
 * held in all of them: authority and provenance structure, decision ownership, evidence limitations and the
 * do-not-copy classification. Blocks and waiting cases are advisory candidates that an independent reviewer
 * confirms; no document may present them as a gate, and none may claim a clause is safe to implement.
 */

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { CONTRACT } from "../../.agents/skills/specification-assurance/machinery/assurance.js";
import { authorityMap, conformanceReport, discrepancyRegister, preflight, requirementRegister } from "../../.agents/skills/specification-assurance/machinery/documents.js";
import { deliverMarkdown } from "../../src/presentation/index.js";
import { ROOT, SKILL, build, fixture } from "./helpers.js";

const documents = (name: "panel-extension" | "screen-handoff") => {
  const a = build(fixture(name));
  return [authorityMap(a), requirementRegister(a), discrepancyRegister(a), preflight(a), conformanceReport(a)].filter((d) => d !== undefined).map((d) => deliverMarkdown(d!));
};

describe("the frozen contract", () => {
  it("names the frozen claims and the advisory status of every wait", () => {
    expect(CONTRACT.frozen).toBe("2026-10-10");
    expect(CONTRACT.claims).toHaveLength(4);
    expect(CONTRACT.advisory).toMatch(/advisory and need an independent reviewer's confirmation/);
    expect(CONTRACT.advisory).toMatch(/not a conformance oracle and not an implementation gate/);
  });

  it("every document carries the contract", () => {
    for (const name of ["panel-extension", "screen-handoff"] as const) for (const md of documents(name)) expect(md).toContain(CONTRACT.advisory);
  });

  it("no document presents a wait as a gate or a clause as safe to implement", () => {
    for (const name of ["panel-extension", "screen-handoff"] as const) {
      for (const md of documents(name)) {
        expect(md).not.toMatch(/Do not implement yet/);
        expect(md).not.toMatch(/Safe to implement/);
        expect(md).not.toMatch(/^## Blocking/m);
      }
    }
    const md = deliverMarkdown(preflight(build(fixture("panel-extension"))));
    expect(md).toMatch(/## Candidate waits \(advisory; an independent reviewer confirms each\)/);
    expect(md).toMatch(/Nothing in this section prevents implementation by itself/);
  });

  it("the derived data carries the contract", () => {
    const out = mkdtempSync(path.join(tmpdir(), "sa-contract-"));
    execFileSync(process.execPath, [path.join(SKILL, "tools", "assure.mjs"), "render", path.join(SKILL, "examples", "panel-extension", "assurance.input.json"), "--out", out], { cwd: ROOT, encoding: "utf8" });
    const data = JSON.parse(readFileSync(path.join(out, "assurance.json"), "utf8")) as { contract: typeof CONTRACT };
    expect(data.contract.advisory).toBe(CONTRACT.advisory);
  });
});
