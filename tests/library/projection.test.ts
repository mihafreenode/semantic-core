import { describe, expect, it } from "vitest";

import { defineProjector, term } from "../../src/library/projection.js";
import { subjectRef } from "../../src/kernel/refs.js";
import { instant } from "../../src/kernel/time.js";

const AT = instant("2026-04-01T08:00:00Z");
const INVOICE = subjectRef("Billing", "Invoice", "INV-2026-0412");

/** The smallest derivation either corpus contains: what remains owed. */
const outstanding = defineProjector<{ invoiced: number; received: number }, number>({
  version: "outstanding-v1",
  authority: "DERIVED_FACT",
  compute(input) {
    const value = input.invoiced - input.received;
    return {
      value,
      explanation: {
        summary: `${value} of ${input.invoiced} remains outstanding`,
        because: [
          term("invoiced", String(input.invoiced), INVOICE),
          term("received", String(input.received)),
        ],
      },
    };
  },
});

describe("a projection explains itself", () => {
  it("carries authority, calculation version, and the terms the answer rests on", () => {
    const projection = outstanding.project({ invoiced: 48_000, received: 20_000 }, AT);

    expect(projection.value).toBe(28_000);
    expect(projection.authority).toBe("DERIVED_FACT");
    expect(projection.calculationVersion).toBe("outstanding-v1");
    expect(projection.calculatedAt).toBe(AT);
    expect(projection.explanation.summary).toBe("28000 of 48000 remains outstanding");
    expect(projection.explanation.because.map((entry) => entry.label)).toEqual([
      "invoiced",
      "received",
    ]);
    expect(projection.restsOn).toBeUndefined();
  });

  it("refuses a projector that would produce a value with no explanation", () => {
    const silent = defineProjector<number, number>({
      version: "silent-v1",
      authority: "DERIVED_FACT",
      compute: (input) => ({ value: input, explanation: { summary: "  ", because: [] } }),
    });
    expect(() => silent.project(1, AT)).toThrow(/no explanation/);
  });

  it("refuses a projector that names no version", () => {
    expect(() =>
      defineProjector<number, number>({
        version: " ",
        authority: "DERIVED_FACT",
        compute: (input) => ({ value: input, explanation: { summary: "x", because: [] } }),
      }),
    ).toThrow(/calculation version/);
  });
});

describe("a projector computes; it does not observe or interpret", () => {
  it("cannot establish a fact about the world", () => {
    for (const authority of ["AUTHORITATIVE_FACT", "EXTERNAL_OBSERVATION"] as const) {
      expect(() =>
        defineProjector<number, number>({
          version: "v1",
          authority,
          compute: (input) => ({ value: input, explanation: { summary: "x", because: [] } }),
        }),
      ).toThrow(/cannot produce/);
    }
  });

  it("cannot interpret", () => {
    expect(() =>
      defineProjector<number, number>({
        version: "v1",
        authority: "AI_INTERPRETATION",
        compute: (input) => ({ value: input, explanation: { summary: "x", because: [] } }),
      }),
    ).toThrow(/cannot produce/);
  });
});

describe("R1: a derivation is never more authoritative than its weakest input", () => {
  const exposure = defineProjector<number, number>({
    version: "exposure-v1",
    authority: "DERIVED_FACT",
    compute: (input) => ({
      value: input,
      explanation: { summary: `${input} minutes late against the commitment`, because: [] },
    }),
  });

  it("refuses a derived fact resting on a forecast", () => {
    expect(() =>
      exposure.project(74, AT, [{ authority: "FORECAST", calculationVersion: "chain-v1" }]),
    ).toThrow(/weakest input \(R1\)/);
  });

  it("accepts inputs at least as strong, and records what it rested on", () => {
    const projection = exposure.project(74, AT, [
      { authority: "AUTHORITATIVE_FACT" },
      { authority: "DERIVED_FACT", calculationVersion: "deadline-v1" },
    ]);
    expect(projection.restsOn).toEqual(["deadline-v1"]);
  });

  it("lets a forecast rest on a forecast", () => {
    const forecast = defineProjector<number, number>({
      version: "forecast-v1",
      authority: "FORECAST",
      compute: (input) => ({ value: input, explanation: { summary: "projected", because: [] } }),
    });
    expect(() =>
      forecast.project(1, AT, [{ authority: "FORECAST", calculationVersion: "resumption-v1" }]),
    ).not.toThrow();
  });

  it("does not order forecast against simulation, so an ensemble forecast may rest on simulation runs", () => {
    // Until 2026-09-12 the strength order was total and FORECAST outranked
    // SIMULATION, which refused this legitimate derivation (review probe P4).
    const ensemble = defineProjector<number, number>({
      version: "ensemble-v1",
      authority: "FORECAST",
      compute: (input) => ({ value: input, explanation: { summary: "mean of runs", because: [] } }),
    });
    expect(() =>
      ensemble.project(1, AT, [
        { authority: "SIMULATION", calculationVersion: "run-a" },
        { authority: "SIMULATION", calculationVersion: "run-b" },
      ]),
    ).not.toThrow();

    const whatIf = defineProjector<number, number>({
      version: "what-if-v1",
      authority: "SIMULATION",
      compute: (input) => ({ value: input, explanation: { summary: "if we moved OP-30", because: [] } }),
    });
    expect(() =>
      whatIf.project(1, AT, [{ authority: "FORECAST", calculationVersion: "forecast-v1" }]),
    ).not.toThrow();

    // The refusal that both corpora witnessed is untouched.
    expect(() =>
      exposure.project(1, AT, [{ authority: "SIMULATION", calculationVersion: "run-a" }]),
    ).toThrow(/weakest input \(R1\)/);
  });
});
