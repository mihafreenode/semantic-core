/**
 * The two witnesses as fixtures: the committed inquiry files under
 * docs/inquiry/example, read fresh for every test that wants to bend one.
 * Everything goes through `buildInquiry`; a test that wants an invalid
 * inquiry constructs the input by hand from one of these.
 */

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import type { InquiryInput } from "../../src/inquiry/index.js";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const EXAMPLE = path.join(ROOT, "docs", "inquiry", "example");

export function example(name: "rag" | "audit"): InquiryInput {
  return JSON.parse(readFileSync(path.join(EXAMPLE, `${name}.json`), "utf8")) as InquiryInput;
}

export function rendered(name: "rag" | "audit"): string {
  return readFileSync(path.join(EXAMPLE, `${name}.md`), "utf8").replace(/\r\n/g, "\n");
}

/** The model of an input with one list replaced. */
export function withModel(input: InquiryInput, patch: Partial<InquiryInput["model"]>): InquiryInput {
  return { ...input, model: { ...input.model, ...patch } };
}
