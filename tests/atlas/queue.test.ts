/**
 * The decision queue lets a person answer a group of findings once.
 *
 * A group's answer is the verdict of every finding in it that has none of its own; a finding's
 * own verdict wins. The check refuses a queue that would decide one finding twice or name what
 * does not exist, and never fails on open questions. Uses the starter's invented sample only.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { afterAll, describe, expect, it } from "vitest";

type Finding = { id: string; scene?: string; seen?: string | string[] };
type Group = { id: string; question?: string; findings?: string[]; patterns?: string[]; questions?: string[]; scenes?: string[]; recommendation?: string; options?: unknown[]; answeredBy?: { path?: string }[]; evidence?: { path?: string }[] };
type Queue = { groups: Group[] };
type Verdict = { verdict: string; via?: string; choice?: string };
type QueueModule = {
  SEEN: Record<string, string>;
  seenOf(f: Finding): string[];
  groupIndex(q: Queue | null): Map<string, Group>;
  verdictFor(f: Finding, verdicts: Record<string, Verdict>, index: Map<string, Group>): Verdict | null;
  groupState(g: Group, verdicts: Record<string, Verdict>): "decide" | "confirm" | "answered";
  checkQueue(q: Queue | null, opts: { findings: Finding[]; sceneExists?: (s: string) => boolean; pathExists?: (p: string) => boolean }): { errors: string[]; gaps: string[] };
};

const STARTER = path.resolve(import.meta.dirname, "../../.agents/skills/atlas/starter");
const Q = (await import(pathToFileURL(path.join(STARTER, "viewer/queue.js")).href)) as QueueModule;
const made: string[] = [];
afterAll(() => { for (const d of made) fs.rmSync(d, { recursive: true, force: true }); });

const F1: Finding = { id: "F-1", seen: "drawing" }, F2: Finding = { id: "F-2", seen: ["code", "running"] }, F3: Finding = { id: "F-3" };
const findings: Finding[] = [F1, F2, F3];
const queue: Queue = { groups: [{ id: "Q-1", question: "Same place for due dates?", findings: ["F-1", "F-2"], recommendation: "First column." }] };

describe("answering a group once", () => {
  const index = Q.groupIndex(queue);

  it("gives the group's answer to findings without their own", () => {
    expect(Q.verdictFor(F1, { "Q-1": { verdict: "agree" } }, index)).toEqual({ verdict: "agree", via: "Q-1" });
  });

  it("keeps a finding's own verdict over the group's", () => {
    expect(Q.verdictFor(F2, { "Q-1": { verdict: "agree" }, "F-2": { verdict: "intended" } }, index)).toEqual({ verdict: "intended" });
  });

  it("leaves findings outside any group unanswered", () => {
    expect(Q.verdictFor(F3, { "Q-1": { verdict: "agree" } }, index)).toBeNull();
  });

  it("asks for a confirmation when accepted sources answer the group, else for a decision", () => {
    expect(Q.groupState({ id: "Q-2", answeredBy: [{ path: "x.md" }] }, {})).toBe("confirm");
    expect(Q.groupState({ id: "Q-2" }, {})).toBe("decide");
    expect(Q.groupState({ id: "Q-2" }, { "Q-2": { verdict: "decide" } })).toBe("answered");
  });

  it("reads what a finding was checked against, one value or several", () => {
    expect(Q.seenOf(F2)).toEqual(["code", "running"]);
    expect(Q.seenOf(F3)).toEqual([]);
  });
});

describe("checking a queue", () => {
  it("accepts a sound queue and reports loose findings as a gap, not an error", () => {
    const r = Q.checkQueue(queue, { findings });
    expect(r.errors).toEqual([]);
    expect(r.gaps.join("\n")).toMatch(/1 finding\(s\) are in no group/);
  });

  it("refuses a finding decided in two groups, a missing finding and a colliding id", () => {
    const bad: Queue = { groups: [
      { id: "Q-1", question: "a", findings: ["F-1", "F-9"], recommendation: "r" },
      { id: "Q-2", question: "b", findings: ["F-1"], recommendation: "r" },
      { id: "F-3", question: "c", patterns: ["p"], recommendation: "r" },
    ] };
    const text = Q.checkQueue(bad, { findings }).errors.join("\n");
    expect(text).toMatch(/finding F-1 is in Q-1 and Q-2/);
    expect(text).toMatch(/finding F-9 does not exist/);
    expect(text).toMatch(/group F-3 has the id of a finding/);
  });

  it("accepts a group of open questions without findings", () => {
    const r = Q.checkQueue({ groups: [{ id: "Q-5", question: "q", questions: ["What is the overdue notice for?"], recommendation: "r" }] } as Queue, { findings });
    expect(r.errors).toEqual([]);
  });

  it("refuses scenes and evidence that do not exist", () => {
    const bad: Queue = { groups: [{ id: "Q-1", question: "a", findings: ["F-1"], scenes: ["gone"], answeredBy: [{ path: "nowhere.md" }], recommendation: "r" }] };
    const text = Q.checkQueue(bad, { findings, sceneExists: () => false, pathExists: () => false }).errors.join("\n");
    expect(text).toMatch(/scene gone is not in the atlas/);
    expect(text).toMatch(/evidence nowhere\.md does not exist/);
  });
});

describe("the starter's check", () => {
  const copy = (): string => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "atlas-queue-"));
    made.push(dir);
    fs.cpSync(STARTER, dir, { recursive: true });
    return dir;
  };
  const run = (dir: string): { code: number; out: string } => {
    try { return { code: 0, out: execFileSync(process.execPath, ["build/validate.mjs"], { cwd: dir, encoding: "utf8", stdio: "pipe" }) }; }
    catch (e) { const x = e as { status: number; stdout: string; stderr: string }; return { code: x.status, out: x.stdout + x.stderr }; }
  };

  it("passes on the sample with its open question", () => {
    const r = run(copy());
    expect(r.code).toBe(0);
    expect(r.out).toMatch(/1 questions in the decision queue, 1 unanswered/);
  });

  it("fails when a queue names a finding that does not exist", () => {
    const dir = copy();
    const file = path.join(dir, "data/findings/queue.json");
    const q = JSON.parse(fs.readFileSync(file, "utf8")) as Queue;
    q.groups = [{ ...q.groups[0], id: "Q-01", findings: ["F-404"] }];
    fs.writeFileSync(file, JSON.stringify(q));
    const r = run(dir);
    expect(r.code).toBe(1);
    expect(r.out).toMatch(/finding F-404 does not exist/);
  });

  it("fails on an unknown basis", () => {
    const dir = copy();
    const file = path.join(dir, "data/findings/findings.json");
    const f = JSON.parse(fs.readFileSync(file, "utf8")) as Finding[];
    fs.writeFileSync(file, JSON.stringify(f.map((x, i) => (i === 0 ? { ...x, seen: "dream" } : x))));
    const r = run(dir);
    expect(r.code).toBe(1);
    expect(r.out).toMatch(/seen "dream" is not one of drawing, code, running/);
  });

  it("counts a group's answer as the verdict of its findings", () => {
    const dir = copy();
    fs.mkdirSync(path.join(dir, "data/review"), { recursive: true });
    fs.writeFileSync(path.join(dir, "data/review/review.json"), JSON.stringify({ version: 1, comments: [], marks: {}, verdicts: { "Q-01": { verdict: "agree" } } }));
    const r = run(dir);
    expect(r.code).toBe(0);
    expect(r.out).toMatch(/1 findings, 0 waiting for a verdict/);
    expect(r.out).not.toMatch(/verdict on Q-01: the finding is gone/);
  });
});

describe("decisions recorded after a review round", () => {
  const copy = (): string => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "atlas-after-"));
    made.push(dir);
    fs.cpSync(STARTER, dir, { recursive: true });
    return dir;
  };
  const run = (dir: string): { code: number; out: string } => {
    try { return { code: 0, out: execFileSync(process.execPath, ["build/validate.mjs"], { cwd: dir, encoding: "utf8", stdio: "pipe" }) }; }
    catch (e) { const x = e as { status: number; stdout: string; stderr: string }; return { code: x.status, out: x.stdout + x.stderr }; }
  };
  const withDecision = (dir: string, extra: Record<string, unknown>): void => {
    const file = path.join(dir, "data/curated/decisions.json");
    const list = fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as unknown[]) : [];
    list.push({ id: "D-090", target: { scene: "desk.loan-detail--overdue" }, status: "accepted", date: "2031-04-01", text: "Waiting readers are shown beside Renew.", source: { kind: "owner", label: "Owner" }, ...extra });
    fs.writeFileSync(file, JSON.stringify(list));
  };

  it("refuses a finding that skips a decision it could have read", () => {
    const dir = copy();
    withDecision(dir, {});
    const r = run(dir);
    expect(r.code).toBe(1);
    expect(r.out).toMatch(/decision D-090 is recorded on this scene/);
  });

  it("asks for a recheck instead when the decision came after the finding's round", () => {
    const dir = copy();
    withDecision(dir, { after: "sample" });
    const r = run(dir);
    expect(r.code).toBe(0);
    expect(r.out).toMatch(/decision D-090 was recorded after round sample; check whether it answers the finding/);
  });
});
