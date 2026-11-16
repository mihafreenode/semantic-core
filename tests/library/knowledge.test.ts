import { describe, expect, it } from "vitest";

import {
  isAbsent,
  isKnown,
  known,
  missing,
  notYetReceived,
  purged,
  requireKnown,
  unavailable,
  type Knowledge,
} from "../../src/library/knowledge.js";
import { subjectRef } from "../../src/kernel/refs.js";
import { instant } from "../../src/kernel/time.js";

describe("Knowledge (not every absence is the same absence)", () => {
  const signer = subjectRef("CRM", "Contact", "janez-novak", "Janez Novak");

  it("distinguishes the four kinds of absence, plus knowing", () => {
    const cases: Knowledge<string>[] = [
      known("contract-signed.pdf"),
      missing(),
      unavailable("signing provider unreachable"),
      purged(instant("2026-10-08T00:00:00Z"), "raw-telemetry-30d"),
      notYetReceived(signer),
    ];

    expect(cases.map((entry) => entry.kind)).toEqual([
      "KNOWN",
      "MISSING",
      "UNAVAILABLE",
      "PURGED",
      "NOT_YET_RECEIVED",
    ]);
    expect(new Set(cases.map((entry) => entry.kind)).size).toBe(5);
  });

  it("has no viewer-relative kind at rest", () => {
    // INACCESSIBLE ("this viewer may not see it") was a kind here until
    // 2026-09-12. It carried no viewer, so stored it was wrong for every other
    // reader. A viewer-relative answer is a read-time resolver's WITHHELD.
    const kinds = new Set(
      [missing(), unavailable(), purged(instant("2026-10-08T00:00:00Z")), notYetReceived()].map(
        (absence) => absence.kind,
      ),
    );
    expect(kinds.has("INACCESSIBLE" as never)).toBe(false);
  });

  it("carries the detail each absence needs to be actionable", () => {
    expect(purged(instant("2026-10-08T00:00:00Z"), "raw-telemetry-30d")).toMatchObject({
      kind: "PURGED",
      purgedAt: "2026-10-08T00:00:00.000Z",
      policy: "raw-telemetry-30d",
    });
    expect(notYetReceived(signer)).toMatchObject({
      kind: "NOT_YET_RECEIVED",
      expectedFrom: { id: "janez-novak" },
    });
    expect(unavailable("paused")).toMatchObject({ kind: "UNAVAILABLE", reason: "paused" });
  });

  it("never represents an absence as null or undefined", () => {
    for (const absence of [
      missing(),
      unavailable(),
      purged(instant("2026-10-08T00:00:00Z")),
      notYetReceived(),
    ]) {
      expect(absence).not.toBeNull();
      expect(absence).not.toBeUndefined();
      expect(isAbsent(absence)).toBe(true);
      expect(isKnown(absence)).toBe(false);
    }
  });

  it("narrows to the value only when known, and offers no default", () => {
    const present: Knowledge<number> = known(84_000);
    const absent: Knowledge<number> = notYetReceived(signer);

    expect(isKnown(present) ? present.value : "unreachable").toBe(84_000);
    expect(requireKnown(present, "contract amount")).toBe(84_000);
    expect(() => requireKnown(absent, "contract amount")).toThrow(
      /contract amount is not known: NOT_YET_RECEIVED/,
    );
  });
});
