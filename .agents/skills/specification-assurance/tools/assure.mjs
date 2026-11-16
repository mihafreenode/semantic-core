/**
 * Specification assurance, as a command. Runs the skill's TypeScript through semantic-core's resolve hook.
 *
 *   node .agents/skills/specification-assurance/tools/assure.mjs validate <assurance.json>
 *   node .agents/skills/specification-assurance/tools/assure.mjs render <assurance.json> --out <dir> [--as markdown|html]
 *   node .agents/skills/specification-assurance/tools/assure.mjs example [--write]
 *
 * `validate` builds the record (the inquiry's refusals and the assurance's own) and prints the preflight
 * summary. `render` writes the six artifacts into <dir>: authority, requirements, discrepancies, preflight,
 * conformance (when the record has an implementation) and assurance.json (every derived value, as data).
 * `example` regenerates the skill's synthetic worked examples and, without --write, fails if they are stale.
 * Paths are resolved against the current working directory, so the command works from a project that pins
 * semantic-core as a subdirectory.
 */

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { register } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SKILL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CORE = path.resolve(SKILL, "..", "..", "..");
register(pathToFileURL(path.join(CORE, "tools", "ts-resolve-hook.mjs")).href);
const assurance = await import(pathToFileURL(path.join(SKILL, "machinery", "assurance.ts")).href);
const documents = await import(pathToFileURL(path.join(SKILL, "machinery", "documents.ts")).href);
const presentation = await import(pathToFileURL(path.join(CORE, "src", "presentation", "index.ts")).href);

function usage(code) {
  console.log("usage: assure.mjs validate <assurance.json>");
  console.log("       assure.mjs render <assurance.json> --out <dir> [--as markdown|html]");
  console.log("       assure.mjs example [--write]");
  process.exit(code);
}

const option = (args, name) => { const i = args.indexOf(`--${name}`); return i === -1 ? undefined : args[i + 1]; };

/** Every derived value as data: the JSON artifact. */
export function data(a) {
  return {
    format: "specification-assurance-derived/1",
    contract: assurance.CONTRACT,
    subject: a.input.subject,
    targetEdition: a.input.targetEdition,
    digest: a.digest,
    sources: [...a.sources.values()].map((s) => ({ id: s.input.id, role: s.input.role, edition: s.input.edition ?? null, claims: s.input.claims?.authority ?? null, holds: s.authority, grantedBy: s.grantedBy })),
    clauses: [...a.clauses.values()].sort((x, y) => x.input.id.localeCompare(y.input.id)).map((c) => ({ id: c.input.id, concern: c.input.concern, source: c.input.source, edition: c.input.edition ?? null, form: c.input.form, modality: c.input.modality, classification: c.classification, scope: c.input.scope, keywordMeaningDeclared: c.keywordMeaningDeclared, inTargetEdition: c.inTargetEdition, standing: c.standing, grounding: c.grounding, evidence: c.input.evidence })),
    findings: a.findings.map((f) => ({ ...f })),
    decisions: a.decisions.map((d) => ({ id: d.input.id, question: d.input.question, status: d.status, acceptedBy: d.acceptedBy, recommendation: d.input.recommendation ?? null })),
    preflight: { doNotCopy: a.preflight.doNotCopy.map((f) => f.id), safe: a.preflight.safe, clarify: a.preflight.clarify, undecided: a.preflight.undecided, silences: a.preflight.silences, risks: a.preflight.risks.map((f) => f.id), warnings: a.preflight.warnings.map((f) => f.id), checks: a.preflight.checks, limits: a.preflight.limits },
    conformance: a.conformance ?? null,
  };
}

function artifacts(a, format) {
  const deliver = format === "html" ? presentation.deliverHtml : presentation.deliverMarkdown;
  const ext = format === "html" ? "html" : "md";
  const out = {
    [`authority.${ext}`]: deliver(documents.authorityMap(a)),
    [`requirements.${ext}`]: deliver(documents.requirementRegister(a)),
    [`discrepancies.${ext}`]: deliver(documents.discrepancyRegister(a)),
    [`preflight.${ext}`]: deliver(documents.preflight(a)),
    "assurance.json": JSON.stringify(data(a), null, 2) + "\n",
  };
  const conf = documents.conformanceReport(a);
  if (conf) out[`conformance.${ext}`] = deliver(conf);
  return out;
}

function summary(a) {
  const p = a.preflight;
  console.log(`assurance: ${a.input.subject} (target ${a.input.targetEdition})`);
  console.log(`  sources ${a.sources.size}; clauses ${a.clauses.size}; findings ${a.findings.length} (${a.findings.filter((f) => f.blocks.length).length} blocking, ${p.risks.length} interoperability risks)`);
  console.log(`  safe to implement: ${p.safe.length}; waiting: ${p.clarify.length}; decisions awaiting: ${p.decisions.filter((d) => d.status === "AWAITING_DECISION").length}`);
  for (const c of p.clarify) console.log(`  waits  ${c.clause}: ${c.because.join(", ")}`);
}

const [command, ...rest] = process.argv.slice(2);
const load = (file) => assurance.buildAssurance(JSON.parse(readFileSync(path.resolve(process.cwd(), file), "utf8")));

try {
  switch (command) {
    case "validate": {
      const file = rest.find((r) => !r.startsWith("--"));
      if (!file) usage(1);
      summary(load(file));
      break;
    }
    case "render": {
      const file = rest.find((r) => !r.startsWith("--"));
      const outDir = option(rest, "out");
      if (!file || !outDir) usage(1);
      const a = load(file);
      const dir = path.resolve(process.cwd(), outDir);
      mkdirSync(dir, { recursive: true });
      for (const [name, content] of Object.entries(artifacts(a, option(rest, "as") ?? "markdown"))) writeFileSync(path.join(dir, name), content);
      summary(a);
      break;
    }
    case "example": {
      const write = rest.includes("--write");
      const root = path.join(SKILL, "examples");
      let stale = 0;
      for (const name of readdirSync(root).sort()) {
        const record = path.join(root, name, "assurance.input.json");
        if (!existsSync(record)) continue;
        const a = assurance.buildAssurance(JSON.parse(readFileSync(record, "utf8")));
        const outDir = path.join(root, name, "generated");
        mkdirSync(outDir, { recursive: true });
        for (const [file, content] of Object.entries(artifacts(a, "markdown"))) {
          const target = path.join(outDir, file);
          const current = existsSync(target) ? readFileSync(target, "utf8") : undefined;
          if (current === content) continue;
          if (write) writeFileSync(target, content);
          else { stale += 1; console.error(`stale: ${path.relative(CORE, target)}`); }
        }
      }
      if (stale) { console.error(`${stale} generated file(s) stale; run with --write`); process.exitCode = 1; }
      else console.log(write ? "examples written" : "examples are current");
      break;
    }
    default:
      usage(command ? 1 : 0);
  }
} catch (error) {
  console.error(`refused: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
