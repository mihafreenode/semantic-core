import { describe, expect, it } from "vitest";

import { createIds } from "../../src/kernel/ids.js";

describe("createIds", () => {
  it("issues a separate sequence per prefix", () => {
    const ids = createIds();

    expect(ids.next("CASE")).toBe("CASE-1");
    expect(ids.next("SIGN")).toBe("SIGN-1");
    expect(ids.next("CASE")).toBe("CASE-2");
    expect(ids.next("SIGN")).toBe("SIGN-2");
  });

  it("can be seeded so scenarios keep the identifiers their story is written around", () => {
    const ids = createIds({ startAt: { CASE: 441, SIGN: 42 } });

    expect(ids.next("CASE")).toBe("CASE-441");
    expect(ids.next("CASE")).toBe("CASE-442");
    expect(ids.next("SIGN")).toBe("SIGN-42");
    expect(ids.next("DEC")).toBe("DEC-1");
  });

  it("rejects prefixes that would produce unparseable identifiers", () => {
    const ids = createIds();

    expect(() => ids.next("case")).toThrow(/upper-case/);
    expect(() => ids.next("CASE 441")).toThrow(/upper-case/);
    expect(() => ids.next("")).toThrow(/upper-case/);
    expect(() => createIds({ startAt: { "bad prefix": 1 } })).toThrow(/upper-case/);
  });

  it("accepts a prefix in the project's canonical model language", () => {
    const ids = createIds({ startAt: { RAČUN: 412 } });
    expect(ids.next("RAČUN")).toBe("RAČUN-412");
    expect(ids.next("NAROČILO-2026")).toBe("NAROČILO-2026-1");
  });

  it("rejects a non-positive start", () => {
    expect(() => createIds({ startAt: { CASE: 0 } })).toThrow(/positive integer/);
    expect(() => createIds({ startAt: { CASE: 1.5 } })).toThrow(/positive integer/);
  });

  it("is a pure counter: two factories issue the same sequence", () => {
    const first = createIds({ startAt: { MSG: 1042 } });
    const second = createIds({ startAt: { MSG: 1042 } });

    const left = [first.next("MSG"), first.next("MSG"), first.next("MSG")];
    const right = [second.next("MSG"), second.next("MSG"), second.next("MSG")];

    expect(left).toEqual(right);
  });
});
