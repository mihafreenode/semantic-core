/**
 * The scenario world: one clock, one record clock, deterministic ids, a
 * snapshot per moment, every view asked at every moment.
 */

import { describe, expect, it } from "vitest";

import { provenance } from "../../src/kernel/provenance.js";
import { subjectRef } from "../../src/kernel/refs.js";
import { instant } from "../../src/kernel/time.js";
import { createEvent, defineEvent } from "../../src/library/events.js";
import { runScenario } from "../../src/scenario/world.js";
import type { Domain, Scenario, World } from "../../src/scenario/world.js";

interface Counter {
  readonly seen: string[];
}

const Noted = defineEvent<{ readonly what: string }>({ type: "ThingNoted", origin: "SYSTEM_ACTION", payloadVersion: 1 });

function note(world: World<Counter>, what: string, capturedAt = world.now()) {
  world.state.seen.push(what);
  world.record(
    createEvent(Noted, {
      id: world.ids.next("EVT"),
      occurredAt: world.now(),
      provenance: provenance({ source: subjectRef("lab", "System", "counter"), method: "OBSERVED", capturedAt }),
      primarySubject: subjectRef("lab", "Thing", what),
      payload: { what },
    }),
  );
}

const counter: Domain<Counter> = {
  id: "counter",
  initial: () => ({ seen: [] }),
  views: {
    "things.count": (state) => ({ text: String(state.seen.length), authority: "DERIVED_FACT", because: "count of recorded things" }),
    "things.second": (state) => (state.seen[1] === undefined ? undefined : { text: state.seen[1], authority: "AUTHORITATIVE_FACT" }),
  },
};

const scenario: Scenario<Counter> = {
  id: "two-things",
  title: "Two things are noted",
  narrative: "One thing, then another.",
  start: "2026-01-01T09:00:00Z",
  steps: [
    { at: "2026-01-01T09:00:00Z", told: "The first thing is noted.", act: (world) => note(world, "first") },
    { at: "2026-01-01T10:00:00Z", told: "The second thing is noted.", act: (world) => note(world, "second") },
  ],
};

describe("a run", () => {
  const run = runScenario(scenario, counter);

  it("produces one moment per step with the events that step appended and a snapshot that later steps cannot change", () => {
    expect(run.moments.map((moment) => [moment.at, moment.events.length, (moment.state as Counter).seen])).toEqual([
      ["2026-01-01T09:00:00.000Z", 1, ["first"]],
      ["2026-01-01T10:00:00.000Z", 1, ["first", "second"]],
    ]);
    expect(run.events.map((event) => event.id)).toEqual(["EVT-1", "EVT-2"]);
  });

  it("asks every view at every moment and keeps not-yet-known apart from known", () => {
    expect(run.moments[0]?.answers["things.count"]).toEqual({ text: "1", authority: "DERIVED_FACT", because: "count of recorded things" });
    expect(run.moments[0]?.answers["things.second"]).toBeUndefined();
    expect(run.moments[1]?.answers["things.second"]).toEqual({ text: "second", authority: "AUTHORITATIVE_FACT" });
  });

  it("is deterministic: two runs are equal", () => {
    expect(JSON.stringify(runScenario(scenario, counter))).toBe(JSON.stringify(run));
  });
});

describe("what a run refuses", () => {
  it("time running backwards", () => {
    const backwards: Scenario<Counter> = { ...scenario, steps: [...scenario.steps].reverse() };
    expect(() => runScenario(backwards, counter)).toThrow(/step 2 .*cannot move backwards/);
  });

  it("an event recorded at any moment other than the world's clock", () => {
    const skewed: Scenario<Counter> = {
      ...scenario,
      steps: [{ at: "2026-01-01T09:00:00Z", told: "A thing is noted with a future capture time.", act: (world) => note(world, "first", instant("2026-01-01T09:00:01Z")) }],
    };
    expect(() => runScenario(skewed, counter)).toThrow(/only record clock/);
  });

  it("a scenario with no steps, and a step with nothing told", () => {
    expect(() => runScenario({ ...scenario, steps: [] }, counter)).toThrow(/no steps/);
    expect(() => runScenario({ ...scenario, steps: [{ at: "2026-01-01T09:00:00Z", told: " ", act: () => undefined }] }, counter)).toThrow(/told must not be empty/);
  });

  it("the same event recorded twice", () => {
    const twice: Scenario<Counter> = {
      ...scenario,
      steps: [
        {
          at: "2026-01-01T09:00:00Z",
          told: "A thing is noted twice.",
          act: (world) => {
            const event = createEvent(Noted, {
              id: "EVT-X",
              occurredAt: world.now(),
              provenance: provenance({ source: subjectRef("lab", "System", "counter"), method: "OBSERVED", capturedAt: world.now() }),
              primarySubject: subjectRef("lab", "Thing", "x"),
              payload: { what: "x" },
            });
            world.record(event);
            world.record(event);
          },
        },
      ],
    };
    expect(() => runScenario(twice, counter)).toThrow(/recorded twice/);
  });
});
