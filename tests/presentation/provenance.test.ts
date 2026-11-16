/**
 * Provenance: a delivered document names the model and the snapshot it was
 * rendered from, in every format, and the line reads back.
 *
 * What these tests guard: a deliverer dropping the line, so a committed page
 * stops saying what it speaks for; the two formats drifting apart in wording
 * so one regular expression no longer reads both; the machinery stamp lost
 * or invented; a composition losing the provenance it was given; a document
 * without a model silently acquiring a snapshot.
 */

import { describe, expect, it } from "vitest";

import { compose, deliverHtml, deliverMarkdown, paragraph, readProvenance, section, texts, withMachinery } from "../../src/presentation/index.js";
import type { Document } from "../../src/presentation/index.js";

const MODEL = `sha256:${"a".repeat(64)}`;
const TREE = `sha256:${"b".repeat(64)}`;

const plain: Document = { title: "Area", front: [], sections: [section("purpose", "Purpose", [paragraph("Why.")])], colophon: "Generated." };
const built: Document = { ...plain, provenance: { model: MODEL } };
const pinned = withMachinery(built, TREE);

describe("provenance", () => {
  it("is rendered as the last line of both formats, and reads back from each", () => {
    for (const [name, deliver] of [
      ["markdown", deliverMarkdown],
      ["html", deliverHtml],
    ] as const) {
      expect(readProvenance(deliver(built)), name).toEqual({ model: MODEL });
      expect(readProvenance(deliver(pinned)), name).toEqual({ model: MODEL, machinery: TREE });
      expect(readProvenance(deliver(plain)), name).toBeUndefined();
    }
  });

  it("says in words that the tree was unpinned rather than naming a hash", () => {
    const markdown = deliverMarkdown(built);
    expect(markdown.trimEnd().split("\n").at(-1)).toBe(`Rendered from model \`${MODEL}\` by an unpinned semantic-core tree.`);
    expect(deliverHtml(pinned)).toContain(`<span class="provenance">Rendered from model <code>${MODEL}</code> by semantic-core <code>${TREE}</code>.</span>`);
  });

  it("keeps the colophon and adds the line after it; a document with neither has no footer", () => {
    const markdown = deliverMarkdown(pinned);
    expect(markdown).toContain("---\n\nGenerated.\n\nRendered from model");
    expect(deliverHtml({ title: "Bare", front: [], sections: [] })).not.toContain("<footer>");
    expect(deliverMarkdown({ title: "Bare", front: [], sections: [] })).not.toContain("---");
  });

  it("stamps machinery only on a document that names a model, and never invents a stamp", () => {
    expect(withMachinery(plain, TREE)).toBe(plain);
    expect(withMachinery(built, undefined)).toBe(built);
    expect(pinned.provenance).toEqual({ model: MODEL, machinery: TREE });
    expect(built.provenance).toEqual({ model: MODEL });
  });

  it("is carried by a composition when given, and not taken from the parts", () => {
    const composed = compose({ title: "Portal", front: [], parts: [built], provenance: { model: MODEL } });
    expect(composed.provenance).toEqual({ model: MODEL });
    expect(compose({ title: "Portal", front: [], parts: [pinned] }).provenance).toBeUndefined();
  });

  it("counts among the document's readable strings", () => {
    expect(texts(pinned)).toEqual(expect.arrayContaining([MODEL, TREE]));
  });

  it("does not read a line that is not a digest", () => {
    expect(readProvenance("Rendered from model `sha256:short` by an unpinned semantic-core tree.")).toBeUndefined();
    expect(readProvenance("nothing here")).toBeUndefined();
  });
});
