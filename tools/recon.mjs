/**
 * Reconnaissance, as a command.
 *
 *   node tools/recon.mjs validate <model.json> [findings.json ...]
 *   node tools/recon.mjs investigate <analysis.json> <model.json> [findings.json ...]
 *   node tools/recon.mjs estimate <analysis.json> <model.json> [findings.json ...]
 *   node tools/recon.mjs stale <model.json> [findings.json ...] --system <role> --revision <rev> --changed <a,b,c>
 *   node tools/recon.mjs document <page.json> <model.json> [findings.json ...] [--request <analysis.json> ...] [--as markdown|html]
 *   node tools/recon.mjs wireframe <page.json> <model.json> [findings.json ...]
 *   node tools/recon.mjs portal <page.json> <model.json> [findings.json ...] [--request <analysis.json> ...] [--as html|markdown]
 *   node tools/recon.mjs check-draft <draft.md> <page.json> <model.json> [findings.json ...] [--review <review.md>] [--concordance]
 *   node tools/recon.mjs propose <proposal.json> <model.json> [findings.json ...] [--as markdown|html]
 *   node tools/recon.mjs check-artefacts <model.json> [findings.json ...] --in <file-or-directory> [--in ...]
 *   node tools/recon.mjs example [--write]
 *
 * Model files are `WorkingModelInput` JSON; several are merged in order, so
 * an initial reconstruction plus one or more investigation findings files
 * make one model. An analysis file carries `budget`, `delta` and optionally
 * `breakdown` (see docs/reconnaissance/example/change-analysis.json). A page
 * file carries `title`, `roots` and optionally inline `requests` (see
 * docs/reconnaissance/example/documentation.json).
 *
 * `investigate` renders the brief for a repository agent from the model as
 * given (usually before findings); `estimate` renders the estimator brief and
 * needs a `breakdown`; `document` renders the product documentation page for
 * the area the roots name, over the model alone, with each `--request`
 * analysis file's delta listed under requested changes, delivered as
 * Markdown by default or as one self-contained HTML page with `--as html`;
 * `wireframe` renders the same area's screens as one self-contained
 * low-fidelity HTML page, from the same page file (requests are not part of
 * a sketch); `portal` publishes the page and the sketch of one area as one
 * document, HTML by default: the product-model portal an area is handed over
 * as. `check-draft` reads an authored functional draft and reports every
 * citation that does not resolve, every weak proposition stated without a
 * qualifier, every false "settled", every open conflict or diverging rule
 * the draft leaves out, and every consequence nothing supports; exit 1 on
 * any finding. `propose` checks a proposed screen (a proposal file: name,
 * the proposer's words, what it shows, offers and assumes, its presentation
 * claims; see docs/reconnaissance/example/proposal.json) against the model
 * and renders each label's availability and every gap; the proposal never
 * enters the model. A perspective builds a document and a deliverer renders
 * it (src/presentation); the format is chosen here, never inside a
 * perspective.
 *
 * Every document rendered here ends with a provenance line: the digest of
 * the model it was rendered from, which the perspective stamps, and the
 * hash of the tree the machinery ran from, which this command stamps when
 * the tree is a pin (a `semantic-core.pin.md` lies beside it). An unpinned
 * working tree says so instead of naming a hash. `check-artefacts` reads
 * those lines back from committed pages, portals and a published folder and
 * reports which rest on a model or a snapshot that has since changed: the
 * counterpart, one layer up, of `stale` over evidence. A file with no
 * provenance line (an authored draft, or a page rendered before stamping)
 * is listed and not failed.
 *
 * `example` regenerates the committed briefs, page (both formats), sketch
 * and portal under docs/reconnaissance/example and, without `--write`, fails
 * if they are stale, the way `npm run corpus` does for the corpus index. It
 * never stamps a tree hash, because the outputs are part of the tree being
 * hashed, and because a pinned copy running `npm run check` must reproduce
 * them exactly.
 *
 * This tool runs the TypeScript source directly: Node 24 strips types, and the
 * resolve hook below maps the repository's `.js` import specifiers onto the
 * `.ts` files that exist. No build step, no runtime dependency.
 */

import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { register } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { pinRecord, treeHash } from "./check-pin.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const EXAMPLE = path.join(ROOT, "docs", "reconnaissance", "example");

register(pathToFileURL(path.join(ROOT, "tools", "ts-resolve-hook.mjs")).href);
const recon = await import("../src/reconnaissance/index.js");
const presentation = await import("../src/presentation/index.js");

/** A perspective's document delivered in the format asked for: markdown (the default) or html. */
function deliver(document, format) {
  switch (format ?? "markdown") {
    case "markdown":
      return presentation.deliverMarkdown(document);
    case "html":
      return presentation.deliverHtml(document);
    default:
      throw new Error(`unknown delivery format "${format}"; one of markdown, html`);
  }
}

/** The hash of the tree this command runs from, when the tree is a pin; undefined in an unpinned working tree. Computed once. */
let snapshot;
function machinery() {
  if (snapshot === undefined) snapshot = { hash: existsSync(pinRecord()) ? treeHash() : undefined };
  return snapshot.hash;
}

/** The document with the snapshot that renders it named beside the model it was built from. */
function stamp(document) {
  return presentation.withMachinery(document, machinery());
}

/** Every .md and .html file under the paths given, in sorted order; a file path stands for itself. */
function artefacts(targets) {
  const out = [];
  const walk = (entry) => {
    if (statSync(entry).isDirectory()) {
      for (const child of readdirSync(entry).sort()) {
        if (child === "node_modules" || child === ".git") continue;
        walk(path.join(entry, child));
      }
    } else if (/\.(md|html)$/i.test(entry)) out.push(entry);
  };
  for (const target of targets) {
    const full = path.resolve(ROOT, target);
    if (!existsSync(full)) throw new Error(`check-artefacts: ${target} does not exist`);
    walk(full);
  }
  return out;
}

const args = process.argv.slice(2);
const command = args[0];

function usage(code) {
  console.log("usage: node tools/recon.mjs validate <model.json> [findings.json ...]");
  console.log("       node tools/recon.mjs investigate <analysis.json> <model.json> [findings.json ...]");
  console.log("       node tools/recon.mjs estimate <analysis.json> <model.json> [findings.json ...]");
  console.log("       node tools/recon.mjs stale <model.json> [...] --system <role> --revision <rev> --changed <a,b>");
  console.log("       node tools/recon.mjs document <page.json> <model.json> [findings.json ...] [--request <analysis.json> ...] [--as markdown|html]");
  console.log("       node tools/recon.mjs wireframe <page.json> <model.json> [findings.json ...]");
  console.log("       node tools/recon.mjs portal <page.json> <model.json> [findings.json ...] [--request <analysis.json> ...] [--as html|markdown]");
  console.log("       node tools/recon.mjs check-draft <draft.md> <page.json> <model.json> [findings.json ...] [--review <review.md>] [--concordance]");
  console.log("       node tools/recon.mjs propose <proposal.json> <model.json> [findings.json ...] [--as markdown|html]");
  console.log("       node tools/recon.mjs check-artefacts <model.json> [findings.json ...] --in <file-or-directory> [--in ...]");
  console.log("       node tools/recon.mjs example [--write]");
  process.exit(code);
}

function readJson(file) {
  return JSON.parse(readFileSync(path.resolve(ROOT, file), "utf8"));
}

function loadModel(files) {
  if (files.length === 0) throw new Error("at least one model file is required");
  return recon.buildWorkingModel(recon.mergeModelInputs(...files.map(readJson)));
}

function analyse(analysisFile, modelFiles) {
  const analysis = readJson(analysisFile);
  const model = loadModel(modelFiles);
  const delta = recon.semanticDelta(model, analysis.delta);
  const limits = typeof analysis.budget === "string" ? recon.budget(analysis.budget) : recon.budget(analysis.budget.name, analysis.budget);
  return { analysis, model, result: recon.analyseChange(model, delta, limits) };
}

function positional(list) {
  const out = [];
  for (let i = 0; i < list.length; i += 1) {
    if (list[i].startsWith("--")) {
      i += 1;
      continue;
    }
    out.push(list[i]);
  }
  return out;
}

function option(list, name) {
  const index = list.indexOf(`--${name}`);
  return index === -1 ? undefined : list[index + 1];
}

function options(list, name) {
  const out = [];
  for (let i = 0; i < list.length - 1; i += 1) if (list[i] === `--${name}`) out.push(list[i + 1]);
  return out;
}

/** The part of a page file a sketch uses: the title and the roots. Requests are not part of a wireframe. */
function sketch(page) {
  return { title: page.title, roots: page.roots };
}

/** The page input plus the deltas of every `--request` analysis file, in order. */
function documentation(pageFile, requestFiles) {
  const page = readJson(pageFile);
  const requests = [...(page.requests ?? []), ...requestFiles.map((file) => readJson(file).delta)];
  return { ...page, requests };
}

try {
  switch (command) {
    case "validate": {
      const model = loadModel(args.slice(1));
      console.log(
        `model: ${model.concepts.size} concepts, ${model.propositions.size} propositions, ${model.evidence.size} evidence, ` +
          `${model.bearings.length} bearings, ${recon.openConflicts(model).length} open conflict(s)`,
      );
      console.log("");
      for (const id of [...model.propositions.keys()].sort()) {
        const grade = recon.standing(model, id);
        const proposition = model.propositions.get(id);
        console.log(`  ${id.padEnd(16)} ${grade.summary.padEnd(13)} ${grade.confidence.padEnd(7)} ${grade.accepted ? "accepted " : "candidate"}  ${recon.phrase(model, proposition)}`);
      }
      break;
    }
    case "investigate": {
      const { result } = analyse(args[1], args.slice(2));
      process.stdout.write(recon.renderInvestigationBrief(result));
      break;
    }
    case "estimate": {
      const { analysis, result } = analyse(args[1], args.slice(2));
      if (analysis.breakdown === undefined) throw new Error("estimate needs a breakdown in the analysis file");
      const breakdown = recon.workBreakdown(result, analysis.breakdown);
      process.stdout.write(recon.renderEstimatorBrief(result, breakdown));
      break;
    }
    case "stale": {
      const rest = args.slice(1);
      const model = loadModel(positional(rest));
      const system = option(rest, "system");
      const revision = option(rest, "revision");
      const changed = (option(rest, "changed") ?? "").split(",").map((entry) => entry.trim()).filter((entry) => entry !== "");
      if (system === undefined || revision === undefined) throw new Error("stale needs --system and --revision");
      const report = recon.staleness(model, { system, revision, changed });
      console.log(`stale evidence: ${report.stale.length}`);
      for (const entry of report.stale) console.log(`  ${entry.evidence}  ${entry.anchor}  read at ${entry.readAt ?? "?"}, now ${entry.now}`);
      console.log(`propositions requiring re-evaluation: ${report.reevaluate.length}`);
      for (const entry of report.reevaluate) {
        console.log(`  ${entry.proposition}  (${entry.summary})  changed: ${entry.changedEvidence.join(", ")}  unchanged: ${entry.unchangedEvidence.join(", ") || "-"}`);
      }
      break;
    }
    case "document": {
      const rest = args.slice(1);
      const files = positional(rest);
      const model = loadModel(files.slice(1));
      process.stdout.write(deliver(stamp(recon.productDocument(model, documentation(files[0], options(rest, "request")))), option(rest, "as")));
      break;
    }
    case "wireframe": {
      const files = args.slice(1);
      const model = loadModel(files.slice(1));
      process.stdout.write(deliver(stamp(recon.wireframeDocument(model, sketch(readJson(files[0])))), "html"));
      break;
    }
    case "propose": {
      const rest = args.slice(1);
      const files = positional(rest);
      if (files.length < 2) throw new Error("propose needs <proposal.json> <model.json> [findings.json ...]");
      const model = loadModel(files.slice(1));
      process.stdout.write(deliver(stamp(recon.proposalDocument(model, readJson(files[0]))), option(rest, "as")));
      break;
    }
    case "check-artefacts": {
      const rest = args.slice(1);
      const targets = options(rest, "in");
      if (targets.length === 0) throw new Error("check-artefacts needs <model.json> [findings.json ...] --in <file-or-directory> [--in ...]");
      const model = loadModel(positional(rest));
      const current = { model: recon.modelDigest(model), machinery: machinery() };
      let stale = 0;
      let unstamped = 0;
      let fresh = 0;
      for (const file of artefacts(targets)) {
        const relative = path.relative(ROOT, file).split(path.sep).join("/");
        // A file inside this tree is part of the tree being hashed: the snapshot that rendered it
        // is this one by definition, and `npm run recon` holds it current. Only the model is
        // compared. A pinned copy running this over its own worked example must pass, and did not
        // until this line: the example is stamped "unpinned" and the released tree hashes.
        const inside = !relative.startsWith("..") && !path.isAbsolute(relative);
        const stamped = presentation.readProvenance(readFileSync(file, "utf8"));
        if (stamped === undefined) {
          unstamped += 1;
          console.log(`  unstamped  ${relative}`);
        } else if (stamped.model !== current.model) {
          stale += 1;
          console.log(`  stale      ${relative}  rendered from model ${stamped.model}; the model is now ${current.model}`);
        } else if (!inside && stamped.machinery !== current.machinery) {
          stale += 1;
          console.log(`  stale      ${relative}  rendered by ${stamped.machinery ?? "an unpinned tree"}; this tree is ${current.machinery ?? "unpinned"}`);
        } else {
          fresh += 1;
          console.log(`  current    ${relative}`);
        }
      }
      console.log(`artefacts: model ${current.model}; machinery ${current.machinery ?? "unpinned working tree"}.`);
      console.log(`artefacts: ${fresh} current, ${stale} stale, ${unstamped} unstamped.`);
      if (unstamped > 0) console.log("artefacts: an unstamped file carries no provenance line: an authored draft, which check-draft covers, or a page rendered before stamping, which regenerating fixes.");
      if (stale > 0) {
        console.log("artefacts: a stale file no longer says what the model says, or was rendered by a different snapshot. Regenerate it; never edit it.");
        process.exit(1);
      }
      break;
    }
    case "check-draft": {
      const rest = args.slice(1);
      const files = positional(rest);
      if (files.length < 3) throw new Error("check-draft needs <draft.md> <page.json> <model.json> [findings.json ...]");
      const draft = readFileSync(path.resolve(ROOT, files[0]), "utf8");
      const page = readJson(files[1]);
      const model = loadModel(files.slice(2));
      const reviewFile = option(rest, "review");
      const check = recon.checkDraft(model, draft, { roots: page.roots, ...(reviewFile === undefined ? {} : { review: readFileSync(path.resolve(ROOT, reviewFile), "utf8") }) });
      for (const finding of check.findings) {
        console.log(`  ${finding.line === 0 ? "draft" : `line ${finding.line}`}  ${finding.kind.padEnd(28)} ${finding.message}`);
      }
      if (check.findings.length > 0) console.log("");
      console.log("  rule                          subjects  examined  findings");
      for (const kind of recon.DRAFT_FINDING_KINDS) {
        const count = check.findings.filter((finding) => finding.kind === kind).length;
        console.log(`  ${kind.padEnd(30)}${String(check.subjects[kind]).padStart(8)}  ${String(check.examined[kind]).padStart(8)}  ${String(count).padStart(8)}`);
      }
      console.log(`draft: ${check.citations.length} citation(s) checked against the model, ${check.findings.length} finding(s).`);
      // Silence has two meanings, and the subject count tells them apart: zero examined of
      // zero subjects is an area with nothing for the rule to check; zero examined of many is
      // a draft that never mentioned them, and only that is worth a line.
      const sectionMissing = check.findings.some((finding) => finding.kind === "DIFFERENCES_SECTION_MISSING");
      const ignored = {
        UNKNOWN_CITATION: (n) => `the area holds ${n} citable identifier(s) and the draft cites none`,
        UNQUALIFIED_WEAK_CLAIM: (n) => `the area holds ${n} unsettled proposition(s) of weak standing and the draft cites none of them`,
        FALSE_SETTLEMENT: (n) => `the area holds ${n} settled proposition(s) and the draft calls nothing settled`,
        UNRESOLVED_CONFLICT_OMITTED: (n) => `the area holds ${n} open conflict(s)`,
        DIFFERENCES_SECTION_MISSING: (n) => `${n} section is owed`,
        DIFFERENCE_OMITTED: (n) => `${n} proposition(s) diverge and the differences section is missing`,
        CONSEQUENCE_UNSUPPORTED: (n) => `${n} difference(s) are owed a "Why it matters" and the draft carries none the rule can see`,
        REVIEW_LINE_MISSING: (n) => `${n} review line is owed`,
        REVIEW_LINE_STALE: () => "a review record was given and the draft carries no review line to compare it with",
        REVIEW_COVERAGE_INCOMPLETE: (n) => `${n} must-trace proposition(s) and no review record was given`,
      };
      for (const kind of recon.DRAFT_FINDING_KINDS) {
        if (check.examined[kind] !== 0 || check.subjects[kind] === 0) continue;
        if (sectionMissing && (kind === "DIFFERENCE_OMITTED" || kind === "CONSEQUENCE_UNSUPPORTED")) continue;
        console.log(`draft: ${kind} examined nothing: ${ignored[kind](check.subjects[kind])}. Zero findings means the rule never ran, not that it passed.`);
      }
      // The adversarial pass, as far as it is mechanical: what the draft says about its review, and what the record covers.
      if (check.stamp !== undefined) console.log(`draft: ${check.stamp.reviewed ? `reviewed against source at revision ${check.stamp.revision}: ${check.stamp.traced} traced, ${check.stamp.held} held, ${check.stamp.corrected} corrected` : "unreviewed against source"}.`);
      if (check.review !== undefined) {
        const held = check.review.traced.filter((entry) => entry.verdict === "HELD").length;
        const corrected = check.review.traced.filter((entry) => entry.verdict === "CORRECTED").length;
        const bare = check.review.traced.length - held - corrected;
        console.log(`review: ${check.review.traced.length} of ${check.citations.filter((id) => model.propositions.has(id)).length} cited proposition(s) traced (${held} held, ${corrected} corrected${bare > 0 ? `, ${bare} mentioned without a verdict` : ""}); ${check.review.untraced.length} untraced${check.review.required.length > 0 ? `, of which ${check.review.required.length} must be traced: ${check.review.required.join(", ")}` : ""}.`);
        console.log(`review: the line the draft should carry: ${recon.reviewLine(check.review)}`);
      }
      // The re-reading nobody does: every proposition cited in more than one passage, side by side.
      if (check.concordance.length > 0) {
        if (rest.includes("--concordance")) {
          console.log("");
          for (const entry of check.concordance) {
            console.log(`  ${entry.id} is cited in ${entry.passages.length} passages:`);
            for (const passage of entry.passages) console.log(`    line ${String(passage.line).padStart(4)}  ${passage.text}`);
          }
        } else {
          console.log(`draft: ${check.concordance.length} proposition(s) cited in more than one passage; pass --concordance to read the passages side by side and check they tell one story.`);
        }
      }
      if (check.findings.length > 0) process.exit(1);
      break;
    }
    case "portal": {
      const rest = args.slice(1);
      const files = positional(rest);
      const model = loadModel(files.slice(1));
      process.stdout.write(deliver(stamp(recon.productModelDocument(model, documentation(files[0], options(rest, "request")))), option(rest, "as") ?? "html"));
      break;
    }
    case "example": {
      const write = args.includes("--write");
      const modelFile = path.join(EXAMPLE, "working-model.json");
      const findingsFile = path.join(EXAMPLE, "investigation-findings.json");
      const analysisFile = path.join(EXAMPLE, "change-analysis.json");
      const pageFile = path.join(EXAMPLE, "documentation.json");

      const before = analyse(analysisFile, [modelFile]);
      const after = analyse(analysisFile, [modelFile, findingsFile]);
      const breakdown = recon.workBreakdown(after.result, after.analysis.breakdown);
      const page = recon.productDocument(after.model, documentation(pageFile, [analysisFile]));
      const wireframe = recon.renderWireframe(after.model, sketch(readJson(pageFile)));

      const outputs = new Map([
        ["investigation-brief.md", recon.renderInvestigationBrief(before.result)],
        ["estimator-brief.md", recon.renderEstimatorBrief(after.result, breakdown)],
        ["product-documentation.md", presentation.deliverMarkdown(page)],
        ["product-documentation.html", presentation.deliverHtml(page)],
        ["wireframe.html", wireframe],
        ["product-model.html", recon.renderProductModel(after.model, documentation(pageFile, [analysisFile]))],
        ["proposal-check.md", recon.renderProposal(after.model, readJson(path.join(EXAMPLE, "proposal.json")))],
      ]);

      let stale = 0;
      for (const [file, content] of outputs) {
        const target = path.join(EXAMPLE, file);
        if (write) {
          writeFileSync(target, content, "utf8");
          console.log(`recon: wrote docs/reconnaissance/example/${file}`);
        } else if (!existsSync(target) || readFileSync(target, "utf8").replace(/\r\n/g, "\n") !== content) {
          console.error(`recon: docs/reconnaissance/example/${file} is stale. Run \`npm run recon:write\`.`);
          stale += 1;
        }
      }
      if (stale > 0) process.exit(1);
      console.log(
        `recon: example analysis reaches ${after.result.propagation.reach.length} concepts from ${after.result.delta.seeds.length} seeds ` +
          `(${before.result.propagation.reach.length} before the investigation); ${after.result.threads.length} threads; ` +
          `${breakdown.workItems.length} work items, ${breakdown.aggregate.low}-${breakdown.aggregate.high} ${recon.UNIT} mechanical, ` +
          `confidence ${breakdown.confidence}; ${breakdown.scenarios.length} scenario(s).`,
      );
      break;
    }
    default:
      usage(command === undefined ? 1 : command === "--help" ? 0 : 1);
  }
} catch (error) {
  console.error(`recon: ${error.message ?? error}`);
  process.exit(1);
}
