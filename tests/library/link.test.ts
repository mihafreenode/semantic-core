import { describe, expect, it } from "vitest";

import { ambiguous, link, resolvedTo, unresolved } from "../../src/library/link.js";
import { provenance } from "../../src/kernel/provenance.js";
import { subjectRef } from "../../src/kernel/refs.js";
import { instant } from "../../src/kernel/time.js";

const AT = instant("2026-09-08T14:04:00Z");
const MESSAGE = subjectRef("Inbox", "Interaction", "CRM-REQ-77");
const CONTRACT = subjectRef("CONTRACT", "Contract", "CTR-882");
const OTHER_CONTRACT = subjectRef("CONTRACT", "Contract", "CTR-883");
const RESOLVER = subjectRef("lab", "Resolver", "entity-resolver");

const extracted = provenance({ source: MESSAGE, method: "EXTRACTED", capturedAt: AT });
const derived = provenance({
  source: RESOLVER,
  method: "DERIVED",
  methodVersion: "entity-resolver-v1",
  capturedAt: AT,
});
const inferred = provenance({
  source: RESOLVER,
  method: "INFERRED",
  methodVersion: "fuzzy-match-v1",
  capturedAt: AT,
});

describe("resolution states", () => {
  it("holds a reference that has not been resolved to anything", () => {
    const seen = link({
      from: MESSAGE,
      relation: "REFERENCES",
      target: unresolved("CTR-882"),
      resolution: "REFERENCED",
      provenance: extracted,
    });
    expect(seen.target).toEqual({ kind: "UNRESOLVED", text: "CTR-882" });
  });

  it("refuses to let an extracted string be a confirmed business link", () => {
    expect(() =>
      link({
        from: MESSAGE,
        relation: "ABOUT",
        target: unresolved("1842"),
        resolution: "CONFIRMED",
        provenance: extracted,
      }),
    ).toThrow(/must point at a resolved subject/);
  });

  it("refuses to call a resolved subject merely REFERENCED", () => {
    expect(() =>
      link({
        from: MESSAGE,
        relation: "ABOUT",
        target: resolvedTo(CONTRACT),
        resolution: "REFERENCED",
        provenance: derived,
      }),
    ).toThrow(/points at unresolved or ambiguous text/);
  });

  it("does not let inference alone confirm a link", () => {
    expect(() =>
      link({
        from: MESSAGE,
        relation: "ABOUT",
        target: resolvedTo(CONTRACT),
        resolution: "CONFIRMED",
        provenance: inferred,
      }),
    ).toThrow(/does not confirm a business link/);

    expect(() =>
      link({
        from: MESSAGE,
        relation: "ABOUT",
        target: resolvedTo(CONTRACT),
        resolution: "CONFIRMED",
        provenance: derived,
      }),
    ).not.toThrow();
  });

  it("preserves ambiguity rather than silently choosing", () => {
    const undecided = link({
      from: MESSAGE,
      relation: "REFERENCES",
      target: ambiguous("882", [CONTRACT, OTHER_CONTRACT]),
      resolution: "REFERENCED",
      provenance: extracted,
      confidence: 0.5,
    });
    expect(undecided.target.kind).toBe("AMBIGUOUS");

    expect(() =>
      link({
        from: MESSAGE,
        relation: "REFERENCES",
        target: ambiguous("882", [CONTRACT]),
        resolution: "REFERENCED",
        provenance: extracted,
      }),
    ).toThrow(/at least two candidates/);
  });

  it("rejects a confidence on a confirmed link, or outside 0..1", () => {
    expect(() =>
      link({
        from: MESSAGE,
        relation: "ABOUT",
        target: resolvedTo(CONTRACT),
        resolution: "CONFIRMED",
        provenance: derived,
        confidence: 0.9,
      }),
    ).toThrow(/does not carry a confidence/);
    expect(() =>
      link({
        from: MESSAGE,
        relation: "REFERENCES",
        target: unresolved("882"),
        resolution: "REFERENCED",
        provenance: extracted,
        confidence: 1.4,
      }),
    ).toThrow(/between 0 and 1/);
  });
});

describe("correlation is not causation", () => {
  const VEHICLE_PRESENCE = subjectRef("Telemetry", "Observation", "OBS-91");
  const FAILURE = subjectRef("TMS", "Delivery", "DEL-1044");
  const observed = provenance({
    source: subjectRef("Telemetry", "Device", "VAN-12"),
    method: "OBSERVED",
    capturedAt: AT,
  });

  it("allows co-occurrence to be recorded as co-occurrence", () => {
    expect(() =>
      link({
        from: FAILURE,
        relation: "CORRELATED_WITH",
        target: resolvedTo(VEHICLE_PRESENCE),
        resolution: "RESOLVED",
        provenance: observed,
      }),
    ).not.toThrow();
  });

  it("refuses causation from an observation, an inference, or the simulator", () => {
    const fromWorld = provenance({
      source: subjectRef("lab", "Simulator", "world"),
      method: "SIMULATOR_GENERATED",
      capturedAt: AT,
    });
    for (const source of [observed, inferred, fromWorld]) {
      expect(() =>
        link({
          from: FAILURE,
          relation: "CAUSED_BY",
          target: resolvedTo(VEHICLE_PRESENCE),
          resolution: "RESOLVED",
          provenance: source,
        }),
      ).toThrow(/cannot be established by provenance method/);
    }
  });

  it("requires a demonstrated basis even when a rule established it", () => {
    expect(() =>
      link({
        from: FAILURE,
        relation: "CAUSED_BY",
        target: resolvedTo(VEHICLE_PRESENCE),
        resolution: "RESOLVED",
        provenance: derived,
      }),
    ).toThrow(/requires a provenance basis/);

    const explained = provenance({
      source: RESOLVER,
      method: "DERIVED",
      methodVersion: "cause-chain-v1",
      capturedAt: AT,
      basis: [VEHICLE_PRESENCE],
    });
    expect(() =>
      link({
        from: FAILURE,
        relation: "CAUSED_BY",
        target: resolvedTo(VEHICLE_PRESENCE),
        resolution: "RESOLVED",
        provenance: explained,
      }),
    ).not.toThrow();
  });
});
