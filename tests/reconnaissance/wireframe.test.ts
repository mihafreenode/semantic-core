/**
 * The wireframe perspective: a low-fidelity sketch of an area's screens,
 * built from the working model alone and delivered here as HTML.
 *
 * What these tests guard, each named for the failure it would catch: a
 * screen invented where the model records none; a field or action rendered
 * without its standing in words; a gap silently dropped instead of rendered
 * as one; an observation of a running system mixed in with what
 * implementation says; a perspective that encodes markup, so that a second
 * delivery format would have to reconstruct the documentation; a sketch that
 * reaches outside itself (a script, a stylesheet, a font, a URL); and drift
 * between two renders of one model.
 */

import { describe, expect, it } from "vitest";

import { texts } from "../../src/presentation/document.js";
import { buildWorkingModel, renderWireframe, wireframeDocument } from "../../src/reconnaissance/index.js";
import type { WorkingModelInput } from "../../src/reconnaissance/index.js";
import { AT, approvalModel, evidence, supports } from "./helpers.js";

/** The approval model with two screens: one that reads and offers things, one the model knows by name only. */
function screenModel(): WorkingModelInput {
  const base = approvalModel();
  return {
    concepts: [
      ...base.concepts,
      { id: "Order", name: "Order", kind: "ENTITY", description: "A customer order." },
      { id: "Customer", name: "Customer", kind: "ENTITY" },
      { id: "ApprovalPage", name: "Approval screen", kind: "VIEW", description: "Where a manager approves an order." },
      { id: "EmptyPage", name: "Empty screen", kind: "VIEW" },
    ],
    propositions: [
      ...base.propositions,
      { id: "P-VIEW-ORDER", kind: "RELATIONSHIP", from: "ApprovalPage", relation: "READS", to: "Order" },
      { id: "P-VIEW-STATE", kind: "RELATIONSHIP", from: "ApprovalPage", relation: "READS", to: "Approved" },
      { id: "P-VIEW-APPROVE", kind: "RELATIONSHIP", from: "ApprovalPage", relation: "READS", to: "Approve" },
      { id: "P-VIEW-RELEASE", kind: "RELATIONSHIP", from: "ApprovalPage", relation: "READS", to: "ProductionRelease" },
      { id: "P-ORDER-CUSTOMER", kind: "RELATIONSHIP", from: "Order", relation: "HAS", to: "Customer", cardinality: "1" },
      { id: "P-TWICE", kind: "RELATIONSHIP", from: "Approved", relation: "FORBIDS", to: "Approve" },
      { id: "P-OBS", kind: "STATEMENT", statement: "The Approve button is greyed out for non-managers.", about: ["ApprovalPage"] },
      { id: "P-REFRESH", kind: "STATEMENT", statement: "The screen refreshes after approval.", about: ["ApprovalPage"] },
    ],
    evidence: [
      ...base.evidence,
      evidence("E-PAGE", "IMPLEMENTATION", "ui/Component/ApprovalPage"),
      evidence("E-FK", "SCHEMA", "db/Column/orders.customer_id"),
      evidence("E-TEST-TWICE", "TEST", "orders/Test/CannotApproveTwiceTests"),
      {
        id: "E-SHOT",
        kind: "OBSERVATION",
        anchor: "ui/Screenshot/approval-page",
        provenance: { source: "stakeholder/Document/notes-2026-09", method: "EXTRACTED", capturedAt: AT },
        excerpt: "Approve button disabled; banner reads 'Manager approval required'. Test environment, 2026-09-10.",
      },
    ],
    bearings: [
      ...base.bearings,
      supports("E-PAGE", "P-VIEW-ORDER"),
      supports("E-PAGE", "P-VIEW-STATE"),
      supports("E-PAGE", "P-VIEW-APPROVE"),
      supports("E-PAGE", "P-VIEW-RELEASE"),
      supports("E-FK", "P-ORDER-CUSTOMER"),
      supports("E-TEST-TWICE", "P-TWICE"),
      supports("E-SHOT", "P-OBS"),
      supports("E-PAGE", "P-REFRESH"),
    ],
  };
}

const model = buildWorkingModel(screenModel());
const html = renderWireframe(model, { title: "Order approval", roots: ["ApprovalPage", "EmptyPage"] });

/** The markup of one screen, between its section markers. */
function screen(page: string, view: string): string {
  const start = page.indexOf(`<!-- section screen-${view} -->`);
  const end = page.indexOf(`<!-- /section screen-${view} -->`);
  expect(start, `screen ${view} present`).toBeGreaterThanOrEqual(0);
  expect(end, `screen ${view} closed`).toBeGreaterThan(start);
  return page.slice(start, end);
}

/** The markup of one region of a screen, from its heading to the end of its section. */
function region(markup: string, heading: string): string {
  const start = markup.indexOf(`<h3>${heading}</h3>`);
  expect(start, `region ${heading} present`).toBeGreaterThanOrEqual(0);
  const end = markup.indexOf("</section>", start);
  return markup.slice(start, end);
}

function count(text: string, pattern: RegExp): number {
  return (text.match(pattern) ?? []).length;
}

describe("a screen is rendered for every VIEW in the area and for nothing else", () => {
  it("renders one screen per VIEW", () => {
    expect(count(html, /class="screen"/g)).toBe(2);
    expect(html).toContain('id="screen-ApprovalPage"');
    expect(html).toContain('id="screen-EmptyPage"');
    expect(html).not.toContain('id="screen-Order"');
  });

  it("lists the screens up front so the area can be navigated without a script", () => {
    expect(html).toContain('<a class="button" href="#screen-ApprovalPage">Approval screen</a>');
    expect(html).toContain('<a class="button" href="#screen-EmptyPage">Empty screen</a>');
  });

  it("says when an area has no screen at all, and lists the actions no screen shows as questions", () => {
    const none = renderWireframe(buildWorkingModel(approvalModel()), { title: "Approval", roots: ["Approved"] });
    expect(count(none, /class="screen"/g)).toBe(0);
    expect(none).toContain("No screen is recorded in this area");
    expect(none).toContain("No screen in this area shows Production release (ACTION).");
    expect(none).toContain("No screen in this area reads Approved (STATE).");
  });

  it("says so when every concept in the area is read by some screen", () => {
    expect(html).toContain("Every action and every concept in the area is read by some screen.");
  });
});

describe("what a screen shows is rendered from READS, with its standing in words, and nothing is invented", () => {
  const approval = screen(html, "ApprovalPage");

  it("renders exactly the recorded reads as fields", () => {
    expect(count(region(approval, "Shows"), /class="field /g)).toBe(2);
  });

  it("labels each field with its kind, its standing and the evidence that says so", () => {
    expect(approval).toContain(
      '<span class="fieldname">Order</span> <span class="kind">ENTITY</span> <span class="standing">[INFERRED, low]</span> <small class="says">E-PAGE</small>',
    );
    expect(approval).toContain('<span class="fieldname">Approved</span> <span class="kind">STATE</span>');
  });

  it("shows one level of structure under an entity, with the cardinality the schema states", () => {
    expect(approval).toContain('has Customer (1) <span class="standing">[INFERRED, low]</span> <small class="says">E-FK</small>');
  });

  it("carries the description and how well the screen is understood", () => {
    expect(approval).toContain("Where a manager approves an order.");
    // An observation of the screen is among its statements, so the ceiling is DEMONSTRATED.
    expect(approval).toContain("Understood DEMONSTRATED, high.");
  });
});

describe("actions are buttons whose conditions and consequences are on the page", () => {
  const approval = screen(html, "ApprovalPage");

  it("links each button to its consequences without a script", () => {
    expect(approval).toContain('<a class="button" href="#action-ApprovalPage-Approve">Approve order</a>');
    expect(approval).toContain('<section id="action-ApprovalPage-Approve">');
  });

  it("states what an action requires and when it is forbidden, each with its standing", () => {
    const actions = region(approval, "Actions");
    expect(actions).toContain('requires Manager authority <span class="standing">[INFERRED, low]</span> <small class="says">E-POLICY</small>');
    expect(actions).toContain('forbidden when Approved <span class="standing">[DEMONSTRATED, medium]</span> <small class="says">E-TEST-TWICE</small>');
  });

  it("phrases the consequences the way the product page does", () => {
    const consequences = approval.slice(approval.indexOf('<section id="action-ApprovalPage-ProductionRelease">'));
    expect(consequences).toContain("enabled by Approved");
    expect(consequences).toContain("triggers Planning demand");
    expect(consequences).toContain("shown by Approval screen");
  });
});

describe("every absence is rendered in words, never left out", () => {
  it("renders a screen the model knows by name only as four gaps", () => {
    const empty = screen(html, "EmptyPage");
    expect(empty).toContain("Nothing recorded: no relationship says what this screen reads.");
    expect(empty).toContain("No action recorded on this screen.");
    expect(empty).toContain("No observation of this screen on a running system is recorded.");
    expect(empty).toContain("No statement about this screen beyond what it reads.");
    expect(count(empty, /class="gap"/g)).toBe(4);
    expect(empty).toContain("No description recorded.");
  });

  it("says when nothing records who may perform an action, and only then", () => {
    const actions = region(screen(html, "ApprovalPage"), "Actions");
    expect(count(actions, /Authority not recorded/g)).toBe(1);
    const release = actions.slice(actions.indexOf("#action-ApprovalPage-ProductionRelease"));
    expect(release).toContain("Authority not recorded: nothing read says who may do this.");
  });
});

describe("what was observed on a running system is kept apart from what implementation says", () => {
  const approval = screen(html, "ApprovalPage");

  it("renders an observed statement with the observation's excerpt", () => {
    const observed = region(approval, "Observed on a running system");
    expect(observed).toContain('The Approve button is greyed out for non-managers. <span class="standing">[DEMONSTRATED, medium]</span>');
    expect(observed).toContain("E-SHOT: Approve button disabled; banner reads 'Manager approval required'. Test environment, 2026-09-10.");
    expect(observed).not.toContain("refreshes");
  });

  it("renders the other statements as rules about the screen", () => {
    const rules = region(approval, "Rules about this screen");
    expect(rules).toContain('The screen refreshes after approval. <span class="standing">[INFERRED, low]</span>');
    expect(rules).not.toContain("greyed out");
  });
});

describe("the sketch is self-contained, escaped and reproducible", () => {
  it("reaches outside itself for nothing: no script, no stylesheet, no font, no image, no URL", () => {
    for (const pattern of [/<script/i, /<link/i, /https?:/i, /\bsrc=/i, /url\(/i, /@import/i, /@font-face/i]) {
      expect(html, String(pattern)).not.toMatch(pattern);
    }
  });

  it("encodes no markup in the perspective itself, so another delivery format needs no second reading of the model", () => {
    const document = wireframeDocument(model, { title: "Order approval", roots: ["ApprovalPage", "EmptyPage"] });
    const strings = texts(document);
    expect(strings.length).toBeGreaterThan(50);
    for (const value of strings) {
      expect(value, value).not.toMatch(/<[a-z/!]|class=|&lt;|&amp;|\{|\}/i);
    }
    expect(document.sections.filter((entry) => entry.role === "screen").map((entry) => entry.id)).toEqual(["screen-ApprovalPage", "screen-EmptyPage"]);
  });

  it("closes every element it opens", () => {
    for (const tag of ["section", "ul", "div", "header", "main", "span", "small", "a", "p"]) {
      expect(count(html, new RegExp(`<${tag}[\\s>]`, "g")), tag).toBe(count(html, new RegExp(`</${tag}>`, "g")));
    }
    expect(count(html, /<li[\s>]/g)).toBe(count(html, /<\/li>/g));
  });

  it("escapes what the model says", () => {
    const hostile = buildWorkingModel({
      concepts: [{ id: "V", name: 'A <b>bold</b> "screen"', kind: "VIEW" }],
      propositions: [],
      evidence: [],
      bearings: [],
    });
    const page = renderWireframe(hostile, { title: "Area & co", roots: ["V"] });
    expect(page).toContain("A &lt;b&gt;bold&lt;/b&gt; &quot;screen&quot;");
    expect(page).not.toContain("<b>bold");
    expect(page).toContain("<h1>Area &amp; co</h1>");
  });

  it("refuses an empty title and an unknown root", () => {
    expect(() => renderWireframe(model, { title: "  ", roots: ["ApprovalPage"] })).toThrow(/needs a title/);
    expect(() => renderWireframe(model, { title: "Area", roots: ["Nowhere"] })).toThrow(/is not a concept/);
  });

  it("renders the same model to the same bytes", () => {
    expect(renderWireframe(model, { title: "Order approval", roots: ["ApprovalPage", "EmptyPage"] })).toBe(html);
  });

  it("cites the evidence the area rests on at the foot of the page", () => {
    const foot = html.slice(html.indexOf("<h2>Evidence</h2>"));
    expect(foot).toContain("<code>E-SHOT</code> OBSERVATION ui/Screenshot/approval-page -- Approve button disabled");
    expect(foot).toContain("<code>E-PAGE</code> IMPLEMENTATION ui/Component/ApprovalPage @ r1");
    expect(foot).not.toContain("E-STOCK");
  });
});
