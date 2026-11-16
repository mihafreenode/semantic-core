/**
 * The inquiry perspective: one document that shows what was understood,
 * what was inferred, what remains uncertain, what was done to find out,
 * what was found, and the answer with each sentence's grounding beside it,
 * followed by the trace an engineer reads.
 *
 * A perspective builds a `Document` and a deliverer renders it
 * (`src/presentation`); nothing here writes a tag or a line break. The
 * standings are the reconnaissance machinery's; the groundings are
 * `groundingOf`; nothing is computed here that the inquiry module did not
 * derive. The answer is rendered as a list rather than as `rule` blocks on
 * purpose: a rule's standing line carries the reconnaissance word for
 * whether propagation accepts a proposition, and an inquiry has no
 * propagation to accept it for.
 *
 * Classification: MACHINERY (a perspective). Disposable; regenerate it.
 */

import type { Block, Document, Inline, Section } from "../presentation/document.js";
import { gap, item, list, paragraph, section, table, term, text } from "../presentation/document.js";
import { evidenceItem, layersOf } from "../reconnaissance/document.js";
import type { Evidence } from "../reconnaissance/model.js";
import { openConflicts, phrase } from "../reconnaissance/model.js";
import type { Inquiry, Party, Procedure } from "./inquiry.js";
import { PARTIES, describeGrounding, groundingOf, inquiryDigest, openQuestions, partyOf, supersededProcedures, traceOf } from "./inquiry.js";

const PARTY_WORDS: Readonly<Record<Party, string>> = {
  ASKER: "the asker",
  KNOWLEDGE: "knowledge",
  TARGET: "the target",
};

function cell(value: string): readonly Inline[] {
  return [text(value)];
}

function understanding(inquiry: Inquiry): Section {
  const rows = [...inquiry.model.propositions.values()]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((proposition) => {
      const ground = groundingOf(inquiry, proposition.id);
      return [
        [{ kind: "code", text: proposition.id } as Inline],
        cell(ground.scope),
        cell(phrase(inquiry.model, proposition)),
        cell(ground.standing.summary + (ground.standing.settled ? ", settled" : "")),
        cell(ground.grounding),
        cell(ground.supportedBy.length === 0 ? "nobody" : ground.supportedBy.map((party) => PARTY_WORDS[party]).join(", ")),
      ];
    });
  const concepts = [...inquiry.model.concepts.values()].sort((a, b) => a.id.localeCompare(b.id));
  const blocks: Block[] = [
    paragraph(
      "Every proposition the inquiry holds, with the standing the evidence gives it and where that evidence comes from. A standing is derived from bearings and never written; a grounding is derived from the standing and the parties of the evidence. DOMAIN is what a term means or a source expects; TARGET is what this corpus says or this organisation does.",
    ),
    rows.length === 0 ? gap("No proposition is recorded.") : table(["id", "scope", "proposition", "standing", "grounding", "supported by"], rows),
  ];
  if (concepts.length > 0) {
    blocks.push(
      paragraph("Concepts the propositions are about:"),
      list(concepts.map((concept) => item([term(concept.name, concept.kind), text(concept.description === undefined ? ` (${concept.id})` : ` (${concept.id}): ${concept.description}`)]))),
    );
  }
  return section("understanding", "What was understood", blocks);
}

function questions(inquiry: Inquiry): Section {
  const open = openQuestions(inquiry);
  const answered = inquiry.questions.filter((question) => question.answeredBy !== undefined);
  const blocks: Block[] = [];
  if (open.length === 0) blocks.push(gap("No open question is recorded. Either everything material is established, or nothing was asked; the answer below says which."));
  else {
    blocks.push(
      list(
        open.map((question) =>
          item(
            [{ kind: "code", text: question.id }, text(` ${question.text}`)],
            [
              [text(`about: ${question.about.join(", ")}`)],
              [text(`who or what could settle it: ${question.settledBy}`)],
              ...(question.exposedBy.length === 0 ? [] : [[text(`exposed by: ${question.exposedBy.join(", ")}`)]]),
            ],
          ),
        ),
      ),
    );
  }
  if (answered.length > 0) {
    blocks.push(
      paragraph("Answered, with the proposition whose evidence answers each:"),
      list(answered.map((question) => item([{ kind: "code", text: question.id }, text(` ${question.text} `), { kind: "code", text: question.answeredBy ?? "" }]))),
    );
  }
  return section("questions", "What remains uncertain", blocks);
}

function plan(inquiry: Inquiry): Section {
  const superseded = new Map(supersededProcedures(inquiry).map((entry) => [entry.procedure.id, entry.because]));
  const yielded = (procedure: Procedure) => inquiry.yields.filter((entry) => entry.procedure === procedure.id).map((entry) => entry.evidence);
  const rows = inquiry.procedures.map((procedure) => [
    [{ kind: "code", text: procedure.id } as Inline],
    cell(procedure.purpose),
    cell(`${procedure.referent} ${procedure.for}`),
    cell(procedure.text),
    cell(yielded(procedure).length === 0 ? "nothing recorded" : yielded(procedure).join(", ")),
    cell(superseded.has(procedure.id) ? `superseded: ${superseded.get(procedure.id) ?? ""}` : "current"),
  ]);
  return section("plan", "What was done to find out", [
    paragraph("Each procedure (a retrieval query, a verification step) has a purpose and names what it is for. A procedure that found nothing yields a SEARCH record with what it searched. A procedure is superseded when the question it was for is answered or the interpretation it was to test is contradicted."),
    rows.length === 0 ? gap("No procedure is recorded: nothing has been retrieved or verified yet.") : table(["id", "purpose", "for", "procedure", "yielded", "status"], rows),
  ]);
}

function evidence(inquiry: Inquiry): Section {
  const byParty = new Map<Party, Evidence[]>(PARTIES.map((party) => [party, []]));
  for (const artefact of [...inquiry.model.evidence.values()].sort((a, b) => a.id.localeCompare(b.id))) byParty.get(partyOf(inquiry, artefact.id))?.push(artefact);
  const sections: Section[] = [];
  for (const party of PARTIES) {
    const artefacts = byParty.get(party) ?? [];
    const roles = inquiry.parties[party];
    const blocks: Block[] = [paragraph(roles.length === 0 ? `No system role is placed with ${PARTY_WORDS[party]}.` : `Roles: ${roles.join(", ")}.`)];
    blocks.push(artefacts.length === 0 ? gap(`Nothing from ${PARTY_WORDS[party]} is recorded.`) : { kind: "evidence", items: artefacts.map((artefact) => evidenceItem(artefact)) });
    sections.push(section(`evidence-${party.toLowerCase()}`, `From ${PARTY_WORDS[party]}`, blocks));
  }
  return section(
    "evidence",
    "What was found",
    [paragraph("Evidence by party. What the asker supplied is a person's word; what knowledge supplies establishes domain meaning; only what the target supplied establishes a fact about the target.")],
    sections,
  );
}

function disagreements(inquiry: Inquiry): Section {
  const open = openConflicts(inquiry.model);
  const blocks: Block[] = [];
  if (open.length === 0 && inquiry.model.conflicts.length === 0) blocks.push(gap("No disagreement is recorded."));
  if (open.length > 0) {
    blocks.push(
      list(
        open.map((conflict) => {
          const [a, b] = conflict.between;
          return item([{ kind: "code", text: conflict.id }, text(` ${a} against ${b}: ${conflict.note}`)]);
        }),
      ),
    );
  }
  if (inquiry.model.resolutions.length > 0) {
    blocks.push(
      paragraph("Resolved, each by a refined proposition; the conflict stays in the record:"),
      list(inquiry.model.resolutions.map((resolution) => item([{ kind: "code", text: resolution.conflict }, text(` refined as `), { kind: "code", text: resolution.refined }, text(`: ${resolution.note}`)]))),
    );
  }
  return section("disagreements", "Where the evidence disagrees", blocks);
}

function answer(inquiry: Inquiry): Section {
  const blocks: Block[] = [
    paragraph("Each sentence states one proposition; beneath it, the standing the evidence gives that proposition, its grounding, what bears on it by licence, and the roles it was read at. The reconnaissance stance on which standings propagate as accepted meaning is not used here: an inquiry propagates nothing."),
  ];
  if (inquiry.answer.length === 0) blocks.push(gap("No answer is recorded yet."));
  else {
    blocks.push(
      list(
        inquiry.answer.map((claim) => {
          const ground = groundingOf(inquiry, claim.proposition);
          const standing = ground.standing;
          const bearing = [
            ...Object.entries(standing.supports)
              .filter(([, ids]) => ids.length > 0)
              .map(([licence, ids]) => `${licence}: ${ids.join(", ")}`),
            ...(standing.contradicts.length === 0 ? [] : [`contradicted by: ${standing.contradicts.join(", ")}`]),
          ];
          const layers = [...layersOf(inquiry.model, claim.proposition).keys()];
          const children: (readonly Inline[])[] = [[text(`${standing.summary}${standing.settled ? ", settled" : ""}; grounding ${ground.grounding}: ${describeGrounding(ground)}.`)]];
          children.push([text(bearing.length === 0 ? "nothing bears on it" : bearing.join("; "))]);
          if (layers.length > 0) children.push([text(`read at ${layers.join(", ")}`)]);
          return item([{ kind: "code", text: claim.proposition }, text(` ${claim.text}`)], children);
        }),
      ),
    );
  }
  const open = openQuestions(inquiry);
  if (open.length > 0) {
    blocks.push(paragraph("Not established, and said so:"), list(open.map((question) => item([text(`${question.text} (${question.settledBy})`)]))));
  }
  return section("answer", "The answer, grounded", blocks);
}

function trace(inquiry: Inquiry): Section {
  const rows: (readonly (readonly Inline[])[])[] = [];
  for (const claim of inquiry.answer) {
    const chain = traceOf(inquiry, claim);
    if (chain.steps.length === 0) {
      rows.push([cell(claim.text), [{ kind: "code", text: claim.proposition }], cell(chain.grounding.grounding), cell("nothing bears"), cell(""), cell(chain.questions.map((question) => question.id).join(", "))]);
      continue;
    }
    for (const step of chain.steps) {
      rows.push([
        cell(claim.text),
        [{ kind: "code", text: claim.proposition }],
        cell(chain.grounding.grounding),
        cell(`${step.evidence.id} (${PARTY_WORDS[step.party]}, ${step.evidence.kind}, ${step.licence})`),
        cell(step.procedures.map((procedure) => `${procedure.id} ${procedure.purpose}`).join(", ")),
        cell([...new Set([...step.procedures.filter((procedure) => procedure.referent === "question").map((procedure) => procedure.for), ...chain.questions.map((question) => question.id)])].join(", ")),
      ]);
    }
  }
  return section("trace", "Trace", [
    paragraph("Claim, the proposition it states, its grounding, the evidence that bears on it with whose it is and what it licenses, the procedure that yielded the evidence, and the question the procedure was for. Read backwards from any sentence of the answer."),
    rows.length === 0 ? gap("No claim to trace.") : table(["claim", "proposition", "grounding", "evidence", "via", "for question"], rows),
  ]);
}

/** The inquiry as a technology-neutral document. */
export function inquiryDocument(inquiry: Inquiry): Document {
  return {
    title: "Inquiry",
    kicker: "What was understood, inferred, found and left open; then the answer with its grounding",
    front: [
      paragraph([text(inquiry.question)], "lead"),
      {
        kind: "callout",
        role: "legend",
        text: "Groundings: ASKER, only the asker's word bears on it; KNOWLEDGE, domain meaning from Semantic Core and nothing from the target; TARGET, evidence from the corpus or the supplied material; INFERENCE, nothing bears on it; UNRESOLVED, contradicted or one side of an open conflict. Standings are the reconnaissance machinery's: DEMONSTRATED, ASSERTED, INFERRED, CLAIMED, SUSPECTED, UNSUPPORTED, CONTRADICTED.",
      },
      {
        kind: "callout",
        role: "disclaimer",
        text: "Nothing here is a determination. Knowledge establishes what a term means or what a source expects, never what the target does; an absence of evidence is an open question, not a finding; conclusions that need professional judgement stay with the person the inquiry was prepared for.",
      },
    ],
    sections: [understanding(inquiry), questions(inquiry), plan(inquiry), evidence(inquiry), disagreements(inquiry), answer(inquiry), trace(inquiry)],
    colophon: "Generated from the inquiry record by semantic-core. Where this page and the record disagree, the record wins; regenerate the page rather than editing it.",
    provenance: { model: inquiryDigest(inquiry) },
  };
}
