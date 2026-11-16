/**
 * The equipment-rental witness: the founding narrative, executable.
 *
 * Each test names the distinction the domain exists to make executable, and
 * the last ones check that the stories, the desk and the register can be
 * told from the runs and that the committed outputs are current.
 */

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { decideReplacement, expectedDelay, lateReturn, rental, replacementDecided, reservationDesk, runAll, screens } from "../../examples/equipment-rental/index.js";
import { defineProjector } from "../../src/library/projection.js";
import { instant } from "../../src/kernel/time.js";
import { deliverHtml, deliverMarkdown, texts } from "../../src/presentation/index.js";
import { gapDocument, gapRegister, resolveScreen, runScenario, screenDocument, storyDocument } from "../../src/scenario/index.js";
import type { Run } from "../../src/scenario/index.js";
import type { RentalState } from "../../examples/equipment-rental/index.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const GENERATED = path.join(ROOT, "examples", "equipment-rental", "generated");
const text = (file: string) => readFileSync(path.join(GENERATED, file), "utf8").replace(/\r\n/g, "\n");

const [late, decided] = runAll();
if (late === undefined || decided === undefined) throw new Error("two runs expected");

function label(run: Run<RentalState>, moment: number, name: string, viewer?: string) {
  return resolveScreen(run, reservationDesk, moment, viewer).labels.find((entry) => entry.label === name);
}

describe("what the founding narrative makes executable", () => {
  it("before the return, the return time is not yet known rather than missing", () => {
    expect(label(late, 0, "equipment.returnedAt")).toEqual({ label: "equipment.returnedAt", availability: "NOT_YET", knownFrom: "2026-03-02T06:45:00.000Z" });
    expect(label(late, 1, "equipment.returnedAt")).toMatchObject({ availability: "RESOLVED", answer: { authority: "AUTHORITATIVE_FACT" } });
    expect((label(late, 1, "equipment.returnedAt") as { answer: { text: string } }).answer.text).toContain("late");
  });

  it("an employee's report is a report and a technician's confirmation is a confirmation; neither is inferred from the other", () => {
    const reported = label(late, 2, "equipment.condition") as { answer: { text: string } };
    expect(reported.answer.text).toContain("damage reported by employee Jan");
    expect(reported.answer.text).toContain("A report, not a diagnosis.");
    const confirmed = label(late, 3, "equipment.condition") as { answer: { text: string } };
    expect(confirmed.answer.text).toBe("motor failure: confirmed by technician Petra");
    const photo = label(late, 2, "equipment.photograph") as { answer: { text: string } };
    expect(photo.answer.text).toContain("Evidence that a photograph exists; not a diagnosis.");
  });

  it("the expected delay is a forecast of forty-five minutes that explains itself", () => {
    const delay = label(late, 1, "reservation.expectedDelay");
    expect(delay).toMatchObject({ availability: "RESOLVED", answer: { text: "45 minutes", authority: "FORECAST" } });
    expect((delay as { answer: { because: string } }).answer.because).toContain("turnaround: 60 minutes, an estimate");
    expect(label(late, 3, "reservation.startsOnTime")).toMatchObject({ answer: { text: "no, expected 45 minutes late", authority: "FORECAST" } });
  });

  it("a value resting on the forecast cannot claim to be a derived fact (R1)", () => {
    const projection = expectedDelay.project({ returnedAt: instant("2026-03-02T07:45:00+01:00"), turnaroundMinutes: 60, promisedStart: instant("2026-03-02T08:00:00+01:00") }, instant("2026-03-02T07:45:00+01:00"));
    expect(projection.value).toBe(45);
    const derived = defineProjector<number, boolean>({ version: "starts-on-time/derived", authority: "DERIVED_FACT", compute: (late) => ({ value: late === 0, explanation: { summary: "on time if no delay", because: [] } }) });
    expect(() => derived.project(projection.value, projection.calculatedAt, [projection])).toThrow(/never more authoritative than its weakest input/);
  });

  it("nobody infers a decision from a changed reservation: without a recorded decision the labels are missing", () => {
    for (const name of ["decision.replacement.by", "decision.replacement.reason", "decision.replacement.options"]) {
      expect(label(late, 3, name), name).toEqual({ label: name, availability: "MISSING", reason: "NEVER_ANSWERED", ifMissing: "MISSING_DOMAIN_FACT" });
    }
  });

  it("a recorded decision resolves who, what, from which options, seeing what, and the reason as given", () => {
    expect(label(decided, 4, "decision.replacement.by")).toMatchObject({ answer: { text: "Sarah, at 2026-03-02T07:15:00.000Z", authority: "AUTHORITATIVE_FACT" } });
    expect(label(decided, 4, "decision.replacement.options")).toMatchObject({ answer: { text: "chose MIXER-B from wait for repair, MIXER-B, cancel, seeing 5 recorded event(s)" } });
    expect((label(decided, 4, "decision.replacement.reason") as { answer: { because: string } }).answer.because).toContain("a claim the moment it asserts anything");
    expect(label(decided, 4, "reservation.startsOnTime")).toMatchObject({ answer: { text: "yes, on the replacement", authority: "FORECAST" } });
  });

  it("a decision must choose from its options and give a reason", () => {
    const decideAt = (told: string, input: { replacement: string; reason: string }) =>
      runScenario(
        {
          ...replacementDecided,
          steps: [
            ...replacementDecided.steps.slice(0, 4),
            {
              at: "2026-03-02T08:15:00+01:00",
              told,
              act: (world) => decideReplacement(world, { reservation: "RES-1", replacement: input.replacement, options: ["wait for repair", "MIXER-B", "cancel"], reason: input.reason, by: "Sarah" }),
            },
          ],
        },
        rental,
      );
    expect(() => decideAt("Sarah decides on something that was never an option.", { replacement: "MIXER-C", reason: "it is nearer" })).toThrow(/chooses from its options/);
    expect(() => decideAt("Sarah decides without giving a reason.", { replacement: "MIXER-B", reason: " " })).toThrow(/an empty reason is not a reason/);
  });
});

describe("the gap register over both stories", () => {
  const register = gapRegister([late, decided], screens);

  it("files the decision labels as fixture gaps: the first story does not build the thing, the second does", () => {
    for (const name of ["decision.replacement.by", "decision.replacement.reason", "decision.replacement.options"]) {
      expect(register.find((entry) => entry.label === name), name).toMatchObject({ kind: "FIXTURE", hitBy: ["late-return"], resolvedIn: ["replacement-decided"], ifMissing: "MISSING_DOMAIN_FACT" });
    }
  });

  it("files the customer's telephone as a modelling gap hit by both stories, with the authored kind", () => {
    expect(register.find((entry) => entry.label === "customer.telephone")).toEqual({
      screen: "reservation-desk",
      label: "customer.telephone",
      kind: "MODELLING",
      ifMissing: "MISSING_DOMAIN_FACT",
      noView: true,
      hitBy: ["late-return", "replacement-decided"],
      resolvedIn: [],
    });
  });

  it("exposes a gap the author did not plan: after the replacement the expected delay is missing, since nothing is recorded about the replacement", () => {
    expect(label(decided, 4, "reservation.expectedDelay")).toEqual({ label: "reservation.expectedDelay", availability: "MISSING", reason: "NEVER_ANSWERED" });
    expect(register.find((entry) => entry.label === "reservation.expectedDelay")).toMatchObject({ kind: "FIXTURE", hitBy: ["replacement-decided"], resolvedIn: ["late-return"], noView: false });
    expect(register.find((entry) => entry.label === "reservation.expectedDelay")?.ifMissing).toBeUndefined();
  });

  it("withholds the photograph from the customer and shows it to the employee, enforcing neither", () => {
    expect(label(decided, 4, "equipment.photograph", "customer")).toEqual({ label: "equipment.photograph", availability: "WITHHELD", from: "customer" });
    expect(label(decided, 4, "equipment.photograph", "employee")).toMatchObject({ availability: "RESOLVED" });
  });
});

describe("the stories, the desk and the register are told from the runs and committed current", () => {
  it("keeps the committed outputs current and encodes no markup in any document", () => {
    const story = storyDocument(late, { screens, viewer: "employee" });
    const story2 = storyDocument(decided, { screens, viewer: "employee" });
    const desk = screenDocument(decided, reservationDesk, decided.moments.length - 1, "employee");
    const deskForCustomer = screenDocument(decided, reservationDesk, decided.moments.length - 1, "customer");
    const gaps = gapDocument(gapRegister([late, decided], screens));
    for (const document of [story, story2, desk, deskForCustomer, gaps]) {
      for (const value of texts(document)) expect(value, value).not.toMatch(/<[a-z/!]|class=/i);
    }
    expect(text("late-return.md")).toBe(deliverMarkdown(story));
    expect(text("replacement-decided.md")).toBe(deliverMarkdown(story2));
    expect(text("reservation-desk.html")).toBe(deliverHtml(desk));
    expect(text("reservation-desk-customer.html")).toBe(deliverHtml(deskForCustomer));
    expect(text("gaps.md")).toBe(deliverMarkdown(gaps));
  });

  it("tells the story with every value's authority beside it and every absence by kind", () => {
    const story = deliverMarkdown(storyDocument(late, { screens, viewer: "employee" }));
    expect(story).toContain("- reservation.expectedDelay: 45 minutes [FORECAST]");
    expect(story).toContain("- equipment.returnedAt: NOT_YET; the model can say this; it is first known at 2026-03-02T06:45:00.000Z");
    expect(story).toContain("- decision.replacement.by: MISSING; the model has a view for this and nothing in this run ever answers it (MISSING_DOMAIN_FACT)");
    expect(story).toContain("- customer.telephone: MISSING; nothing in the model ever says this (MISSING_DOMAIN_FACT)");
    expect(story).toContain("## What the model could not say by the end");
    expect(deliverMarkdown(storyDocument(decided, { screens, viewer: "customer" }))).toContain("- equipment.photograph: WITHHELD; withheld from viewer customer");
  });

  it("deleting every generated artefact would change nothing in the runs", () => {
    expect(JSON.stringify(runAll())).toBe(JSON.stringify([late, decided]));
    expect(lateReturn.steps.length).toBe(4);
  });
});
