/**
 * The atlas starter's identities must not depend on how a checkout stores line endings.
 *
 * One commit, checked out once with LF and once with CRLF (automatic conversion on one operating
 * system and not on another), must give the same scene digests in the inventory, the same diagram
 * basis, and the same review-mark fingerprints. A real change to the content must still be seen.
 * Each test builds both checkouts from the starter's own invented sample, in a temporary directory.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { afterAll, describe, expect, it } from "vitest";

/* The starter is plain JavaScript that projects copy; it carries no declaration files, so its
   two modules are typed here, at the one place that imports them from TypeScript. */
type DigestModule = {
  normaliseText(text: string): string;
  textDigest(text: string, options?: { algorithm?: string; length?: number }): string;
  fileDigest(file: string, options?: { algorithm?: string; length?: number }): string;
};
type Scene = { ui?: unknown; intent?: unknown; label?: string | null; renderings?: string[]; digest?: string | null };
type FingerprintModule = { markFingerprint(scene: Scene): string };

const STARTER = path.resolve(import.meta.dirname, "../../.agents/skills/atlas/starter");
const load = async <T>(rel: string): Promise<T> => (await import(pathToFileURL(path.join(STARTER, rel)).href)) as T;
const { fileDigest, normaliseText, textDigest } = await load<DigestModule>("build/digest.mjs");
const { markFingerprint } = await load<FingerprintModule>("viewer/fingerprint.js");
const TEXT = new Set([".html", ".css", ".js", ".mjs", ".json", ".md", ".svg"]);
const made: string[] = [];

/** A copy of the starter as a checkout with the given line endings would hold it. */
function checkout(eol: "lf" | "crlf"): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `atlas-${eol}-`));
  made.push(dir);
  fs.cpSync(STARTER, dir, { recursive: true });
  const walk = (d: string): void => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (TEXT.has(path.extname(e.name))) {
        const lf = fs.readFileSync(p, "utf8").replace(/\r\n?/g, "\n");
        fs.writeFileSync(p, eol === "crlf" ? lf.replace(/\n/g, "\r\n") : lf);
      }
    }
  };
  walk(dir);
  return dir;
}

const run = (dir: string, script: string): string =>
  execFileSync(process.execPath, [path.join(dir, "build", script)], { cwd: dir, encoding: "utf8" });

afterAll(() => {
  for (const d of made) fs.rmSync(d, { recursive: true, force: true });
});

describe("text digests ignore how line endings are stored", () => {
  it("LF, CRLF, CR and a byte-order mark give one digest; a changed word gives another", () => {
    const lf = "<table>\n<tr><td>Due</td></tr>\n</table>\n";
    const variants = [lf, lf.replace(/\n/g, "\r\n"), lf.replace(/\n/g, "\r"), "﻿" + lf.replace(/\n/g, "\r\n")];
    expect(new Set(variants.map((v) => textDigest(v))).size).toBe(1);
    expect(normaliseText(variants[3] ?? "")).toBe(lf);
    expect(textDigest(lf.replace("Due", "Overdue"))).not.toBe(textDigest(lf));
  });

  it("a binary file is hashed as it is, not rewritten as text", () => {
    const dir = checkout("lf");
    const file = path.join(dir, "binary.bin");
    fs.writeFileSync(file, Buffer.from([0x00, 0x0d, 0x0a, 0xff]));
    const before = fileDigest(file);
    fs.writeFileSync(file, Buffer.from([0x00, 0x0a, 0xff]));
    expect(fileDigest(file)).not.toBe(before);
  });
});

describe("inventory digests are the same in an LF and a CRLF checkout", () => {
  it("every sample drawing digests alike in both, and an edit to one is seen", () => {
    const lf = checkout("lf"), crlf = checkout("crlf");
    const pages = fs.readdirSync(path.join(lf, "sample")).filter((p) => p.endsWith(".html")); // drawings; a produced rendering lives in a folder of its own
    expect(pages.length).toBeGreaterThan(0);
    for (const p of pages) {
      const a = fs.readFileSync(path.join(lf, "sample", p), "utf8");
      const b = fs.readFileSync(path.join(crlf, "sample", p), "utf8");
      expect(b).not.toBe(a);
      expect(textDigest(b)).toBe(textDigest(a));
    }
    const first = pages[0] ?? "";
    const edited = fs.readFileSync(path.join(crlf, "sample", first), "utf8").replace("</body>", "<p>new</p></body>");
    expect(textDigest(edited)).not.toBe(textDigest(fs.readFileSync(path.join(lf, "sample", first), "utf8")));
  });
});

describe("diagram staleness does not follow the checkout's line endings", () => {
  it("a basis stamped in an LF checkout is current in a CRLF one, until a cited source really changes", () => {
    const lf = checkout("lf"), crlf = checkout("crlf");
    run(lf, "stamp.mjs");
    const basis = fs.readFileSync(path.join(lf, "data/derived/diagram-basis.json"), "utf8");
    fs.writeFileSync(path.join(crlf, "data/derived/diagram-basis.json"), basis.replace(/\n/g, "\r\n"));

    expect(run(crlf, "validate.mjs")).not.toMatch(/changed since the diagram was last checked/);

    const stamped = JSON.parse(basis) as Record<string, Record<string, string>>;
    const cited = Object.keys(Object.values(stamped)[0] ?? {})[0] ?? "";
    expect(cited).not.toBe("");
    const file = path.join(crlf, cited);
    fs.writeFileSync(file, fs.readFileSync(file, "utf8").replace("</body>", "<p>changed</p>\r\n</body>"));
    expect(run(crlf, "validate.mjs")).toMatch(new RegExp(`source ${cited.replace(/[.]/g, "\\.")} changed since`));
  });

  it("stamping the same sources in either checkout writes the same basis", () => {
    const lf = checkout("lf"), crlf = checkout("crlf");
    run(lf, "stamp.mjs");
    run(crlf, "stamp.mjs");
    const read = (d: string) => JSON.parse(fs.readFileSync(path.join(d, "data/derived/diagram-basis.json"), "utf8"));
    expect(read(crlf)).toEqual(read(lf));
  });
});

describe("review marks stay current across checkouts and go stale on a real change", () => {
  const scene = (digest: string) => ({ ui: { selected: "Ana" }, intent: null, label: "Listed", renderings: ["design", "wireframe"], digest });

  it("a mark given in an LF checkout is not stale in a CRLF one", () => {
    const lf = checkout("lf"), crlf = checkout("crlf");
    const page = fs.readdirSync(path.join(lf, "sample")).filter((p) => p.endsWith(".html"))[0] ?? "";
    const given = markFingerprint(scene(textDigest(fs.readFileSync(path.join(lf, "sample", page), "utf8"))));
    const seen = markFingerprint(scene(textDigest(fs.readFileSync(path.join(crlf, "sample", page), "utf8"))));
    expect(seen).toBe(given);
  });

  it("a changed drawing makes the mark stale; a renamed scene does not", () => {
    const base = scene(textDigest("<p>one</p>\n"));
    expect(markFingerprint(scene(textDigest("<p>two</p>\n")))).not.toBe(markFingerprint(base));
    expect(markFingerprint({ ...base, id: "renamed" } as typeof base)).toBe(markFingerprint(base));
  });
});
