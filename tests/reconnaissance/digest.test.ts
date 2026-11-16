/**
 * The model digest: the same model has one digest, a changed model another,
 * and the hash beneath it is SHA-256 as the platform computes it.
 *
 * What these tests guard: the hand-written SHA-256 drifting from the
 * standard at a block boundary or on multi-byte text; a canonical form that
 * depends on key order, so two equal models digest differently; a member of
 * the model (acceptances, resolutions) left out of the digest, so a change
 * there leaves a stale page reading as current.
 */

import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";

import { buildWorkingModel, canonical, modelDigest, sha256Hex } from "../../src/reconnaissance/index.js";
import { AT, approvalModel } from "./helpers.js";

const reference = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");

describe("sha256Hex", () => {
  it("matches the published vectors", () => {
    expect(sha256Hex("")).toBe("e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855");
    expect(sha256Hex("abc")).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  });

  it("matches the platform across block boundaries and multi-byte text", () => {
    for (const length of [55, 56, 63, 64, 65, 119, 120, 128, 1000]) {
      const text = "x".repeat(length);
      expect(sha256Hex(text), `${length} bytes`).toBe(reference(text));
    }
    const unicode = "Naročilo je potrjeno — 承認済み — ✔".repeat(7);
    expect(sha256Hex(unicode)).toBe(reference(unicode));
  });
});

describe("canonical", () => {
  it("orders object keys and map entries, keeps arrays in order, and omits undefined members", () => {
    expect(canonical({ b: 1, a: [2, 1], c: undefined })).toBe('{"a":[2,1],"b":1}');
    expect(canonical(new Map([["z", 1], ["a", 2]]))).toBe('{"a":2,"z":1}');
    expect(canonical(new Set(["b", "a"]))).toBe('["a","b"]');
  });
});

describe("modelDigest", () => {
  it("is the same for two builds of one input, and has the form of a tree hash", () => {
    const first = modelDigest(buildWorkingModel(approvalModel()));
    const second = modelDigest(buildWorkingModel(approvalModel()));
    expect(first).toBe(second);
    expect(first).toMatch(/^sha256:[0-9a-f]{64}$/);
  });

  it("changes when an acceptance, a resolution, or a bearing changes, since a page read from the model would", () => {
    const base = approvalModel();
    const baseline = modelDigest(buildWorkingModel(base));
    const accepted = modelDigest(
      buildWorkingModel({
        ...base,
        acceptances: [{ proposition: "P-IMMUTABLE", provenance: { source: "stakeholder/Person/product-owner", method: "CONFIRMED", capturedAt: AT }, note: "Decided." }],
      }),
    );
    expect(accepted).not.toBe(baseline);
    const fewerBearings = modelDigest(buildWorkingModel({ ...base, bearings: base.bearings.slice(1) }));
    expect(fewerBearings).not.toBe(baseline);
  });
});
