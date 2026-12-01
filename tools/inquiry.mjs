/**
 * Semantic inquiry, as a command.
 *
 *   node tools/inquiry.mjs validate <inquiry.json>
 *   node tools/inquiry.mjs render <inquiry.json> [--as markdown|html]
 *   node tools/inquiry.mjs example [--write]
 *
 * An inquiry file is `InquiryInput` JSON: the question, the parties (which
 * system roles belong to the asker, to knowledge and to the target), a
 * working model in the reconnaissance shape, a scope for every
 * proposition, and optionally questions, procedures, yields and the answer
 * (see docs/inquiry/example). `validate` builds it, which refuses every
 * epistemically invalid state the module knows, and prints what it holds;
 * `render` delivers the inquiry document in the format asked for.
 *
 * `example` regenerates the committed witnesses under
 * docs/inquiry/example and, without `--write`, fails if they are stale, the
 * way `npm run recon` does. It never stamps a tree hash, for the same
 * reason.
 *
 * Runs the TypeScript source directly, through the same resolve hook as
 * tools/recon.mjs.
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { register } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const EXAMPLE = path.join(ROOT, "docs", "inquiry", "example");

register(pathToFileURL(path.join(ROOT, "tools", "ts-resolve-hook.mjs")).href);
const inquiry = await import("../src/inquiry/index.js");
const presentation = await import("../src/presentation/index.js");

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

const args = process.argv.slice(2);
const command = args[0];

function usage(code) {
  console.log("usage: node tools/inquiry.mjs validate <inquiry.json>");
  console.log("       node tools/inquiry.mjs render <inquiry.json> [--as markdown|html]");
  console.log("       node tools/inquiry.mjs example [--write]");
  process.exit(code);
}

function readJson(file) {
  return JSON.parse(readFileSync(path.resolve(ROOT, file), "utf8"));
}

function option(rest, name) {
  const index = rest.indexOf(`--${name}`);
  return index === -1 ? undefined : rest[index + 1];
}

function positional(rest) {
  const out = [];
  for (let i = 0; i < rest.length; i += 1) {
    if (rest[i].startsWith("--")) {
      i += 1;
      continue;
    }
    out.push(rest[i]);
  }
  return out;
}

function summarise(built) {
  const counts = Object.fromEntries(inquiry.GROUNDINGS.map((grounding) => [grounding, 0]));
  for (const id of built.model.propositions.keys()) counts[inquiry.groundingOf(built, id).grounding] += 1;
  const open = inquiry.openQuestions(built);
  const superseded = inquiry.supersededProcedures(built);
  console.log(`inquiry: ${built.model.propositions.size} propositions (${inquiry.GROUNDINGS.map((grounding) => `${counts[grounding]} ${grounding.toLowerCase()}`).join(", ")})`);
  console.log(`inquiry: ${built.model.evidence.size} evidence records; ${built.questions.length} questions, ${open.length} open; ${built.procedures.length} procedures, ${superseded.length} superseded; ${built.answer.length} answer claims`);
  for (const entry of superseded) console.log(`  superseded ${entry.procedure.id}: ${entry.because}`);
  for (const question of open) console.log(`  open       ${question.id}: ${question.text} (${question.settledBy})`);
}

try {
  switch (command) {
    case "validate": {
      const files = positional(args.slice(1));
      if (files.length !== 1) usage(1);
      summarise(inquiry.buildInquiry(readJson(files[0])));
      break;
    }
    case "render": {
      const rest = args.slice(1);
      const files = positional(rest);
      if (files.length !== 1) usage(1);
      process.stdout.write(deliver(inquiry.inquiryDocument(inquiry.buildInquiry(readJson(files[0]))), option(rest, "as")));
      break;
    }
    case "example": {
      const write = args.includes("--write");
      const outputs = new Map();
      for (const name of ["rag", "audit", "slovenian", "analysis"]) {
        const built = inquiry.buildInquiry(readJson(path.join(EXAMPLE, `${name}.json`)));
        outputs.set(`${name}.md`, presentation.deliverMarkdown(inquiry.inquiryDocument(built)));
        if (name === "slovenian" || name === "analysis") outputs.set(`${name}.html`, presentation.deliverHtml(inquiry.inquiryDocument(built)));
      }
      let stale = 0;
      for (const [file, content] of outputs) {
        const target = path.join(EXAMPLE, file);
        if (write) {
          writeFileSync(target, content, "utf8");
          console.log(`inquiry: wrote docs/inquiry/example/${file}`);
        } else if (!existsSync(target) || readFileSync(target, "utf8").replace(/\r\n/g, "\n") !== content) {
          console.error(`inquiry: docs/inquiry/example/${file} is stale. Run \`npm run inquiry:write\`.`);
          stale += 1;
        }
      }
      if (stale > 0) process.exit(1);
      console.log("inquiry: all witnesses current.");
      break;
    }
    default:
      usage(command === undefined ? 1 : command === "--help" ? 0 : 1);
  }
} catch (error) {
  console.error(`inquiry: ${error.message ?? error}`);
  process.exit(1);
}
