/**
 * Witnesses of what the frozen surface cannot say, kept executable so that
 * nobody mistakes them for solved semantics: the checkpoint record names
 * each. None is repaired here; src/normative is frozen.
 */

import { describe, expect, it } from "vitest";

import { bindRelations, bindRequest, casesDir, compose, loadCases, loadPack, loadWorld } from "../../packs/bind.js";
import { buildNormative, evaluate } from "../../src/normative/index.js";

const world = loadWorld();
const dora = loadPack("dora");
const gdpr = loadPack("gdpr");
const late = loadCases(casesDir("gdpr", "conformance")).find((c) => c.id === "gdpr-33-1-notified-late")!;

describe("NEW_GAP (Q59): GDPR 33(1), second sentence, applies where the first sentence's window was not met", () => {
  it("the first sentence reads the late notification as NOT_COVERED, and nothing lets a second expectation's applicability read that reading", () => {
    const composition = compose(world, [gdpr], late.world ?? {});
    const request = bindRequest(composition, late.requests[0]!, late.system, late.at);
    const [first] = evaluate(composition.reading, { expectations: composition.expectations, relations: [], requests: [request] });
    expect(first?.time?.reading).toBe("NOT_COVERED");
    // The tempting workaround, shown and rejected: author the lateness as a canonical fact and condition the second sentence on it.
    const authored = compose(world, [gdpr], {
      ...late.world,
      propositions: [{ id: "T-NOTIFIED-LATE", kind: "STATEMENT", statement: "Halden notified the supervisory authority more than 72 hours after becoming aware.", about: ["w.Occ0814", "w.Halden"] }],
      bearings: [...(late.world?.bearings ?? []), { evidence: "E-SA-NOTICE-LATE", proposition: "T-NOTIFIED-LATE", stance: "SUPPORTS" }],
    });
    const second = evaluate(authored.reading, {
      expectations: [...authored.expectations, { proposition: "gdpr.G-33-1-SENT2", provision: { source: "gdpr-2016-679", edition: gdpr.source.edition, point: "33(1)/sent2" }, matter: "breach-notification-delay-reasons" }],
      relations: [],
      requests: [{ id: "EV-SENT2", expectation: `gdpr-2016-679@${gdpr.source.edition}#33(1)/sent2`, subject: "w.Occ0814", at: late.at, conditions: [{ proposition: "T-NOTIFIED-LATE" }], requirement: "T-33-REASONS" }],
    })[0]!;
    // It reads APPLIES on the authored fact, and rests on neither the awareness proposition nor the window that decided lateness.
    expect(second.applicability.reading).toBe("APPLIES");
    expect(second.restsOn).not.toContain("T13B");
    expect(second.restsOn).not.toContain("T20");
    // The arithmetic that made it "late" is hidden inside one bearing by the record's author: a derived reading written as a fact.
    expect(second.applicability.conditions[0]?.standing).toBe("DEMONSTRATED");
  });
});

describe("KNOWN_LIMITATION: an exception with several limbs is one proposition", () => {
  it("evidence for one limb of GDPR 30(5) lifts the whole claim, and with settlers declared the machinery reads it unsettled rather than shown", () => {
    const withPayroll = compose(world, [gdpr], { bearings: [{ evidence: "E-PAYROLL", proposition: "T-EXEMPT-30-5", stance: "SUPPORTS" }] });
    const base = loadCases(casesDir("gdpr", "conformance")).find((c) => c.id === "gdpr-30-1-population-derogation-default")!;
    const request = bindRequest(withPayroll, base.requests[0]!, base.system, base.at);
    const [lifted] = evaluate(withPayroll.reading, { expectations: withPayroll.expectations, relations: [], requests: [request] });
    const exception = lifted?.applicability.conditions.find((c) => c.proposition === "T-EXEMPT-30-5");
    expect(exception?.standing).toBe("DEMONSTRATED");
    expect(exception?.state).toBe("UNSETTLED");
    expect(lifted?.applicability.reading).toBe("UNDETERMINED");
    // Without a settler the same bearing would settle the exception as shown, from one limb of four.
    const noSettler = { ...request, conditions: request.conditions.map((c) => (c.proposition === "T-EXEMPT-30-5" ? { ...c, settlers: [] } : c)) };
    const [shown] = evaluate(withPayroll.reading, { expectations: withPayroll.expectations, relations: [], requests: [noSettler] });
    expect(shown?.applicability.reading).toBe("DOES_NOT_APPLY");
  });
});

describe("KNOWN_LIMITATION: a window's start has no standing (Q52, previous review 2.17)", () => {
  it("the 72-hour window rests on the claimed awareness and the evaluation cannot say so", () => {
    const c = loadCases(casesDir("gdpr", "conformance")).find((x) => x.id === "gdpr-33-1-notified-within-window")!;
    const composition = compose(world, [gdpr], c.world ?? {});
    const [evaluation] = evaluate(composition.reading, { expectations: composition.expectations, relations: [], requests: [bindRequest(composition, c.requests[0]!, c.system, c.at)] });
    expect(evaluation?.time?.reading).toBe("COVERED");
    expect(evaluation?.restsOn).not.toContain("T13B");
    expect(evaluation?.qualifications.some((q) => q.includes("computed under rule eu-1182-71-art3 by halden/Person/dpo, outside this machinery"))).toBe(true);
  });
});

describe("a relation between two packs needs both ends composed (stage 1, N10), and the binder says so", () => {
  it("DORA Article 1(2)'s relation is withheld and named when the NIS 2 pack is not composed, and the frozen module refuses it if passed anyway", () => {
    const composition = compose(world, [dora, gdpr]);
    expect(composition.withheld.map((w) => w.relation)).toEqual(["R-DORA-1-2"]);
    expect(bindRelations(composition, { id: "x", system: "halden" })).toEqual([]);
    const relation = dora.relations[0]!;
    if (relation.kind !== "PREVAILS") throw new Error("expected PREVAILS");
    const forced = { id: relation.id, kind: "PREVAILS" as const, prevails: relation.prevails, over: relation.over, proposition: relation.proposition, source: relation.source };
    expect(() => buildNormative(composition.reading, { expectations: composition.expectations, relations: [forced], requests: [] })).toThrow(/names unknown expectation "nis2-directive-2022-2555@/);
  });
});
