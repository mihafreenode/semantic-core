import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { buildAssurance } from "../../.agents/skills/specification-assurance/machinery/assurance.js";
import type { Assurance, AssuranceInput } from "../../.agents/skills/specification-assurance/machinery/assurance.js";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const SKILL = path.join(ROOT, ".agents", "skills", "specification-assurance");

/** A fresh, mutable copy of a worked example's input. */
export function fixture(name: "panel-extension" | "screen-handoff"): AssuranceInput {
  return JSON.parse(readFileSync(path.join(SKILL, "examples", name, "assurance.input.json"), "utf8")) as AssuranceInput;
}

export function build(input: AssuranceInput): Assurance {
  return buildAssurance(input);
}

/** Mutate a copy of the input; the callback edits a plain object. */
export function variant(name: "panel-extension" | "screen-handoff", edit: (input: Mutable) => void): AssuranceInput {
  const copy = fixture(name) as unknown as Mutable;
  edit(copy);
  return copy as unknown as AssuranceInput;
}

// The fixtures are JSON; tests edit them as JSON.
export type Mutable = any;

export const finding = (a: Assurance, id: string) => a.findings.find((f) => f.id === id);
export const kinds = (a: Assurance) => a.findings.map((f) => f.kind);
