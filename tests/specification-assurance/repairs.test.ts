/**
 * Repairs after the second blind round. Each case states what the round-2 reviewers found the preflight did
 * less precisely than the record: an ambiguity that held a clause although one implementation satisfies every
 * reading, a corner case that held a whole requirement, a safe clause shown without its condition, a
 * contradicted assertion that named evidence ids instead of the difference, and a preflight that never said
 * what the governing sources leave unauthorized.
 */

import { describe, expect, it } from "vitest";

import { preflight } from "../../.agents/skills/specification-assurance/machinery/documents.js";
import { deliverMarkdown } from "../../src/presentation/index.js";
import { build, finding, variant } from "./helpers.js";

const restore = (fields: Record<string, string>) =>
  build(variant("panel-extension", (j) => { Object.assign(j.discrepancies.find((d: { id: string }) => d.id === "X-RESTORE"), fields); }));

describe("an ambiguity that does not need to hold its clause", () => {
  it("without a safe reading or a case, the ambiguous clause waits", () => {
    const a = restore({});
    expect(a.preflight.clarify.map((c) => c.clause)).toEqual(["S-RESTORE"]);
  });

  it("with a reading that satisfies every interpretation, the clause proceeds with it and the question stays open", () => {
    const a = restore({ safeReading: "restore after both a dropped transport and a page reload." });
    expect(a.preflight.clarify).toEqual([]);
    expect(a.preflight.safe.find((s) => s.clause === "S-RESTORE")?.warnings).toContain("X-RESTORE");
    expect(finding(a, "X-RESTORE")?.note).toMatch(/Implement it so: restore after both/);
    expect(a.preflight.limits.join("\n")).toMatch(/Open: Does a reconnection/);
  });

  it("when the readings part only in one case, the clause proceeds and only that case waits", () => {
    const a = restore({ onlyWhen: "the host page itself is reloaded" });
    expect(a.preflight.clarify).toEqual([]);
    expect(a.preflight.safe.map((s) => s.clause)).toContain("S-RESTORE");
    expect(a.preflight.undecided).toEqual([{ clause: "S-RESTORE", when: "the host page itself is reloaded", because: "X-RESTORE" }]);
    expect(deliverMarkdown(preflight(a))).toMatch(/only in this case/);
  });

  it("an answered ambiguity leaves no undecided case", () => {
    const a = build(variant("panel-extension", (j) => {
      Object.assign(j.discrepancies.find((d: { id: string }) => d.id === "X-RESTORE"), { onlyWhen: "the host page itself is reloaded" });
      j.inquiry.model.propositions.push({ id: "A-RESTORE", kind: "STATEMENT", statement: "A reconnection excludes a page reload.", about: ["Host"] });
      j.inquiry.scopes["A-RESTORE"] = "TARGET";
      j.inquiry.model.bearings.push({ evidence: "E-SCOPE", proposition: "A-RESTORE", stance: "SUPPORTS" });
      j.inquiry.questions.find((q: { id: string }) => q.id === "Q-RESTORE").answeredBy = "A-RESTORE";
      j.inquiry.model.acceptances = [{ proposition: "A-RESTORE", provenance: { source: "spec-stable/Person/maintainer", method: "CONFIRMED", capturedAt: "2026-10-11T09:00:00Z" } }];
    }));
    expect(a.preflight.undecided).toEqual([]);
  });

  it("only an ambiguity may say how its clause proceeds", () =>
    expect(() => build(variant("panel-extension", (j) => { j.discrepancies.find((d: { id: string }) => d.id === "X-POLICY").safeReading = "x"; })))
      .toThrow(/those say how an AMBIGUITY lets its clause proceed/));
});

describe("the preflight says what the record holds", () => {
  it("a safe clause is shown with its condition", () => {
    const md = deliverMarkdown(preflight(build(variant("panel-extension", () => undefined))));
    expect(md).toMatch(/\| S-RESULT \|[^\n]*\| the panel is displayed during tool execution \|/);
  });

  it("a contradicted assertion states the difference, not only the evidence that shows it", () => {
    const a = build(variant("screen-handoff", () => undefined));
    expect(finding(a, "D-CONTRADICTED-KIT-ARCHIVE-NEW")?.note).toMatch(/"At r412 the app has no archive screen\."[^\n]*The archive page exists at r412\./);
  });

  it("what the governing sources are silent on is stated in the summary, with what holds it", () => {
    const a = build(variant("panel-extension", (j) => { j.decisions[0].blocks = ["S-ERROR-SILENT"]; }));
    expect(a.preflight.silences).toEqual([{ clause: "S-ERROR-SILENT", heldBy: ["DEC-1"] }]);
    const md = deliverMarkdown(preflight(a));
    expect(md).toMatch(/## Summary[\s\S]*say nothing on the following[\s\S]*S-ERROR-SILENT; candidate wait for DEC-1/);
  });

  it("a silence nothing decides says so", () => {
    const md = deliverMarkdown(preflight(build(variant("panel-extension", () => undefined))));
    expect(md).toMatch(/S-ERROR-SILENT; nothing in the record decides it/);
  });
});
