/**
 * Generate the welcome page, articles and browsable corpus into site/.
 * The rules below apply to corpus and catalog pages.
 *
 * Adapted from Situation Room's Atlas share pack, and it keeps the three
 * rules that made that pack trustworthy:
 *
 *   - self-contained: one inlined stylesheet, no CDN, no fonts, no script
 *     that computes meaning; the pack has to be readable from a zip;
 *   - low fidelity on purpose: nothing here should look finished, because a
 *     polished surface invites people to accept its judgements instead of
 *     arguing with them; every distinction is carried by a heading, a label
 *     or a sentence, never by colour alone;
 *   - derived and authored are visibly different: the panel computed from
 *     frontmatter says so, and the prose says it was deliberately asserted.
 *
 * "Authored" means deliberately asserted, not mechanically derived. It does
 * not mean written by a human: this repository is AI-generated and
 * human-directed, and says so on every page.
 *
 *   node tools/build-site.mjs
 */

import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { CLASSIFICATIONS, derive, loadCorpus } from "./corpus.mjs";
import { catalogPages } from "./catalog-site.mjs";
import { articles } from "../articles/index.mjs";
import { welcomePage } from "./welcome.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "site");

const corpus = loadCorpus(ROOT);
if (corpus.problems.length > 0) {
  console.error("corpus has problems; run `npm run corpus` first");
  for (const problem of corpus.problems) console.error(`  - ${problem}`);
  process.exit(1);
}
const derived = derive(corpus);

function build() {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(path.join(OUT, "precedents"), { recursive: true });
  mkdirSync(path.join(OUT, "catalog"), { recursive: true });

  const pages = new Map();
  pages.set("overview.html", overviewPage());
  pages.set("scenarios.html", scenariosPage());
  pages.set("vocabulary.html", markdownPage("Vocabulary", "corpus/vocabulary.md", "Vocabulary"));
  pages.set("negative-space.html", markdownPage("Deliberate negative space", "corpus/negative-space.md", "Negative space"));
  pages.set("open-questions.html", markdownPage("Open questions", "corpus/open-questions.md", "Open questions"));
  for (const precedent of corpus.precedents) {
    pages.set(`precedents/${precedent.id}.html`, precedentPage(precedent));
  }

  // The catalog is a separate body of knowledge rendered into the same site.
  // Nothing in it is a witness, and the corpus pages never link to it as
  // evidence; the navigation is the only place the two meet.
  const catalog = catalogPages(ROOT, { page, markdown, escape, derivedPanel });
  if (catalog.problems.length > 0) {
    console.error("catalog has problems; run `npm run catalog` first");
    for (const problem of catalog.problems) console.error(`  - ${problem}`);
    process.exit(1);
  }
  for (const [file, html] of catalog.pages) pages.set(file, html);
  mkdirSync(path.join(OUT, "images"), { recursive: true });
  const notes = articles.map(({ href, label, title, introduction, illustration, render }) => {
    const slug = /^articles\/([a-z0-9-]+)\/index\.html$/.exec(href)?.[1];
    if (!slug || pages.has(href) || !label || !title || !introduction ||
        !illustration?.alt || !Number.isInteger(illustration.width) || illustration.width < 1 ||
        !Number.isInteger(illustration.height) || illustration.height < 1 || !/^[a-z0-9-]+\.(png|webp|jpg|svg)$/.test(illustration.file)) {
      throw new Error("Invalid or duplicate article listing: " + href);
    }
    const dir = path.dirname(href);
    mkdirSync(path.join(OUT, dir), { recursive: true });
    pages.set(href, render());
    const src = "images/" + slug + path.extname(illustration.file);
    copyFileSync(path.join(ROOT, dir, "src/figures", illustration.file), path.join(OUT, src));
    return { href, label, title, introduction, illustration: { ...illustration, src } };
  });
  pages.set("index.html", welcomePage(notes, escape));

  for (const [file, html] of pages) {
    writeFileSync(path.join(OUT, file), html, "utf8");
  }
  console.log(`site: wrote ${pages.size} pages to site/`);
}

// -- pages --------------------------------------------------------------------

function overviewPage() {
  const rows = [...corpus.precedents]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((precedent) => {
      const facts = derived.perPrecedent.get(precedent.id);
      return `<tr>
        <td><a href="precedents/${precedent.id}.html">${escape(precedent.title)}</a></td>
        <td>${escape(precedent.shape)}</td>
        <td><code>${escape(precedent.classification)}</code></td>
        <td>${escape(precedent.confidence)}</td>
        <td>${facts.witnessCount}${facts.singleWitness ? ' <span class="badge warn">single witness</span>' : ""}</td>
        <td>${facts.corporaCount}${facts.singleCorpus ? ' <span class="badge dim">one corpus</span>' : ""}</td>
        <td>${facts.familyCount}${facts.singleFamily ? ' <span class="badge dim">one family</span>' : ""}</td>
        <td>${facts.designedCount} of ${facts.witnessCount}</td>
        <td>${Math.round(facts.concentration * 100)}% ${escape(facts.dominantCorpus ?? "")}</td>
      </tr>`;
    })
    .join("");

  const classificationRows = CLASSIFICATIONS.map(
    (classification) =>
      `<tr><td><code>${classification}</code></td><td>${derived.byClassification[classification] ?? 0}</td></tr>`,
  ).join("");

  const familyRows = derived.familyLoad
    .map(
      (entry) =>
        `<tr><td><code>${escape(entry.family)}</code></td><td>${entry.members.map((member) => `<code>${escape(member)}</code>`).join(", ")}</td><td>${entry.citations}</td><td>${Math.round(entry.share * 100)}%</td><td>${entry.designed ? "yes" : "no"}</td></tr>`,
    )
    .join("");

  const body = `
${derivedPanel(`
  <h2>Derived from frontmatter</h2>
  <p class="hint">Computed by <code>tools/corpus.mjs</code>. Not a count of what the executable labs do; that cross-check is a recorded next step.</p>
  <div class="two">
    <div>
      <h5>By classification</h5>
      <table>${classificationRows}</table>
    </div>
    <div>
      <h5>Evidence</h5>
      <table>
        <tr><td>precedents</td><td>${corpus.precedents.length}</td></tr>
        <tr><td>source corpora</td><td>${corpus.sources.size}</td></tr>
        <tr><td>single-witness precedents</td><td>${derived.singleWitness.length}</td></tr>
        <tr><td>single-family precedents</td><td>${derived.singleFamily.length}</td></tr>
        <tr><td>single-corpus precedents</td><td>${derived.singleCorpus.length}</td></tr>
        <tr><td>unresolved classifications</td><td>${derived.unclear.length}</td></tr>
        <tr><td>scenarios witnessing nothing</td><td>${derived.unwitnessedScenarios.length}</td></tr>
        <tr><td>witness citations</td><td>${derived.totalCitations}</td></tr>
        <tr><td>citations of designed scenarios</td><td>${derived.designedCitations} (${Math.round(derived.designedShare * 100)}%)</td></tr>
      </table>
    </div>
  </div>
  <h5>Witness families</h5>
  <p class="hint">Scenarios are not independent evidence. A family is the set of scenarios one world builder produces; a designed scenario was authored to exercise the kernel.</p>
  <table>
    <tr><th>Family</th><th>Scenarios</th><th>Citations</th><th>Share</th><th>Designed</th></tr>
    ${familyRows}
  </table>
`)}

<div class="paper">
  <h2>Precedents</h2>
  <p class="hint">A precedent records a semantic shape, the scenarios that witness it, what it makes observable, what must never become true, and how thin its evidence is. Situation Room is evidence, not a template. Read a precedent's known limitations before applying it: that is where the counterexamples and the shared assumptions are.</p>
  <table>
    <tr><th>Precedent</th><th>Shape</th><th>Classification</th><th>Confidence</th><th>Witnesses</th><th>Corpora</th><th>Families</th><th>Designed</th><th>Concentration</th></tr>
    ${rows}
  </table>
</div>`;

  return page({
    title: "semantic-core corpus",
    heading: "Have we seen a semantic problem with this shape before?",
    kicker: "semantic-core · precedent corpus · generated",
    standfirst:
      "Reusable semantic shapes extracted from Open Situation Room and ledger-lab, with the scenarios that witness them and the evidence they still lack.",
    active: "Overview",
    body,
  });
}

function scenariosPage() {
  const sections = [...corpus.sources.values()]
    .map((source) => {
      const rows = source.scenarios
        .map((scenario) => {
          const key = `${source.id}/${scenario}`;
          const precedents = derived.scenarioLoad.get(key) ?? [];
          return `<tr>
            <td><code>${escape(scenario)}</code></td>
            <td><code>${escape(source.familyOf.get(scenario) ?? scenario)}</code></td>
            <td>${source.designed.has(scenario) ? "yes" : "no"}</td>
            <td>${precedents.length}</td>
            <td>${precedents.map((id) => `<a class="chip" href="precedents/${id}.html">${escape(id)}</a>`).join(" ") || '<span class="hint">witnesses no precedent</span>'}</td>
          </tr>`;
        })
        .join("");
      return `<div class="paper">
        <h2>${escape(source.title)}</h2>
        <p class="hint">${escape(source.location)}</p>
        ${markdown(source.body)}
        ${derivedPanel(`<h5>Derived: family, origin and the precedents each scenario witnesses</h5>
        <table><tr><th>Scenario</th><th>Family</th><th>Designed</th><th>Count</th><th>Precedents</th></tr>${rows}</table>`)}
      </div>`;
    })
    .join("");

  return page({
    title: "semantic-core corpus · scenarios",
    heading: "The executable scenarios behind the precedents",
    kicker: "semantic-core · source corpora",
    standfirst:
      "Scenarios are part of the model. These run in their source repositories; this site records what each one witnesses.",
    active: "Scenarios",
    body: sections,
  });
}

function precedentPage(precedent) {
  const facts = derived.perPrecedent.get(precedent.id);
  const witnessRows = precedent.witnesses
    .map((witness) => `<li><code>${escape(witness)}</code></li>`)
    .join("");
  const related = precedent.related
    .map((id) => `<a class="chip" href="${id}.html">${escape(id)}</a>`)
    .join(" ");

  const body = `
${derivedPanel(`
  <h2>Derived from frontmatter</h2>
  <table>
    <tr><th>Shape</th><td>${escape(precedent.shape)}</td></tr>
    <tr><th>Classification</th><td><code>${escape(precedent.classification)}</code></td></tr>
    <tr><th>Confidence</th><td>${escape(precedent.confidence)}</td></tr>
    <tr><th>Witnesses</th><td>${facts.witnessCount}${facts.singleWitness ? ' <span class="badge warn">single witness</span>' : ""}</td></tr>
    <tr><th>Unrelated corpora</th><td>${facts.corporaCount}${facts.singleCorpus ? ' <span class="badge dim">one corpus</span>' : ""}</td></tr>
    <tr><th>Witness families</th><td>${facts.familyCount}${facts.singleFamily ? ' <span class="badge dim">one family</span>' : ""}: ${facts.families.map((family) => `<code>${escape(family)}</code>`).join(", ")}</td></tr>
    <tr><th>Designed witnesses</th><td>${facts.designedCount} of ${facts.witnessCount} cite a scenario authored to exercise the kernel</td></tr>
    <tr><th>Concentration</th><td>${Math.round(facts.concentration * 100)}% of witnesses come from <code>${escape(facts.dominantCorpus ?? "")}</code>; ${Math.round(facts.familyConcentration * 100)}% from the family <code>${escape(facts.dominantFamily ?? "")}</code></td></tr>
  </table>
  <h5>Witnessing scenarios</h5>
  <ul>${witnessRows}</ul>
  ${related === "" ? "" : `<h5>Related precedents</h5><p>${related}</p>`}
`, 1)}

<div class="paper">
  <p class="caveat">Authored: deliberately asserted, AI-generated and human-directed. Where this prose and an executable scenario disagree, the scenario wins and the disagreement is a finding.</p>
  ${markdown(precedent.body)}
</div>`;

  return page({
    title: `semantic-core corpus · ${precedent.title}`,
    heading: precedent.title,
    kicker: `precedent · ${precedent.classification} · ${precedent.confidence} confidence`,
    standfirst: "",
    active: "Overview",
    body,
    depth: 1,
  });
}

function markdownPage(title, file, active) {
  const text = readFileSync(path.join(ROOT, file), "utf8");
  return page({
    title: `semantic-core corpus · ${title}`,
    heading: title,
    kicker: `semantic-core · ${file}`,
    standfirst: "Authored: deliberately asserted, AI-generated and human-directed.",
    active,
    body: `<div class="paper">${markdown(stripFrontmatter(text).replace(/^# .*\n/, ""))}</div>`,
  });
}

// -- shell --------------------------------------------------------------------

const NAV = [
  { href: "index.html", label: "Home" },
  { href: "overview.html", label: "Overview" },
  { href: "scenarios.html", label: "Scenarios" },
  { href: "vocabulary.html", label: "Vocabulary" },
  { href: "negative-space.html", label: "Negative space" },
  { href: "open-questions.html", label: "Open questions" },
  { href: "catalog/index.html", label: "Catalog" },
  { href: "catalog/router.html", label: "Router" },
  { href: "catalog/collisions.html", label: "Collisions" },
  ...articles,
];

function page(input) {
  const up = "../".repeat(input.depth ?? 0);
  return [
    `<!doctype html>`,
    `<html lang="en">`,
    `<meta charset="utf-8">`,
    `<meta name="viewport" content="width=device-width, initial-scale=1">`,
    `<title>${escape(input.title)}</title>`,
    `<style>${CSS}</style>`,
    `<header>`,
    `  <div class="kicker">${escape(input.kicker)}</div>`,
    `  <h1>${escape(input.heading)}</h1>`,
    input.standfirst === "" ? "" : `  <p class="sub">${escape(input.standfirst)}</p>`,
    `</header>`,
    `<nav class="packnav" aria-label="Site">${NAV.map(
      (entry) =>
        `<a class="tab${entry.label === input.active ? " on" : ""}" href="${up}${entry.href}">${escape(entry.label)}</a>`,
    ).join("")}</nav>`,
    `<main>${input.body}</main>`,
    `<footer>Generated by <code>tools/build-site.mjs</code> from <code>corpus/</code>. Derived panels are computed from frontmatter; authored sections are deliberately asserted. AI-generated, human-directed. Where this site and the executable corpus disagree, the executable corpus wins.</footer>`,
  ].join("\n");
}

function derivedPanel(inner, depth = 0) {
  void depth;
  return `<div class="paper derived">${inner}<p class="hint">Derived, not authored. Regenerate rather than edit.</p></div>`;
}

// -- minimal markdown -----------------------------------------------------------

function stripFrontmatter(text) {
  const normalised = text.replace(/\r\n/g, "\n");
  if (!normalised.startsWith("---\n")) return normalised;
  const end = normalised.indexOf("\n---\n", 4);
  return end === -1 ? normalised : normalised.slice(end + 5);
}

function inline(text) {
  return escape(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => `<a href="${href.replace(/\.md$/, ".html")}">${label}</a>`);
}

function markdown(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let paragraph = [];
  let list = null;
  let table = null;
  let code = null;

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      out.push(`<p>${inline(paragraph.join(" "))}</p>`);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list !== null) {
      out.push(`<${list.tag}>${list.items.map((item) => `<li>${inline(item)}</li>`).join("")}</${list.tag}>`);
      list = null;
    }
  };
  const flushTable = () => {
    if (table !== null) {
      const [head, ...rows] = table;
      out.push(
        `<table><tr>${head.map((cell) => `<th>${inline(cell)}</th>`).join("")}</tr>${rows
          .map((row) => `<tr>${row.map((cell) => `<td>${inline(cell)}</td>`).join("")}</tr>`)
          .join("")}</table>`,
      );
      table = null;
    }
  };

  for (const line of lines) {
    if (code !== null) {
      if (line.startsWith("```")) {
        out.push(`<pre>${escape(code.join("\n"))}</pre>`);
        code = null;
      } else code.push(line);
      continue;
    }
    if (line.startsWith("```")) {
      flushParagraph(); flushList(); flushTable();
      code = [];
      continue;
    }
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading !== null) {
      flushParagraph(); flushList(); flushTable();
      const level = Math.min(heading[1].length + 1, 6);
      out.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      continue;
    }
    if (/^\|/.test(line)) {
      flushParagraph(); flushList();
      if (/^\|\s*-{3,}/.test(line)) continue;
      const cells = line.replace(/^\|/, "").replace(/\|\s*$/, "").split("|").map((cell) => cell.trim());
      if (table === null) table = [];
      table.push(cells);
      continue;
    }
    flushTable();
    const bullet = /^\s*[-*]\s+(.*)$/.exec(line);
    const numbered = /^\s*\d+\.\s+(.*)$/.exec(line);
    if (bullet !== null || numbered !== null) {
      flushParagraph();
      const tag = bullet !== null ? "ul" : "ol";
      if (list === null || list.tag !== tag) { flushList(); list = { tag, items: [] }; }
      list.items.push((bullet ?? numbered)[1]);
      continue;
    }
    if (line.startsWith(">")) {
      flushParagraph(); flushList();
      out.push(`<blockquote>${inline(line.replace(/^>\s?/, ""))}</blockquote>`);
      continue;
    }
    if (line.trim() === "") {
      flushParagraph(); flushList();
      continue;
    }
    if (list !== null && /^\s{2,}/.test(line)) {
      list.items[list.items.length - 1] += ` ${line.trim()}`;
      continue;
    }
    flushList();
    paragraph.push(line.trim());
  }
  flushParagraph(); flushList(); flushTable();
  if (code !== null) out.push(`<pre>${escape(code.join("\n"))}</pre>`);
  return out.join("\n");
}

function escape(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const CSS = `
:root{--ink:#1a1a1a;--dim:#6b6b6b;--line:#1a1a1a;--paper:#fdfcf7;--bg:#f2efe6;--warn:#8a5a00}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:Georgia,"Times New Roman",serif;font-size:15px;line-height:1.55}
header{padding:22px 20px 6px;max-width:1100px;margin:0 auto}
footer{max-width:1100px;margin:0 auto;padding:20px;color:var(--dim);font-size:12px;border-top:1px dashed #0004}
h1{font-size:26px;margin:4px 0}
h2{font-size:19px;margin:0 0 8px}
h3{font-size:16px;margin:14px 0 6px}
h4{font-size:14px;margin:12px 0 4px}
h5{font-size:11px;margin:10px 0 2px;text-transform:uppercase;letter-spacing:.06em;color:var(--dim)}
a{color:inherit}
.kicker{font-size:11px;color:var(--dim);text-transform:uppercase;letter-spacing:.12em}
.sub{color:var(--dim);max-width:80ch}
code{font-family:ui-monospace,Consolas,monospace;font-size:12px;background:#0000000d;padding:1px 4px;border-radius:3px}
pre{font-family:ui-monospace,Consolas,monospace;font-size:12px;white-space:pre-wrap;background:#0000000a;padding:10px;border:1px solid #0002;border-radius:6px;overflow-x:auto}
main{max-width:1100px;margin:0 auto;padding:0 20px 40px}
.packnav{max-width:1100px;margin:8px auto 0;padding:0 20px;display:flex;flex-wrap:wrap;gap:6px}
.tab{font:inherit;font-size:13px;background:var(--paper);border:2px solid var(--line);border-radius:14px 14px 4px 14px;padding:5px 13px;text-decoration:none;display:inline-block}
.tab.on{background:var(--ink);color:var(--paper)}
.paper{overflow-x:auto;background:var(--paper);border:2px solid var(--line);border-radius:12px 22px 12px 22px;padding:16px 18px;margin:14px 0;box-shadow:2px 3px 0 #0001}
.paper.derived{border-style:dashed;box-shadow:none;background:#faf7ee}
.hint{color:var(--dim);font-size:12px;margin:2px 0}
.caveat{border:2px dashed var(--warn);color:var(--warn);border-radius:10px;padding:7px 11px;font-size:12px;margin:10px 0}
table{border-collapse:collapse;width:100%;font-size:13px;margin:6px 0}
th,td{border:1px solid #0003;padding:6px 8px;text-align:left;vertical-align:top}
th{background:#0000000d}
.badge{font-size:10px;border:1px solid var(--line);border-radius:8px;padding:1px 6px;margin-left:6px;white-space:nowrap}
.badge.dim{color:var(--dim);border-color:var(--dim)}
.badge.warn{color:var(--warn);border-color:var(--warn)}
.chip{display:inline-block;border:1px solid var(--line);border-radius:10px;padding:1px 8px;margin:2px 4px 2px 0;font-size:12px;text-decoration:none}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:700px){.two{grid-template-columns:1fr}}
blockquote{border-left:3px solid var(--line);margin:8px 0;padding:2px 12px;color:var(--dim)}
`;

build();
