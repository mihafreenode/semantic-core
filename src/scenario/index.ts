/**
 * The forward direction, made to run.
 *
 *   narrative -> scenario steps -> world (one clock, deterministic ids, an event log, the domain's state)
 *     -> run: moments, each with the events appended, a snapshot, and every view's answer   (world.ts)
 *   a screen declares labels
 *     -> each label resolved at a moment: RESOLVED, NOT_YET, MISSING or WITHHELD               (labels.ts)
 *     -> a gap register across runs: modelling gaps apart from fixture gaps, ranked by stories   (labels.ts)
 *   story, screen and register as documents, delivered by src/presentation                     (story.ts)
 *
 * The domain is ordinary TypeScript outside this module (`examples/`); the
 * machinery runs it, records what it appends, snapshots what it holds and asks
 * its views. Imports the kernel, the library and presentation; nothing below
 * it imports it.
 */

export type { Answer, Domain, Moment, Run, RunOptions, Scenario, Step, View, World } from "./world.js";
export { runScenario } from "./world.js";

export type { Availability, GapEntry, GapKind, LabelAvailability, Screen, ScreenLabel, ScreenResolution } from "./labels.js";
export { AVAILABILITIES, GAP_KINDS, gapRegister, resolveScreen } from "./labels.js";

export type { StoryScreens } from "./story.js";
export { gapDocument, screenDocument, storyDocument } from "./story.js";
