/**
 * Reading the standards, frameworks and literature catalog.
 *
 * The catalog is Markdown with the same small, flat YAML frontmatter subset
 * the precedent corpus uses, so this module borrows `parseFrontmatter` from
 * `corpus.mjs` rather than growing a second parser. Structured values are
 * pipe-delimited strings inside list items: an applicability line is
 * `VERDICT | condition, condition | reason`, a pack line is
 * `pack-id | why this source | fetch status`, a version line is
 * `identifier | status | date | note`.
 *
 * Two vocabularies are read from the design pages rather than hard-coded
 * here, so that the prose a human reads and the tokens the machine enforces
 * cannot drift apart: the types and obligation bases come from
 * `catalog/taxonomy.md`, the condition tokens from
 * `catalog/applicability-model.md`. Adding a token means writing its row and
 * its meaning, which is the point.
 *
 * Nothing in the catalog is a witness. A standard is evidence that an
 * institution says a thing, and evidence of nothing else. The corpus
 * validator continues to accept only scenarios as witnesses, and this module
 * never touches it.
 */

import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";

import { parseFrontmatter } from "./corpus.mjs";

export const VERDICTS = [
  "LIKELY RELEVANT",
  "MAY APPLY",
  "DOES NOT APPEAR RELEVANT",
  "REQUIRES SPECIALIST DETERMINATION",
];

export const STATUSES = ["current", "amended", "superseded", "withdrawn", "evolving", "unknown"];

/**
 * A line in `versions` may also describe something that is not a status of
 * the source itself: the act that amended it, the corrigendum that corrected
 * it, the consolidation a publisher produced, the revision still in
 * development. Those are facts about the lineage, and flattening them into
 * the six entry statuses would lose exactly the information the version model
 * exists to keep.
 */
export const VERSION_STATUSES = [
  ...STATUSES,
  "original",
  "consolidated",
  "corrigendum",
  "amending",
  "adopted",
  "repealed",
  "in-development",
  "proposed",
  // A source published in phases or waves, where a phase is not an edition of
  // the others and supersedes nothing: a multi-phase research project is the
  // case that forced these.
  "completed",
  "ongoing",
];

export const TYPE_CONFIDENCE = ["clear", "ambiguous"];

export const TEXT_AVAILABILITY = ["public", "partially-public", "paywalled", "restricted", "unknown"];

export const RESEARCH_DEPTH = ["full", "partial", "stub"];

export const REQUIRED_SECTIONS = [
  "## Source fact",
  "## Source summary",
  "## Applicability hints",
  "## What it asks about",
  "## Semantic reading",
  "## Assurance questions",
  "## Specialist questions",
  "## Terminology",
  "## Pack relationships",
  "## Provenance",
  "## Known gaps",
];

/** Only these sections may carry normative standards wording. */
export const NORMATIVE_SECTIONS = ["## Source fact", "## Source summary", "## Terminology"];

export const REQUIRED_KEYS = [
  "id",
  "lineage",
  "title",
  "issuer",
  "identifier",
  "edition",
  "status",
  "status_checked",
  "type",
  "type_confidence",
  "obligation_basis",
  "jurisdiction",
  "text_availability",
  "url",
  "packs",
  "topics",
  "applicability",
  "researched",
  "research_depth",
];

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_QUOTE_WORDS = 25;

/**
 * Shapes an identifier has to have if it claims to be of a known kind.
 *
 * This cannot check that an identifier is correct, only that it is not
 * malformed. That is still worth doing: a mistyped CELEX number or a DOI with
 * a missing prefix is the kind of error that survives every review because it
 * looks like the real thing, and it is the one field a later reader will paste
 * into somebody else's search box.
 */
const IDENTIFIER_SHAPES = [
  {
    name: "CELEX",
    find: /CELEX\s+([0-9A-Z/]+)/g,
    // Sector digit, year, document type, then either a number or a treaty suffix.
    shape: /^[0-9]\d{4}[A-Z]{1,3}(\d{4}|\/[A-Z]{2,4})$/,
  },
  { name: "DOI", find: /\b(10\.\d{4,9}\/[^\s,;]+)/g, shape: /^10\.\d{4,9}\/\S+$/ },
  { name: "RFC", find: /^(RFC \d+)$/g, shape: /^RFC \d+$/ },
  { name: "ISBN", find: /ISBN\s+([0-9-]{10,17})\b/g, shape: /^(?:\d[- ]?){9}[\dXx]$|^(?:\d[- ]?){12}\d$/ },
];

/** Tokens in the first column of every table under the named heading. */
function tokensUnder(text, heading, { untilLevel = 2 } = {}) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const stop = new RegExp(`^#{1,${untilLevel}} `);
  const tokens = [];
  let inside = false;
  for (const line of lines) {
    if (line.startsWith(heading)) {
      inside = true;
      continue;
    }
    if (inside && stop.test(line) && !line.startsWith(heading)) break;
    if (!inside) continue;
    const cell = /^\|\s*`([^`]+)`\s*\|/.exec(line);
    if (cell !== null) tokens.push(cell[1]);
  }
  return tokens;
}

export function loadVocabularies(root) {
  const catalogDir = path.join(root, "catalog");
  const problems = [];
  const taxonomyFile = path.join(catalogDir, "taxonomy.md");
  const applicabilityFile = path.join(catalogDir, "applicability-model.md");

  if (!existsSync(taxonomyFile)) problems.push("catalog/taxonomy.md is missing");
  if (!existsSync(applicabilityFile)) problems.push("catalog/applicability-model.md is missing");
  if (problems.length > 0) return { types: [], obligations: [], conditions: [], problems };

  const taxonomy = readFileSync(taxonomyFile, "utf8");
  const applicability = readFileSync(applicabilityFile, "utf8");

  const types = tokensUnder(taxonomy, "## Types");
  const obligations = tokensUnder(taxonomy, "## Obligation basis");
  const conditions = tokensUnder(applicability, "## Conditions", { untilLevel: 2 });

  // Conditions come in groups, and the groups are not interchangeable. Where
  // the reader is, and what kind of body they are, cannot on their own make a
  // source relevant: every source in the catalog is relevant to somebody in
  // the Union. What they do, what role they hold and what they have promised
  // are the conditions that carry information, so at least one of those has
  // to appear in any line that says a source is worth investigating.
  const situating = [
    ...tokensUnder(applicability, "### Jurisdiction and geography", { untilLevel: 3 }),
    ...tokensUnder(applicability, "### Organisation kind", { untilLevel: 3 }),
  ];
  // What is being done, and what has been promised. A source becomes worth
  // investigating because of an activity or a commitment, not because of who
  // the reader is: every source here is relevant to some private organisation
  // in the Union, and a line that names only a role repeats the reader's
  // description back at them.
  const carrying = [
    ...tokensUnder(applicability, "### Activity, product or subject matter", { untilLevel: 3 }),
    ...tokensUnder(applicability, "### Commitment and trigger", { untilLevel: 3 }),
  ];

  if (types.length === 0) problems.push("catalog/taxonomy.md: no type tokens found under `## Types`");
  if (obligations.length === 0) problems.push("catalog/taxonomy.md: no tokens under `## Obligation basis`");
  if (conditions.length === 0) {
    problems.push("catalog/applicability-model.md: no condition tokens found under `## Conditions`");
  }
  return { types, obligations, conditions, situating, carrying, problems };
}

function splitSections(body) {
  const sections = new Map();
  const order = [];
  let current = null;
  let buffer = [];
  for (const line of body.replace(/\r\n/g, "\n").split("\n")) {
    if (/^## /.test(line)) {
      if (current !== null) sections.set(current, buffer.join("\n"));
      current = line.trim();
      order.push(current);
      buffer = [];
      continue;
    }
    if (current !== null) buffer.push(line);
  }
  if (current !== null) sections.set(current, buffer.join("\n"));
  return { sections, order };
}

function parsePiped(item, arity) {
  const parts = item.split("|").map((part) => part.trim());
  if (parts.length < arity) return null;
  if (parts.length > arity) {
    // Keep the surplus inside the last field rather than losing it.
    const head = parts.slice(0, arity - 1);
    head.push(parts.slice(arity - 1).join(" | "));
    return head;
  }
  return parts;
}

/**
 * The items of a question section.
 *
 * Entries write a question either as a bullet or as a paragraph opening with
 * its marker. Both are legitimate: the marker is the design's own way of
 * saying which of the six kinds of assertion a passage is, and forcing every
 * marked paragraph into a bullet would make long questions unreadable. A
 * marked paragraph runs until a blank line.
 */
export function items(text, marker) {
  if (text === undefined) return [];
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const found = [];
  let paragraph = null;
  const flush = () => {
    if (paragraph !== null && paragraph.join(" ").trim() !== "") found.push(paragraph.join(" ").trim());
    paragraph = null;
  };
  for (const line of lines) {
    if (/^\s*[-*]\s+\S/.test(line) || /^\s*\d+\.\s+\S/.test(line)) {
      flush();
      paragraph = [line.trim().replace(/^[-*]\s+/, "").replace(/^\d+\.\s+/, "")];
      continue;
    }
    if (marker !== undefined && line.startsWith(marker)) {
      flush();
      paragraph = [line.slice(marker.length).replace(/^[.:]\s*/, "")];
      continue;
    }
    if (line.trim() === "") {
      flush();
      continue;
    }
    if (/^#{1,6} /.test(line)) {
      flush();
      continue;
    }
    if (paragraph !== null) paragraph.push(line.trim());
  }
  flush();
  return found;
}

function longQuotes(text) {
  const found = [];
  for (const match of text.matchAll(/"([^"\n]+)"/g)) {
    const words = match[1].trim().split(/\s+/).filter(Boolean);
    if (words.length > MAX_QUOTE_WORDS) found.push({ words: words.length, quote: match[1].slice(0, 60) });
  }
  return found;
}

export function loadCatalog(root) {
  const catalogDir = path.join(root, "catalog");
  const sourcesDir = path.join(catalogDir, "sources");
  const problems = [];
  const vocab = loadVocabularies(root);
  problems.push(...vocab.problems);

  const entries = [];
  const deferred = { supersedes: [], superseded_by: [] };
  const files = existsSync(sourcesDir)
    ? readdirSync(sourcesDir).filter((name) => name.endsWith(".md")).sort()
    : [];
  if (files.length === 0) problems.push("catalog/sources: no entries found");

  for (const name of files) {
    const file = path.join(sourcesDir, name);
    const rel = `catalog/sources/${name}`;
    let parsed;
    try {
      parsed = parseFrontmatter(readFileSync(file, "utf8"), rel);
    } catch (error) {
      problems.push(String(error.message));
      continue;
    }
    const { data, body } = parsed;
    const { sections, order } = splitSections(body);
    const id = data.id ?? name.replace(/\.md$/, "");

    for (const key of REQUIRED_KEYS) {
      const value = data[key];
      if (value === undefined || (typeof value === "string" && value.trim() === "")) {
        problems.push(`${rel}: frontmatter is missing "${key}"`);
      }
    }
    if (data.id !== name.replace(/\.md$/, "")) {
      problems.push(`${rel}: id "${data.id}" does not match the filename`);
    }
    if (data.status !== undefined && !STATUSES.includes(data.status)) {
      problems.push(`${rel}: status "${data.status}" is not one of ${STATUSES.join(", ")}`);
    }
    if (data.type !== undefined && vocab.types.length > 0 && !vocab.types.includes(data.type)) {
      problems.push(`${rel}: type "${data.type}" is not a token in catalog/taxonomy.md`);
    }
    if (data.type_confidence !== undefined && !TYPE_CONFIDENCE.includes(data.type_confidence)) {
      problems.push(`${rel}: type_confidence must be clear or ambiguous`);
    }
    if (data.text_availability !== undefined && !TEXT_AVAILABILITY.includes(data.text_availability)) {
      problems.push(`${rel}: text_availability "${data.text_availability}" is not in vocabulary`);
    }
    if (data.research_depth !== undefined && !RESEARCH_DEPTH.includes(data.research_depth)) {
      problems.push(`${rel}: research_depth "${data.research_depth}" is not in vocabulary`);
    }
    const identifier = String(data.identifier ?? "");
    for (const kind of IDENTIFIER_SHAPES) {
      for (const match of identifier.matchAll(kind.find)) {
        const candidate = match[1].replace(/[.,;]$/, "");
        if (!kind.shape.test(candidate)) {
          problems.push(`${rel}: identifier "${candidate}" is not a well-formed ${kind.name}`);
        }
      }
    }
    if (/^(ISO|IEC|EN|IEEE|ISO\/IEC)\b/.test(identifier) && !/\d{4}/.test(identifier)) {
      problems.push(`${rel}: identifier "${identifier}" names a standards body but carries no year`);
    }

    for (const key of ["researched", "status_checked"]) {
      if (data[key] !== undefined && !ISO_DATE.test(String(data[key]))) {
        problems.push(`${rel}: ${key} "${data[key]}" is not an ISO date`);
      }
    }

    const obligationBasis = [];
    for (const item of asList(data.obligation_basis)) {
      const parts = parsePiped(item, 2);
      if (parts === null) {
        problems.push(`${rel}: obligation_basis "${item}" must read "token | condition"`);
        continue;
      }
      const [token, condition] = parts;
      if (vocab.obligations.length > 0 && !vocab.obligations.includes(token)) {
        problems.push(`${rel}: obligation_basis token "${token}" is not in catalog/taxonomy.md`);
      }
      if (condition === "") problems.push(`${rel}: obligation_basis "${token}" has no condition`);
      obligationBasis.push({ token, condition });
    }

    const applicability = [];
    for (const item of asList(data.applicability)) {
      const parts = parsePiped(item, 3);
      if (parts === null) {
        problems.push(`${rel}: applicability "${item}" must read "VERDICT | conditions | reason"`);
        continue;
      }
      const [verdict, conditionList, reason] = parts;
      if (!VERDICTS.includes(verdict)) {
        problems.push(`${rel}: applicability verdict "${verdict}" is not one of the four`);
      }
      const conditions = conditionList.split(",").map((token) => token.trim()).filter(Boolean);
      if (conditions.length === 0) problems.push(`${rel}: applicability line has no conditions`);
      for (const token of conditions) {
        if (vocab.conditions.length > 0 && !vocab.conditions.includes(token)) {
          problems.push(`${rel}: condition "${token}" is not defined in catalog/applicability-model.md`);
        }
      }
      if (reason === "") problems.push(`${rel}: applicability line has an empty reason`);
      if (["LIKELY RELEVANT", "MAY APPLY"].includes(verdict) && vocab.carrying?.length > 0) {
        const carries = conditions.some((token) => vocab.carrying.includes(token));
        if (!carries) {
          problems.push(
            `${rel}: "${verdict} | ${conditionList}" names only who the reader is and where; ` +
              `add the activity or commitment that is the source's own trigger`,
          );
        }
      }
      applicability.push({ verdict, conditions, reason });
    }
    if (applicability.length === 0) problems.push(`${rel}: no applicability line`);

    const packs = [];
    for (const item of asList(data.packs)) {
      const parts = parsePiped(item, 3);
      if (parts === null) {
        problems.push(`${rel}: packs "${item}" must read "pack-id | why | fetch status"`);
        continue;
      }
      const [pack, why, fetch] = parts;
      if (!existsSync(path.join(root, "docs", "packs", `${pack}.md`))) {
        problems.push(`${rel}: packs names "${pack}", which is not a file in docs/packs`);
      }
      packs.push({ pack, why, fetch });
    }

    const versions = [];
    for (const item of asList(data.versions)) {
      const parts = parsePiped(item, 4);
      if (parts === null) {
        problems.push(`${rel}: versions "${item}" must read "identifier | status | date | note"`);
        continue;
      }
      const [identifier, status, date, note] = parts;
      if (!VERSION_STATUSES.includes(status)) {
        problems.push(
          `${rel}: versions line status "${status}" is not one of ${VERSION_STATUSES.join(", ")}`,
        );
      }
      versions.push({ identifier, status, date, note });
    }

    for (const key of ["supersedes", "superseded_by"]) {
      const value = data[key];
      const scalar = typeof value === "string" ? value.trim() : "";
      if (scalar === "" || scalar.startsWith("external:")) continue;
      // resolved against the entry set once every file has been read
      deferred[key].push({ rel, target: scalar });
    }

    if (["superseded", "withdrawn"].includes(data.status)) {
      const still = typeof data.still_relevant_for === "string" ? data.still_relevant_for.trim() : "";
      if (still === "") {
        problems.push(`${rel}: status "${data.status}" requires still_relevant_for`);
      }
    }

    const present = order.filter((heading) => REQUIRED_SECTIONS.includes(heading));
    for (const heading of REQUIRED_SECTIONS) {
      if (!sections.has(heading)) problems.push(`${rel}: missing section "${heading}"`);
    }
    const expected = REQUIRED_SECTIONS.filter((heading) => sections.has(heading));
    if (present.join("|") !== expected.join("|")) {
      problems.push(`${rel}: sections are out of order; expected ${REQUIRED_SECTIONS.join(", ")}`);
    }

    for (const [heading, text] of sections) {
      if (NORMATIVE_SECTIONS.includes(heading)) continue;
      if (/\bshall\b/i.test(text)) {
        problems.push(
          `${rel}: "shall" appears in "${heading}"; normative wording belongs in ${NORMATIVE_SECTIONS.join(", ")}`,
        );
      }
    }

    for (const quote of longQuotes(body)) {
      problems.push(`${rel}: quotation of ${quote.words} words exceeds ${MAX_QUOTE_WORDS}: "${quote.quote}..."`);
    }

    const specialist = items(sections.get("## Specialist questions"), "SPECIALIST QUESTION").length;
    if (specialist < 1) problems.push(`${rel}: no specialist question`);
    const assurance = items(sections.get("## Assurance questions"), "ASSURANCE QUESTION").length;
    if (data.research_depth === "full" && assurance < 3) {
      problems.push(`${rel}: research_depth full requires at least three assurance questions, found ${assurance}`);
    }

    entries.push({
      id,
      file: rel,
      data,
      body,
      sections,
      applicability,
      packs,
      versions,
      obligationBasis,
      counts: { assurance, specialist },
      topics: asList(data.topics),
      jurisdiction: asList(data.jurisdiction),
      related: asList(data.related_sources),
    });
  }

  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  for (const [key, list] of Object.entries(deferred)) {
    for (const { rel, target } of list) {
      if (!byId.has(target)) {
        problems.push(`${rel}: ${key} "${target}" is neither an entry id nor prefixed with "external:"`);
      }
    }
  }
  for (const entry of entries) {
    for (const related of entry.related) {
      if (!byId.has(related) && !related.startsWith("external:")) {
        problems.push(`${entry.file}: related_sources names "${related}", which is not an entry`);
      }
    }
  }

  problems.push(...checkRegister(root, entries));
  problems.push(...checkCollisions(root, byId));
  problems.push(...checkQueries(root, vocab));
  problems.push(...checkLinks(root));

  return { entries, byId, vocab, problems };
}

function asList(value) {
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

function checkRegister(root, entries) {
  const file = path.join(root, "catalog", "register.md");
  if (!existsSync(file)) return ["catalog/register.md is missing"];
  const text = readFileSync(file, "utf8");
  const problems = [];
  for (const entry of entries) {
    if (!text.includes(`sources/${entry.id}.md`)) {
      problems.push(`catalog/register.md: no row links to ${entry.file}`);
    }
  }
  for (const match of text.matchAll(/\(sources\/([a-z0-9-]+)\.md\)/g)) {
    if (!existsSync(path.join(root, "catalog", "sources", `${match[1]}.md`))) {
      problems.push(`catalog/register.md: link to sources/${match[1]}.md does not resolve`);
    }
  }
  return problems;
}

function checkCollisions(root, byId) {
  const file = path.join(root, "catalog", "collisions.md");
  if (!existsSync(file)) return ["catalog/collisions.md is missing"];
  const text = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const problems = [];
  let term = null;
  for (const line of text.split("\n")) {
    const heading = /^## (.+)$/.exec(line);
    if (heading !== null) {
      term = heading[1].trim().toLowerCase();
      continue;
    }
    if (term === null) continue;
    for (const match of line.matchAll(/\(sources\/([a-z0-9-]+)\.md\)/g)) {
      const entry = byId.get(match[1]);
      if (entry === undefined) {
        problems.push(`catalog/collisions.md: "${term}" names ${match[1]}, which is not an entry`);
        continue;
      }
      const terminology = entry.sections.get("## Terminology") ?? "";
      const head = term.split(/[ ,(]/)[0];
      // Word boundaries, not substrings. "closure" lives inside "disclosure"
      // and "fact" inside "manufacturer", so a substring check would accept an
      // entry that never discusses the term and quietly bless a wrong citation.
      const mentions = new RegExp(`\\b${head.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i");
      if (!mentions.test(terminology)) {
        problems.push(
          `catalog/collisions.md: "${term}" cites ${match[1]}, whose Terminology section does not mention it`,
        );
      }
    }
  }
  return problems;
}

/**
 * Which pack speaks to which conditions, authored in `catalog/pack-map.md`.
 *
 * The other direction, which pack cited which source, is derived from the
 * entries. The two disagree usefully: a pack that cites nothing still has a
 * standpoint, and without this map the router would never mention it.
 */
export function parsePackMap(root) {
  const file = path.join(root, "catalog", "pack-map.md");
  if (!existsSync(file)) return [];
  const text = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const packs = [];
  let current = null;
  for (const line of text.split("\n")) {
    const heading = /^### (.+)$/.exec(line);
    if (heading !== null) {
      current = { pack: heading[1].trim(), tokens: [], speaksTo: "" };
      packs.push(current);
      continue;
    }
    if (current === null) continue;
    const tokens = /^- tokens:\s*(.+)$/.exec(line);
    if (tokens !== null) {
      current.tokens = tokens[1].split(",").map((token) => token.trim()).filter(Boolean);
      continue;
    }
    const speaks = /^- speaks-to:\s*(.+)$/.exec(line);
    if (speaks !== null) current.speaksTo = speaks[1].trim();
  }
  return packs;
}

export function parseQueries(root) {
  const file = path.join(root, "catalog", "queries.md");
  if (!existsSync(file)) return [];
  const text = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const queries = [];
  let current = null;
  for (const line of text.split("\n")) {
    const heading = /^### (.+)$/.exec(line);
    if (heading !== null) {
      current = { question: heading[1].trim(), tokens: [], note: "", description: "" };
      queries.push(current);
      continue;
    }
    if (current === null) continue;
    const tokens = /^- tokens:\s*(.+)$/.exec(line);
    if (tokens !== null) {
      current.tokens = tokens[1].split(",").map((token) => token.trim()).filter(Boolean);
      continue;
    }
    const description = /^- description:\s*(.+)$/.exec(line);
    if (description !== null) {
      current.description = description[1].trim();
      continue;
    }
    const note = /^- note:\s*(.+)$/.exec(line);
    if (note !== null) current.note = note[1].trim();
  }
  return queries;
}

function checkQueries(root, vocab) {
  const problems = [];
  for (const query of parseQueries(root)) {
    if (query.tokens.length === 0) {
      problems.push(`catalog/queries.md: "${query.question}" has no tokens`);
    }
    for (const token of query.tokens) {
      if (vocab.conditions.length > 0 && !vocab.conditions.includes(token)) {
        problems.push(`catalog/queries.md: "${query.question}" uses undefined condition "${token}"`);
      }
    }
  }
  const packs = parsePackMap(root);
  if (packs.length === 0) problems.push("catalog/pack-map.md: no packs mapped");
  for (const pack of packs) {
    if (!existsSync(path.join(root, "docs", "packs", `${pack.pack}.md`))) {
      problems.push(`catalog/pack-map.md: "${pack.pack}" is not a file in docs/packs`);
    }
    if (pack.tokens.length === 0) problems.push(`catalog/pack-map.md: "${pack.pack}" has no tokens`);
    if (pack.speaksTo === "") problems.push(`catalog/pack-map.md: "${pack.pack}" has no speaks-to line`);
    for (const token of pack.tokens) {
      if (vocab.conditions.length > 0 && !vocab.conditions.includes(token)) {
        problems.push(`catalog/pack-map.md: "${pack.pack}" uses undefined condition "${token}"`);
      }
    }
  }
  return problems;
}

function checkLinks(root) {
  const catalogDir = path.join(root, "catalog");
  if (!existsSync(catalogDir)) return ["catalog/ is missing"];
  const problems = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, name.name);
      if (name.isDirectory()) {
        walk(full);
        continue;
      }
      if (!name.name.endsWith(".md")) continue;
      const text = readFileSync(full, "utf8");
      for (const match of text.matchAll(/]\((?!https?:|mailto:|#)([^)#\s]+)/g)) {
        const target = path.resolve(path.dirname(full), match[1]);
        if (!existsSync(target)) {
          problems.push(`${path.relative(root, full).replace(/\\/g, "/")}: link "${match[1]}" does not resolve`);
        }
      }
    }
  };
  walk(catalogDir);
  return problems;
}

/* ------------------------------------------------------------------ */
/* Derivations                                                         */
/* ------------------------------------------------------------------ */

export function derive(catalog) {
  const { entries } = catalog;
  const byType = new Map();
  const byStatus = new Map();
  const byDepth = new Map();
  const byJurisdiction = new Map();
  const lineages = new Map();
  const packUse = new Map();
  const conditionIndex = new Map();
  const topicIndex = new Map();
  const specialists = new Map();

  for (const entry of entries) {
    bump(byType, entry.data.type, entry);
    bump(byStatus, entry.data.status, entry);
    bump(byDepth, entry.data.research_depth, entry);
    for (const token of entry.jurisdiction) bump(byJurisdiction, token, entry);
    bump(lineages, entry.data.lineage, entry);
    for (const pack of entry.packs) bump(packUse, pack.pack, entry);
    for (const topic of entry.topics) bump(topicIndex, topic, entry);
    for (const line of entry.applicability) {
      for (const token of line.conditions) {
        const list = conditionIndex.get(token) ?? [];
        list.push({ entry, verdict: line.verdict, reason: line.reason });
        conditionIndex.set(token, list);
      }
    }
    for (const role of specialistRoles(entry)) bump(specialists, role, entry);
  }

  // Sources a held entry points at and the catalog does not hold. This is the
  // visible edge of what we know, and it is derived rather than narrated so
  // that it cannot quietly stop being true.
  const externalRefs = new Map();
  for (const entry of entries) {
    const named = [
      ...entry.related,
      String(entry.data.supersedes ?? ""),
      String(entry.data.superseded_by ?? ""),
    ];
    for (const reference of named) {
      if (!reference.startsWith("external:")) continue;
      const target = reference.slice("external:".length).trim();
      if (target === "") continue;
      const list = externalRefs.get(target) ?? [];
      list.push(entry);
      externalRefs.set(target, list);
    }
  }

  const unknownStatus = entries.filter((entry) => entry.data.status === "unknown");
  const unresearched = entries.filter((entry) => entry.data.research_depth === "stub");
  const notCurrent = entries.filter((entry) => !["current", "amended"].includes(entry.data.status));
  const unread = entries.filter((entry) => ["paywalled", "restricted"].includes(entry.data.text_availability));
  const unusedByPacks = entries.filter((entry) => entry.packs.length === 0);
  const ambiguousType = entries.filter((entry) => entry.data.type_confidence === "ambiguous");
  const multiEditionLineages = [...lineages.entries()].filter(([, list]) => list.length > 1);

  return {
    byType,
    byStatus,
    byDepth,
    byJurisdiction,
    lineages,
    multiEditionLineages,
    packUse,
    conditionIndex,
    topicIndex,
    specialists,
    unresearched,
    notCurrent,
    unread,
    unusedByPacks,
    ambiguousType,
    externalRefs,
    unknownStatus,
  };
}

const SPECIALIST_WORDS = [
  "lawyer",
  "data protection officer",
  "auditor",
  "certification body",
  "accreditation body",
  "notified body",
  "regulator",
  "supervisory authority",
  "customer",
  "safety engineer",
  "quality manager",
  "metrologist",
  "statistician",
  "archivist",
  "security professional",
  "records manager",
  "clinician",
  "actuary",
  "tax adviser",
  "standards body",
  "court",
];

function specialistRoles(entry) {
  const text = (entry.sections.get("## Specialist questions") ?? "").toLowerCase();
  return SPECIALIST_WORDS.filter((word) => text.includes(word));
}

function bump(map, key, value) {
  if (key === undefined || key === "") return;
  const list = map.get(key) ?? [];
  list.push(value);
  map.set(key, list);
}

/* ------------------------------------------------------------------ */
/* The router                                                          */
/* ------------------------------------------------------------------ */

const VERDICT_WEIGHT = {
  "LIKELY RELEVANT": 3,
  "MAY APPLY": 2,
  "REQUIRES SPECIALIST DETERMINATION": 1,
  "DOES NOT APPEAR RELEVANT": 0,
};

export const ROUTER_LIMIT = 6;

/**
 * How much a matched condition is worth.
 *
 * A token that almost every entry names carries almost no information: half
 * the catalog is European, so matching `eu-eea` says nothing about which
 * European source to read. A token only two entries name is nearly an answer
 * by itself. The weight is therefore inverse to how many entries name the
 * token, which is the standard way of saying that common words are cheap, and
 * it is what stops a jurisdiction from outranking a subject.
 *
 * Deterministic: it depends only on the catalog's contents.
 */
function conditionWeights(catalog) {
  const frequency = new Map();
  for (const entry of catalog.entries) {
    const seen = new Set();
    for (const line of entry.applicability) for (const token of line.conditions) seen.add(token);
    for (const topic of entry.topics) seen.add(topic);
    for (const token of seen) frequency.set(token, (frequency.get(token) ?? 0) + 1);
  }
  const total = Math.max(catalog.entries.length, 1);
  const weights = new Map();
  for (const [token, count] of frequency) weights.set(token, Math.log(1 + total / count));
  return weights;
}

/**
 * Answer a query with a small, justified candidate set.
 *
 * Deterministic by construction: score descending, then id ascending. The
 * router never returns the catalog, and never returns a conclusion; the top
 * candidate's specialist question travels with the answer.
 */
/**
 * Answer a query with a small, justified candidate set, in four parts.
 *
 * The four parts are the point. A single ranked list flattens three
 * different answers into one: worth investigating, probably not reached by
 * this source, and not answerable here at all. Keeping them apart is what
 * lets the router be useful without pretending to decide anything.
 *
 *   investigate     the sources whose own trigger the conditions match
 *   notApplicable   sources that say, in their own words, why these
 *                   conditions do not reach them, and what would reverse it
 *   specialist      the questions that belong to a named competent person
 *   packs           the ways of reasoning in this repository worth reading,
 *                   reached either through the authored pack map or because
 *                   a candidate source is cited by that pack
 *
 * Deterministic by construction: score descending, then id ascending.
 */
export function route(catalog, tokens, { limit = ROUTER_LIMIT, packMap = [] } = {}) {
  const wanted = new Set(tokens);
  const weights = catalog.conditionWeights ?? (catalog.conditionWeights = conditionWeights(catalog));
  const weightOf = (token) => weights.get(token) ?? Math.log(1 + Math.max(catalog.entries.length, 1));

  const scored = [];
  const negative = [];
  const specialist = [];

  // How well the reader's facts fit one applicability line: the information in
  // the conditions that matched, reduced in proportion to the conditions that
  // did not. The unmatched half matters. A line reading "public authority in
  // the Union" is a poor fit for a private company in the Union, and a scoring
  // rule that ignored the unmatched condition would rank it as a good one.
  const fitOf = (line, hits) => {
    const information = hits.reduce((sum, token) => sum + weightOf(token), 0);
    // The square root softens the penalty. A source that lists five conditions
    // is being precise about its own trigger, and a reader who stated three of
    // them should not be sent to a vaguer source instead.
    return information * Math.sqrt(hits.length / line.conditions.length);
  };

  for (const entry of catalog.entries) {
    let score = 0;
    let bestPositiveFit = 0;
    let bestNegativeFit = 0;
    const matched = [];
    const declined = [];
    const defer = [];
    const breadth = new Set();
    for (const line of entry.applicability) {
      const hits = line.conditions.filter((token) => wanted.has(token));
      if (hits.length === 0) continue;
      const fit = fitOf(line, hits);
      if (line.verdict === "DOES NOT APPEAR RELEVANT") {
        declined.push({ ...line, hits, fit });
        bestNegativeFit = Math.max(bestNegativeFit, fit);
        continue;
      }
      if (line.verdict === "REQUIRES SPECIALIST DETERMINATION") {
        defer.push({ ...line, hits, fit });
        continue;
      }
      bestPositiveFit = Math.max(bestPositiveFit, fit);
      score = Math.max(score, VERDICT_WEIGHT[line.verdict] * fit);
      for (const token of hits) breadth.add(token);
      matched.push({ verdict: line.verdict, hits, reason: line.reason, fit });
    }
    // An entry is ranked by its best-fitting line, not by the sum of its
    // lines. Summing rewards an entry for being verbose: four lines that each
    // match one broad condition would outrank one line that matches the
    // reader exactly, and the reader would be sent to the wrong source. The
    // breadth of distinct conditions matched is worth something, but much
    // less than one good fit.
    score += 0.2 * [...breadth].reduce((sum, token) => sum + weightOf(token), 0);
    // A topic is the entry's own statement of what the source is about. A
    // source whose subject is the reader's subject outranks one that merely
    // touches it from another discipline, which is the difference between the
    // records standard and the publication-ethics guideline for a reader
    // asking about retention.
    for (const topic of entry.topics) if (wanted.has(topic)) score += weightOf(topic);

    // An entry can both accept and decline the same reader, because it was
    // written honestly about several roles at once. The facts decide which
    // half of it speaks: whichever line they fit better. Suppressing the
    // refusal whenever any acceptance existed would hide the more specific
    // answer behind the vaguer one, which is the opposite of useful.
    const declines = declined.length > 0 && bestNegativeFit > bestPositiveFit;

    if (!declines && (matched.length > 0 || score > 0)) {
      scored.push({ entry, score: Math.round(score * 1000) / 1000, matched });
    }
    for (const line of defer) {
      specialist.push({ entry, line, weight: line.fit });
    }
    if (declines) {
      const strongest = declined.slice().sort((a, b) => b.fit - a.fit)[0];
      negative.push({ entry, line: strongest, weight: strongest.fit });
    }
  }

  scored.sort((a, b) => (b.score - a.score) || a.entry.id.localeCompare(b.entry.id));
  // A source that matched only a jurisdiction, while another matched the
  // subject, is not a candidate; it is noise with a verdict attached. Anything
  // scoring under a quarter of the leader is dropped and counted.
  const floor = (scored[0]?.score ?? 0) * 0.25;
  const above = scored.filter((candidate) => candidate.score >= floor);
  const candidates = above.slice(0, limit);

  // Ranking alone answers the reader's loudest fact several times over and
  // their quietest fact not at all. A reader who stated fifteen conditions is
  // owed at least one source per condition that anybody addresses, so after
  // the ranked set is chosen, each uncovered condition pulls in the best
  // entry that speaks to it. Deterministic: conditions in the order given,
  // entries by score then id, and every addition says which condition it is
  // here for.
  const covered = new Set();
  for (const candidate of candidates) {
    for (const line of candidate.matched) for (const token of line.hits) covered.add(token);
  }
  const chosen = new Set(candidates.map((candidate) => candidate.entry.id));
  const situating = new Set(catalog.vocab?.situating ?? []);
  // Coverage is only run over the conditions that carry information. Being in
  // a member state is true of every European source in the catalog, so making
  // room for a source that matched nothing but that would fill the answer
  // with sources the reader has no reason to read.
  for (const token of tokens) {
    if (covered.has(token) || situating.has(token)) continue;
    if (candidates.length >= limit + 4) break;
    // The coverage pass looks below the noise floor on purpose. The floor
    // exists to keep the ranked list clean; this pass is asking a different
    // question, which is who speaks to this one fact at all.
    const speakers = scored
      .filter(
        (candidate) =>
          !chosen.has(candidate.entry.id) &&
          candidate.matched.some((line) => line.hits.includes(token)),
      )
      .map((candidate) => ({
        candidate,
        // How well this entry speaks to this one condition, rather than how
        // well it scored overall. The question being answered here is narrow.
        fit: Math.max(
          ...candidate.matched
            .filter((line) => line.hits.includes(token))
            .map((line) => line.fit),
        ),
      }))
      .sort(
        (a, b) =>
          b.fit - a.fit ||
          b.candidate.score - a.candidate.score ||
          a.candidate.entry.id.localeCompare(b.candidate.entry.id),
      );
    const best = speakers[0]?.candidate;
    if (best === undefined) continue;
    candidates.push({ ...best, addedFor: token });
    chosen.add(best.entry.id);
    for (const line of best.matched) for (const hit of line.hits) covered.add(hit);
  }
  const uncovered = tokens.filter((token) => !covered.has(token) && !situating.has(token));
  const suppressed = scored.length - candidates.length;

  const byWeight = (a, b) => (b.weight - a.weight) || a.entry.id.localeCompare(b.entry.id);
  negative.sort(byWeight);

  // A question attached to a source the reader is being sent to is worth more
  // than one attached to a source that merely shares a condition with them.
  // Rank by the candidate set first, then by fit. Otherwise the route ends in
  // a question about a source that never appeared in the answer.
  const rankOf = new Map(candidates.map((candidate, index) => [candidate.entry.id, index]));
  specialist.sort((a, b) => {
    const ra = rankOf.get(a.entry.id) ?? Number.MAX_SAFE_INTEGER;
    const rb = rankOf.get(b.entry.id) ?? Number.MAX_SAFE_INTEGER;
    return ra - rb || byWeight(a, b);
  });

  // One source, one question. An entry that defers several questions on the
  // same facts would otherwise fill the list and crowd out the other sources
  // that have a question of their own, and the reader wants the range of
  // people to ask rather than the range of things to ask one of them.
  const firstPerEntry = (list) => {
    const seen = new Set();
    return list.filter((item) => {
      if (seen.has(item.entry.id)) return false;
      seen.add(item.entry.id);
      return true;
    });
  };

  const siblings = new Map();
  for (const candidate of candidates) {
    const lineage = candidate.entry.data.lineage;
    const family = catalog.entries.filter(
      (other) => other.data.lineage === lineage && other.id !== candidate.entry.id,
    );
    if (family.length > 0) siblings.set(candidate.entry.id, family.map((other) => other.id));
  }

  // Packs arrive by two independent routes and the route is recorded, because
  // a pack reached only through the authored map has no source behind it here,
  // and a pack reached only through a citation may be leaning on one sentence.
  const packs = new Map();
  for (const mapped of packMap) {
    const hits = mapped.tokens.filter((token) => wanted.has(token));
    if (hits.length === 0) continue;
    packs.set(mapped.pack, {
      pack: mapped.pack,
      speaksTo: mapped.speaksTo,
      viaMap: hits,
      viaSources: [],
      weight: hits.reduce((sum, token) => sum + weightOf(token), 0),
    });
  }
  for (const candidate of candidates) {
    for (const cited of candidate.entry.packs) {
      const existing = packs.get(cited.pack) ?? {
        pack: cited.pack,
        speaksTo: "",
        viaMap: [],
        viaSources: [],
        weight: 0,
      };
      existing.viaSources.push(candidate.entry.id);
      existing.weight += 0.5;
      packs.set(cited.pack, existing);
    }
  }
  const relevantPacks = [...packs.values()].sort(
    (a, b) => (b.weight - a.weight) || a.pack.localeCompare(b.pack),
  );

  const top = candidates[0]?.entry;
  const specialistQuestion =
    specialist[0] === undefined
      ? top === undefined
        ? ""
        : firstBullet(top.sections.get("## Specialist questions") ?? "")
      : firstBullet(specialist[0].entry.sections.get("## Specialist questions") ?? "");

  return {
    candidates,
    notApplicable: firstPerEntry(negative),
    specialist: firstPerEntry(specialist),
    packs: relevantPacks,
    suppressed,
    uncovered,
    siblings,
    specialistQuestion,
    top,
  };
}

/** Everything a suggestion must be able to show about where it came from. */
export function provenanceOf(entry) {
  return {
    id: entry.id,
    identifier: entry.data.identifier,
    edition: entry.data.edition,
    status: entry.data.status,
    statusChecked: entry.data.status_checked,
    researched: entry.data.researched,
    depth: entry.data.research_depth,
    textAvailability: entry.data.text_availability,
    url: entry.data.url,
    file: entry.file,
  };
}

function firstBullet(text) {
  return items(text, "SPECIALIST QUESTION")[0] ?? "";
}

/* ------------------------------------------------------------------ */
/* Generated pages                                                     */
/* ------------------------------------------------------------------ */

const GENERATED = (name) =>
  `<!-- Generated by tools/validate-catalog.mjs. Do not edit by hand; run \`npm run catalog:write\`. -->\n\n# ${name}\n`;

/**
 * How to name an entry in a table.
 *
 * The identifier is the right label for a standard or a regulation, where it
 * is short and is what people cite. It is the wrong label for a book, where
 * it is an ISBN, a shelf class or a note about a missing ISBN. Short
 * identifiers win; otherwise the title does, because a reader scanning a
 * table needs to recognise the source, not to copy its catalogue number.
 */
export function label(entry) {
  const identifier = String(entry.data.identifier ?? "").trim();
  if (identifier !== "" && identifier.length <= 42 && !identifier.includes("http")) return identifier;
  return String(entry.data.title ?? entry.id);
}

function link(entry) {
  return `[${label(entry)}](sources/${entry.id}.md)`;
}

/** The provenance a suggestion carries so that a reader can check it. */
function cached(entry) {
  return (
    `${entry.data.edition}, \`${entry.data.status}\` checked ${entry.data.status_checked}, ` +
    `read ${entry.data.researched} at depth \`${entry.data.research_depth}\``
  );
}

/**
 * A negative verdict must name the fact that would reverse it. Entries write
 * that as a clause after a semicolon, which the table splits into its own
 * column so that a reader cannot see the refusal without seeing the condition
 * attached to it.
 */
function splitReversal(reason) {
  const cut = reason.lastIndexOf("; ");
  if (cut === -1) return [reason, "not stated in the entry"];
  return [reason.slice(0, cut), reason.slice(cut + 2)];
}

export function renderIndex(catalog, derived) {
  const lines = [GENERATED("Catalog index")];
  lines.push(
    "Derived from `catalog/sources/`. The authored inventory of everything the packs cite, researched or",
    "not, is [the register](register.md). This page counts what the catalog holds and how sure it is.",
    "",
    "## Holdings",
    "",
    `| measure | count |`,
    `| --- | --- |`,
    `| entries | ${catalog.entries.length} |`,
    `| lineages | ${derived.lineages.size} |`,
    `| lineages with more than one edition held | ${derived.multiEditionLineages.length} |`,
    `| entries no pack cites | ${derived.unusedByPacks.length} |`,
    `| entries whose normative text we could not read | ${derived.unread.length} |`,
    `| entries not current | ${derived.notCurrent.length} |`,
    `| entries with an ambiguous type | ${derived.ambiguousType.length} |`,
    "",
    "## By type",
    "",
    "| type | entries |",
    "| --- | --- |",
  );
  for (const type of [...derived.byType.keys()].sort()) {
    lines.push(`| \`${type}\` | ${derived.byType.get(type).length} |`);
  }
  lines.push("", "## By status", "", "| status | entries |", "| --- | --- |");
  for (const status of [...derived.byStatus.keys()].sort()) {
    lines.push(`| \`${status}\` | ${derived.byStatus.get(status).length} |`);
  }
  lines.push("", "## By research depth", "", "| depth | entries |", "| --- | --- |");
  for (const depth of [...derived.byDepth.keys()].sort()) {
    lines.push(`| \`${depth}\` | ${derived.byDepth.get(depth).length} |`);
  }

  lines.push(
    "",
    "## What the catalog does not know",
    "",
    "Derived, and kept here rather than in prose so that it cannot quietly stop being true. A gap is a",
    "result. An entry that says it could not read the normative text is worth more than one that implies",
    "it did.",
    "",
    "| measure | count |",
    "| --- | --- |",
    `| entries whose normative text we could not read | ${derived.unread.length} |`,
    `| entries researched only partially | ${(derived.byDepth.get("partial") ?? []).length} |`,
    `| entries that are stubs | ${derived.unresearched.length} |`,
    `| entries whose status we could not establish | ${derived.unknownStatus.length} |`,
    `| entries with an ambiguous type | ${derived.ambiguousType.length} |`,
    `| sources named by an entry and not held | ${derived.externalRefs.size} |`,
    "",
    "Every source in the last row is listed in [the register](register.md) with the reason it has no entry.",
    "The register also holds the sources the packs cite that nobody has researched at all.",
    "",
    "## Every entry",
    "",
    "| identifier | title | type | status | checked | depth | packs |",
    "| --- | --- | --- | --- | --- | --- | --- |",
  );
  for (const entry of [...catalog.entries].sort((a, b) => a.id.localeCompare(b.id))) {
    const packs = entry.packs.length === 0 ? "none" : entry.packs.map((pack) => pack.pack).join(", ");
    lines.push(
      `| ${link(entry)} | ${entry.data.title} | \`${entry.data.type}\` | \`${entry.data.status}\` | ` +
        `${entry.data.status_checked} | \`${entry.data.research_depth}\` | ${packs} |`,
    );
  }

  lines.push("", "## Lineages holding more than one edition", "");
  if (derived.multiEditionLineages.length === 0) {
    lines.push("None yet.");
  } else {
    lines.push("| lineage | editions held |", "| --- | --- |");
    for (const [lineage, list] of [...derived.multiEditionLineages].sort((a, b) => a[0].localeCompare(b[0]))) {
      const editions = list
        .map((entry) => `${link(entry)} (\`${entry.data.status}\`)`)
        .join(", ");
      lines.push(`| \`${lineage}\` | ${editions} |`);
    }
  }

  lines.push("", "## Which pack rests on which source", "", "| pack | sources cited |", "| --- | --- |");
  for (const pack of [...derived.packUse.keys()].sort()) {
    const list = derived.packUse.get(pack);
    lines.push(`| [${pack}](../docs/packs/${pack}.md) | ${list.length} |`);
  }

  lines.push(
    "",
    "## Staleness ranking",
    "",
    "Oldest cached reading first. A future maintenance pass starts at the top of this table and may stop",
    "as soon as the dates stop being old, without reading a single entry body.",
    "",
    "| entry | researched | status checked | status |",
    "| --- | --- | --- | --- |",
  );
  for (const entry of [...catalog.entries].sort(
    (a, b) => String(a.data.researched).localeCompare(String(b.data.researched)) || a.id.localeCompare(b.id),
  )) {
    lines.push(
      `| ${link(entry)} | ${entry.data.researched} | ${entry.data.status_checked} | \`${entry.data.status}\` |`,
    );
  }
  lines.push("");
  return lines.join("\n");
}

export function renderRouter(catalog, derived, queries, packMap = []) {
  const lines = [GENERATED("Catalog router")];
  lines.push(
    "The cheapest artefact in the catalog, and the one an agent loads first. It maps condition tokens to",
    "the entries whose own applicability lines name them, with the verdict, the reason and the provenance",
    "of the cached reading. The condition vocabulary is defined in",
    "[the applicability model](applicability-model.md).",
    "",
    "Every answer has four parts, because they are four different things: what to investigate, what these",
    "facts do not appear to reach, what only a competent person can settle, and which of this repository's",
    "own packs is worth reading beside them. Nothing here is a determination. A verdict says whether a",
    "source is worth investigating, never whether it applies.",
    "",
    "A source you decide to fetch enters the model as evidence, not as commandment. The rules for that are",
    "in [the fetch policy](fetch-policy.md).",
    "",
    "## Worked queries",
    "",
    "The question to token mapping is authored in [queries.md](queries.md), the pack mapping in",
    "[pack-map.md](pack-map.md); the answers are derived by the same router",
    "`node tools/catalog-route.mjs` uses.",
    "",
  );
  for (const query of queries) {
    const result = route(catalog, query.tokens, { packMap });
    lines.push(`### ${query.question}`, "");
    if (query.description !== "" && query.description !== undefined) {
      lines.push(`> ${query.description}`, "");
    }
    lines.push(`Tokens: ${query.tokens.map((token) => `\`${token}\``).join(", ")}`, "");
    if (query.note !== "") lines.push(`Assumed in the mapping: ${query.note}`, "");
    if (
      result.candidates.length === 0 &&
      result.specialist.length === 0 &&
      result.notApplicable.length === 0
    ) {
      lines.push("No entry names these conditions. That is a gap in the catalog, not an answer.", "");
      continue;
    }

    if (result.candidates.length > 0) {
      lines.push("**Investigate**", "", "| source | verdict | why | cached |", "| --- | --- | --- | --- |");
      for (const candidate of result.candidates) {
        const best = candidate.matched
          .slice()
          .sort((a, b) => VERDICT_WEIGHT[b.verdict] - VERDICT_WEIGHT[a.verdict])[0];
        const why =
          candidate.addedFor === undefined
            ? best.reason
            : `${best.reason} (in the set because nothing better spoke to \`${candidate.addedFor}\`)`;
        lines.push(`| ${link(candidate.entry)} | ${best.verdict} | ${why} | ${cached(candidate.entry)} |`);
      }
      lines.push("");
      if (result.suppressed > 0) {
        lines.push(`${result.suppressed} further candidate(s) matched and are not listed.`, "");
      }
      if (result.uncovered.length > 0) {
        lines.push(
          `No entry speaks to ${result.uncovered.map((token) => `\`${token}\``).join(", ")}. ` +
            "That is a gap in the catalog, not a finding about the reader.",
          "",
        );
      }
    }

    if (result.notApplicable.length > 0) {
      lines.push(
        "**Probably not reached by these facts**",
        "",
        "| source | why not | what would reverse it |",
        "| --- | --- | --- |",
      );
      for (const item of result.notApplicable.slice(0, 4)) {
        const [why, reverse] = splitReversal(item.line.reason);
        lines.push(`| ${link(item.entry)} | ${why} | ${reverse} |`);
      }
      lines.push("");
    }

    if (result.specialist.length > 0) {
      lines.push("**Needs specialist determination**", "", "| source | the question that is not ours |", "| --- | --- |");
      for (const item of result.specialist.slice(0, 5)) {
        lines.push(`| ${link(item.entry)} | ${item.line.reason} |`);
      }
      lines.push("");
    }

    if (result.packs.length > 0) {
      lines.push("**Packs worth reading beside these sources**", "", "| pack | why | reached by |", "| --- | --- | --- |");
      for (const pack of result.packs.slice(0, 6)) {
        const via = [
          pack.viaMap.length > 0 ? `the pack map on ${pack.viaMap.join(", ")}` : "",
          pack.viaSources.length > 0 ? `citing ${pack.viaSources.join(", ")}` : "",
        ]
          .filter(Boolean)
          .join("; ");
        lines.push(
          `| [${pack.pack}](../docs/packs/${pack.pack}.md) | ${pack.speaksTo === "" ? "cites a source in the candidate set" : pack.speaksTo} | ${via} |`,
        );
      }
      lines.push("");
    }

    if (result.specialistQuestion !== "") {
      lines.push(`Ask a person: ${result.specialistQuestion}`, "");
    }
  }

  lines.push(
    "## Where the tokens are",
    "",
    "The index from condition tokens and topics to entries is in [CONDITIONS.md](CONDITIONS.md), which is",
    "generated from the same entries. It is separate because this page is a demonstration and that one is a",
    "lookup table, and an agent that wanted the second should not have had to load the first.",
    "",
  );
  return lines.join("\n");
}

export function renderConditions(catalog, derived) {
  const lines = [GENERATED("Condition and topic index")];
  lines.push(
    "Derived from the entries. Which entries name which condition, with the verdict each attaches to it,",
    "and which entries declare which topic. The condition vocabulary and what each token means are in",
    "[the applicability model](applicability-model.md); the answers are in [ROUTER.md](ROUTER.md).",
    "",
    "A token defined in the applicability model but named by no entry does not appear here. That is how a",
    "gap in the catalog's coverage shows itself: `node tools/catalog-route.mjs --list` prints those tokens.",
    "",
    "## Every condition token in use",
    "",
    "| condition | entries that name it |",
    "| --- | --- |",
  );
  for (const token of [...derived.conditionIndex.keys()].sort()) {
    const list = derived.conditionIndex.get(token);
    const rendered = list
      .slice()
      .sort((a, b) => a.entry.id.localeCompare(b.entry.id))
      .map((hit) => `${link(hit.entry)} (${hit.verdict})`)
      .join(", ");
    lines.push(`| \`${token}\` | ${rendered} |`);
  }

  lines.push("", "## Topics", "", "| topic | entries |", "| --- | --- |");
  for (const topic of [...derived.topicIndex.keys()].sort()) {
    const list = derived.topicIndex
      .get(topic)
      .slice()
      .sort((a, b) => a.id.localeCompare(b.id))
      .map((entry) => link(entry))
      .join(", ");
    lines.push(`| \`${topic}\` | ${list} |`);
  }
  lines.push("");
  return lines.join("\n");
}

export function renderQuestions(catalog, derived, queries = [], packMap = []) {
  const lines = [GENERATED("Question caches")];
  lines.push(
    "Three caches, derived from the entries. What we could ask a project, arranged by the situation that",
    "would raise the question and by the source that raised it, and what nobody here can answer, sorted",
    "by the kind of person who can.",
    "",
    "An assurance question is a question, never a requirement. A specialist question is a routing",
    "instruction, never a legal opinion.",
    "",
  );

  if (queries.length > 0) {
    lines.push(
      "## Questions by situation",
      "",
      "For each worked project description in [queries.md](queries.md), the questions carried by the three",
      "sources the router puts first. This is the retrieval path an engineer actually wants: a situation in,",
      "a short list of answerable questions out, each traceable to the source that raised it.",
      "",
    );
    for (const query of queries) {
      const result = route(catalog, query.tokens, { packMap });
      const asked = [];
      for (const candidate of result.candidates.slice(0, 3)) {
        const questions = items(
          candidate.entry.sections.get("## Assurance questions"),
          "ASSURANCE QUESTION",
        ).slice(0, 2);
        for (const question of questions) asked.push({ entry: candidate.entry, question });
      }
      if (asked.length === 0) continue;
      lines.push(`### ${query.question}`, "");
      for (const item of asked) lines.push(`- ${item.question} (${link(item.entry)})`);
      lines.push("");
    }
  }

  lines.push("## Assurance questions, by entry", "");
  for (const entry of [...catalog.entries].sort((a, b) => a.id.localeCompare(b.id))) {
    const questions = items(entry.sections.get("## Assurance questions"), "ASSURANCE QUESTION");
    if (questions.length === 0) continue;
    lines.push(`### ${entry.data.title}`, "", `Source: ${link(entry)}`, "");
    for (const question of questions) lines.push(`- ${question}`);
    lines.push("");
  }

  lines.push("## Specialist routing", "", "| specialist named | entries |", "| --- | --- |");
  for (const role of [...derived.specialists.keys()].sort()) {
    const list = derived.specialists
      .get(role)
      .slice()
      .sort((a, b) => a.id.localeCompare(b.id))
      .map((entry) => link(entry))
      .join(", ");
    lines.push(`| ${role} | ${list} |`);
  }
  lines.push("");
  return lines.join("\n");
}
