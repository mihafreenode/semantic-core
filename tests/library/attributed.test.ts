import { describe, expect, it } from "vitest";

import { attribute, isAttributed, valueOfAttributed } from "../../src/library/attributed.js";
import { provenance } from "../../src/kernel/provenance.js";
import { subjectRef } from "../../src/kernel/refs.js";
import { instant } from "../../src/kernel/time.js";

const CRM = subjectRef("CRM", "System", "crm-mock");
const AT = instant("2026-09-08T14:21:00Z");

describe("Attributed (no bare predicates)", () => {
  const supplied = provenance({ source: CRM, method: "SUPPLIED", capturedAt: AT });

  it("carries the value, what it licenses, and how we know", () => {
    const amount = attribute(84_000, "AUTHORITATIVE_FACT", supplied);

    expect(valueOfAttributed(amount)).toBe(84_000);
    expect(amount.authority).toBe("AUTHORITATIVE_FACT");
    expect(amount.provenance.source).toEqual(CRM);
    expect(isAttributed(amount)).toBe(true);
  });

  it("cannot be forged with an object literal", () => {
    // Structurally identical, but it never passed the consistency checks.
    const forged = { value: 84_000, authority: "AUTHORITATIVE_FACT", provenance: supplied };
    expect(isAttributed(forged)).toBe(false);
  });

  it("refuses to call an inference a settled fact", () => {
    const inferred = provenance({
      source: subjectRef("lab", "Classifier", "customer-message"),
      method: "INFERRED",
      methodVersion: "v1",
      capturedAt: AT,
    });

    expect(() => attribute("ContractChangeRequest", "AUTHORITATIVE_FACT", inferred)).toThrow(
      /cannot be an AUTHORITATIVE_FACT/,
    );
    expect(() => attribute("ContractChangeRequest", "DERIVED_FACT", inferred)).toThrow(
      /cannot be a DERIVED_FACT/,
    );

    // The honest pairings remain available.
    expect(() => attribute("ContractChangeRequest", "AI_INTERPRETATION", inferred)).not.toThrow();
    expect(() => attribute(15.37, "FORECAST", inferred)).not.toThrow();
  });
});
