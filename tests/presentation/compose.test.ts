/**
 * Composition: several documents published as one.
 *
 * What these tests guard: two sections with one id slipping into a composed
 * document, so a link resolves to the wrong place; a part's sections
 * reordered or altered on the way in; front matter invented.
 */

import { describe, expect, it } from "vitest";

import { compose, paragraph, section } from "../../src/presentation/index.js";
import type { Document } from "../../src/presentation/index.js";

const page: Document = { title: "Area", front: [{ kind: "callout", role: "disclaimer", text: "Page disclaimer." }], sections: [section("purpose", "Purpose", [paragraph("Why.")]), section("evidence", "Evidence", [])] };
const sketch: Document = { title: "Area", front: [{ kind: "callout", role: "disclaimer", text: "Sketch disclaimer." }], sections: [section("screens", "Screens", [], [section("screen-A", "A", [])], "navigation")] };

describe("composition", () => {
  it("concatenates the parts' sections in order and takes only the front matter it is given", () => {
    const composed = compose({ title: "Area portal", front: page.front, parts: [page, sketch] });
    expect(composed.sections).toEqual([...page.sections, ...sketch.sections]);
    expect(composed.front).toEqual(page.front);
    expect(composed.kicker).toBeUndefined();
  });

  it("refuses two sections with one id, at any depth", () => {
    expect(() => compose({ title: "Area portal", front: [], parts: [page, page] })).toThrow(/two sections with id "purpose"/);
    const nested: Document = { title: "N", front: [], sections: [section("outer", "Outer", [], [section("purpose", "Again", [])])] };
    expect(() => compose({ title: "Area portal", front: [], parts: [page, nested] })).toThrow(/"purpose"/);
  });

  it("refuses an empty title", () => {
    expect(() => compose({ title: " ", front: [], parts: [page] })).toThrow(/needs a title/);
  });
});
