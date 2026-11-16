/**
 * Two human-readable views over the structured analysis, and one structured
 * view for the next agent.
 *
 * The investigation brief is written for a capable repository agent that will
 * try to falsify the reconnaissance: it carries the request, the delta, only
 * the part of the model the change reaches, the propagation paths with their
 * standing, the threads the walk exposed, and the shape of the report it
 * should return. The estimator brief is written for a person sizing the work:
 * the blast surface, the work items with their estimates and confidence, the
 * arithmetic beside the judgement, the assumptions, the scenarios, and for
 * every work item the chain back to the request that justifies it.
 *
 * Both are deterministic functions of their inputs: sorted, no clock, no
 * random identifiers, so two runs are byte-identical and a stale committed
 * brief is detectable. Neither computes meaning; every sentence below is a
 * rendering of a record something else made, and the brief says on every page
 * what it is not: a specification, a compliance opinion, a quotation.
 *
 * Classification: MACHINERY (a perspective). Disposable; regenerate it.
 */

import type { ChangeAnalysis, Thread } from "./change.js";
import { groundingOf, reachByKind } from "./change.js";
import { conceptsOf, phrase, standing, statementsAbout, understandingOf } from "./model.js";
import type { Evidence, Standing, WorkingModel } from "./model.js";
import { formatSubjectRef } from "../kernel/refs.js";
import type { Reach } from "./propagation.js";
import { hopLabel, phraseHop } from "./propagation.js";
import type { WorkBreakdown, WorkItem } from "./work.js";
import { UNIT, schedule } from "./work.js";

const DISCLAIMER =
  "Reconnaissance, not a specification, a compliance opinion or a quotation. Every statement below is a hypothesis with its evidence beside it; the executable system wins any disagreement with this document.";

function range(r: { readonly low: number; readonly high: number }): string {
  return r.low === r.high ? `${r.low} ${UNIT}` : `${r.low}-${r.high} ${UNIT}`;
}

function name(model: WorkingModel, concept: string): string {
  return model.concepts.get(concept)?.name ?? concept;
}

/** One evidence record as a line. The page renders its evidence through the document model instead (`src/presentation`). */
export function evidenceLine(item: Evidence): string {
  const revision = item.revision === undefined ? "" : ` @ ${item.revision}`;
  const excerpt = item.excerpt === undefined ? "" : ` -- ${item.excerpt}`;
  return `\`${item.id}\` ${item.kind} ${formatSubjectRef(item.anchor)}${revision}${excerpt}`;
}

/** A standing as a line: the word, the confidence, accepted or candidate, and what says so by licence. The Markdown deliverer reproduces this line from a `Grade` for the page. */
export function standingLine(grade: Standing): string {
  const parts: string[] = [];
  for (const [licence, ids] of Object.entries(grade.supports)) {
    if (ids.length > 0) parts.push(`${licence}: ${ids.join(", ")}`);
  }
  if (grade.contradicts.length > 0) parts.push(`contradicted by: ${grade.contradicts.join(", ")}`);
  return `${grade.summary}, confidence ${grade.confidence}${grade.accepted ? ", accepted" : ", candidate"}${grade.settled ? ", settled" : ""}${parts.length === 0 ? "" : ` (${parts.join("; ")})`}`;
}

/** `->` crosses an edge with its arrow, `<-` against it (a change to what is read reaches the reader). */
function pathLine(model: WorkingModel, entry: Reach): string {
  const path = `${name(model, entry.seed)} ${entry.path
    .map((hop) => `${hop.direction === "forward" ? "->" : "<-"} ${phraseHop(model, hop)} [${hopLabel(hop)}]`)
    .join(" ")}`;
  if (entry.alternatives.length === 0) return path;
  return `${path}; also reached by ${entry.alternatives.map((hop) => `${phraseHop(model, hop)} [${hopLabel(hop)}]`).join(", ")}`;
}

function conceptSection(model: WorkingModel, concept: string): string[] {
  const lines: string[] = [];
  const definition = model.concepts.get(concept);
  if (definition === undefined) return lines;
  lines.push(`### ${definition.name} (${definition.kind})`);
  lines.push("");
  if (definition.description !== undefined) {
    lines.push(definition.description);
    lines.push("");
  }
  const statements = statementsAbout(model, concept);
  if (statements.length === 0) {
    lines.push("- no statement in the model says what this means; known by name and relationships only");
  }
  for (const statement of statements) {
    lines.push(`- ${statement.statement}  `);
    lines.push(`  ${standingLine(standing(model, statement.id))}`);
  }
  lines.push("");
  return lines;
}

/** Every proposition about something in reach that evidence contradicts, with what says so on each side. */
function contradictedLines(analysis: ChangeAnalysis): string[] {
  const model = analysis.model;
  const lines: string[] = [];
  for (const id of analysis.contradicted) {
    const proposition = model.propositions.get(id);
    if (proposition === undefined) continue;
    const grade = standing(model, id);
    const supports = Object.values(grade.supports).flat().sort();
    lines.push(`- ${id} "${phrase(model, proposition)}" is CONTRADICTED: supported by ${supports.join(", ") || "nothing"}, contradicted by ${grade.contradicts.join(", ")}. Work touching ${conceptsOf(proposition).map((concept) => name(model, concept)).join(", ")} is capped until this is refined.`);
  }
  return lines;
}

function threadLines(threads: readonly Thread[]): string[] {
  const lines: string[] = [];
  if (threads.length === 0) {
    lines.push("- none exposed by the walk; the budget may simply have been too small to expose any");
    return lines;
  }
  for (const thread of threads) lines.push(`- [${thread.kind}] ${thread.question}`);
  return lines;
}

/** The evidence index at the foot of both briefs. */
export function evidenceIndex(model: WorkingModel, ids: ReadonlySet<string>): string[] {
  const lines: string[] = [];
  for (const id of [...ids].sort()) {
    const item = model.evidence.get(id);
    if (item !== undefined) lines.push(`- ${evidenceLine(item)}`);
  }
  if (lines.length === 0) lines.push("- none cited");
  return lines;
}

function evidenceInReach(analysis: ChangeAnalysis): ReadonlySet<string> {
  const model = analysis.model;
  const concepts = new Set([...analysis.delta.seeds, ...analysis.propagation.reach.map((entry) => entry.concept)]);
  const ids = new Set<string>();
  for (const proposition of model.propositions.values()) {
    if (!conceptsOf(proposition).some((concept) => concepts.has(concept))) continue;
    for (const bearing of model.bearings) if (bearing.proposition === proposition.id) ids.add(bearing.evidence);
  }
  return ids;
}

// -- the investigation brief --------------------------------------------------

export function renderInvestigationBrief(analysis: ChangeAnalysis): string {
  const model = analysis.model;
  const lines: string[] = [];
  const accepted = analysis.propagation.reach.filter((entry) => !entry.contested && entry.path.every((hop) => standing(model, hop.proposition).accepted));
  const suspected = analysis.propagation.reach.filter((entry) => !accepted.includes(entry));

  lines.push("# Investigation brief");
  lines.push("");
  lines.push(`> ${DISCLAIMER}`);
  lines.push("");
  lines.push("Treat everything here as hypotheses. Your job is to try to falsify them against the repository, follow the threads, find what the reconnaissance missed, and return stronger conclusions backed by concrete evidence. Do not implement anything unless explicitly asked.");
  lines.push("");

  lines.push("## Requested change");
  lines.push("");
  lines.push(analysis.delta.request);
  lines.push("");

  lines.push("## Candidate semantic delta");
  lines.push("");
  lines.push("What meaning probably changes. A hypothesis about the system, not a description of its code.");
  lines.push("");
  for (const change of analysis.delta.changes) {
    lines.push(`- ${change.kind} ${name(model, change.concept)}: ${change.statement}`);
  }
  for (const relationship of analysis.delta.relationships) {
    lines.push(`- NEW RELATIONSHIP ${name(model, relationship.from)} ${relationship.relation} ${name(model, relationship.to)}: ${relationship.statement}`);
  }
  lines.push("");

  lines.push("## Relevant current model");
  lines.push("");
  lines.push(`Only the concepts the change seeds or reaches under the ${analysis.propagation.budget.name} budget (${analysis.propagation.budget.maxHops} hops, candidate edges ${analysis.propagation.budget.followCandidates ? "followed" : "not followed"}). Standing is derived from the evidence listed; "candidate" means the model does not yet treat it as accepted meaning.`);
  lines.push("");
  for (const seed of analysis.seeds) {
    lines.push(`- ${name(model, seed.concept)} is being changed and the model understands it at ${seed.confidence}: best standing ${seed.best}${seed.contradicted ? ", part of it contradicted" : ""}.`);
  }
  if (analysis.seeds.length > 0) lines.push("");
  const concepts = [...new Set([...analysis.delta.seeds, ...analysis.propagation.reach.map((entry) => entry.concept)])];
  for (const concept of concepts) lines.push(...conceptSection(model, concept));

  lines.push("## Known propagation paths");
  lines.push("");
  lines.push("Every edge on these paths is accepted meaning (demonstrated by tests or observation, asserted by documentation, or accepted by a person).");
  lines.push("");
  if (accepted.length === 0) lines.push("- none: nothing the change reaches is reached through accepted meaning alone");
  for (const entry of accepted) lines.push(`- ${name(model, entry.concept)} (${entry.hops} hop${entry.hops === 1 ? "" : "s"}, confidence ${entry.confidence}): ${pathLine(model, entry)}`);
  lines.push("");

  lines.push("## Suspected propagation paths");
  lines.push("");
  lines.push("At least one edge on each path is inferred from implementation alone, suspected from a name, proposed by the delta, unsupported, or contradicted. Verify these before relying on them.");
  lines.push("");
  if (suspected.length === 0) lines.push("- none");
  for (const entry of suspected) {
    lines.push(`- ${name(model, entry.concept)} (${entry.hops} hop${entry.hops === 1 ? "" : "s"}, weakest ${entry.weakest}${entry.contested ? ", contested" : ""}, confidence ${entry.confidence}): ${pathLine(model, entry)}`);
  }
  lines.push("");
  if (analysis.propagation.declined.length > 0) {
    lines.push(`Candidate edges the ${analysis.propagation.budget.name} budget declined to follow: ${analysis.propagation.declined.map((entry) => `${entry.proposition} [${entry.standing}]`).join(", ")}.`);
    lines.push("");
  }
  if (analysis.propagation.proposed.length > 0) {
    const proposed = analysis.propagation.proposed.map((id) => {
      const proposition = model.propositions.get(id);
      return proposition === undefined ? id : `${id} (${phrase(model, proposition)})`;
    });
    lines.push(`Relationships the change itself proposes, followed at every budget and never counted as declined: ${proposed.join(", ")}.`);
    lines.push("");
  }

  lines.push("## Contradictions the change lands on");
  lines.push("");
  if (analysis.conflicts.length === 0 && analysis.contradicted.length === 0) lines.push("- none recorded in reach");
  for (const conflict of analysis.conflicts) {
    const [a, b] = conflict.between.map((id) => {
      const proposition = model.propositions.get(id);
      return proposition === undefined ? id : phrase(model, proposition);
    });
    lines.push(`- ${conflict.id}: "${a}" versus "${b}". ${conflict.note}`);
  }
  lines.push(...contradictedLines(analysis));
  lines.push("");

  lines.push("## Threads to investigate");
  lines.push("");
  lines.push("Generated mechanically from the walk. Each is a question, not a finding.");
  lines.push("");
  lines.push(...threadLines(analysis.threads));
  lines.push("");

  lines.push("## Repository investigation instructions");
  lines.push("");
  for (const instruction of [
    "Verify rather than trust the working model above; a proposition standing on implementation alone may be an accident of the code.",
    "Trace each propagation path through the implementation: producers, consumers, handlers, jobs, queries. Follow downstream consumers of any event or state whose timing or meaning the change alters; their behaviour can change without their code changing.",
    "Search semantically, not lexically. A component affected by a change to a concept need not contain the concept's name.",
    "Inspect tests as evidence of behaviour: which transitions are permitted or forbidden, which authorities are checked, which side effects and events are asserted. Absence of a test is not evidence of absence of a rule.",
    "Inspect schemas and migrations for persisted meaning the change alters, and ask what historical records would mean afterwards.",
    "Inspect authorization: who may perform the changed actions, and whether an existing role or policy can carry the new authority.",
    "Enumerate every way a changed action can be performed, not only the path the request names: routes, direct callers, other workflows, subscribers, jobs, imports, administrative tools. Report the list and say whether it is complete or only what you found; a rule that must always hold cannot be placed from one caller.",
    "Inspect integrations and contracts: what external systems are told, when, and whether they persist the current meaning.",
    "Inspect reporting and UI where a reached VIEW depends on the changed meaning.",
    "Look for hidden coupling and for what should exist if the model is right but appears to be missing; report the absence rather than classifying it.",
    "Identify architectural decisions and business decisions the change requires, and who can make each.",
    "Stop when the major paths are traced, the affected responsibilities are named, the important consumers are examined, and further reading is unlikely to change the work decomposition. Record what you did not examine.",
  ]) {
    lines.push(`- ${instruction}`);
  }
  lines.push("");

  lines.push("## What to report back");
  lines.push("");
  lines.push("For each item, cite the artefact (symbol, test, schema object, document section) at the revision you read, so it can be recorded as evidence with a stable anchor.");
  lines.push("");
  for (const heading of [
    "reconnaissance findings confirmed",
    "reconnaissance findings rejected",
    "reconnaissance findings refined",
    "missing blast surface discovered",
    "predicted blast surface found irrelevant",
    "new semantic relationships discovered (from, relation, to, evidence)",
    "contradictions found or resolved",
    "new unknowns, and who could settle each",
    "estimate-changing findings",
  ]) {
    lines.push(`- ${heading}`);
  }
  lines.push("");

  lines.push("## Evidence already recorded");
  lines.push("");
  lines.push(...evidenceIndex(model, evidenceInReach(analysis)));
  lines.push("");
  return lines.join("\n");
}

// -- the estimator brief ------------------------------------------------------

function workItemSection(model: WorkingModel, item: WorkItem, breakdown: WorkBreakdown): string[] {
  const lines: string[] = [];
  lines.push(`### ${item.id}. ${item.title}`);
  lines.push("");
  lines.push(`${item.kind === "CHANGE" ? "Changes the system" : "Verifies what must not change"}. Area: ${item.area}. Estimate: ${range(item.estimate)}. Confidence: ${item.confidence} (evidence licenses up to ${item.evidenceConfidence}).`);
  lines.push("");
  lines.push(`Purpose: ${item.purpose}`);
  lines.push("");
  lines.push(`Why this confidence: ${item.why}`);
  if (item.uncertainty.length > 0) lines.push(`Uncertainty: ${item.uncertainty.join(", ")}.`);
  lines.push("");
  lines.push(`Impacts: ${item.impacts.map((concept) => name(model, concept)).join(", ")}.`);
  if (item.evidence.length > 0) lines.push(`Likely implementation: ${item.evidence.map((id) => `\`${id}\``).join(", ")}.`);
  if (item.dependsOn.length > 0) lines.push(`Depends on: ${item.dependsOn.join(", ")}.`);
  if (item.assumptions.length > 0) {
    lines.push(`Rests on assumptions: ${item.assumptions.map((id) => `${id} (${breakdown.assumptions.find((entry) => entry.id === id)?.statement ?? id})`).join("; ")}.`);
  }
  lines.push("");
  if (item.acceptance.length > 0) {
    lines.push("Candidate acceptance implications (inferred unless the request stated them):");
    lines.push("");
    for (const entry of item.acceptance) lines.push(`- ${entry}`);
    lines.push("");
  }
  if (item.regression.length > 0) {
    lines.push("Regression surface, must remain unchanged:");
    lines.push("");
    for (const entry of item.regression) lines.push(`- ${entry}`);
    lines.push("");
  }
  if (item.risks.length > 0) {
    lines.push("Risks and unknowns:");
    lines.push("");
    for (const entry of item.risks) lines.push(`- ${entry}`);
    lines.push("");
  }
  return lines;
}

function chainSection(analysis: ChangeAnalysis, item: WorkItem): string[] {
  const model = analysis.model;
  const lines: string[] = [];
  lines.push(`### Why ${item.id} exists`);
  lines.push("");
  lines.push(`- Requested change: ${analysis.delta.request}`);
  for (const concept of item.impacts) {
    const change = analysis.delta.changes.find((entry) => entry.concept === concept);
    if (change !== undefined) {
      const understanding = analysis.seeds.find((entry) => entry.concept === concept);
      const known = understanding === undefined ? "" : ` The model understands it at ${understanding.confidence} (best standing ${understanding.best}${understanding.contradicted ? ", part of it contradicted" : ""}).`;
      lines.push(`- Semantic delta: ${change.kind} ${name(model, concept)}: ${change.statement}${known}`);
      continue;
    }
    const reach = analysis.propagation.reach.find((entry) => entry.concept === concept);
    if (reach === undefined) continue;
    const ground = groundingOf(analysis, concept);
    const capped = ground !== undefined && ground.confidence !== reach.confidence ? `, licenses ${ground.confidence}: understood at best ${ground.understanding.best}${ground.understanding.contradicted ? ", part of it contradicted" : ""}` : "";
    lines.push(`- Propagation to ${name(model, concept)} (confidence ${reach.confidence}${reach.contested ? ", contested" : ""}${capped}):`);
    for (const hop of [...reach.path, ...reach.alternatives]) {
      const grade = standing(model, hop.proposition);
      const evidence = [...Object.values(grade.supports).flat(), ...grade.contradicts].sort();
      if (reach.alternatives.includes(hop)) {
        lines.push(`  - also reached by ${phraseHop(model, hop)} [${hopLabel(hop)}]${evidence.length === 0 ? "" : ` evidence: ${evidence.join(", ")}`}`);
        continue;
      }
      lines.push(`  - ${phraseHop(model, hop)} [${hopLabel(hop)}${hop.proposed ? "" : grade.accepted ? ", accepted" : ", candidate"}]${evidence.length === 0 ? "" : ` evidence: ${evidence.join(", ")}`}`);
    }
  }
  lines.push(`- Work item: ${item.title}`);
  lines.push(`- Estimate: ${range(item.estimate)}, confidence ${item.confidence}. ${item.why}`);
  lines.push("");
  return lines;
}

export function renderEstimatorBrief(analysis: ChangeAnalysis, breakdown: WorkBreakdown): string {
  const model = analysis.model;
  const lines: string[] = [];

  lines.push("# Estimator brief");
  lines.push("");
  lines.push(`> ${DISCLAIMER}`);
  lines.push("");

  lines.push("## Requested change");
  lines.push("");
  lines.push(analysis.delta.request);
  lines.push("");

  lines.push("## Summary");
  lines.push("");
  lines.push(`- Mechanical aggregate over ${breakdown.workItems.length} work items: ${range(breakdown.aggregate)}, of which changing the system ${range(breakdown.aggregateByKind.CHANGE)} and verifying what must not change ${range(breakdown.aggregateByKind.VERIFICATION)}.`);
  if (breakdown.planning !== undefined) {
    lines.push(`- Planning estimate: ${range(breakdown.planning.range)}. Adjustment: ${breakdown.planning.adjustment}`);
  }
  lines.push(`- Confidence: ${breakdown.confidence} (the weakest work item; the aggregate is no better than its weakest part).`);
  const lowItems = breakdown.workItems.filter((item) => item.confidence === "low");
  if (lowItems.length > 0) lines.push(`- Low-confidence work: ${lowItems.map((item) => `${item.id} (${item.uncertainty.join("/") || "unspecified"})`).join(", ")}.`);
  for (const scenario of breakdown.scenarios) {
    lines.push(`- Scenario "${scenario.title}": ${range(scenario.range)} (base + ${range(scenario.adds)}).`);
  }
  lines.push("");

  lines.push("## Current behaviour");
  lines.push("");
  lines.push("What the model says the changed concepts mean today, with how well each statement stands.");
  lines.push("");
  for (const seed of analysis.delta.seeds) lines.push(...conceptSection(model, seed));

  lines.push("## Proposed semantic change");
  lines.push("");
  for (const change of analysis.delta.changes) lines.push(`- ${change.kind} ${name(model, change.concept)}: ${change.statement}`);
  for (const relationship of analysis.delta.relationships) {
    lines.push(`- NEW RELATIONSHIP ${name(model, relationship.from)} ${relationship.relation} ${name(model, relationship.to)}: ${relationship.statement}`);
  }
  lines.push("");

  lines.push("## Blast surface");
  lines.push("");
  lines.push("Meaning the change may reach, by kind, with the weakest edge on the path and the confidence a work item touching it may claim. A changed concept licenses what the model understands about it; a reached concept the weaker of its path and that understanding; an added concept is new meaning. A concept is contested when any edge by which it was reached is contradicted; a contradicted statement about it caps it at medium.");
  lines.push("");
  lines.push("| Kind | Concept | Reached via | Weakest edge | Confidence |");
  lines.push("| --- | --- | --- | --- | --- |");
  for (const seed of analysis.delta.seeds) {
    const understanding = analysis.seeds.find((entry) => entry.concept === seed) ?? understandingOf(model, seed);
    lines.push(`| ${model.concepts.get(seed)?.kind ?? ""} | ${name(model, seed)} | changed directly | understood at best ${understanding.best}${understanding.contradicted ? " (part contradicted)" : ""} | ${understanding.confidence} |`);
  }
  for (const added of analysis.delta.added) {
    lines.push(`| ${model.concepts.get(added)?.kind ?? ""} | ${name(model, added)} | added by the change | new meaning; nothing in the existing system constrains it | high |`);
  }
  for (const [kind, entries] of reachByKind(analysis)) {
    for (const entry of entries) {
      const ground = groundingOf(analysis, entry.concept);
      const capped = ground !== undefined && ground.confidence !== entry.confidence;
      const understanding = capped ? `; understood at best ${ground.understanding.best}${ground.understanding.contradicted ? " (part contradicted)" : ""}` : "";
      lines.push(`| ${kind} | ${name(model, entry.concept)} | ${pathLine(model, entry)} | ${entry.weakest}${entry.contested ? " (contested)" : ""}${understanding} | ${ground?.confidence ?? entry.confidence} |`);
    }
  }
  lines.push("");
  if (analysis.propagation.frontier.length > 0) {
    lines.push(`Reached and nothing known downstream: ${analysis.propagation.frontier.map((id) => name(model, id)).join(", ")}.`);
    lines.push("");
  }
  if (analysis.propagation.truncated.length > 0) {
    lines.push(`Budget stopped in front of: ${analysis.propagation.truncated.map((stop) => `${name(model, stop.concept)} (onward: ${stop.onward.map((id) => name(model, id)).join(", ")})`).join("; ")}.`);
    lines.push("");
  }

  lines.push("## Work items");
  lines.push("");
  lines.push("| Item | Title | Kind | Area | Estimate | Confidence | Depends on |");
  lines.push("| --- | --- | --- | --- | --- | --- | --- |");
  for (const item of breakdown.workItems) {
    lines.push(`| ${item.id} | ${item.title} | ${item.kind} | ${item.area} | ${range(item.estimate)} | ${item.confidence} | ${item.dependsOn.join(", ") || "-"} |`);
  }
  lines.push(`| | Changing the system | CHANGE | | ${range(breakdown.aggregateByKind.CHANGE)} | | |`);
  lines.push(`| | Verifying what must not change | VERIFICATION | | ${range(breakdown.aggregateByKind.VERIFICATION)} | | |`);
  lines.push(`| | **Mechanical aggregate** | | | **${range(breakdown.aggregate)}** | ${breakdown.confidence} | |`);
  lines.push("");
  lines.push(`Suggested order (dependencies respected): ${schedule(breakdown).join(", ")}.`);
  lines.push("");
  if (breakdown.overlaps.length > 0) {
    lines.push("Overlaps to review for double counting:");
    lines.push("");
    for (const overlap of breakdown.overlaps) {
      const shared = [...overlap.sharedEvidence, ...overlap.sharedImpacts.map((id) => name(model, id))];
      lines.push(`- ${overlap.note} Shared: ${shared.join(", ")}.`);
    }
    lines.push("");
  }
  for (const item of breakdown.workItems) lines.push(...workItemSection(model, item, breakdown));

  lines.push("## Assumptions");
  lines.push("");
  if (breakdown.assumptions.length === 0) lines.push("- none stated; an estimate with no stated assumptions has hidden them");
  for (const assumption of breakdown.assumptions) {
    const dependents = breakdown.workItems.filter((item) => item.assumptions.includes(assumption.id)).map((item) => item.id);
    const adjustment = breakdown.adjustments.find((entry) => entry.assumption === assumption.id);
    lines.push(`- ${assumption.id}: ${assumption.statement}`);
    if (assumption.ifFalse !== undefined) lines.push(`  - if false: ${assumption.ifFalse}`);
    if (adjustment !== undefined) lines.push(`  - adds if false: ${range(adjustment.adds)} (${adjustment.note})`);
    if (assumption.settledBy !== undefined) lines.push(`  - settled by: ${assumption.settledBy}`);
    if (dependents.length > 0) lines.push(`  - work items resting on it: ${dependents.join(", ")}`);
  }
  lines.push("");

  lines.push("## Scenarios");
  lines.push("");
  if (breakdown.scenarios.length === 0) lines.push("- none; no assumption was judged to change the work materially");
  for (const scenario of breakdown.scenarios) {
    lines.push(`- ${scenario.id} ${scenario.title}: ${range(scenario.range)} = base ${range(breakdown.aggregate)} + ${range(scenario.adds)}; assumptions failing: ${scenario.failing.join(", ")}`);
  }
  lines.push("");

  lines.push("## Contradictions in reach");
  lines.push("");
  if (analysis.conflicts.length === 0 && analysis.contradicted.length === 0) lines.push("- none recorded");
  for (const conflict of analysis.conflicts) {
    const [a, b] = conflict.between.map((id) => {
      const proposition = model.propositions.get(id);
      return proposition === undefined ? id : phrase(model, proposition);
    });
    lines.push(`- ${conflict.id}: "${a}" versus "${b}". ${conflict.note} A credible estimate for work touching this may need the contradiction resolved first.`);
  }
  lines.push(...contradictedLines(analysis));
  lines.push("");

  lines.push("## Unknowns");
  lines.push("");
  lines.push(...threadLines(analysis.threads));
  lines.push("");

  lines.push("## Why each work item exists");
  lines.push("");
  lines.push("The chain from estimate to request. A number without this chain is a number.");
  lines.push("");
  for (const item of breakdown.workItems) lines.push(...chainSection(analysis, item));

  lines.push("## Evidence");
  lines.push("");
  const cited = new Set<string>(breakdown.workItems.flatMap((item) => item.evidence));
  for (const id of evidenceInReach(analysis)) cited.add(id);
  lines.push(...evidenceIndex(model, cited));
  lines.push("");
  return lines.join("\n");
}
