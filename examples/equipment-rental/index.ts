/**
 * Equipment rental, assembled: the domain, its scenarios, its screens, and
 * the runs the tool and the tests read.
 */

export { rental, expectedDelay, eventsAbout, reserve, returned, reportDamage, photograph, confirmDamage, decideReplacement } from "./model.js";
export type { RentalState, Reservation, ConditionReport, Decision } from "./model.js";
export { lateReturn, replacementDecided, scenarios } from "./scenarios.js";
export { reservationDesk, screens } from "./screens.js";

import { runScenario } from "../../src/scenario/world.js";
import type { Run } from "../../src/scenario/world.js";
import type { RentalState } from "./model.js";
import { rental } from "./model.js";
import { scenarios } from "./scenarios.js";

/** Every scenario run against the domain, in declaration order. */
export function runAll(): readonly Run<RentalState>[] {
  return scenarios.map((scenario) => runScenario(scenario, rental));
}
