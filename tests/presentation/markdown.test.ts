/**
 * The Markdown deliverer, over a hand-built document with no model behind it.
 *
 * What these tests guard: a rule losing the hard break that puts its standing
 * beneath its sentence; a run of entries broken up by blank lines, or an
 * absence separated from the list it closes; a table or a nested list
 * mis-shaped; a gap dropped; a standing mentioned in passing rendered with
 * its whole profile; drift between two deliveries of one document.
 */

import { describe, expect, it } from "vitest";

import { gap, item, link, list, paragraph, section, standing, table, text } from "../../src/presentation/document.js";
import type { Document, Grade } from "../../src/presentation/document.js";
import { deliverMarkdown, standingLine } from "../../src/presentation/markdown.js";

const demonstrated: Grade = {
  summary: "DEMONSTRATED",
  confidence: "high",
  accepted: true,
  settled: false,
  supports: [
    { licence: "asserts", evidence: ["E-DOC"] },
    { licence: "demonstrates", evidence: ["E-TEST"] },
  ],
  contradicts: [],
};
const disputed: Grade = { summary: "CONTRADICTED", confidence: "low", accepted: false, settled: true, supports: [{ licence: "implements", evidence: ["E-CODE"] }], contradicts: ["E-ADMIN"] };

const document: Document = {
  title: "Order approval",
  front: [{ kind: "callout", role: "disclaimer", text: "Not a specification." }],
  sections: [
    section("rules", "Rules", [
      paragraph("Statements the model holds."),
      { kind: "rule", label: "P-1", text: "Approved orders cannot be edited.", grade: demonstrated, layers: ["docs", "orders"], observations: [] },
      { kind: "rule", label: "P-2", text: "An administrator may edit.", grade: disputed, layers: [], settlement: "settled by po on 2026-09-01.", note: "From the endpoint.", observations: [] },
      gap("P-3: nothing bears on it."),
      list([item("Questions live elsewhere.")]),
    ]),
    section("concepts", "Concepts", [table(["Concept", "Kind"], [[[text("Order")], [text("ENTITY")]], [[text("Approve")], [text("")]]])]),
    section("workflows", "Workflows", [list([item([text("Approve: requires Manager "), standing(demonstrated), text("; "), link("rules", "see rules")], [[text("child one")], [text("child two")]])])]),
    section("evidence", "Evidence", [{ kind: "evidence", items: [{ id: "E-DOC", category: "DOCUMENTATION", anchor: "docs/Section/7.3", revision: "v7", excerpt: "Once approved." }] }]),
    section("nothing", "Nothing", [{ kind: "evidence", items: [] }]),
  ],
};

const markdown = deliverMarkdown(document);

describe("the Markdown deliverer", () => {
  it("renders a rule as its sentence with a hard break, then its standing line, then what was decided and noted", () => {
    expect(markdown).toContain(
      ["- P-1: Approved orders cannot be edited.  ", "  DEMONSTRATED, confidence high, accepted (asserts: E-DOC; demonstrates: E-TEST) [read at docs, orders]"].join("\n"),
    );
    expect(markdown).toContain(
      [
        "- P-2: An administrator may edit.  ",
        "  CONTRADICTED, confidence low, candidate, settled (implements: E-CODE; contradicted by: E-ADMIN)",
        "  settled by po on 2026-09-01.",
        "  Note: From the endpoint.",
      ].join("\n"),
    );
  });

  it("runs entries, a gap and a closing list item together as one list, and closes the run with one blank line", () => {
    expect(markdown).toContain(["  Note: From the endpoint.", "- P-3: nothing bears on it.", "- Questions live elsewhere.", "", "## Concepts"].join("\n"));
  });

  it("separates a paragraph from what follows with a blank line, and headings from their content", () => {
    expect(markdown).toContain(["## Rules", "", "Statements the model holds.", "", "- P-1:"].join("\n"));
  });

  it("renders a table with a separator row and empty cells kept", () => {
    expect(markdown).toContain(["| Concept | Kind |", "| --- | --- |", "| Order | ENTITY |", "| Approve |  |"].join("\n"));
  });

  it("abbreviates a standing mentioned in passing to its word, renders a link, and nests children two spaces in", () => {
    expect(markdown).toContain(["- Approve: requires Manager [DEMONSTRATED]; [see rules](#rules)", "  - child one", "  - child two"].join("\n"));
  });

  it("renders evidence the way the briefs always have, and says when none is cited", () => {
    expect(markdown).toContain("- `E-DOC` DOCUMENTATION docs/Section/7.3 @ v7 -- Once approved.");
    expect(markdown).toContain(["## Nothing", "", "- none cited", ""].join("\n"));
  });

  it("renders callouts as blockquotes and ends with exactly one newline", () => {
    expect(markdown.startsWith("# Order approval\n\n> Not a specification.\n\n## Rules")).toBe(true);
    expect(markdown.endsWith("- none cited\n")).toBe(true);
  });

  it("exposes the standing line for the briefs, which still render themselves", () => {
    expect(standingLine(disputed)).toBe("CONTRADICTED, confidence low, candidate, settled (implements: E-CODE; contradicted by: E-ADMIN)");
  });

  it("delivers the same document to the same bytes", () => {
    expect(deliverMarkdown(document)).toBe(markdown);
  });
});
