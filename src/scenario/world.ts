/**
 * A scenario world: the forward direction, made to run.
 *
 * semantic-core's founding loop is: write a scenario as a narrative, make it
 * executable, inspect what the model knows at each moment, tell the story,
 * draw a screen that has to earn every label from that execution, find the
 * gap, improve the model. Until 2026-09-17 the executable half of this
 * repository ran only in reverse, over a system that already existed. This
 * module is the smallest forward machinery that closes the loop: a
 * deterministic world with one clock, deterministic identifiers, an
 * append-only event log and a domain's own state; a scenario as a sequence
 * of told steps; a run as the sequence of moments it produced, each with the
 * events it appended, a snapshot of the state, and every declared view's
 * answer at that moment.
 *
 * The domain is not here. A domain is ordinary TypeScript written by the
 * people modelling it (`examples/` holds one); it supplies its initial state,
 * the events it defines through the library's envelope, and its **views**:
 * named questions the model can answer at a moment, each returning a value
 * with the authority class it licenses, or nothing when nobody yet knows.
 * The machinery never interprets a state; it runs, records, snapshots and
 * asks.
 *
 * Refusals: a scenario needs an id, a title and at least one step; time never
 * runs backwards (the kernel's clock refuses it); an event is recorded at the
 * world's clock and nowhere else, so the record clock and the world clock are
 * one and "nothing recorded before it happened" holds without a second rule;
 * two views may not share a label.
 *
 * Classification: MACHINERY. Imports the kernel and the library; nothing
 * below it imports it.
 */

import type { AuthorityClass } from "../kernel/authority.js";
import type { IdFactoryOptions, Ids } from "../kernel/ids.js";
import { createIds } from "../kernel/ids.js";
import type { Instant } from "../kernel/time.js";
import { ScenarioClock, instant } from "../kernel/time.js";
import type { BusinessEvent } from "../library/events.js";
import { recordedAt } from "../library/events.js";

/** What a view says at a moment: the value as words, and what it licenses. */
export interface Answer {
  readonly text: string;
  readonly authority: AuthorityClass;
  /** The explanation a derived or forecast value carries; a fact needs none. */
  readonly because?: string;
}

/** A named question the model can answer at a moment, or not yet. */
export type View<S> = (state: S, at: Instant, events: readonly BusinessEvent[]) => Answer | undefined;

export interface Domain<S> {
  readonly id: string;
  initial(): S;
  readonly views: Readonly<Record<string, View<S>>>;
}

export interface World<S> {
  readonly domain: Domain<S>;
  readonly ids: Ids;
  /** The domain's own state. The domain mutates it in a step; the run snapshots it after each. */
  readonly state: S;
  readonly events: readonly BusinessEvent[];
  now(): Instant;
  /** Append an event. Refused unless it was recorded at this very moment of the world's clock. */
  record(event: BusinessEvent): void;
}

export interface Step<S> {
  readonly at: string;
  /** The narrative sentence for this step, as the story tells it. */
  readonly told: string;
  act(world: World<S>): void;
}

export interface Scenario<S> {
  readonly id: string;
  readonly title: string;
  /** The story in prose, as a person would tell it before any code. */
  readonly narrative: string;
  readonly start: string;
  readonly steps: readonly Step<S>[];
}

export interface Moment<S> {
  readonly index: number;
  readonly at: Instant;
  readonly told: string;
  /** The events this step appended. */
  readonly events: readonly BusinessEvent[];
  /** A deep copy of the state after the step; time travel reads this. */
  readonly state: S;
  /** Every view's answer at this moment; `undefined` where nobody yet knows. */
  readonly answers: Readonly<Record<string, Answer | undefined>>;
}

export interface Run<S> {
  readonly scenario: Scenario<S>;
  readonly domain: Domain<S>;
  readonly moments: readonly Moment<S>[];
  readonly events: readonly BusinessEvent[];
}

export interface RunOptions {
  readonly ids?: IdFactoryOptions | undefined;
}

function requireText(what: string, value: string): string {
  if (value.trim() === "") throw new Error(`${what} must not be empty`);
  return value;
}

export function runScenario<S>(scenario: Scenario<S>, domain: Domain<S>, options: RunOptions = {}): Run<S> {
  requireText(`Scenario "${scenario.id}" id`, scenario.id);
  requireText(`Scenario "${scenario.id}" title`, scenario.title);
  if (scenario.steps.length === 0) throw new Error(`Scenario "${scenario.id}" has no steps; a story with nothing happening tests nothing`);
  const labels = Object.keys(domain.views);
  for (const label of labels) requireText(`Domain "${domain.id}" view label`, label);

  const clock = new ScenarioClock(instant(scenario.start));
  const ids = createIds(options.ids ?? {});
  const state = domain.initial();
  const log: BusinessEvent[] = [];
  const seen = new Set<string>();

  const world: World<S> = {
    domain,
    ids,
    state,
    get events() {
      return log;
    },
    now: () => clock.now(),
    record(event) {
      if (seen.has(event.id)) throw new Error(`Event "${event.id}" is recorded twice; an occurrence has one record`);
      const at = recordedAt(event);
      if (at !== clock.now()) {
        throw new Error(
          `Event "${event.id}" (${event.type}) is recorded at ${at} but the world's clock reads ${clock.now()}. ` +
            `The world's clock is the only record clock; capture it from the world when you build the event.`,
        );
      }
      seen.add(event.id);
      log.push(event);
    },
  };

  const moments: Moment<S>[] = [];
  scenario.steps.forEach((step, index) => {
    requireText(`Scenario "${scenario.id}" step ${index + 1} told`, step.told);
    let at: Instant;
    try {
      at = clock.advanceTo(instant(step.at));
    } catch (error) {
      throw new Error(`Scenario "${scenario.id}" step ${index + 1} ("${step.told}"): ${(error as Error).message}`);
    }
    const before = log.length;
    step.act(world);
    const appended = log.slice(before);
    const snapshot = structuredClone(state);
    const answers: Record<string, Answer | undefined> = {};
    for (const label of [...labels].sort()) {
      const view = domain.views[label];
      answers[label] = view === undefined ? undefined : view(snapshot, at, [...log]);
    }
    moments.push({ index, at, told: step.told, events: appended, state: snapshot, answers });
  });

  return { scenario, domain, moments, events: [...log] };
}
