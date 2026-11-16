import { describe, expect, it } from "vitest";

import {
  ScenarioClock,
  addDuration,
  between,
  compareInstants,
  days,
  hours,
  instant,
  isAfter,
  isBefore,
  milliseconds,
  minutes,
  seconds,
} from "../../src/kernel/time.js";

describe("Instant", () => {
  it("normalises to UTC with millisecond precision", () => {
    expect(instant("2026-09-08T14:03:00Z")).toBe("2026-09-08T14:03:00.000Z");
    expect(instant("2026-09-08T16:03:00+02:00")).toBe("2026-09-08T14:03:00.000Z");
  });

  it("rejects a timestamp with no timezone", () => {
    // Without an offset this parses in the host timezone, so output would
    // differ between a developer machine and CI, and a payment that arrived
    // "on the due date" would arrive on different days in different offices.
    expect(() => instant("2026-09-08T14:03:00")).toThrow(/explicit timezone/);
    expect(() => instant("2026-09-08")).toThrow(/explicit timezone/);
  });

  it("rejects nonsense that carries a timezone", () => {
    expect(() => instant("not-a-date-at-allZ")).toThrow(/valid ISO-8601/);
  });

  it("orders lexicographically, which is why the string form is normalised", () => {
    const earlier = instant("2026-09-08T14:03:00Z");
    const later = instant("2026-09-08T14:21:00Z");

    expect(compareInstants(earlier, later)).toBeLessThan(0);
    expect(compareInstants(later, earlier)).toBeGreaterThan(0);
    expect(compareInstants(earlier, earlier)).toBe(0);
    expect(isBefore(earlier, later)).toBe(true);
    expect(isAfter(earlier, later)).toBe(false);
    expect([later, earlier].sort()).toEqual([earlier, later]);
  });
});

describe("Duration", () => {
  it("builds from readable units", () => {
    expect(seconds(1)).toBe(1_000);
    expect(minutes(1)).toBe(60_000);
    expect(hours(1)).toBe(3_600_000);
    expect(days(1)).toBe(86_400_000);
  });

  it("rejects fractional milliseconds", () => {
    expect(() => milliseconds(1.5)).toThrow(/whole number/);
  });

  it("measures a signed distance between instants", () => {
    const from = instant("2026-09-16T08:05:00Z");
    const to = instant("2026-09-17T09:18:00Z");

    expect(between(from, to)).toBe(hours(25) + minutes(13));
    expect(between(to, from)).toBe(-(hours(25) + minutes(13)));
  });

  it("adds to an instant", () => {
    expect(addDuration(instant("2026-09-15T17:00:00Z"), hours(15))).toBe(
      "2026-09-16T08:00:00.000Z",
    );
  });
});

describe("ScenarioClock", () => {
  it("only reports the time the scenario has set", () => {
    const clock = new ScenarioClock(instant("2026-09-08T14:03:00Z"));

    expect(clock.now()).toBe("2026-09-08T14:03:00.000Z");
    expect(clock.now()).toBe("2026-09-08T14:03:00.000Z"); // does not drift

    clock.advanceTo(instant("2026-09-08T14:21:00Z"));
    expect(clock.now()).toBe("2026-09-08T14:21:00.000Z");

    clock.advanceBy(minutes(1));
    expect(clock.now()).toBe("2026-09-08T14:22:00.000Z");
  });

  it("refuses to move backwards", () => {
    const clock = new ScenarioClock(instant("2026-09-12T09:14:00Z"));

    expect(() => clock.advanceTo(instant("2026-09-11T10:32:00Z"))).toThrow(
      /cannot move backwards/,
    );
    expect(() => clock.advanceBy(minutes(-5))).toThrow(/negative duration/);
    expect(clock.now()).toBe("2026-09-12T09:14:00.000Z");
  });

  it("permits advancing to the same instant", () => {
    const clock = new ScenarioClock(instant("2026-09-12T09:14:00Z"));
    expect(() => clock.advanceTo(instant("2026-09-12T09:14:00Z"))).not.toThrow();
  });
});
