/**
 * The HTML deliverer, over a hand-built document with no model behind it.
 *
 * A deliverer knows a `Document` and nothing else; these tests prove it by
 * giving it one that no perspective produced. What they guard: a gap dropped
 * on the way to the page; a standing rendered without its word; text from
 * the document reaching the page unescaped; a page that reaches outside
 * itself; a section that cannot be cut out of the page by its id.
 */

import { describe, expect, it } from "vitest";

import { clause, gap, item, link, list, paragraph, section, texts } from "../../src/presentation/document.js";
import type { Document, Grade } from "../../src/presentation/document.js";
import { deliverHtml } from "../../src/presentation/html.js";

const inferred: Grade = { summary: "INFERRED", confidence: "low", accepted: false, settled: false, supports: [{ licence: "implements", evidence: ["E-1"] }], contradicts: [] };
const disputed: Grade = { summary: "CONTRADICTED", confidence: "low", accepted: false, settled: true, supports: [{ licence: "asserts", evidence: ["E-1"] }], contradicts: ["E-2"] };

const document: Document = {
  title: 'Widgets & "gadgets"',
  kicker: "A sketch",
  front: [{ kind: "callout", role: "disclaimer", text: "Not a <specification>." }],
  sections: [
    section("screens", "Screens", [list([item([link("screen-W", "Widget screen", "navigation")])])], [], "navigation"),
    section(
      "screen-W",
      "Widget screen",
      [paragraph("Understood INFERRED, medium.", "meta")],
      [
        section("W-shows", "Shows", [{ kind: "field", label: "Widget", category: "ENTITY", grade: inferred, parts: [clause("has Gadget (0..*)", inferred)] }], [], "region"),
        section("W-actions", "Actions", [{ kind: "action", label: "Ship", target: "action-W-Ship", grade: inferred, conditions: [gap("Authority not recorded.")] }], [], "region"),
        section("W-rules", "Rules", [{ kind: "rule", text: "Shipped widgets cannot be edited.", grade: disputed, layers: ["app", "ui"], observations: [{ id: "E-3", excerpt: "Edit greyed out" }] }], [], "region"),
        section("W-consequences", "What each action does", [], [section("action-W-Ship", "Ship", [clause("triggers Invoice", inferred)])], "consequences"),
      ],
      "screen",
    ),
    section("evidence", "Evidence", [{ kind: "evidence", items: [{ id: "E-1", category: "IMPLEMENTATION", anchor: "ui/Component/WidgetPage", revision: "r1", excerpt: "renders <Widget>" }] }]),
  ],
  colophon: "Generated; regenerate rather than edit.",
};

const html = deliverHtml(document);

describe("the HTML deliverer renders what the document says and decides only how", () => {
  it("renders every gap as a dashed box with its sentence", () => {
    expect(html).toContain('<li class="gap">Authority not recorded.</li>');
  });

  it("renders a standing as its word in brackets, with what says so and what disagrees", () => {
    expect(html).toContain('<span class="standing">[INFERRED, low]</span> <small class="says">E-1</small>');
    expect(html).toContain('<span class="standing">[CONTRADICTED, low, settled]</span> <small class="says">E-1; contradicted by E-2</small>');
  });

  it("says which layers a rule was read at, beside its standing", () => {
    expect(html).toContain('<small class="says">E-1; contradicted by E-2</small> <small class="layers">read at app, ui</small>');
  });

  it("escapes everything the document says", () => {
    expect(html).toContain("<title>Widgets &amp; &quot;gadgets&quot;</title>");
    expect(html).toContain("Not a &lt;specification&gt;.");
    expect(html).toContain("renders &lt;Widget&gt;");
    expect(html).not.toContain("<specification>");
  });

  it("wraps every section in markers carrying its id, so a publication step can cut the page along them", () => {
    for (const id of ["screens", "screen-W", "W-shows", "action-W-Ship", "evidence"]) {
      expect(html).toContain(`<!-- section ${id} -->`);
      expect(html).toContain(`<!-- /section ${id} -->`);
      expect(html).toContain(`id="${id}"`);
    }
  });

  it("lays a screen's regions out in a frame and links an action to its consequences: layout is the format's decision", () => {
    expect(html).toContain('<section class="screen" id="screen-W">');
    expect(html).toContain('<div class="frame">');
    expect(html).toContain('<a class="button" href="#action-W-Ship">Ship</a>');
    expect(html).toContain('<section id="action-W-Ship">');
    expect(html).toContain("<h3>Shows</h3>");
    expect(html).toContain("<h4>Ship</h4>");
  });

  it("reaches outside itself for nothing", () => {
    for (const pattern of [/<script/i, /<link/i, /https?:/i, /\bsrc=/i, /url\(/i, /@import/i, /@font-face/i]) {
      expect(html, String(pattern)).not.toMatch(pattern);
    }
  });

  it("carries every string of the document onto the page, escaped; HTML may fold the licence words into a flat evidence list", () => {
    const licences = new Set(["asserts", "demonstrates", "implements", "suggests", "claims"]);
    for (const value of texts(document)) {
      if (licences.has(value)) continue;
      const escaped = value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      expect(html, value).toContain(escaped);
    }
  });

  it("renders the same document to the same bytes", () => {
    expect(deliverHtml(document)).toBe(html);
  });
});
