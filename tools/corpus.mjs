/**
 * Reading the precedent corpus.
 *
 * The corpus is Markdown with a small, flat YAML frontmatter. This module
 * parses exactly that subset (scalars, lists of scalars, inline `[a, b]`
 * lists) and derives the mechanical facts that the index and the generated
 * site display: witness counts, how many unrelated corpora those witnesses
 * come from, how concentrated the evidence is, and, since the adversarial
 * review of 2026-09-12, how many independent *witness families* stand behind
 * a precedent and what share of its witnesses were designed to exercise the
 * kernel rather than arriving on their own.
 *
 * A witness family is the set of scenarios built by one world builder. Two
 * readings of one world (`external-signature` and `signature-lifecycle` both
 * call `signatureWorld`) are one family, not two independent witnesses. A
 * source declares its families in frontmatter; a scenario in no declared
 * family is its own family.
 *
 * Everything derived here is **computed from authored frontmatter**, not
 * from a running executable model. That is a known limitation recorded in
 * docs/situation-room-semantic-extraction.md: the next step is for the source
 * labs to emit a witness manifest that this module cross-checks, so that
 * where the record and the running lab disagree, the lab wins.
 */

import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

export const CLASSIFICATIONS = [
  "CORE",
  "EARNED_LIBRARY",
  "OPINIONATED_PACK",
  "DOMAIN",
  "MACHINERY",
  "CORPUS",
  "UNCLEAR",
];

export const CONFIDENCES = ["high", "medium", "low"];

export const SHAPES = ["concept", "rule", "distinction", "pattern", "mechanism"];

export const REQUIRED_SECTIONS = [
  "## Shape",
  "## Meaning",
  "## Witnesses",
  "## Observable consequence",
  "## Invariants",
  "## Deliberate negative space",
  "## Evidence concentration",
  "## Known limitations",
  "## Classification",
  "## Sources",
];

export function parseFrontmatter(text, file = "<memory>") {
  const normalised = text.replace(/\r\n/g, "\n");
  if (!normalised.startsWith("---\n")) {
    throw new Error(`${file}: missing frontmatter (file must start with ---)`);
  }
  const end = normalised.indexOf("\n---\n", 4);
  if (end === -1) throw new Error(`${file}: unterminated frontmatter`);
  const header = normalised.slice(4, end).split("\n");
  const body = normalised.slice(end + 5);

  const data = {};
  let currentList = null;
  for (const raw of header) {
    if (raw.trim() === "" || raw.trim().startsWith("#")) continue;
    const item = /^\s+-\s+(.*)$/.exec(raw);
    if (item !== null) {
      if (currentList === null) throw new Error(`${file}: list item without a key: "${raw}"`);
      currentList.push(item[1].trim());
      continue;
    }
    const pair = /^([A-Za-z_][A-Za-z0-9_-]*):\s*(.*)$/.exec(raw);
    if (pair === null) throw new Error(`${file}: cannot parse frontmatter line "${raw}"`);
    const [, key, value] = pair;
    if (value === "") {
      currentList = [];
      data[key] = currentList;
    } else if (value.startsWith("[") && value.endsWith("]")) {
      currentList = null;
      data[key] = value
        .slice(1, -1)
        .split(",")
        .map((entry) => entry.trim())
        .filter((entry) => entry !== "");
    } else {
      currentList = null;
      data[key] = value.replace(/^"(.*)"$/, "$1");
    }
  }
  return { data, body };
}

function markdownFiles(dir) {
  return readdirSync(dir)
    .filter((entry) => entry.endsWith(".md") && entry !== "README.md")
    .sort()
    .map((entry) => path.join(dir, entry));
}

/**
 * `families` items read `family-id: scenario-a, scenario-b`. Returns a map
 * from scenario id to family id; scenarios not listed map to themselves.
 */
function parseFamilies(items, scenarios, file, problems) {
  const familyOf = new Map();
  for (const scenario of scenarios) familyOf.set(scenario, scenario);
  for (const item of items ?? []) {
    const match = /^([A-Za-z0-9_-]+):\s*(.+)$/.exec(item);
    if (match === null) {
      problems.push(`${file}: family entry "${item}" must read "family-id: scenario, scenario"`);
      continue;
    }
    const [, family, list] = match;
    for (const scenario of list.split(",").map((entry) => entry.trim()).filter((entry) => entry !== "")) {
      if (!scenarios.includes(scenario)) {
        problems.push(`${file}: family "${family}" names a scenario not listed in "scenarios": "${scenario}"`);
        continue;
      }
      if (familyOf.get(scenario) !== scenario) {
        problems.push(`${file}: scenario "${scenario}" is placed in two families`);
        continue;
      }
      familyOf.set(scenario, family);
    }
  }
  return familyOf;
}

export function loadCorpus(root) {
  const corpusDir = path.join(root, "corpus");
  const sources = new Map();
  const precedents = [];
  const problems = [];

  for (const file of markdownFiles(path.join(corpusDir, "sources"))) {
    try {
      const { data, body } = parseFrontmatter(readFileSync(file, "utf8"), file);
      const expectedId = path.basename(file, ".md");
      const where = rel(root, file);
      if (data.id !== expectedId) problems.push(`${where}: id "${data.id}" must equal the filename "${expectedId}"`);
      for (const field of ["title", "location", "scenarios"]) {
        if (data[field] === undefined) problems.push(`${where}: missing "${field}"`);
      }
      if (!Array.isArray(data.scenarios) || data.scenarios.length === 0) {
        problems.push(`${where}: "scenarios" must be a non-empty list`);
      }
      const scenarios = Array.isArray(data.scenarios) ? data.scenarios : [];
      if (data.families !== undefined && !Array.isArray(data.families)) {
        problems.push(`${where}: "families" must be a list of "family-id: scenario, scenario" entries`);
      }
      const familyOf = parseFamilies(Array.isArray(data.families) ? data.families : [], scenarios, where, problems);
      const designed = Array.isArray(data.designed) ? data.designed : [];
      for (const scenario of designed) {
        if (!scenarios.includes(scenario)) problems.push(`${where}: "designed" names a scenario not listed in "scenarios": "${scenario}"`);
      }
      sources.set(data.id, { ...data, body, file: where, scenarios, familyOf, designed: new Set(designed) });
    } catch (error) {
      problems.push(String(error.message ?? error));
    }
  }

  for (const file of markdownFiles(path.join(corpusDir, "precedents"))) {
    try {
      const { data, body } = parseFrontmatter(readFileSync(file, "utf8"), file);
      const expectedId = path.basename(file, ".md");
      if (data.id !== expectedId) problems.push(`${rel(root, file)}: id "${data.id}" must equal the filename "${expectedId}"`);
      for (const field of ["title", "shape", "classification", "confidence", "witnesses"]) {
        if (data[field] === undefined) problems.push(`${rel(root, file)}: missing "${field}"`);
      }
      if (data.shape !== undefined && !SHAPES.includes(data.shape)) {
        problems.push(`${rel(root, file)}: shape "${data.shape}" is not one of ${SHAPES.join(", ")}`);
      }
      if (data.classification !== undefined && !CLASSIFICATIONS.includes(data.classification)) {
        problems.push(`${rel(root, file)}: classification "${data.classification}" is not one of ${CLASSIFICATIONS.join(", ")}`);
      }
      if (data.confidence !== undefined && !CONFIDENCES.includes(data.confidence)) {
        problems.push(`${rel(root, file)}: confidence "${data.confidence}" is not one of ${CONFIDENCES.join(", ")}`);
      }
      if (!Array.isArray(data.witnesses) || data.witnesses.length === 0) {
        problems.push(`${rel(root, file)}: "witnesses" must be a non-empty list of corpus/scenario`);
      }
      for (const section of REQUIRED_SECTIONS) {
        if (!new RegExp(`^${section.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m").test(body)) {
          problems.push(`${rel(root, file)}: missing section "${section}"`);
        }
      }
      precedents.push({
        ...data,
        body,
        file: rel(root, file),
        witnesses: Array.isArray(data.witnesses) ? data.witnesses : [],
        related: Array.isArray(data.related) ? data.related : [],
        sources: Array.isArray(data.sources) ? data.sources : [],
      });
    } catch (error) {
      problems.push(String(error.message ?? error));
    }
  }

  const ids = new Set();
  for (const precedent of precedents) {
    if (ids.has(precedent.id)) problems.push(`duplicate precedent id "${precedent.id}"`);
    ids.add(precedent.id);
  }
  for (const precedent of precedents) {
    for (const witness of precedent.witnesses) {
      const [corpusId, scenarioId, ...rest] = witness.split("/");
      if (scenarioId === undefined || rest.length > 0) {
        problems.push(`${precedent.file}: witness "${witness}" must be corpus/scenario`);
        continue;
      }
      const source = sources.get(corpusId);
      if (source === undefined) {
        problems.push(`${precedent.file}: witness "${witness}" names unknown corpus "${corpusId}"`);
      } else if (!source.scenarios.includes(scenarioId)) {
        problems.push(`${precedent.file}: witness "${witness}" names a scenario not listed in corpus/sources/${corpusId}.md`);
      }
    }
    for (const related of precedent.related) {
      if (!ids.has(related)) problems.push(`${precedent.file}: related "${related}" is not a precedent id`);
    }
  }

  return { root, sources, precedents, problems };
}

function rel(root, file) {
  return path.relative(root, file).split(path.sep).join("/");
}

/** `corpus/scenario` to `corpus/family`, or null when the corpus is unknown. */
function familyOfWitness(corpus, witness) {
  const [corpusId, scenarioId] = witness.split("/");
  const source = corpus.sources.get(corpusId);
  if (source === undefined) return null;
  return `${corpusId}/${source.familyOf.get(scenarioId) ?? scenarioId}`;
}

function isDesigned(corpus, witness) {
  const [corpusId, scenarioId] = witness.split("/");
  const source = corpus.sources.get(corpusId);
  return source !== undefined && source.designed.has(scenarioId);
}

/** Mechanical facts. Nothing here reads prose. */
export function derive(corpus) {
  const perPrecedent = new Map();
  const scenarioLoad = new Map();
  const familyCitations = new Map();
  let totalCitations = 0;

  for (const precedent of corpus.precedents) {
    const byCorpus = new Map();
    const byFamily = new Map();
    let designedCount = 0;
    for (const witness of precedent.witnesses) {
      const corpusId = witness.split("/")[0];
      byCorpus.set(corpusId, (byCorpus.get(corpusId) ?? 0) + 1);
      scenarioLoad.set(witness, [...(scenarioLoad.get(witness) ?? []), precedent.id]);
      const family = familyOfWitness(corpus, witness);
      if (family !== null) {
        byFamily.set(family, (byFamily.get(family) ?? 0) + 1);
        familyCitations.set(family, (familyCitations.get(family) ?? 0) + 1);
      }
      if (isDesigned(corpus, witness)) designedCount += 1;
      totalCitations += 1;
    }
    const witnessCount = precedent.witnesses.length;
    const dominant = [...byCorpus.entries()].sort((a, b) => b[1] - a[1])[0];
    const dominantFamily = [...byFamily.entries()].sort((a, b) => b[1] - a[1])[0];
    perPrecedent.set(precedent.id, {
      witnessCount,
      corporaCount: byCorpus.size,
      byCorpus: Object.fromEntries([...byCorpus.entries()].sort()),
      singleWitness: witnessCount === 1,
      singleCorpus: byCorpus.size === 1,
      concentration: dominant === undefined ? 0 : dominant[1] / witnessCount,
      dominantCorpus: dominant === undefined ? null : dominant[0],
      familyCount: byFamily.size,
      families: [...byFamily.keys()].sort(),
      singleFamily: byFamily.size === 1,
      familyConcentration: dominantFamily === undefined ? 0 : dominantFamily[1] / witnessCount,
      dominantFamily: dominantFamily === undefined ? null : dominantFamily[0],
      designedCount,
      designedShare: witnessCount === 0 ? 0 : designedCount / witnessCount,
    });
  }

  const byClassification = {};
  for (const classification of CLASSIFICATIONS) byClassification[classification] = 0;
  for (const precedent of corpus.precedents) {
    byClassification[precedent.classification] = (byClassification[precedent.classification] ?? 0) + 1;
  }

  const unwitnessedScenarios = [];
  for (const source of corpus.sources.values()) {
    for (const scenario of source.scenarios) {
      if (!scenarioLoad.has(`${source.id}/${scenario}`)) unwitnessedScenarios.push(`${source.id}/${scenario}`);
    }
  }

  const familyLoad = [...familyCitations.entries()]
    .map(([family, citations]) => {
      const [corpusId, familyId] = family.split("/");
      const source = corpus.sources.get(corpusId);
      const members = source === undefined
        ? []
        : source.scenarios.filter((scenario) => (source.familyOf.get(scenario) ?? scenario) === familyId);
      const designed = members.length > 0 && members.every((scenario) => source.designed.has(scenario));
      return { family, citations, share: totalCitations === 0 ? 0 : citations / totalCitations, members, designed };
    })
    .sort((a, b) => b.citations - a.citations || a.family.localeCompare(b.family));

  const designedCitations = [...scenarioLoad.entries()]
    .filter(([witness]) => isDesigned(corpus, witness))
    .reduce((sum, [, ids]) => sum + ids.length, 0);

  return {
    perPrecedent,
    byClassification,
    scenarioLoad,
    unwitnessedScenarios,
    familyLoad,
    totalCitations,
    designedCitations,
    designedShare: totalCitations === 0 ? 0 : designedCitations / totalCitations,
    singleWitness: corpus.precedents.filter((p) => perPrecedent.get(p.id).singleWitness).map((p) => p.id),
    singleCorpus: corpus.precedents.filter((p) => perPrecedent.get(p.id).singleCorpus).map((p) => p.id),
    singleFamily: corpus.precedents.filter((p) => perPrecedent.get(p.id).singleFamily).map((p) => p.id),
    unclear: corpus.precedents.filter((p) => p.classification === "UNCLEAR").map((p) => p.id),
  };
}

const percent = (share) => `${Math.round(share * 100)}%`;

export function renderIndex(corpus, derived) {
  const lines = [];
  lines.push("# Corpus index");
  lines.push("");
  lines.push("<!-- GENERATED by tools/validate-corpus.mjs from corpus/ frontmatter. Do not edit. -->");
  lines.push("<!-- Regenerate with: npm run corpus:write -->");
  lines.push("");
  lines.push(
    "Every count on this page is derived mechanically from precedent and source frontmatter. It is not a count of what the executable labs do; see the known limitation in docs/situation-room-semantic-extraction.md. Where this index and a precedent file disagree, run the validator: the file is authoritative over the index, and the executable corpus is authoritative over both.",
  );
  lines.push("");
  lines.push(
    "Scenarios are not independent evidence. A **family** is the set of scenarios one world builder produces; two readings of one world are one family. A **designed** scenario is one its source authored to exercise the kernel; a scenario that arrived independently is stronger evidence for a concept it left unchanged, and a designed scenario that *contradicted* the kernel is stronger evidence than one that confirmed it.",
  );
  lines.push("");
  lines.push("## By classification");
  lines.push("");
  lines.push("| Classification | Precedents |");
  lines.push("| --- | --- |");
  for (const classification of CLASSIFICATIONS) {
    lines.push(`| ${classification} | ${derived.byClassification[classification] ?? 0} |`);
  }
  lines.push("");
  lines.push("## Precedents");
  lines.push("");
  lines.push("| Precedent | Shape | Classification | Confidence | Witnesses | Corpora | Families | Designed | Concentration |");
  lines.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- |");
  for (const precedent of [...corpus.precedents].sort((a, b) => a.id.localeCompare(b.id))) {
    const facts = derived.perPrecedent.get(precedent.id);
    const concentration = `${percent(facts.concentration)} ${facts.dominantCorpus ?? ""}`.trim();
    lines.push(
      `| [${precedent.title}](precedents/${precedent.id}.md) | ${precedent.shape} | ${precedent.classification} | ${precedent.confidence} | ${facts.witnessCount} | ${facts.corporaCount} | ${facts.familyCount} | ${facts.designedCount} of ${facts.witnessCount} | ${concentration} |`,
    );
  }
  lines.push("");
  lines.push("## Witness families");
  lines.push("");
  lines.push(
    `${derived.totalCitations} witness citations in all; ${derived.designedCitations} (${percent(derived.designedShare)}) cite a scenario designed to exercise the kernel. Citations per family:`,
  );
  lines.push("");
  lines.push("| Family | Scenarios | Citations | Share | Designed |");
  lines.push("| --- | --- | --- | --- | --- |");
  for (const entry of derived.familyLoad) {
    lines.push(
      `| ${entry.family} | ${entry.members.join(", ")} | ${entry.citations} | ${percent(entry.share)} | ${entry.designed ? "yes" : "no"} |`,
    );
  }
  lines.push("");
  lines.push("## Single-witness precedents");
  lines.push("");
  lines.push("One executable scenario stands behind each of these. They are precedents, not established truths.");
  lines.push("");
  for (const id of derived.singleWitness) lines.push(`- [${id}](precedents/${id}.md)`);
  if (derived.singleWitness.length === 0) lines.push("- none");
  lines.push("");
  lines.push("## Single-family precedents");
  lines.push("");
  lines.push("Every witness comes from one world builder. Several scenarios, one world: the witness count overstates the independence.");
  lines.push("");
  for (const id of derived.singleFamily) lines.push(`- [${id}](precedents/${id}.md)`);
  if (derived.singleFamily.length === 0) lines.push("- none");
  lines.push("");
  lines.push("## Single-corpus precedents");
  lines.push("");
  lines.push("All witnesses come from one corpus. Generality beyond that corpus is asserted, not shown.");
  lines.push("");
  for (const id of derived.singleCorpus) lines.push(`- [${id}](precedents/${id}.md)`);
  if (derived.singleCorpus.length === 0) lines.push("- none");
  lines.push("");
  lines.push("## Unresolved classifications");
  lines.push("");
  for (const id of derived.unclear) lines.push(`- [${id}](precedents/${id}.md)`);
  if (derived.unclear.length === 0) lines.push("- none");
  lines.push("");
  lines.push("## Scenario load");
  lines.push("");
  lines.push("How many precedents each executable scenario witnesses. A scenario carrying many precedents is where a change would be felt first.");
  lines.push("");
  lines.push("| Scenario | Family | Designed | Precedents witnessed |");
  lines.push("| --- | --- | --- | --- |");
  const load = [...derived.scenarioLoad.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
  for (const [scenario, ids] of load) {
    const family = familyOfWitness(corpus, scenario) ?? scenario;
    lines.push(`| ${scenario} | ${family.split("/")[1]} | ${isDesigned(corpus, scenario) ? "yes" : "no"} | ${ids.length} |`);
  }
  lines.push("");
  lines.push("## Scenarios witnessing no precedent");
  lines.push("");
  lines.push("Registered in a source corpus, cited by no precedent. Either the scenario teaches nothing reusable yet, or the corpus has not caught up with it.");
  lines.push("");
  for (const scenario of derived.unwitnessedScenarios) lines.push(`- ${scenario}`);
  if (derived.unwitnessedScenarios.length === 0) lines.push("- none");
  lines.push("");
  return lines.join("\n");
}
