/**
 * Labels, never values: the four availabilities and the gap register.
 *
 * What these tests guard: NOT_YET collapsed into MISSING (gaps invented at
 * every early frame); MISSING collapsed into NOT_YET (the ending leaking into
 * the beginning); WITHHELD collapsed into either (an access rule the model
 * does not have); a fixture gap filed as a modelling gap; a gap kind
 * inferred rather than authored.
 */

import { describe, expect, it } from "vitest";

import { gapRegister, resolveScreen } from "../../src/scenario/labels.js";
import type { Screen } from "../../src/scenario/labels.js";
import { runScenario } from "../../src/scenario/world.js";
import type { Domain, Scenario } from "../../src/scenario/world.js";

interface Tally {
  count: number;
}

const tally: Domain<Tally> = {
  id: "tally",
  initial: () => ({ count: 0 }),
  views: {
    "tally.count": (state) => ({ text: String(state.count), authority: "DERIVED_FACT" }),
    "tally.reachedTwo": (state) => (state.count >= 2 ? { text: "yes", authority: "DERIVED_FACT" } : undefined),
    "tally.reachedTen": (state) => (state.count >= 10 ? { text: "yes", authority: "DERIVED_FACT" } : undefined),
  },
};

function counting(id: string, steps: number): Scenario<Tally> {
  return {
    id,
    title: `Count to ${steps}`,
    narrative: "Counting.",
    start: "2026-01-01T00:00:00Z",
    steps: Array.from({ length: steps }, (_, index) => ({
      at: `2026-01-01T0${index}:00:00Z`,
      told: `Count ${index + 1}.`,
      act: (world: { state: Tally }) => {
        world.state.count += 1;
      },
    })),
  };
}

const screen: Screen = {
  id: "board",
  name: "Score board",
  labels: [
    { label: "tally.count" },
    { label: "tally.reachedTwo" },
    { label: "tally.reachedTen", ifMissing: "MISSING_DOMAIN_FACT" },
    { label: "tally.secret", withheldFrom: ["public"] },
    { label: "tally.colour", ifMissing: "UX_ONLY_PRESENTATION" },
  ],
};

const three = runScenario(counting("three", 3), tally);
const one = runScenario(counting("one", 1), tally);

describe("four availabilities, never collapsed", () => {
  it("RESOLVED now, NOT_YET when a later moment answers, MISSING when no moment does", () => {
    const early = resolveScreen(three, screen, 0);
    expect(early.labels.find((entry) => entry.label === "tally.count")).toMatchObject({ availability: "RESOLVED", answer: { text: "1" } });
    expect(early.labels.find((entry) => entry.label === "tally.reachedTwo")).toEqual({ label: "tally.reachedTwo", availability: "NOT_YET", knownFrom: "2026-01-01T01:00:00.000Z" });
    expect(early.labels.find((entry) => entry.label === "tally.reachedTen")).toEqual({ label: "tally.reachedTen", availability: "MISSING", reason: "NEVER_ANSWERED", ifMissing: "MISSING_DOMAIN_FACT" });
    const late = resolveScreen(three, screen, 2);
    expect(late.labels.find((entry) => entry.label === "tally.reachedTwo")).toMatchObject({ availability: "RESOLVED" });
  });

  it("MISSING with no view at all, carrying the authored gap kind and never inventing one", () => {
    const colour = resolveScreen(three, screen, 2).labels.find((entry) => entry.label === "tally.colour");
    expect(colour).toEqual({ label: "tally.colour", availability: "MISSING", reason: "NO_VIEW", ifMissing: "UX_ONLY_PRESENTATION" });
    const secret = resolveScreen(three, screen, 2).labels.find((entry) => entry.label === "tally.secret");
    expect(secret).toEqual({ label: "tally.secret", availability: "MISSING", reason: "NO_VIEW" });
  });

  it("WITHHELD for the viewer it is withheld from, and only then", () => {
    const asPublic = resolveScreen(three, screen, 2, "public").labels.find((entry) => entry.label === "tally.secret");
    expect(asPublic).toEqual({ label: "tally.secret", availability: "WITHHELD", from: "public" });
    const asStaff = resolveScreen(three, screen, 2, "staff").labels.find((entry) => entry.label === "tally.secret");
    expect(asStaff?.availability).toBe("MISSING");
  });

  it("refuses a moment the run does not have, a duplicate label and an unknown gap kind", () => {
    expect(() => resolveScreen(three, screen, 7)).toThrow(/no moment 7/);
    expect(() => resolveScreen(three, { ...screen, labels: [{ label: "a" }, { label: "a" }] }, 0)).toThrow(/declares "a" twice/);
    expect(() => resolveScreen(three, { ...screen, labels: [{ label: "a", ifMissing: "WHATEVER" as never }] }, 0)).toThrow(/gap kind/);
  });
});

describe("the gap register keeps fixture gaps apart from modelling gaps", () => {
  const register = gapRegister([three, one], [screen]);

  it("files a label another story answers as a fixture gap of the story that does not", () => {
    expect(register.find((entry) => entry.label === "tally.reachedTwo")).toEqual({
      screen: "board",
      label: "tally.reachedTwo",
      kind: "FIXTURE",
      noView: false,
      hitBy: ["one"],
      resolvedIn: ["three"],
    });
  });

  it("files a label no story answers as a modelling gap, whether the view exists or not", () => {
    expect(register.find((entry) => entry.label === "tally.reachedTen")).toMatchObject({ kind: "MODELLING", noView: false, hitBy: ["one", "three"], ifMissing: "MISSING_DOMAIN_FACT" });
    expect(register.find((entry) => entry.label === "tally.colour")).toMatchObject({ kind: "MODELLING", noView: true, hitBy: ["one", "three"] });
  });

  it("ranks by how many independent stories hit a gap, and never lists what resolves everywhere", () => {
    expect(register.map((entry) => entry.label)).toEqual(["tally.colour", "tally.reachedTen", "tally.secret", "tally.reachedTwo"]);
    expect(register.some((entry) => entry.label === "tally.count")).toBe(false);
  });
});
