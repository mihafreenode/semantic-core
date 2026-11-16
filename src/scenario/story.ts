/**
 * Three perspectives over a scenario run, as technology-neutral documents.
 *
 *   story    the narrative and each moment: what was told, what was recorded,
 *            and what every declared screen shows at that moment, each value
 *            with the authority it licenses and each absence by its kind
 *   screen   one screen at one moment for one viewer: the forward wireframe,
 *            every label earned from the run or shown as not yet, missing or
 *            withheld
 *   gaps     the register across runs: what the model cannot say, whether the
 *            story or the model is short, how many independent stories hit it
 *
 * Every value here was produced by a view over a snapshot; nothing is
 * computed in the perspective. The story is Markdown telling what happened,
 * the screen is a page to click through, the register is a table to argue
 * with; all three are delivered by the deliverers in `src/presentation`.
 *
 * Classification: MACHINERY (perspectives). Disposable; regenerate them.
 */

import type { Block, Document, Section } from "../presentation/document.js";
import { gap, item, list, paragraph, section, table, text } from "../presentation/document.js";
import type { GapEntry, Screen, ScreenResolution } from "./labels.js";
import { resolveScreen } from "./labels.js";
import type { Run } from "./world.js";

const STORY_DISCLAIMER =
  "Generated from running the scenario against the executable model. Every value shown carries what it licenses: a fact recorded because it happened or somebody with standing said so, a derived fact computed from records, a forecast that may be wrong without anything being broken. A label the model cannot answer is shown as not yet (a later moment answers it), missing (nothing in this run ever says it) or withheld (kept from this viewer, and not enforced by the model). Not a specification.";

function eventLine(run: Run<unknown>, index: number): Block {
  const moment = run.moments[index];
  if (moment === undefined || moment.events.length === 0) return paragraph("Nothing was recorded.", "meta");
  return list(
    moment.events.map((event) => {
      const actor = event.actor === undefined ? "" : ` by ${event.actor.type} ${event.actor.id}`;
      const subject = `${event.primarySubject.type} ${event.primarySubject.id}`;
      return item(`${event.type} (${event.origin})${actor} about ${subject}, occurred ${event.occurredAt}`);
    }),
  );
}

function labelBlocks(resolution: ScreenResolution): Block[] {
  return resolution.labels.map((entry): Block => {
    switch (entry.availability) {
      case "RESOLVED":
        return {
          kind: "value",
          label: entry.label,
          text: entry.answer.text,
          authority: entry.answer.authority,
          ...(entry.answer.because === undefined ? {} : { because: entry.answer.because }),
        };
      case "NOT_YET":
        return { kind: "availability", label: entry.label, availability: "NOT_YET", note: `the model can say this; it is first known at ${entry.knownFrom}` };
      case "MISSING":
        return {
          kind: "availability",
          label: entry.label,
          availability: "MISSING",
          note:
            entry.reason === "NO_VIEW"
              ? `nothing in the model ever says this${entry.ifMissing === undefined ? "" : ` (${entry.ifMissing})`}`
              : `the model has a view for this and nothing in this run ever answers it${entry.ifMissing === undefined ? "" : ` (${entry.ifMissing})`}`,
        };
      case "WITHHELD":
        return { kind: "availability", label: entry.label, availability: "WITHHELD", note: `withheld from viewer ${entry.from}; a presentation judgement the model does not enforce` };
    }
  });
}

export interface StoryScreens {
  readonly screens: readonly Screen[];
  readonly viewer?: string | undefined;
}

/** The narrative and every moment of a run, with the declared screens resolved at each. */
export function storyDocument<S>(run: Run<S>, screens: StoryScreens = { screens: [] }): Document {
  const sections: Section[] = [section("narrative", "The story", [paragraph(run.scenario.narrative, "lead")])];
  run.moments.forEach((moment, index) => {
    const children: Section[] = screens.screens.map((screen) => {
      const resolution = resolveScreen(run, screen, index, screens.viewer);
      return section(`moment-${index}-${screen.id}`, `${screen.name}${screens.viewer === undefined ? "" : ` as seen by ${screens.viewer}`}`, labelBlocks(resolution));
    });
    sections.push(section(`moment-${index}`, `${moment.at}: ${moment.told}`, [paragraph("Recorded:", "meta"), eventLine(run as Run<unknown>, index)], children));
  });
  const last = run.moments.length - 1;
  const unsaid: Block[] = [];
  for (const screen of screens.screens) {
    for (const entry of resolveScreen(run, screen, last, screens.viewer).labels) {
      if (entry.availability === "MISSING") unsaid.push(gap(`${screen.name}: ${entry.label} is missing at the end of the story; ${entry.reason === "NO_VIEW" ? "nothing in the model ever says it" : "the view never answered"}.`));
    }
  }
  if (screens.screens.length > 0) {
    sections.push(section("unsaid", "What the model could not say by the end", unsaid.length === 0 ? [paragraph("Every declared label resolved by the last moment.")] : unsaid));
  }
  return {
    title: run.scenario.title,
    kicker: `Scenario ${run.scenario.id}, run against the ${run.domain.id} model`,
    front: [{ kind: "callout", role: "disclaimer", text: STORY_DISCLAIMER }],
    sections,
    colophon: "Generated by node tools/scenario.mjs from the executable model. Disposable: regenerate rather than edit. Where this story and the executable model disagree, the model wins; where the model and the domain disagree, the scenario that shows it is the finding.",
  };
}

/** One screen at one moment for one viewer: the forward wireframe. */
export function screenDocument<S>(run: Run<S>, screen: Screen, moment: number, viewer?: string): Document {
  const resolution = resolveScreen(run, screen, moment, viewer);
  const current = run.moments[moment];
  return {
    title: screen.name,
    kicker: `A screen resolved against scenario ${run.scenario.id} at ${resolution.at}${viewer === undefined ? "" : `, as seen by ${viewer}`}`,
    front: [{ kind: "callout", role: "disclaimer", text: STORY_DISCLAIMER }],
    sections: [
      section(`screen-${screen.id}`, screen.name, [paragraph(current === undefined ? "" : `After: ${current.told}`, "meta"), ...labelBlocks(resolution)], [], "screen"),
    ],
    colophon: "Generated by node tools/scenario.mjs. A screen declares labels and the run answers them; nothing here was drawn or invented. Disposable: regenerate rather than edit.",
  };
}

/** The gap register as a document: what the model cannot say, and whether the story or the model is short. */
export function gapDocument(register: readonly GapEntry[]): Document {
  const rows = register.map((entry) => [
    [text(entry.label)],
    [text(entry.screen)],
    [text(entry.kind === "MODELLING" ? (entry.noView ? "modelling: no view declares it" : "modelling: the view never answers") : "fixture: another story answers it")],
    [text(entry.ifMissing ?? "not classified")],
    [text(`${entry.hitBy.length}: ${entry.hitBy.join(", ")}`)],
    [text(entry.resolvedIn.length === 0 ? "none" : entry.resolvedIn.join(", "))],
  ]);
  return {
    title: "Gaps the screens exposed",
    kicker: "Labels the model could not answer, across every run",
    front: [
      {
        kind: "callout",
        role: "legend",
        text: "A modelling gap is a label no run ever answers: the model cannot say it. A fixture gap is a label another story answers: this story does not build the thing that would say it. The kind of gap is authored on the screen, never inferred. Rank by how many independent stories hit a gap; one is a wish, several from unrelated stories are the evidence a concept needs.",
      },
    ],
    sections: [
      section("register", "Register", rows.length === 0 ? [paragraph("Every declared label resolves in every run.")] : [table(["Label", "Screen", "Kind", "Gap kind", "Hit by", "Resolved in"], rows)]),
    ],
    colophon: "Generated by node tools/scenario.mjs from the runs. Disposable: regenerate rather than edit. Do not fill a gap to make a screen look finished; change the model, or record that the story does not build it.",
  };
}
