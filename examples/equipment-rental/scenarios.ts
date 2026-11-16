/**
 * Two stories about one Monday morning.
 *
 * `late-return` is the founding narrative: the mixer comes back late and
 * damaged, and nobody records a decision. A screen that claims to know who
 * approved a replacement, and why, finds those labels missing.
 *
 * `replacement-decided` is the same morning with one more step: Sarah
 * decides on a replacement, from named options, for a reason she gives,
 * seeing what had been recorded. The same screen now resolves every label.
 * Together the two runs show the difference between a fixture gap (this
 * story does not build the thing) and a modelling gap (the model cannot say
 * it at all): the decision labels are the former, the customer's telephone
 * is the latter.
 *
 * Both are one family, built by one author, and designed to exercise the
 * concepts they exercise; the corpus registers them as such.
 */

import type { Scenario } from "../../src/scenario/world.js";
import type { RentalState } from "./model.js";
import { confirmDamage, decideReplacement, photograph, reportDamage, reserve, returned } from "./model.js";

const MONDAY_START = "2026-03-02T08:00:00+01:00";

const opening = [
  {
    at: "2026-02-27T10:00:00+01:00",
    told: "On Friday a customer reserves concrete mixer A for Monday at eight.",
    act: (world: Parameters<Scenario<RentalState>["steps"][number]["act"]>[0]) => {
      reserve(world, { equipment: "MIXER-A", customer: "Novak Building", promisedStart: MONDAY_START, by: "Jan" });
    },
  },
  {
    at: "2026-03-02T07:45:00+01:00",
    told: "On Monday at a quarter to eight the previous renter returns mixer A, due back Sunday evening.",
    act: (world: Parameters<Scenario<RentalState>["steps"][number]["act"]>[0]) => {
      returned(world, { equipment: "MIXER-A", dueBack: "2026-03-01T18:00:00+01:00", by: "Jan" });
    },
  },
  {
    at: "2026-03-02T07:50:00+01:00",
    told: "Jan hears the motor and records that it sounds damaged, and photographs the drum.",
    act: (world: Parameters<Scenario<RentalState>["steps"][number]["act"]>[0]) => {
      reportDamage(world, { equipment: "MIXER-A", text: "motor sounds damaged", by: "Jan" });
      photograph(world, { equipment: "MIXER-A", reference: "IMG-0417", device: "desk-camera" });
    },
  },
  {
    at: "2026-03-02T08:10:00+01:00",
    told: "The technician confirms a motor failure.",
    act: (world: Parameters<Scenario<RentalState>["steps"][number]["act"]>[0]) => {
      confirmDamage(world, { equipment: "MIXER-A", finding: "motor failure", by: "Petra" });
    },
  },
];

export const lateReturn: Scenario<RentalState> = {
  id: "late-return",
  title: "A late return and a damaged mixer",
  narrative:
    "A customer reserves a concrete mixer for Monday morning. The previous renter returns it late. An employee records some damage. The next reservation can no longer start at the promised time. Nobody records a decision about what to do.",
  start: "2026-02-27T09:00:00+01:00",
  steps: opening,
};

export const replacementDecided: Scenario<RentalState> = {
  id: "replacement-decided",
  title: "A late return, a damaged mixer, and a replacement decided",
  narrative:
    "The same Monday morning. After the technician confirms the failure, Sarah decides to put the customer on mixer B rather than wait or cancel, because it avoids the customer's delay, and says so.",
  start: "2026-02-27T09:00:00+01:00",
  steps: [
    ...opening,
    {
      at: "2026-03-02T08:15:00+01:00",
      told: "Sarah decides on mixer B as the replacement, from waiting, replacing or cancelling, because it avoids the customer's delay.",
      act: (world) => {
        decideReplacement(world, {
          reservation: "RES-1",
          replacement: "MIXER-B",
          options: ["wait for repair", "MIXER-B", "cancel"],
          reason: "it avoids the customer's delay",
          by: "Sarah",
        });
      },
    },
  ],
};

export const scenarios: readonly Scenario<RentalState>[] = [lateReturn, replacementDecided];
