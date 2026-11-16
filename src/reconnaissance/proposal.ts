/**
 * A proposed screen checked against the working model: can the model
 * truthfully support the user experience somebody is drawing?
 *
 * The wireframe (`wireframe.ts`) is model-first: it renders what the model
 * knows a screen shows. This perspective is proposal-first: somebody
 * describes a screen they want ("customers with their contacts and account
 * managers side by side, with an Add user button"), and the model has to
 * answer every label the screen claims or expose the gap. It is the reverse
 * form of the label-declaring resolver the corpus records
 * (corpus/precedents/perspective-declares-labels-not-values.md): the screen
 * declares labels; the model resolves each one; what it cannot resolve is a
 * gap, classified and left visible, never filled.
 *
 * A proposal is a request (`examples/reading-stakeholder-material.md`: a
 * design proposal is never a proposition and never evidence for a
 * relationship). Nothing here enters the model. The check reads the model
 * and writes a document; the gaps it renders are reading tasks (the area
 * has not been read for this) or decisions (the product does not have this),
 * and the document says which it cannot tell.
 *
 * Four availabilities, for a concept a label names:
 *
 *   RESOLVED   accepted meaning is recorded about it (best standing DEMONSTRATED or ASSERTED)
 *   CANDIDATE  the model knows it and holds propositions about it, none yet accepted
 *   NAMED      the concept exists and nothing says what it means or relates it
 *   MISSING    no concept by that id or name
 *
 * There is no NOT_YET here (nothing executes, so no moment) and no WITHHELD
 * (no viewer is declared); both wait for a forward model that runs.
 *
 * Deterministic: sorted, no clock, byte-identical across runs.
 *
 * Classification: MACHINERY (a perspective). Disposable; regenerate it.
 */

import type { Block, Document, Section } from "../presentation/document.js";
import { clause, gap, item, list, paragraph, section } from "../presentation/document.js";
import { deliverMarkdown } from "../presentation/markdown.js";
import { modelDigest } from "./digest.js";
import { actionClauses, grade, layersOf } from "./document.js";
import { phrase, relationshipsOf, standing, understandingOf } from "./model.js";
import type { Concept, Proposition, Standing, WorkingModel } from "./model.js";

type Relationship = Extract<Proposition, { kind: "RELATIONSHIP" }>;

export interface ScreenProposal {
  /** The proposed screen's name, as the proposer calls it. */
  readonly name: string;
  /** The proposal in the proposer's words. Rendered verbatim; never read as a fact. */
  readonly proposal: string;
  /** Where the proposal came from, as `system/type/id` (a note, a ticket, a person). */
  readonly source?: string | undefined;
  /** Concepts the screen wants to show, by id or by name. */
  readonly shows?: readonly string[] | undefined;
  /** Actions the screen wants to offer, by id or by name. */
  readonly offers?: readonly string[] | undefined;
  /** Structure the layout assumes: a master-detail of `from` and `to` assumes a relationship between them. */
  readonly relates?: readonly { readonly from: string; readonly to: string }[] | undefined;
  /** Layout, ordering, density and other claims the model cannot hold. Listed as presentation only, never as gaps. */
  readonly presentation?: readonly string[] | undefined;
}

export const AVAILABILITIES = ["RESOLVED", "CANDIDATE", "NAMED", "MISSING"] as const;
export type Availability = (typeof AVAILABILITIES)[number];

export interface LabelResolution {
  readonly label: string;
  readonly availability: Availability;
  /** The concept the label resolved to, when it did. */
  readonly concept?: Concept;
  /** Best standing about the concept and its confidence, when it resolved to something with propositions. */
  readonly understood?: string;
  /** Screens that read the concept today, by name. */
  readonly shownBy: readonly string[];
  /** Why the label is not RESOLVED, in words; absent when it is. */
  readonly gap?: string;
}

export interface ActionResolution extends LabelResolution {
  /** Whether the concept is an ACTION; a screen cannot offer a state. */
  readonly isAction: boolean;
  /** The authorities the action requires, as clauses with their standings. */
  readonly requires: readonly { readonly clause: string; readonly standing: Standing }[];
  /** What forbids or enables it, as clauses with their standings. */
  readonly conditions: readonly { readonly clause: string; readonly standing: Standing }[];
}

export interface RelationResolution {
  readonly from: LabelResolution;
  readonly to: LabelResolution;
  /** Relationships recorded between the two, either direction, any relation. */
  readonly relationships: readonly Relationship[];
  readonly gap?: string;
}

export interface ProposalResolution {
  readonly proposal: ScreenProposal;
  readonly shows: readonly LabelResolution[];
  readonly offers: readonly ActionResolution[];
  readonly relates: readonly RelationResolution[];
  readonly presentation: readonly string[];
  readonly counts: Readonly<Record<Availability, number>>;
  /** Every gap the check exposed, in document order. */
  readonly gaps: readonly string[];
}

/** By id first; then by exact name, case-insensitive, when exactly one concept has it. */
function findConcept(model: WorkingModel, label: string): Concept | undefined {
  const byId = model.concepts.get(label);
  if (byId !== undefined) return byId;
  const wanted = label.trim().toLowerCase();
  const byName = [...model.concepts.values()].filter((concept) => concept.name.toLowerCase() === wanted).sort((a, b) => a.id.localeCompare(b.id));
  return byName.length === 1 ? byName[0] : undefined;
}

function shownBy(model: WorkingModel, conceptId: string): readonly string[] {
  return [...model.propositions.values()]
    .filter(
      (proposition): proposition is Relationship =>
        proposition.kind === "RELATIONSHIP" && proposition.relation === "READS" && proposition.to === conceptId && model.concepts.get(proposition.from)?.kind === "VIEW",
    )
    .map((proposition) => model.concepts.get(proposition.from)?.name ?? proposition.from)
    .sort();
}

function resolveLabel(model: WorkingModel, label: string): LabelResolution {
  const concept = findConcept(model, label);
  if (concept === undefined) {
    const sameName = [...model.concepts.values()].filter((entry) => entry.name.toLowerCase() === label.trim().toLowerCase()).length;
    const why =
      sameName > 1
        ? `Several concepts are named "${label}"; say which by id.`
        : `No concept named "${label}" is in the model. Either the area has not been read for it, or the screen claims a concept the product does not have; the model cannot tell which.`;
    return { label, availability: "MISSING", shownBy: [], gap: why };
  }
  const understanding = understandingOf(model, concept.id);
  const shown = shownBy(model, concept.id);
  if (Object.keys(understanding.standings).length === 0) {
    return {
      label,
      availability: "NAMED",
      concept,
      shownBy: shown,
      gap: `${concept.name} is known by name only; nothing says what it means or relates it. The screen would show a label with nothing behind it.`,
    };
  }
  const understood = `${understanding.best}${understanding.contradicted ? " (part contradicted)" : ""}, ${understanding.confidence}`;
  if (understanding.best === "DEMONSTRATED" || understanding.best === "ASSERTED") {
    return { label, availability: "RESOLVED", concept, understood, shownBy: shown };
  }
  return {
    label,
    availability: "CANDIDATE",
    concept,
    understood,
    shownBy: shown,
    gap: `${concept.name} is known, and nothing accepted says what it means (best standing ${understanding.best}). The screen can show it; the model cannot yet vouch for what it shows.`,
  };
}

function resolveAction(model: WorkingModel, label: string): ActionResolution {
  const base = resolveLabel(model, label);
  if (base.concept === undefined) return { ...base, isAction: false, requires: [], conditions: [] };
  const action = base.concept.id;
  if (base.concept.kind !== "ACTION") {
    return {
      ...base,
      isAction: false,
      requires: [],
      conditions: [],
      gap: `${base.concept.name} is a ${base.concept.kind}, not an action; a screen cannot offer it. If the proposer means a command, the model does not know one by this name.`,
    };
  }
  const clauses = actionClauses(model, action);
  const requires = clauses
    .filter(({ relationship }) => relationship.relation === "REQUIRES" && relationship.from === action)
    .map(({ clause: phrase, relationship }) => ({ clause: phrase, standing: standing(model, relationship.id) }));
  const conditions = clauses
    .filter(({ relationship }) => (relationship.relation === "FORBIDS" && relationship.to === action) || (relationship.relation === "ENABLES" && relationship.to === action))
    .map(({ clause: phrase, relationship }) => ({ clause: phrase, standing: standing(model, relationship.id) }));
  const resolution: ActionResolution = { ...base, isAction: true, requires, conditions };
  if (requires.length === 0) {
    return { ...resolution, gap: `${base.concept.name} requires no recorded authority; who may perform it from this screen is not established.` };
  }
  return resolution;
}

function resolveRelation(model: WorkingModel, from: string, to: string): RelationResolution {
  const left = resolveLabel(model, from);
  const right = resolveLabel(model, to);
  if (left.concept === undefined || right.concept === undefined) {
    return { from: left, to: right, relationships: [], gap: `The layout assumes a relationship between "${from}" and "${to}", and at least one of them is not in the model.` };
  }
  const a = left.concept.id;
  const b = right.concept.id;
  const relationships = relationshipsOf(model, a)
    .filter((relationship) => (relationship.from === a && relationship.to === b) || (relationship.from === b && relationship.to === a))
    .sort((x, y) => x.id.localeCompare(y.id));
  if (relationships.length === 0) {
    return {
      from: left,
      to: right,
      relationships,
      gap: `No relationship is recorded between ${left.concept.name} and ${right.concept.name}; the layout assumes one (a master-detail assumes ${left.concept.name} has ${right.concept.name}). Record it from the schema, or the screen claims structure the product does not have.`,
    };
  }
  return { from: left, to: right, relationships };
}

export function resolveProposal(model: WorkingModel, proposal: ScreenProposal): ProposalResolution {
  if (proposal.name.trim() === "") throw new Error("A proposed screen needs a name");
  if (proposal.proposal.trim() === "") throw new Error("A proposal must carry the proposer's words verbatim");
  const shows = (proposal.shows ?? []).map((label) => resolveLabel(model, label));
  const offers = (proposal.offers ?? []).map((label) => resolveAction(model, label));
  const relates = (proposal.relates ?? []).map(({ from, to }) => resolveRelation(model, from, to));
  const counts: Record<Availability, number> = { RESOLVED: 0, CANDIDATE: 0, NAMED: 0, MISSING: 0 };
  for (const entry of [...shows, ...offers]) counts[entry.availability] += 1;
  const gaps: string[] = [];
  for (const entry of shows) if (entry.gap !== undefined) gaps.push(entry.gap);
  for (const entry of offers) if (entry.gap !== undefined) gaps.push(entry.gap);
  for (const entry of relates) if (entry.gap !== undefined) gaps.push(entry.gap);
  return { proposal, shows, offers, relates, presentation: [...(proposal.presentation ?? [])], counts, gaps };
}

const DISCLAIMER =
  "A proposed screen checked against the working model. The proposal is a request, rendered in the proposer's words; nothing here entered the model. Each label the screen claims is answered from what the model holds: RESOLVED (accepted meaning is recorded), CANDIDATE (known, not yet vouched for), NAMED (a name and nothing else), MISSING (no such concept). A gap is what the model would need to hold for the screen to be truthful. It is a reading task or a product decision, and this check cannot tell which; it is never a fact about the screen.";

function labelLine(entry: LabelResolution): string {
  const kind = entry.concept === undefined ? "" : ` (${entry.concept.kind})`;
  const understood = entry.understood === undefined ? "" : `; understood ${entry.understood}`;
  const shown = entry.shownBy.length === 0 ? "; no screen shows it today" : `; shown today by ${entry.shownBy.join(", ")}`;
  return `${entry.concept?.name ?? entry.label}${kind}: ${entry.availability}${understood}${entry.concept === undefined ? "" : shown}`;
}

function ruleBlock(model: WorkingModel, relationship: Relationship): Block {
  const cardinality = relationship.cardinality === undefined ? "" : ` (${relationship.cardinality})`;
  return {
    kind: "rule",
    label: relationship.id,
    text: `${phrase(model, relationship)}${cardinality}`,
    grade: grade(standing(model, relationship.id)),
    layers: [...layersOf(model, relationship.id).keys()],
    observations: [],
  };
}

export function proposalDocument(model: WorkingModel, proposal: ScreenProposal): Document {
  const resolution = resolveProposal(model, proposal);
  const sections: Section[] = [];

  sections.push(
    section("proposal", "The proposal", [
      paragraph(resolution.proposal.proposal, "lead"),
      paragraph(resolution.proposal.source === undefined ? "Source not recorded." : `Source: ${resolution.proposal.source}.`, "meta"),
    ]),
  );

  const shows: Block[] = [];
  for (const entry of resolution.shows) {
    if (entry.gap === undefined) shows.push(list([item(labelLine(entry))]));
    else if (entry.availability === "CANDIDATE") {
      shows.push(list([item(labelLine(entry))]));
      shows.push(gap(entry.gap));
    } else shows.push(gap(entry.gap));
  }
  if (resolution.shows.length === 0) shows.push(paragraph("The proposal names nothing the screen would show."));
  sections.push(section("shows", "What the screen would show", shows));

  const offerSections: Section[] = [];
  for (const entry of resolution.offers) {
    const blocks: Block[] = [paragraph(labelLine(entry), "meta")];
    for (const { clause: phrase, standing: value } of entry.requires) blocks.push(clause(phrase, grade(value)));
    for (const { clause: phrase, standing: value } of entry.conditions) blocks.push(clause(phrase, grade(value)));
    if (entry.gap !== undefined) blocks.push(gap(entry.gap));
    offerSections.push(section(`offers-${entry.concept?.id ?? entry.label}`, entry.concept?.name ?? entry.label, blocks));
  }
  sections.push(
    section(
      "offers",
      "What the screen would offer",
      resolution.offers.length === 0 ? [paragraph("The proposal names no action the screen would offer.")] : [],
      offerSections,
    ),
  );

  const relates: Block[] = [];
  for (const entry of resolution.relates) {
    if (entry.gap !== undefined) relates.push(gap(entry.gap));
    for (const relationship of entry.relationships) relates.push(ruleBlock(model, relationship));
  }
  if (resolution.relates.length === 0) relates.push(paragraph("The proposal assumes no structure between concepts."));
  sections.push(section("relates", "Structure the layout assumes", relates));

  sections.push(
    section(
      "presentation",
      "Presentation only",
      resolution.presentation.length === 0
        ? [paragraph("No layout claim recorded. Layout, ordering and density are not in the model and are not gaps.")]
        : [
            paragraph("Claims about layout, ordering and density. The model holds none of these; they are not gaps and they are not facts.", "meta"),
            list(resolution.presentation.map((entry) => item(entry))),
          ],
    ),
  );

  const summary: Block[] = [
    list(
      AVAILABILITIES.map((availability) => item(`${availability}: ${resolution.counts[availability]}`)),
    ),
    paragraph(
      resolution.gaps.length === 0
        ? "The model can answer every label the screen claims. What remains is a design question, and the model does not decide it."
        : `${resolution.gaps.length} gap${resolution.gaps.length === 1 ? "" : "s"}. Each is a reading task or a product decision; none is a fact about the screen, and nothing here entered the model.`,
    ),
  ];
  sections.push(section("summary", "Summary", summary));

  return {
    title: `Proposed screen: ${resolution.proposal.name}`,
    kicker: "A proposal checked against the working model",
    front: [{ kind: "callout", role: "disclaimer", text: DISCLAIMER }],
    sections,
    colophon:
      "Generated by node tools/recon.mjs propose from the working model and a proposal file. Disposable: regenerate rather than edit. The proposal is a request; the model is not changed by it, and this check is not a design decision.",
    provenance: { model: modelDigest(model) },
  };
}

/** The proposal check delivered as Markdown. */
export function renderProposal(model: WorkingModel, proposal: ScreenProposal): string {
  return deliverMarkdown(proposalDocument(model, proposal));
}
