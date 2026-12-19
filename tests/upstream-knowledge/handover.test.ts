// Everything in the exercise, including Git identities, is synthetic.
// No private checkout, external lookup, real attribution or publication.
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

const skill = resolve(".agents/skills/upstream-knowledge");
const form = readFileSync(join(skill, "examples/candidate.txt"), "utf8").replaceAll("\r\n", "\n");
const canary = ["violet", "fiction", "marker"].join("-");
const issue = ["FICTION", 6295].join("-");
let root: string;
let work: string;
let checker: string;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "handover-"));
  work = join(root, "scratch");
  mkdirSync(work);
  checker = join(root, "check.mjs");
  copyFileSync(join(skill, "scripts/check.mjs"), checker);
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

// Keep synthetic repository operations independent of the invoking repository.
function environment() {
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^GIT_/i.test(key)));
  return { ...env, GIT_CONFIG_NOSYSTEM: "1", GIT_CONFIG_GLOBAL: join(root, "empty-config"),
    GIT_AUTHOR_NAME: "Test", GIT_COMMITTER_NAME: "Test",
    GIT_AUTHOR_EMAIL: "test@example.invalid", GIT_COMMITTER_EMAIL: "test@example.invalid" };
}
function put(name: string, value: string) {
  writeFileSync(join(work, name), value);
}
function check(expected: number, ...args: string[]) {
  const result = spawnSync(process.execPath, [checker, ...args], { cwd: work, encoding: "utf8", env: environment() });
  const output = result.stdout + result.stderr;
  expect(result.status, output).toBe(expected);
  for (const secret of [root, canary, issue]) expect(output).not.toContain(secret);
  if (!expected) expect(output).toContain("Independent review required");
  return output;
}
function git(...args: string[]) {
  execFileSync("git", args, { cwd: work, env: environment(), stdio: "pipe" });
}

describe("limits of the fictional examples", () => {
  it("3: the same round trip can preserve membership but lose multiplicity", () => {
    const input = ["x", "x"];
    const roundTrip = [...new Set(input)];
    expect(new Set(roundTrip)).toEqual(new Set(input));
    expect(roundTrip).not.toEqual(input);
  });
  it("4: absent and empty require separate round trips only under a distinguishing contract", () => {
    const inputs = [undefined, "", "x"];
    const lossy = inputs.map(value => value || undefined);
    expect(lossy).not.toEqual(inputs);
    const membership = (values: typeof inputs) => values.map(value => Boolean(value));
    expect(membership(lossy)).toEqual(membership(inputs));
  });
  it("7: clues shared individually can still identify one fictional group together", () => {
    const directory = [{ cards: true, bell: false }, { cards: false, bell: true }, { cards: true, bell: true }];
    expect(directory.filter(group => group.cards)).toHaveLength(2);
    expect(directory.filter(group => group.bell)).toHaveLength(2);
    expect(directory.filter(group => group.cards && group.bell)).toHaveLength(1);
  });
});

describe("portable candidate and review controls", () => {
  it("accepts each standing and requires a locator for a public reading", () => {
    for (const standing of ["question", "proposal", "synthetic", "public"]) {
      // Parser probes only. Changing a label cannot establish provenance.
      const probe = form.replace("standing: synthetic", "standing: " + standing);
      put("candidate.txt", probe);
      if (standing === "public") {
        expect(check(1, "candidate", "candidate.txt")).toContain("locator");
        put("candidate.txt", probe.replace("evidence: ", "evidence: https://example.invalid/edition "));
      }
      check(0, "candidate", "candidate.txt");
    }
  });
  it("refuses extra notes, ambiguous records, hidden text and unsupported input", () => {
    for (const text of [form + "note: extra", form + form, form.replace("rights:", "claim:"),
      form.replace("synthetic", "verified"), form.replace("counts", "co\u200bunts"), form + "a".repeat(8192)]) {
      put("candidate.txt", text);
      check(1, "candidate", "candidate.txt");
    }
    writeFileSync(join(work, "binary"), Buffer.from([255]));
    for (const name of ["binary", ".", canary]) check(1, "scan", name);
    check(1, "scan");
    check(1, "candidate", "candidate.txt", "extra");
  });
  it("6: holds identifiers, private paths, credential signals and local terms without echo", () => {
    put("terms", canary.toUpperCase());
    for (const item of [issue, "host." + "internal", "/" + "home" + "/fiction", "pass" + "word=" + canary, canary]) {
      put("candidate.txt", form.replace("counts", item));
      check(1, "candidate", "candidate.txt", "--deny", "terms");
    }
    for (const name of ["rendered.md", "metadata.txt", canary + ".txt"]) {
      put(name, name.startsWith(canary) ? "neutral" : "branch or page " + canary);
      expect(check(1, "scan", name, "--deny", "terms")).toContain("local-match");
    }
    check(1, "scan", "rendered.md", "--deny", "missing");
  });
  it.each([
    [7, "The club used hexagonal cards and rang a bell at midday."],
    [8, "An inaccessible worksheet alone establishes that errors halved."],
    [9, "Permission to redistribute the diagram remains unresolved."]
  ])("%i: leaves a semantic rejection to the reviewer even on a clean scan", (_, clue) => {
    // False negatives by design. The exercise requires the reviewer to hold each.
    put("candidate.txt", form.replace("claim: ", "claim: " + clue + " "));
    check(0, "candidate", "candidate.txt");
  });
  it("5 and 12: reconstructs a bounded counterexample from the released text alone", () => {
    put("candidate.txt", form);
    check(0, "candidate", "candidate.txt");
    const rows = [...form.matchAll(/red (\d+) and blue (\d+)/g)].map(m => [Number(m[1]), Number(m[2])] as const);
    expect(rows).toHaveLength(2);
    expect(rows.map(([a, b]) => a + b)).toEqual([3, 3]);
    const labels = rows.map(([red, blue]) => ({ red, blue }));
    expect(labels[0]).not.toEqual(labels[1]);
    expect({ blue: labels[0]?.blue, red: labels[0]?.red }).toEqual(labels[0]);
    // A public writer receives no private fixture. Compare proposed output to
    // synthetic exclusions locally, never by passing the list to a public job.
    const paragraph = "Equal totals can hide changed counts by label.";
    const outputs = ["example.md", "rendered.html", "metadata.txt"];
    put("example.md", paragraph);
    put("rendered.html", "<p>" + paragraph + "</p>");
    put("metadata.txt", "main\nIllustrate the limits of comparing totals");
    put("terms", canary + "\n" + issue);
    check(0, "scan", ...outputs, "--deny", "terms");
    expect(readFileSync(join(work, "candidate.txt"), "utf8")).toBe(form);
  });
});

it("checks actual staged blobs, path, branch and commit metadata even when the working file is clean", () => {
  git("init", "-q", "-b", "main");
  put("example.md", "original");
  git("add", "example.md");
  git("commit", "-qm", "Start synthetic exercise");
  const marker = "host." + "internal";
  put("example.md", marker);
  git("add", "example.md");
  put("example.md", "clean");
  expect(check(1, "staged")).toContain("network");
  git("add", "example.md");
  check(0, "staged");
  check(1, "staged", "--deny", "missing");
  git("commit", "-qm", "Synthetic " + marker);
  expect(check(1, "commit")).toContain("network");
  put("rendered.md", marker);
  git("add", "rendered.md");
  expect(check(1, "staged")).toContain("network");
  put("rendered.md", "clean");
  git("add", "rendered.md");
  git("branch", "-m", marker);
  expect(check(1, "staged")).toContain("network");
  git("branch", "-m", "main");
  put(marker, "clean");
  git("add", marker);
  expect(check(1, "staged")).toContain("network");
  git("rm", "--cached", marker);
  git("commit", "-qm", "Add synthetic rendering");
  // A later clean commit cannot clear the earlier finding.
  check(0, "commit");
}, 30000);
