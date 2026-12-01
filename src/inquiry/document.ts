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

import { formatSubjectRef } from "../kernel/refs.js";
import { message, word, partyWord } from "./messages.js";
import { inquiryPhrase, qualifiedClaimText, qualificationLabel } from "./language.js";
import { requiredQualification, needsQualifier } from "./inquiry.js";
import type { Block, Document, Inline, Section } from "../presentation/document.js";
import { gap, item, list, paragraph, section, table, term, text } from "../presentation/document.js";
import { layersOf } from "../reconnaissance/document.js";
import type { Evidence } from "../reconnaissance/model.js";
import { openConflicts } from "../reconnaissance/model.js";
import type { Inquiry, Party, Procedure } from "./inquiry.js";
import { PARTIES, describeGrounding, groundingOf, inquiryDigest, openQuestions, partyOf, supersededProcedures, traceOf } from "./inquiry.js";


function cell(value: string): readonly Inline[] {
  return [text(value)];
}

function understanding(inquiry: Inquiry): Section {
  const language = inquiry.language?.presentation ?? "en";
  const t = (key: Parameters<typeof message>[1], ...values: string[]) => message(language, key, ...values);
  const w = (value: string) => word(language, value);
  const rows = [...inquiry.model.propositions.values()]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((proposition) => {
      const ground = groundingOf(inquiry, proposition.id);
      return [
        [{ kind: "code", text: proposition.id } as Inline],
        cell(w(ground.scope)),
        cell(inquiryPhrase(inquiry.model, proposition, inquiry.language?.canonical)),
        cell(w(ground.standing.summary) + (ground.standing.settled ? t(", settled") : "")),
        cell(w(ground.grounding)),
        cell(ground.supportedBy.length === 0 ? t("nobody") : ground.supportedBy.map((party) => partyWord(language, party)).join(", ")),
      ];
    });
  const concepts = [...inquiry.model.concepts.values()].sort((a, b) => a.id.localeCompare(b.id));
  const blocks: Block[] = [
    paragraph(
      t("Every proposition the inquiry holds, with the standing the evidence gives it and where that evidence comes from. A standing is derived from bearings and never written; a grounding is derived from the standing and the parties of the evidence. DOMAIN is what a term means or a source expects; TARGET is what this corpus says or this organisation does."),
    ),
    rows.length === 0 ? gap(t("No proposition is recorded.")) : table([t("id"), t("scope"), t("proposition"), t("standing"), t("grounding"), t("supported by")], rows),
  ];
  if (concepts.length > 0) {
    blocks.push(
      paragraph(t("Concepts the propositions are about:")),
      list(concepts.map((concept) => item([term(concept.name, w(concept.kind)), text(concept.description === undefined ? ` (${concept.id})` : ` (${concept.id}): ${concept.description}`)]))),
    );
  }
  for (const analysis of inquiry.analyses ?? []) blocks.push(...analysisLines(inquiry, analysis.proposition).map(line => paragraph(line)));
  return section("understanding", t("What was understood"), blocks);
}

function questions(inquiry: Inquiry): Section {
  const language = inquiry.language?.presentation ?? "en";
  const t = (key: Parameters<typeof message>[1], ...values: string[]) => message(language, key, ...values);
  const open = openQuestions(inquiry);
  const answered = inquiry.questions.filter((question) => question.answeredBy !== undefined);
  const blocks: Block[] = [];
  if (open.length === 0) blocks.push(gap(t("No open question is recorded. Either everything material is established, or nothing was asked; the answer below says which.")));
  else {
    blocks.push(
      list(
        open.map((question) =>
          item(
            [{ kind: "code", text: question.id }, text(` ${question.text}`)],
            [
              [text(t("about: {0}", question.about.join(", ")))],
              [text(t("who or what could settle it: {0}", question.settledBy))],
              ...(question.exposedBy.length === 0 ? [] : [[text(t("exposed by: {0}", question.exposedBy.join(", ")))]]),
            ],
          ),
        ),
      ),
    );
  }
  if (answered.length > 0) {
    blocks.push(
      paragraph(t("Answered, with the proposition whose evidence answers each:")),
      list(answered.map((question) => item([{ kind: "code", text: question.id }, text(` ${question.text} `), { kind: "code", text: question.answeredBy ?? "" }]))),
    );
  }
  return section("questions", t("What remains uncertain"), blocks);
}

function plan(inquiry: Inquiry): Section {
  const language = inquiry.language?.presentation ?? "en";
  const t = (key: Parameters<typeof message>[1], ...values: string[]) => message(language, key, ...values);
  const w = (value: string) => word(language, value);
  const superseded = new Map(supersededProcedures(inquiry, language).map((entry) => [entry.procedure.id, entry.because]));
  const yielded = (procedure: Procedure) => inquiry.yields.filter((entry) => entry.procedure === procedure.id).map((entry) => entry.evidence);
  const rows = inquiry.procedures.map((procedure) => [
    [{ kind: "code", text: procedure.id } as Inline],
    cell(w(procedure.purpose)),
    cell(`${w(procedure.referent)} ${procedure.for}`),
    cell(procedure.text),
    cell(yielded(procedure).length === 0 ? t("nothing recorded") : yielded(procedure).join(", ")),
    cell(superseded.has(procedure.id) ? t("superseded: {0}", superseded.get(procedure.id) ?? "") : t("current")),
  ]);
  return section("plan", t("What was done to find out"), [
    paragraph(t("Each procedure (a retrieval query, a verification step) has a purpose and names what it is for. A procedure that found nothing yields a SEARCH record with what it searched. A procedure is superseded when the question it was for is answered or the interpretation it was to test is contradicted.")),
    rows.length === 0 ? gap(t("No procedure is recorded: nothing has been retrieved or verified yet.")) : table([t("id"), t("purpose"), t("for"), t("procedure"), t("yielded"), t("status")], rows),
  ]);
}

function evidence(inquiry: Inquiry): Section {
  const language = inquiry.language?.presentation ?? "en";
  const t = (key: Parameters<typeof message>[1], ...values: string[]) => message(language, key, ...values);
  const byParty = new Map<Party, Evidence[]>(PARTIES.map((party) => [party, []]));
  for (const artefact of [...inquiry.model.evidence.values()].sort((a, b) => a.id.localeCompare(b.id))) byParty.get(partyOf(inquiry, artefact.id))?.push(artefact);
  const sections: Section[] = [];
  for (const party of PARTIES) {
    const artefacts = byParty.get(party) ?? [];
    const roles = inquiry.parties[party];
    const blocks: Block[] = [paragraph(roles.length === 0 ? t("No system role is placed with {0}.", partyWord(language, party)) : t("Roles: {0}.", roles.join(", ")))];
    blocks.push(artefacts.length === 0 ? gap(t("Nothing from {0} is recorded.", partyWord(language, party))) : { kind: "evidence", items: artefacts.map((artefact) => localizedEvidenceItem(inquiry, artefact)) });
    sections.push(section(`evidence-${party.toLowerCase()}`, t("From {0}", partyWord(language, party)), blocks));
  }
  return section(
    "evidence",
    t("What was found"),
    [paragraph(t("Evidence by party. What the asker supplied is a person's word; what knowledge supplies establishes domain meaning; only what the target supplied establishes a fact about the target."))],
    sections,
  );
}

function disagreements(inquiry: Inquiry): Section {
  const language = inquiry.language?.presentation ?? "en";
  const t = (key: Parameters<typeof message>[1], ...values: string[]) => message(language, key, ...values);
  const open = openConflicts(inquiry.model);
  const blocks: Block[] = [];
  if (open.length === 0 && inquiry.model.conflicts.length === 0) blocks.push(gap(t("No disagreement is recorded.")));
  if (open.length > 0) {
    blocks.push(
      list(
        open.map((conflict) => {
          const [a, b] = conflict.between;
          return item([{ kind: "code", text: conflict.id }, text(" " + t("{0} against {1}: {2}", a, b, conflict.note))]);
        }),
      ),
    );
  }
  if (inquiry.model.resolutions.length > 0) {
    blocks.push(
      paragraph(t("Resolved, each by a refined proposition; the conflict stays in the record:")),
      list(inquiry.model.resolutions.map((resolution) => item([{ kind: "code", text: resolution.conflict }, text(t(" refined as ")), { kind: "code", text: resolution.refined }, text(`: ${resolution.note}`)]))),
    );
  }
  return section("disagreements", t("Where the evidence disagrees"), blocks);
}

function answer(inquiry: Inquiry): Section {
  const language = inquiry.language?.presentation ?? "en";
  const t = (key: Parameters<typeof message>[1], ...values: string[]) => message(language, key, ...values);
  const w = (value: string) => word(language, value);
  const blocks: Block[] = [
    paragraph(t("Each sentence states one proposition; beneath it, the standing the evidence gives that proposition, its grounding, what bears on it by licence, and the roles it was read at. The reconnaissance stance on which standings propagate as accepted meaning is not used here: an inquiry propagates nothing.")),
  ];
  if (inquiry.language !== undefined) blocks[0] = paragraph(t("Answers reproduce canonical propositions with separate derived qualifications. This checks reference and wording, not truth, entailment or causal validity."));
  if (inquiry.answer.length === 0) blocks.push(gap(t("No answer is recorded yet.")));
  else {
    blocks.push(
      list(
        inquiry.answer.map((claim) => {
          const ground = groundingOf(inquiry, claim.proposition);
          const standing = ground.standing;
          const bearing = [
            ...Object.entries(standing.supports)
              .filter(([, ids]) => ids.length > 0)
              .map(([licence, ids]) => `${w(licence)}: ${ids.join(", ")}`),
            ...(standing.contradicts.length === 0 ? [] : [t("contradicted by: {0}", standing.contradicts.join(", "))]),
          ];
          const layers = [...layersOf(inquiry.model, claim.proposition).keys()];
          const children: (readonly Inline[])[] = [[text(t("{0}; grounding {1}: {2}.", w(standing.summary) + (standing.settled ? t(", settled") : ""), w(ground.grounding), describeGrounding(ground, language)))]];
          const qualification = answerQualification(inquiry, claim);
          if (qualification !== undefined) children.unshift([text(t("Qualification: {0}", qualification))]);
          children.push([text(bearing.length === 0 ? t("nothing bears on it") : bearing.join("; "))]);
          if (layers.length > 0) children.push([text(t("read at {0}", layers.join(", ")))]);
          children.push(...analysisLines(inquiry, claim.proposition).map(line => [text(line)]));
          return item([{ kind: "code", text: claim.proposition }, text(` ${answerText(inquiry, claim)}`)], children);
        }),
      ),
    );
  }
  const open = openQuestions(inquiry);
  if (open.length > 0) {
    blocks.push(paragraph(t("Not established, and said so:")), list(open.map((question) => item([text(`${question.text} (${question.settledBy})`)]))));
  }
  return section("answer", t("The answer, grounded"), blocks);
}

function trace(inquiry: Inquiry): Section {
  const language = inquiry.language?.presentation ?? "en";
  const t = (key: Parameters<typeof message>[1], ...values: string[]) => message(language, key, ...values);
  const w = (value: string) => word(language, value);
  const rows: (readonly (readonly Inline[])[])[] = [];
  for (const claim of inquiry.answer) {
    const chain = traceOf(inquiry, claim);
    const prefix = [cell(answerText(inquiry, claim)), ...(inquiry.language === undefined ? [] : [cell(answerQualification(inquiry, claim) ?? "")])];
    if (chain.steps.length === 0) {
      rows.push([...prefix, [{ kind: "code", text: claim.proposition }], cell(w(chain.grounding.grounding)), cell(t("nothing bears")), cell(""), cell(chain.questions.map((question) => question.id).join(", "))]);
      continue;
    }
    for (const step of chain.steps) {
      rows.push([
        ...prefix,
        [{ kind: "code", text: claim.proposition }],
        cell(w(chain.grounding.grounding)),
        cell(`${step.evidence.id} (${partyWord(language, step.party)}, ${w(step.evidence.kind)}, ${w(step.licence)})`),
        cell(step.procedures.map((procedure) => `${procedure.id} ${w(procedure.purpose)}`).join(", ")),
        cell([...new Set([...step.procedures.filter((procedure) => procedure.referent === "question").map((procedure) => procedure.for), ...chain.questions.map((question) => question.id)])].join(", ")),
      ]);
    }
  }
  const analytical: Block[] = [];
  for (const analysis of inquiry.analyses ?? []) {
    analytical.push(...analysisLines(inquiry, analysis.proposition).map(line => paragraph(line)), paragraph(t("Analytical premises are not direct evidence for the conclusion.")));
    const chain = traceOf(inquiry, { proposition: analysis.proposition, text: inquiryPhrase(inquiry.model, inquiry.model.propositions.get(analysis.proposition)!, inquiry.language?.canonical) });
    const conflicts = openConflicts(inquiry.model).filter(conflict => conflict.between.includes(analysis.proposition)).map(conflict => conflict.id);
    analytical.push(paragraph(`${analysis.proposition}: ${t("{0}; grounding {1}: {2}.", w(chain.grounding.standing.summary), w(chain.grounding.grounding), describeGrounding(chain.grounding, language))}${conflicts.length === 0 ? "" : ` ${t("Open conflicts: {0}.", conflicts.join(", "))}`}`));
    if (chain.steps.length > 0) analytical.push(table([t("proposition"), t("evidence"), t("via"), t("for question")], chain.steps.map(step => [
      cell(chain.claim.proposition),
      cell(`${step.evidence.id} (${partyWord(language, step.party)}, ${w(step.evidence.kind)}, ${w(step.licence)})`),
      cell(step.procedures.map(procedure => `${procedure.id} ${w(procedure.purpose)}`).join(", ")),
      cell([...new Set([...step.procedures.filter(procedure => procedure.referent === "question").map(procedure => procedure.for), ...chain.questions.map(question => question.id)])].join(", ")),
    ])));
    const premiseRows: (readonly (readonly Inline[])[])[] = [];
    for (const premise of chain.premises ?? []) {
      const prefix = [cell(premise.claim.proposition), cell(premise.claim.text), cell(w(premise.grounding.standing.summary)), cell(w(premise.grounding.grounding))];
      if (premise.steps.length === 0) premiseRows.push([...prefix, cell(t("nothing bears")), cell(""), cell(premise.questions.map(question => question.id).join(", "))]);
      for (const step of premise.steps) premiseRows.push([
        ...prefix,
        cell(`${step.evidence.id} (${partyWord(language, step.party)}, ${w(step.evidence.kind)}, ${w(step.licence)})`),
        cell(step.procedures.map(procedure => `${procedure.id} ${w(procedure.purpose)}`).join(", ")),
        cell(premise.questions.map(question => question.id).join(", ")),
      ]);
    }
    analytical.push(table([t("id"), t("proposition"), t("standing"), t("grounding"), t("evidence"), t("via"), t("for question")], premiseRows));
  }
  return section("trace", t("Trace"), [
    paragraph(t("Claim, the proposition it states, its grounding, the evidence that bears on it with whose it is and what it licenses, the procedure that yielded the evidence, and the question the procedure was for. Read backwards from any sentence of the answer.")),
    rows.length === 0 ? gap(t("No claim to trace.")) : table([t("claim"), ...(inquiry.language === undefined ? [] : [t("qualification")]), t("proposition"), t("grounding"), t("evidence"), t("via"), t("for question")], rows),
    ...analytical,
  ]);
}

/** The same analytical attribution survives understanding, answer and trace. */
function analysisLines(inquiry: Inquiry, proposition: string): string[] {
  const ground = groundingOf(inquiry, proposition);
  if (ground.analysis === undefined) return [];
  const language = inquiry.language?.presentation ?? "en";
  const t = (key: Parameters<typeof message>[1], ...values: string[]) => message(language, key, ...values);
  return [
    t("Analyst conclusion {0}. Rationale (authored, not verified): {1}", proposition, ground.analysis.rationale),
    t(ground.analysis.basisSupported ? "The recorded premises have support; the reasoning is not mechanically verified." : "The analytical basis is incomplete or disputed; the conclusion is not established by these premises."),
    ...ground.analysis.premises.map(premise => t("Premise {0}: {1}; {2}; {3}", premise.proposition, inquiryPhrase(inquiry.model, inquiry.model.propositions.get(premise.proposition)!, inquiry.language?.canonical), word(language, premise.standing.summary), describeGrounding(premise, language))),
  ];
}

/** The inquiry as a technology-neutral document. */
export function inquiryDocument(inquiry: Inquiry): Document {
  const language = inquiry.language?.presentation ?? "en";
  const t = (key: Parameters<typeof message>[1], ...values: string[]) => message(language, key, ...values);
  return {
    ...(inquiry.language === undefined ? {} : { language }),
    title: t("Inquiry"),
    kicker: t("What was understood, inferred, found and left open; then the answer with its grounding"),
    front: [
      paragraph([text(inquiry.question)], "lead"),
      {
        kind: "callout",
        role: "legend",
        text: t("Groundings: ASKER, only the asker's word bears on it; KNOWLEDGE, domain meaning from Semantic Core and nothing from the target; TARGET, evidence from the corpus or the supplied material; INFERENCE, nothing bears on it; UNRESOLVED, contradicted or one side of an open conflict. Standings are the reconnaissance machinery's: DEMONSTRATED, ASSERTED, INFERRED, CLAIMED, SUSPECTED, UNSUPPORTED, CONTRADICTED."),
      },
      {
        kind: "callout",
        role: "disclaimer",
        text: t("Nothing here is a determination. Knowledge establishes what a term means or what a source expects, never what the target does; an absence of evidence is an open question, not a finding; conclusions that need professional judgement stay with the person the inquiry was prepared for."),
      },
    ],
    sections: [understanding(inquiry), questions(inquiry), plan(inquiry), evidence(inquiry), disagreements(inquiry), answer(inquiry), trace(inquiry)],
    colophon: t("Generated from the inquiry record by semantic-core. Where this page and the record disagree, the record wins; regenerate the page rather than editing it."),
    provenance: { model: inquiryDigest(inquiry) },
  };
}

function answerText(inquiry: Inquiry, claim: Inquiry["answer"][number]): string {
  if (inquiry.language === undefined) return claim.text;
  const proposition = inquiry.model.propositions.get(claim.proposition)!;
  return message(inquiry.language.presentation, "Canonical proposition: {0}", inquiryPhrase(inquiry.model, proposition, inquiry.language.canonical));
}
function answerQualification(inquiry: Inquiry, claim: Inquiry["answer"][number]): string | undefined {
  if (inquiry.language === undefined) return undefined;
  const ground = groundingOf(inquiry, claim.proposition);
  const qualification = requiredQualification(ground);
  const wording = inquiryPhrase(inquiry.model, inquiry.model.propositions.get(claim.proposition)!, inquiry.language.canonical);
  if (needsQualifier(ground, false) || claim.qualification !== undefined || claim.text === qualifiedClaimText(inquiry.language.canonical, qualification, wording)) return qualificationLabel(inquiry.language.presentation, qualification);
  if (ground.standing.summary === "ASSERTED") return qualificationLabel(inquiry.language.presentation, "REPORTED");
  if (ground.standing.summary === "INFERRED") return qualificationLabel(inquiry.language.presentation, qualification);
  return undefined;
}
function localizedEvidenceItem(inquiry: Inquiry, artefact: Evidence) {
  const language = inquiry.language?.presentation ?? "en";
  const t = (key: Parameters<typeof message>[1], ...values: string[]) => message(language, key, ...values);
  const enumeration = (value: NonNullable<Evidence["enumeration"]>) => t("{0}, by {1}", value.set, language === "en" ? value.by.toLowerCase() : word(language, value.by));
  const reached = artefact.reached === undefined ? undefined : artefact.reached.callers.length === 0
    ? t("unreached: no caller found among {0}", enumeration(artefact.reached.enumeration))
    : t("reached by {0} ({1})", artefact.reached.callers.join(", "), enumeration(artefact.reached.enumeration));
  return {
    id: artefact.id, category: word(language, artefact.kind), anchor: formatSubjectRef(artefact.anchor),
    ...(artefact.revision === undefined ? {} : { revision: artefact.revision }),
    ...(artefact.excerpt === undefined ? {} : { excerpt: artefact.excerpt }),
    ...(reached === undefined ? {} : { reached }),
    ...(artefact.enumeration === undefined ? {} : { searched: enumeration(artefact.enumeration) }),
    ...(inquiry.language === undefined ? {} : { details: [
      t("provenance: {0}; method {1}; captured {2}", formatSubjectRef(artefact.provenance.source), word(language, artefact.provenance.method), artefact.provenance.capturedAt),
      ...(artefact.provenance.methodVersion === undefined ? [] : [t("method version: {0}", artefact.provenance.methodVersion)]),
      ...(artefact.provenance.basis === undefined ? [] : [t("basis: {0}", artefact.provenance.basis.map(formatSubjectRef).join(", "))]),
      ...(artefact.provenance.note === undefined ? [] : [t("note: {0}", artefact.provenance.note)]),
    ] }),
  };
}
