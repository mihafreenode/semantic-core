/**
 * The human perspective on the standards catalog.
 *
 * Rendered by `tools/build-site.mjs`, which passes in its own shell, its
 * markdown renderer and its escape function so that the catalog pages are
 * the same artefact as the corpus pages rather than a second site.
 *
 * A source page answers seven questions in this order, because that is the
 * order a person actually asks them:
 *
 *   What is this? When might I care? Which pack uses it, and why that source?
 *   What questions does it raise? What evidence might I need? Who should
 *   answer the difficult questions? Which exact source and version did this
 *   come from?
 *
 * The site rules are unchanged: self-contained, low fidelity on purpose,
 * every distinction carried by a label or a sentence rather than by colour,
 * derived visibly separate from authored, and never a source of truth. One
 * rule is added, specific to this material: the page must never let our
 * reading of a source look like the source. The derived panel is facts; the
 * sections marked as our reading say so in their own heading.
 */

import { readFileSync } from "node:fs";
import path from "node:path";

import { derive, loadCatalog, parsePackMap, parseQueries, route } from "./catalog.mjs";

const SECTION_LABEL = {
  "## Source fact": "What is this? Facts established from the source",
  "## Source summary": "What is this? Our summary of what it addresses",
  "## Applicability hints": "When might I care? Our reading of the conditions",
  "## What it asks about": "What does it ask about, and what evidence would it expect?",
  "## Semantic reading": "Our reading for a semantic model. Ours, not the source's",
  "## Assurance questions": "What questions does it raise for a project?",
  "## Specialist questions": "Who should answer the difficult questions?",
  "## Terminology": "How this source uses contested words",
  "## Pack relationships": "Which pack uses it, and why this source",
  "## Provenance": "Which exact source and version did this come from?",
  "## Known gaps": "What we could not establish",
};

const ORDER = [
  "## Source fact",
  "## Source summary",
  "## Applicability hints",
  "## Pack relationships",
  "## What it asks about",
  "## Semantic reading",
  "## Assurance questions",
  "## Specialist questions",
  "## Terminology",
  "## Provenance",
  "## Known gaps",
];

export function catalogPages(root, helpers) {
  const catalog = loadCatalog(root);
  if (catalog.problems.length > 0) {
    return { pages: new Map(), problems: catalog.problems, catalog, derived: null };
  }
  const derived = derive(catalog);
  const queries = parseQueries(root);
  const packMap = parsePackMap(root);
  const pages = new Map();

  pages.set("catalog/index.html", overviewPage(catalog, derived, helpers));
  pages.set("catalog/router.html", routerPage(catalog, derived, queries, packMap, helpers));
  pages.set(
    "catalog/collisions.html",
    collisionsPage(readFileSync(path.join(root, "catalog", "collisions.md"), "utf8"), helpers),
  );
  for (const entry of catalog.entries) {
    pages.set(`catalog/${entry.id}.html`, sourcePage(entry, catalog, derived, helpers));
  }
  return { pages, problems: [], catalog, derived };
}

function overviewPage(catalog, derived, { page, escape, derivedPanel }) {
  const rows = [...catalog.entries]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((entry) => {
      const packs =
        entry.packs.length === 0
          ? '<span class="badge dim">no pack cites it</span>'
          : entry.packs.map((pack) => escape(pack.pack)).join(", ");
      const unread = ["paywalled", "restricted"].includes(entry.data.text_availability)
        ? ' <span class="badge warn">text not public</span>'
        : "";
      const ambiguous =
        entry.data.type_confidence === "ambiguous" ? ' <span class="badge warn">type ambiguous</span>' : "";
      return `<tr>
        <td><a href="${entry.id}.html">${escape(entry.data.identifier)}</a><br><span class="hint">${escape(entry.data.title)}</span></td>
        <td><code>${escape(entry.data.type)}</code>${ambiguous}</td>
        <td><code>${escape(entry.data.status)}</code></td>
        <td>${escape(entry.data.jurisdiction.join(", "))}</td>
        <td><code>${escape(entry.data.research_depth)}</code>${unread}</td>
        <td>${packs}</td>
        <td>${escape(entry.data.researched)}</td>
      </tr>`;
    })
    .join("");

  const typeRows = [...derived.byType.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([type, list]) => `<tr><td><code>${escape(type)}</code></td><td>${list.length}</td></tr>`)
    .join("");

  const statusRows = [...derived.byStatus.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([status, list]) => `<tr><td><code>${escape(status)}</code></td><td>${list.length}</td></tr>`)
    .join("");

  const lineageRows = derived.multiEditionLineages
    .slice()
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(
      ([lineage, list]) =>
        `<tr><td><code>${escape(lineage)}</code></td><td>${list
          .map((entry) => `<a href="${entry.id}.html">${escape(entry.data.identifier)}</a> (${escape(entry.data.status)})`)
          .join(", ")}</td></tr>`,
    )
    .join("");

  const body = `
${derivedPanel(`
  <h2>Derived from the entries</h2>
  <p class="hint">Computed by <code>tools/catalog.mjs</code>. Counts of what the catalog holds, not of what exists in the world.</p>
  <div class="two">
    <div>
      <h5>By type</h5>
      <table>${typeRows}</table>
      <h5>By status</h5>
      <table>${statusRows}</table>
    </div>
    <div>
      <h5>Holdings</h5>
      <table>
        <tr><td>entries</td><td>${catalog.entries.length}</td></tr>
        <tr><td>lineages</td><td>${derived.lineages.size}</td></tr>
        <tr><td>lineages with more than one edition held</td><td>${derived.multiEditionLineages.length}</td></tr>
        <tr><td>entries no pack cites</td><td>${derived.unusedByPacks.length}</td></tr>
        <tr><td>entries whose normative text we could not read</td><td>${derived.unread.length}</td></tr>
        <tr><td>entries not current</td><td>${derived.notCurrent.length}</td></tr>
        <tr><td>entries with an ambiguous type</td><td>${derived.ambiguousType.length}</td></tr>
        <tr><td>condition tokens in use</td><td>${derived.conditionIndex.size}</td></tr>
      </table>
    </div>
  </div>
  ${lineageRows === "" ? "" : `<h5>Lineages holding more than one edition</h5><table><tr><th>Lineage</th><th>Editions held</th></tr>${lineageRows}</table>`}
`)}

<div class="paper">
  <h2>What might apply to this system, and why should I care?</h2>
  <p class="hint">The catalog caches what other people's institutions publish. It is not a corpus of precedents and not an opinionated pack: a standard saying a thing is evidence that an institution says it, and evidence of nothing else. Nothing here is a determination that a source applies to anybody. Start at the <a href="router.html">router</a>.</p>
  <div class="caveat">Every page separates what a source says from what we make of it. The derived panel is facts about the source. Sections headed as our reading are ours, and an assurance question is a question, never a requirement.</div>
</div>

<div class="paper">
  <h2>Every entry</h2>
  <table>
    <tr><th>Source</th><th>Type</th><th>Status</th><th>Jurisdiction</th><th>Depth</th><th>Cited by</th><th>Researched</th></tr>
    ${rows}
  </table>
</div>`;

  return page({
    title: "semantic-core standards catalog",
    heading: "What might apply here, and who should answer the hard part?",
    kicker: "semantic-core · standards catalog · generated",
    standfirst:
      "Versioned, provenance-bearing notes on standards, regulations, frameworks and literature that the opinionated packs lean on, and on the European instruments a project here is most likely to meet.",
    active: "Catalog",
    depth: 1,
    body,
  });
}

function routerPage(catalog, derived, queries, packMap, { page, escape, derivedPanel }) {
  const worked = queries
    .map((query) => {
      const result = route(catalog, query.tokens, { packMap });
      const investigate =
        result.candidates.length === 0
          ? ""
          : `<h4>Investigate</h4><table><tr><th>Source</th><th>Verdict</th><th>Because</th><th>Cached</th></tr>${result.candidates
              .map((candidate) => {
                const best = candidate.matched
                  .slice()
                  .sort((a, b) => weight(b.verdict) - weight(a.verdict))[0];
                const added =
                  candidate.addedFor === undefined
                    ? ""
                    : ` <span class="badge dim">in the set for ${escape(candidate.addedFor)}</span>`;
                const entry = candidate.entry;
                return `<tr>
                  <td><a href="${entry.id}.html">${escape(entry.data.identifier)}</a>${added}</td>
                  <td>${escape(best.verdict)}</td>
                  <td>${escape(best.reason)}</td>
                  <td class="hint">${escape(entry.data.edition)}; ${escape(entry.data.status)} checked ${escape(entry.data.status_checked)}; read ${escape(entry.data.researched)}, depth ${escape(entry.data.research_depth)}</td>
                </tr>`;
              })
              .join("")}</table>`;

      const notReached =
        result.notApplicable.length === 0
          ? ""
          : `<h4>Probably not reached by these facts</h4><table><tr><th>Source</th><th>Why not, and what would reverse it</th></tr>${result.notApplicable
              .slice(0, 4)
              .map(
                (item) =>
                  `<tr><td><a href="${item.entry.id}.html">${escape(item.entry.data.identifier)}</a></td><td>${escape(item.line.reason)}</td></tr>`,
              )
              .join("")}</table>`;

      const needsSpecialist =
        result.specialist.length === 0
          ? ""
          : `<h4>Needs specialist determination</h4><table><tr><th>Source</th><th>The question that is not ours</th></tr>${result.specialist
              .slice(0, 5)
              .map(
                (item) =>
                  `<tr><td><a href="${item.entry.id}.html">${escape(item.entry.data.identifier)}</a></td><td>${escape(item.line.reason)}</td></tr>`,
              )
              .join("")}</table>`;

      const packs =
        result.packs.length === 0
          ? ""
          : `<h4>Packs worth reading beside these sources</h4><table><tr><th>Pack</th><th>Why</th><th>Reached by</th></tr>${result.packs
              .slice(0, 6)
              .map((pack) => {
                const via = [
                  pack.viaMap.length > 0 ? `the pack map on ${pack.viaMap.join(", ")}` : "",
                  pack.viaSources.length > 0 ? `citing ${pack.viaSources.join(", ")}` : "",
                ]
                  .filter(Boolean)
                  .join("; ");
                return `<tr><td><code>${escape(pack.pack)}</code></td><td>${escape(pack.speaksTo === "" ? "cites a source in the candidate set" : pack.speaksTo)}</td><td class="hint">${escape(via)}</td></tr>`;
              })
              .join("")}</table>`;

      const suppressed =
        result.suppressed > 0
          ? `<p class="hint">${result.suppressed} further candidate(s) matched and are not listed.</p>`
          : "";
      const uncovered =
        result.uncovered.length === 0
          ? ""
          : `<p class="hint">No entry speaks to ${escape(result.uncovered.join(", "))}. That is a gap in the catalog, not a finding about the reader.</p>`;
      const ask =
        result.specialistQuestion === ""
          ? ""
          : `<div class="caveat">Ask a person: ${escape(result.specialistQuestion)}</div>`;
      const empty =
        result.candidates.length === 0 && result.specialist.length === 0 && result.notApplicable.length === 0
          ? `<p>No entry names these conditions. That is a gap in the catalog, not an answer.</p>`
          : "";

      return `<div class="paper">
        <h3>${escape(query.question)}</h3>
        ${query.description === "" || query.description === undefined ? "" : `<blockquote>${escape(query.description)}</blockquote>`}
        <p class="hint">Conditions: ${query.tokens.map((token) => `<code>${escape(token)}</code>`).join(" ")}</p>
        ${query.note === "" ? "" : `<p><strong>Assumed in the mapping:</strong> ${escape(query.note)}</p>`}
        ${empty}
        ${investigate}
        ${suppressed}
        ${uncovered}
        ${notReached}
        ${needsSpecialist}
        ${packs}
        ${ask}
      </div>`;
    })
    .join("");

  const tokenRows = [...derived.conditionIndex.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(
      ([token, hits]) =>
        `<tr><td><code>${escape(token)}</code></td><td>${hits
          .slice()
          .sort((a, b) => a.entry.id.localeCompare(b.entry.id))
          .map((hit) => `<a href="${hit.entry.id}.html">${escape(hit.entry.data.identifier)}</a> <span class="hint">${escape(hit.verdict)}</span>`)
          .join("<br>")}</td></tr>`,
    )
    .join("");

  const body = `
<div class="paper">
  <h2>A small candidate set, with reasons</h2>
  <p class="hint">The router maps conditions to sources whose own applicability lines name those conditions. A verdict says whether a source is worth investigating. It never says that a source applies, and no number of matching conditions turns one into the other. The question to token mapping is authored, and its assumptions are written down beside it.</p>
  <p class="hint">On the command line: <code>node tools/catalog-route.mjs eu-eea controller personal-data-processing</code></p>
</div>
<h2>Worked queries</h2>
${worked}
${derivedPanel(`
  <h2>Every condition token in use</h2>
  <p class="hint">Derived from the entries. A token defined in the applicability model but named by no entry does not appear here, which is how a gap shows up.</p>
  <table><tr><th>Condition</th><th>Entries that name it</th></tr>${tokenRows}</table>
`)}`;

  return page({
    title: "Catalog router",
    heading: "Which few sources are worth investigating here?",
    kicker: "semantic-core · standards catalog · router",
    standfirst:
      "Conditions in, a short candidate list out, each with the reason the source itself gives for its relevance, and a question for a person at the end.",
    active: "Catalog",
    depth: 1,
    body,
  });
}

function collisionsPage(text, { page, markdown }) {
  const body = `
<div class="paper">
  <h2>One word, several questions</h2>
  <p class="hint">Established disciplines use the same word for different questions. The catalog records the senses and picks no winner. A collision is information, not untidiness.</p>
</div>
<div class="paper">${markdown(text.replace(/^# .*\n/, "").replace(/\(sources\/([a-z0-9-]+)\.md\)/g, "($1.html)"))}</div>`;
  return page({
    title: "Terminology collisions",
    heading: "The same word, asked by different disciplines",
    kicker: "semantic-core · standards catalog · collisions",
    standfirst:
      "Authored. Each sense names the entry it came from; none of them is the repository's definition, and none of them wins.",
    active: "Catalog",
    depth: 1,
    body,
  });
}

/**
 * Rewrite the links an entry writes for the repository into links the site
 * can honour. Entry pages sit flat in `site/catalog/`, so a repository path
 * of `sources/x.md` is `x.html` here. The site has no pack pages, so a link
 * into `docs/packs/` becomes plain text rather than a dead link: a page that
 * offers a link it cannot honour is worse than one that names the file.
 */
function siteLinks(text) {
  return text
    .replaceAll("](../collisions.md)", "](collisions.html)")
    .replace(/\]\(sources\/([a-z0-9-]+)\.md\)/g, "]($1.html)")
    .replace(/\[([^\]]+)\]\((?:\.\.\/)+docs\/packs\/([a-z0-9-]+)\.md\)/g, "$1")
    .replace(/\[([^\]]+)\]\((?:\.\.\/)+(?:docs|corpus)\/[^)]+\)/g, "$1");
}

function weight(verdict) {
  return { "LIKELY RELEVANT": 3, "MAY APPLY": 2, "REQUIRES SPECIALIST DETERMINATION": 1, "DOES NOT APPEAR RELEVANT": 0 }[
    verdict
  ];
}

function sourcePage(entry, catalog, derived, { page, escape, markdown, derivedPanel }) {
  const siblings = catalog.entries.filter(
    (other) => other.data.lineage === entry.data.lineage && other.id !== entry.id,
  );

  const applicabilityRows = entry.applicability
    .map(
      (line) =>
        `<tr><td>${escape(line.verdict)}</td><td>${line.conditions
          .map((token) => `<code>${escape(token)}</code>`)
          .join(" ")}</td><td>${escape(line.reason)}</td></tr>`,
    )
    .join("");

  const obligationRows = entry.obligationBasis
    .map((basis) => `<tr><td><code>${escape(basis.token)}</code></td><td>${escape(basis.condition)}</td></tr>`)
    .join("");

  const versionRows = entry.versions
    .map(
      (version) =>
        `<tr><td>${escape(version.identifier)}</td><td><code>${escape(version.status)}</code></td><td>${escape(version.date)}</td><td>${escape(version.note)}</td></tr>`,
    )
    .join("");

  const packRows = entry.packs
    .map(
      (pack) =>
        `<tr><td>${escape(pack.pack)}</td><td>${escape(pack.why)}</td><td>${escape(pack.fetch)}</td></tr>`,
    )
    .join("");

  const sections = ORDER.filter((heading) => entry.sections.has(heading))
    .map((heading) => {
      const label = SECTION_LABEL[heading] ?? heading.replace(/^## /, "");
      const ours = [
        "## Applicability hints",
        "## Semantic reading",
        "## Assurance questions",
        "## Specialist questions",
        "## Pack relationships",
      ].includes(heading);
      const note = ours
        ? '<p class="hint">Authored: deliberately asserted by this repository, not stated by the source.</p>'
        : "";
      return `<div class="paper">
        <h5>${escape(heading.replace(/^## /, ""))}</h5>
        <h2>${escape(label)}</h2>
        ${note}
        ${markdown(siteLinks(entry.sections.get(heading)))}
      </div>`;
    })
    .join("");

  const body = `
${derivedPanel(`
  <h2>The source, at this version</h2>
  <p class="hint">Computed from the entry's frontmatter. Facts about the document, dated.</p>
  <div class="two">
    <div>
      <table>
        <tr><td>identifier</td><td><strong>${escape(entry.data.identifier)}</strong></td></tr>
        <tr><td>issuer</td><td>${escape(entry.data.issuer)}</td></tr>
        <tr><td>edition</td><td>${escape(entry.data.edition)}</td></tr>
        <tr><td>status</td><td><code>${escape(entry.data.status)}</code>, checked ${escape(entry.data.status_checked)}</td></tr>
        <tr><td>type</td><td><code>${escape(entry.data.type)}</code> (${escape(entry.data.type_confidence)})</td></tr>
        <tr><td>jurisdiction</td><td>${escape(entry.data.jurisdiction.join(", "))}</td></tr>
        <tr><td>full text</td><td><code>${escape(entry.data.text_availability)}</code></td></tr>
        <tr><td>our reading dated</td><td>${escape(entry.data.researched)}, depth <code>${escape(entry.data.research_depth)}</code></td></tr>
        <tr><td>at</td><td><a href="${escape(entry.data.url)}">${escape(entry.data.url)}</a></td></tr>
      </table>
    </div>
    <div>
      <h5>Force, and on whom</h5>
      <table><tr><th>Basis</th><th>When it holds</th></tr>${obligationRows}</table>
      ${versionRows === "" ? "" : `<h5>Editions and amendments</h5><table><tr><th>Identifier</th><th>Status</th><th>Date</th><th>Note</th></tr>${versionRows}</table>`}
      ${
        siblings.length === 0
          ? ""
          : `<h5>Other editions held</h5><p>${siblings
              .map((other) => `<a class="chip" href="${other.id}.html">${escape(other.data.identifier)} (${escape(other.data.status)})</a>`)
              .join("")}</p>`
      }
    </div>
  </div>
  <h5>When might I care?</h5>
  <p class="hint">Conditions and verdicts as the entry records them. A verdict is a reason to investigate, never a determination.</p>
  <table><tr><th>Verdict</th><th>Conditions</th><th>Because</th></tr>${applicabilityRows}</table>
  ${
    packRows === ""
      ? '<h5>Which pack uses it</h5><p class="hint">No pack cites this source. It is here because a project in this environment is likely to meet it.</p>'
      : `<h5>Which pack uses it</h5><table><tr><th>Pack</th><th>For what</th><th>What the pack claimed about retrieval</th></tr>${packRows}</table>`
  }
`)}

${sections}`;

  return page({
    title: `${entry.data.identifier} in the catalog`,
    heading: entry.data.title,
    kicker: `semantic-core · catalog · ${entry.data.type}`,
    standfirst: "",
    active: "Catalog",
    depth: 1,
    body,
  });
}
