import { describe, expect, it } from "vitest";

import {
  AUTHORITY_CLASSES,
  isCitableAsEvidence,
  outranks,
} from "../../src/kernel/authority.js";
import { provenance } from "../../src/kernel/provenance.js";
import {
  formatSubjectRef,
  parseSubjectRef,
  subjectRef,
  subjectRefEquals,
} from "../../src/kernel/refs.js";
import { instant } from "../../src/kernel/time.js";

const CRM = subjectRef("CRM", "System", "crm-mock");
const AT = instant("2026-09-08T14:21:00Z");

describe("SubjectRef", () => {
  it("round-trips through its canonical form", () => {
    const ref = subjectRef("ERP", "SalesOrder", "SO-1842");

    expect(formatSubjectRef(ref)).toBe("ERP/SalesOrder/SO-1842");
    expect(parseSubjectRef("ERP/SalesOrder/SO-1842")).toEqual(ref);
  });

  it("keeps the label out of identity", () => {
    const bare = subjectRef("CRM", "Customer", "CUST-42");
    const labelled = subjectRef("CRM", "Customer", "CUST-42", "ACME d.o.o.");

    expect(labelled.label).toBe("ACME d.o.o.");
    expect(formatSubjectRef(labelled)).toBe("CRM/Customer/CUST-42");
    expect(subjectRefEquals(bare, labelled)).toBe(true);
  });

  it("names the system as a role, so a vendor migration changes no identity", () => {
    // The same order before and after SAP is replaced by Dynamics: the vendor
    // name is data on a binding, never part of the subject.
    const before = subjectRef("ERP", "Order", "SO-418", "SAP sales order 00001842");
    const after = subjectRef("ERP", "Order", "SO-418", "Dynamics order SO-418");
    expect(subjectRefEquals(before, after)).toBe(true);
  });

  it("rejects segments that would break the canonical form", () => {
    expect(() => subjectRef("CRM", "Sales/Order", "SO-1")).toThrow(/free of/);
    expect(() => subjectRef("", "Customer", "CUST-42")).toThrow(/non-empty/);
    expect(() => subjectRef("CRM", "Sales Order", "SO-1")).toThrow(/whitespace/);
    expect(() => parseSubjectRef("ERP/SO-1842")).toThrow(/three segments/);
  });

  it("lets a project name its subjects in its canonical model language", () => {
    // A Slovenian canonical model must be able to say "Naročilo" and "Račun".
    // Until 2026-09-12 these were refused, which contradicted the language
    // policy every project is asked to establish before its first concept.
    const order = subjectRef("ERP", "Naročilo", "N-1", "naročilo 1");
    expect(formatSubjectRef(order)).toBe("ERP/Naročilo/N-1");
    expect(parseSubjectRef("Računovodstvo/Račun/RAČ-2026-0412")).toEqual(
      subjectRef("Računovodstvo", "Račun", "RAČ-2026-0412"),
    );
    expect(formatSubjectRef(subjectRef("受注", "注文", "N-1"))).toBe("受注/注文/N-1");
  });

  it("represents a computation as readily as a person", () => {
    expect(formatSubjectRef(subjectRef("lab", "Resolver", "entity-resolver"))).toBe(
      "lab/Resolver/entity-resolver",
    );
  });
});

describe("Provenance", () => {
  it("separates who supplied a value from how it was produced", () => {
    const fromErp = provenance({ source: CRM, method: "SUPPLIED", capturedAt: AT });
    const fromEmail = provenance({
      source: subjectRef("Email", "Message", "MSG-1042"),
      method: "EXTRACTED",
      capturedAt: AT,
    });

    expect(fromErp.method).toBe("SUPPLIED");
    expect(fromEmail.method).toBe("EXTRACTED");
  });

  it("insists that a rule names its version", () => {
    expect(() => provenance({ source: CRM, method: "DERIVED", capturedAt: AT })).toThrow(
      /requires a methodVersion/,
    );
    expect(() => provenance({ source: CRM, method: "INFERRED", capturedAt: AT })).toThrow(
      /requires a methodVersion/,
    );
    expect(
      provenance({ source: CRM, method: "DERIVED", methodVersion: "v1", capturedAt: AT })
        .methodVersion,
    ).toBe("v1");
  });

  it("does not demand a version from a value that was simply handed to us", () => {
    expect(() => provenance({ source: CRM, method: "SUPPLIED", capturedAt: AT })).not.toThrow();
    expect(() =>
      provenance({ source: CRM, method: "MANUALLY_ENTERED", capturedAt: AT }),
    ).not.toThrow();
  });
});

describe("AuthorityClass", () => {
  it("has six values and no seventh for estimates", () => {
    expect(AUTHORITY_CLASSES).toHaveLength(6);
  });

  it("is a partial order over epistemic commitment, not a ranking of trust (R1)", () => {
    // A bank's report and our own billing run both assert something
    // established; neither outranks the other.
    expect(outranks("EXTERNAL_OBSERVATION", "AUTHORITATIVE_FACT")).toBe(false);
    expect(outranks("AUTHORITATIVE_FACT", "EXTERNAL_OBSERVATION")).toBe(false);

    // The established tier outranks a derivation; a derivation outranks the
    // conjectural tier; everything outranks interpretation.
    expect(outranks("AUTHORITATIVE_FACT", "DERIVED_FACT")).toBe(true);
    expect(outranks("EXTERNAL_OBSERVATION", "DERIVED_FACT")).toBe(true);
    expect(outranks("DERIVED_FACT", "FORECAST")).toBe(true);
    expect(outranks("DERIVED_FACT", "SIMULATION")).toBe(true);
    expect(outranks("FORECAST", "AI_INTERPRETATION")).toBe(true);
    expect(outranks("SIMULATION", "AI_INTERPRETATION")).toBe(true);

    // The direction that matters: a forecast can never carry a derivation.
    expect(outranks("FORECAST", "DERIVED_FACT")).toBe(false);
    expect(outranks("AI_INTERPRETATION", "SIMULATION")).toBe(false);
  });

  it("does not order a forecast against a simulation", () => {
    // "What will happen" and "what would happen if" differ in modality, not in
    // strength. An ensemble forecast computed over simulation runs is a
    // legitimate derivation, and the earlier total order refused it.
    expect(outranks("FORECAST", "SIMULATION")).toBe(false);
    expect(outranks("SIMULATION", "FORECAST")).toBe(false);
  });

  it("keeps agent interpretation out of evidence", () => {
    expect(isCitableAsEvidence("AUTHORITATIVE_FACT")).toBe(true);
    expect(isCitableAsEvidence("EXTERNAL_OBSERVATION")).toBe(true);
    expect(isCitableAsEvidence("AI_INTERPRETATION")).toBe(false);
  });
});
