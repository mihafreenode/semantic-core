/**
 * The forward direction, as a command.
 *
 *   node tools/scenario.mjs example [--write]
 *
 * Runs the worked forward example (examples/equipment-rental) against the
 * scenario machinery and renders its generated outputs: one story per
 * scenario with the reservation desk resolved at every moment for the
 * employee, the desk at the last moment for the employee and for the
 * customer, and the gap register across both runs. Without `--write`, fails
 * if any committed output is stale, the way `npm run recon` does.
 *
 * Runs the TypeScript source directly through the same resolve hook as
 * tools/recon.mjs. No build step, no runtime dependency.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { register } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const GENERATED = path.join(ROOT, "examples", "equipment-rental", "generated");

register(pathToFileURL(path.join(ROOT, "tools", "ts-resolve-hook.mjs")).href);
const scenario = await import("../src/scenario/index.js");
const presentation = await import("../src/presentation/index.js");
const rental = await import("../examples/equipment-rental/index.js");

const args = process.argv.slice(2);
const command = args[0];

function usage(code) {
  console.log("usage: node tools/scenario.mjs example [--write]");
  process.exit(code);
}

try {
  switch (command) {
    case "example": {
      const write = args.includes("--write");
      const runs = rental.runAll();
      const [late, decided] = runs;
      const last = decided.moments.length - 1;
      const outputs = new Map([
        ["late-return.md", presentation.deliverMarkdown(scenario.storyDocument(late, { screens: rental.screens, viewer: "employee" }))],
        ["replacement-decided.md", presentation.deliverMarkdown(scenario.storyDocument(decided, { screens: rental.screens, viewer: "employee" }))],
        ["reservation-desk.html", presentation.deliverHtml(scenario.screenDocument(decided, rental.reservationDesk, last, "employee"))],
        ["reservation-desk-customer.html", presentation.deliverHtml(scenario.screenDocument(decided, rental.reservationDesk, last, "customer"))],
        ["gaps.md", presentation.deliverMarkdown(scenario.gapDocument(scenario.gapRegister(runs, rental.screens)))],
      ]);
      let stale = 0;
      mkdirSync(GENERATED, { recursive: true });
      for (const [file, content] of outputs) {
        const target = path.join(GENERATED, file);
        if (write) {
          writeFileSync(target, content, "utf8");
          console.log(`scenario: wrote examples/equipment-rental/generated/${file}`);
        } else if (!existsSync(target) || readFileSync(target, "utf8").replace(/\r\n/g, "\n") !== content) {
          console.error(`scenario: examples/equipment-rental/generated/${file} is stale. Run \`npm run scenario:write\`.`);
          stale += 1;
        }
      }
      if (stale > 0) process.exit(1);
      const register = scenario.gapRegister(runs, rental.screens);
      console.log(
        `scenario: ${runs.length} run(s), ${runs.reduce((sum, run) => sum + run.moments.length, 0)} moments, ${runs.reduce((sum, run) => sum + run.events.length, 0)} events; ` +
          `${register.length} gap(s): ${register.filter((entry) => entry.kind === "MODELLING").length} modelling, ${register.filter((entry) => entry.kind === "FIXTURE").length} fixture.`,
      );
      break;
    }
    default:
      usage(command === undefined ? 1 : command === "--help" ? 0 : 1);
  }
} catch (error) {
  console.error(`scenario: ${error.message ?? error}`);
  process.exit(1);
}
