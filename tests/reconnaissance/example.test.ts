/**
 * The worked example, end to end: the same files `npm run recon` renders.
 *
 * This is the single witness for the reconnaissance machinery, and the test
 * that checks the committed briefs are what the machinery produces today. It
 * also demonstrates the loop the skill describes: a partial model, a brief
 * that exposes a frontier, findings that extend the model, and a second walk
 * that reaches what the first could not.
 */

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { deliverHtml, readProvenance, texts } from "../../src/presentation/index.js";
import {
  analyseChange,
  budget,
  buildWorkingModel,
  mergeModelInputs,
  modelDigest,
  productDocument,
  productModelDocument,
  renderEstimatorBrief,
  renderInvestigationBrief,
  renderProductDocumentation,
  renderProductModel,
  renderProposal,
  renderWireframe,
  semanticDelta,
  standing,
  wireframeDocument,
  workBreakdown,
} from "../../src/reconnaissance/index.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const EXAMPLE = path.join(ROOT, "docs", "reconnaissance", "example");

const read = (file: string) => JSON.parse(readFileSync(path.join(EXAMPLE, file), "utf8"));
const text = (file: string) => readFileSync(path.join(EXAMPLE, file), "utf8").replace(/\r\n/g, "\n");

const initialInput = read("working-model.json");
const findingsInput = read("investigation-findings.json");
const analysisInput = read("change-analysis.json");
const pageInput = read("documentation.json");
const proposalInput = read("proposal.json");

const initial = buildWorkingModel(initialInput);
const extended = buildWorkingModel(mergeModelInputs(initialInput, findingsInput));
const limits = budget(analysisInput.budget);

const before = analyseChange(initial, semanticDelta(initial, analysisInput.delta), limits);
const after = analyseChange(extended, semanticDelta(extended, analysisInput.delta), limits);
const breakdown = workBreakdown(after, analysisInput.breakdown);

describe("the worked example runs the whole loop", () => {
  it("starts from a partial model that knows nothing downstream of production release", () => {
    expect(before.propagation.reach.map((entry) => entry.concept)).toContain("ProductionRelease");
    expect(before.propagation.reach.map((entry) => entry.concept)).not.toContain("PlanningDemand");
    expect(before.threads.some((thread) => thread.kind === "FRONTIER" && thread.concept === "ProductionRelease")).toBe(true);
  });

  it("reaches planning demand, ERP export, the ERP, the report and the screen once findings are recorded", () => {
    const reached = after.propagation.reach.map((entry) => entry.concept);
    for (const concept of ["PlanningDemand", "ErpExport", "Erp", "OutstandingOrdersReport", "ApprovalPage", "CustomerNotification"]) {
      expect(reached, concept).toContain(concept);
    }
    expect(after.propagation.reach.length).toBeGreaterThan(before.propagation.reach.length);
  });

  it("strengthens a suspected relationship into an inferred one without making it accepted", () => {
    expect(standing(initial, "P-NOTIFY-1")).toMatchObject({ summary: "SUSPECTED", accepted: false });
    expect(standing(extended, "P-NOTIFY-1")).toMatchObject({ summary: "INFERRED", accepted: false });
  });

  it("preserves the immutability contradiction the investigation found", () => {
    expect(standing(initial, "P-APPROVED-1").summary).toBe("DEMONSTRATED");
    expect(standing(extended, "P-APPROVED-1").summary).toBe("CONTRADICTED");
    expect(after.conflicts.map((conflict) => conflict.id)).toEqual(["C-1"]);
    // The estimate for work touching the contradicted rule is forced low.
    expect(breakdown.workItems.find((item) => item.id === "W8")?.evidenceConfidence).toBe("low");
  });

  it("never reaches the inventory or ledger corners", () => {
    const reached = new Set(after.propagation.reach.map((entry) => entry.concept));
    for (const concept of ["StockReservation", "ReserveStock", "Warehouse", "MonthEndClose", "GeneralLedger"]) {
      expect(reached.has(concept), concept).toBe(false);
    }
  });

  it("produces a decomposed, ranged, scenario-bearing estimate with its arithmetic beside its judgement", () => {
    expect(breakdown.aggregate).toEqual({ low: 7, high: 15 });
    expect(breakdown.planning?.range).toEqual({ low: 6, high: 11 });
    expect(breakdown.scenarios.map((scenario) => [scenario.id, scenario.range])).toEqual([
      ["S1", { low: 10, high: 20 }],
      ["S2", { low: 12, high: 24 }],
    ]);
    expect(breakdown.confidence).toBe("low");
    expect(breakdown.workItems.filter((item) => item.confidence === "low").map((item) => item.id)).toEqual(["W5", "W8"]);
  });

  it("totals changing the system apart from verifying what must not change", () => {
    expect(breakdown.aggregateByKind).toEqual({ CHANGE: { low: 6, high: 13 }, VERIFICATION: { low: 1, high: 2 } });
    expect(text("estimator-brief.md")).toContain("of which changing the system 6-13 engineering-days and verifying what must not change 1-2 engineering-days");
  });

  it("grounds the changed concepts on what the model understands about them, not at high by default", () => {
    expect(after.seeds.map((seed) => [seed.concept, seed.best, seed.contradicted, seed.confidence])).toEqual([
      ["ApprovalRecord", "INFERRED", false, "medium"],
      ["Approve", "DEMONSTRATED", false, "high"],
      ["Approved", "DEMONSTRATED", true, "medium"],
    ]);
    expect(text("estimator-brief.md")).toContain("| STATE | Approved | changed directly | understood at best DEMONSTRATED (part contradicted) | medium |");
  });

  it("follows the delta's own relationships at every budget and never files them as declined", () => {
    const quick = analyseChange(extended, semanticDelta(extended, analysisInput.delta), budget("quick"));
    expect(quick.propagation.proposed).toEqual(["DELTA-1", "DELTA-2", "DELTA-3"]);
    expect(quick.propagation.declined.some((entry) => entry.proposition.startsWith("DELTA-"))).toBe(false);
  });

  it("keeps the committed briefs current and byte-identical across runs", () => {
    const investigation = renderInvestigationBrief(before);
    const estimator = renderEstimatorBrief(after, breakdown);
    expect(renderInvestigationBrief(before)).toBe(investigation);
    expect(renderEstimatorBrief(after, breakdown)).toBe(estimator);
    expect(text("investigation-brief.md")).toBe(investigation);
    expect(text("estimator-brief.md")).toBe(estimator);
  });

  it("keeps the committed documentation page current, over the model alone, with the request under requested changes", () => {
    const page = renderProductDocumentation(extended, { ...pageInput, requests: [analysisInput.delta] });
    expect(renderProductDocumentation(extended, { ...pageInput, requests: [analysisInput.delta] })).toBe(page);
    expect(text("product-documentation.md")).toBe(page);
    expect(page).toContain("# Order approval");
    // The page ends by naming the model it was rendered from, and the digest is the extended model's, not the initial one's.
    expect(readProvenance(page)).toEqual({ model: modelDigest(extended) });
    expect(modelDigest(initial)).not.toBe(modelDigest(extended));
    expect(page).toContain("| Approved | STATE | DEMONSTRATED (part contradicted), medium |");
    // Every rule says which layers it was read at, so a statement read at one layer alone shows as such.
    expect(page).toContain("  DEMONSTRATED, confidence high, accepted (asserts: E-DOC-7.5; demonstrates: E-TEST-RELEASE; implements: E-APPROVED-EVENT, E-RELEASE-HANDLER) [read at docs, orders]");
    expect(page).toContain("  INFERRED, confidence low, candidate (implements: E-REPORT-QUERY) [read at orders]");
    expect(page).toContain("- Open conflict C-1:");
    expect(page).toContain("- Requested: Orders above EUR 50,000 require finance approval");
    expect(page).toContain("| P-APPROVE-1: Approve order requires Manager approval authority | supports |");
    expect(page).not.toContain("StockReservation");
    expect(page).not.toContain("engineering-days");
  });

  it("builds the page as a document that encodes no markup, and delivers the same document as the committed HTML portal", () => {
    const document = productDocument(extended, { ...pageInput, requests: [analysisInput.delta] });
    for (const value of texts(document)) {
      expect(value, value).not.toMatch(/<[a-z/!]|class=|&lt;|&amp;|\|\s---|^- |  $/i);
    }
    expect(document.sections.map((entry) => entry.id)).toEqual([
      "purpose",
      "concepts",
      "relationships",
      "rules",
      "permissions",
      "workflows",
      "ui",
      "discrepancies",
      "unknowns",
      "evidence",
    ]);
    const html = deliverHtml(document);
    expect(text("product-documentation.html")).toBe(html);
    expect(html).toContain('<section id="permissions-ManagerAuthority">');
    // The example's evidence is anchored under one role, so the matrix has one layer column.
    expect(html).toContain("<th>Permission</th><th>orders</th>");
    expect(html).toContain('<code>P-APPROVED-1</code> Approved orders cannot be edited. <span class="standing">[CONTRADICTED, low]</span>');
    expect(html).toContain('<nav class="contents">');
    expect(html).not.toMatch(/<script|https?:|url\(/i);
  });

  it("keeps the committed wireframe current: one screen per VIEW in the area, gaps in words, self-contained", () => {
    const input = { title: pageInput.title, roots: pageInput.roots };
    const sketch = renderWireframe(extended, input);
    expect(renderWireframe(extended, input)).toBe(sketch);
    expect(text("wireframe.html")).toBe(sketch);
    expect(sketch).toContain('id="screen-ApprovalPage"');
    expect(sketch).toContain('id="screen-OutstandingOrdersReport"');
    // The implementation excerpt says the approval screen shows approver and time, but no READS to the
    // approval record was ever recorded: the sketch renders the gap rather than the excerpt's hint.
    expect(sketch).toContain("Nothing recorded: no relationship says what this screen reads.");
    expect(sketch).toContain('requires Manager approval authority <span class="standing">[DEMONSTRATED, high]</span>');
    expect(sketch).toContain("No screen in this area shows Edit order (ACTION).");
    expect(sketch).not.toContain("StockReservation");
    expect(sketch).not.toMatch(/<script|https?:|url\(/i);
  });

  it("publishes the page and the sketch as one portal that says nothing they do not, and keeps the committed portal current", () => {
    const input = { ...pageInput, requests: [analysisInput.delta] };
    const page = productDocument(extended, input);
    const sketch = wireframeDocument(extended, { title: pageInput.title, roots: pageInput.roots });
    const portal = productModelDocument(extended, input);

    // Exactly the page's sections, then the sketch's screens with its disclaimer carried as a note, then one evidence index.
    const pageBody = page.sections.filter((entry) => entry.id !== "evidence");
    const sketchBody = sketch.sections.filter((entry) => entry.id !== "evidence");
    const evidence = page.sections.filter((entry) => entry.id === "evidence");
    expect(portal.sections.slice(0, pageBody.length)).toEqual(pageBody);
    expect(portal.sections.slice(-1)).toEqual(evidence);
    const screens = portal.sections.slice(pageBody.length, -1);
    expect(screens.length).toBe(sketchBody.length);
    expect(screens[0]?.blocks[0]).toEqual({ kind: "callout", role: "note", text: (sketch.front[0] as { text: string }).text });
    expect({ ...screens[0], blocks: screens[0]?.blocks.slice(1) }).toEqual(sketchBody[0]);
    expect(screens.slice(1)).toEqual(sketchBody.slice(1));
    expect(portal.front).toEqual(page.front);

    // The sketch's evidence index is the page's: same roots, same scope.
    expect(sketch.sections.find((entry) => entry.id === "evidence")?.blocks).toEqual(evidence[0]?.blocks);

    for (const value of texts(portal)) expect(value, value).not.toMatch(/<[a-z/!]|class=|&lt;/i);

    const html = renderProductModel(extended, input);
    expect(renderProductModel(extended, input)).toBe(html);
    expect(text("product-model.html")).toBe(html);
    expect(html).toContain('<section id="rules">');
    expect(html).toContain('<section class="screen" id="screen-ApprovalPage">');
    expect(html).toContain('<nav class="contents">');
    expect((html.match(/<h2>Evidence<\/h2>/g) ?? []).length).toBe(1);
    expect(html).not.toMatch(/<script|https?:|url\(/i);
  });

  it("keeps the committed proposal check current: a command the model does not know, structure nothing records, and a state offered as an action are gaps", () => {
    const check = renderProposal(extended, proposalInput);
    expect(renderProposal(extended, proposalInput)).toBe(check);
    expect(text("proposal-check.md")).toBe(check);
    expect(check).toContain('No concept named "Reject" is in the model.');
    expect(check).toContain("No relationship is recorded between Order and Approval record");
    expect(check).toContain("No relationship is recorded between Order and Customer");
    expect(check).toContain("Approved (STATE): RESOLVED");
    expect(check).toContain("- requires Manager approval authority [DEMONSTRATED]");
    expect(check).toContain("two panes, list left and detail right");
    // Nothing about the proposal became a proposition.
    expect(extended.concepts.has("Reject")).toBe(false);
  });

  it("writes briefs that say what they are not, and carry the chain from estimate to request", () => {
    const estimator = text("estimator-brief.md");
    expect(estimator).toContain("not a specification, a compliance opinion or a quotation");
    expect(estimator).toContain("## Why each work item exists");
    expect(estimator).toContain("ERP reads ERP export [INFERRED, candidate] evidence: E-ERP-CONTRACT");
    const investigation = text("investigation-brief.md");
    expect(investigation).toContain("reconnaissance findings rejected");
    expect(investigation).not.toContain("StockReservation");
  });
});
