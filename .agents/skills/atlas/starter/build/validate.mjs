/* Check the atlas data contract. No dependencies.

   Run:  node <atlas>/build/validate.mjs            errors fail, gaps are reported
         node <atlas>/build/validate.mjs --strict   gaps fail too

   An ERROR is something the viewer would show wrongly or a reviewer would lose:
   a reference to a screen, state or scene that does not exist, a rendering whose
   file or element is gone, a duplicate identity, a comment or mark that no longer
   has a scene. Nothing is repaired here and nothing is deleted: the message says
   which identity moved, and the fix is an alias or a restored scene.

   A GAP is honest incompleteness: a scene nobody has stated the purpose of, a
   screen with no rendering, a screen no scenario reaches. Gaps are the work list. */
import fs from "node:fs";
import path from "node:path";
import { fileDigest } from "./digest.mjs";
import { checkQueue, groupIndex, verdictFor, SEEN } from "../viewer/queue.js";

const ATLAS = path.resolve(import.meta.dirname, "..");
const json = (rel, fallback) => {
  const file = path.join(ATLAS, rel);
  if (!fs.existsSync(file)) { if (fallback !== undefined) return fallback; throw new Error("missing " + rel); }
  const text = fs.readFileSync(file, "utf8");
  if (!text.trim()) throw new Error(rel + " is empty: a truncated file, restore it before anything else");
  return JSON.parse(text);
};

const config = json("atlas.config.json");
const ROOT = path.resolve(ATLAS, config.serveRoot || ".");
const inventory = json("data/derived/inventory.json");
const curated = Object.fromEntries(["areas", "scenes", "scenarios", "links", "decisions"].map((k) => [k, json(`data/curated/${k}.json`, [])]));
const aliases = json("data/curated/aliases.json", {});
const review = json("data/review/review.json", { comments: [], marks: {} });

const errors = [], gaps = [];
const sep = config.sceneSeparator || "--";
const renderingIds = config.renderings.map((r) => r.id);
const LINK_KINDS = ["navigate", "act", "event", "open"];

const dup = (list, what) => { const seen = new Set(); for (const x of list) { if (seen.has(x.id)) errors.push(`${what} id appears twice: ${x.id}`); seen.add(x.id); } };
dup(inventory.screens, "screen"); dup(curated.scenes, "scene"); dup(curated.scenarios, "scenario"); dup(curated.decisions, "decision");

const screens = new Map(inventory.screens.map((s) => [s.id, s]));
const scenes = new Map();
for (const s of screens.values()) {
  if (!s.states?.length) scenes.set(s.id, { id: s.id, screen: s.id, state: null, implicit: true });
  for (const st of s.states || []) scenes.set(s.id + sep + st.key, { id: s.id + sep + st.key, screen: s.id, state: st.key, implicit: true });
}
for (const c of curated.scenes) {
  const base = scenes.get(c.id) || {};
  const merged = { ...base, ...c, implicit: false };
  if (!screens.has(merged.screen)) { errors.push(`scene ${c.id}: screen ${merged.screen} is not in the inventory (renamed? add it to aliases.json; removed? keep the scene and say so in its gap)`); continue; }
  const screen = screens.get(merged.screen);
  /* A scene whose state is gone is not a scene: registering it anyway would hide every step, link, comment and mark that still points at it. */
  if (merged.state && !(screen.states || []).some((st) => st.key === merged.state)) { errors.push(`scene ${c.id}: screen ${merged.screen} has no state ${merged.state} (renamed? rename this scene and add the old id to aliases.json)`); continue; }
  for (const o of c.ui?.open || []) if (!scenes.has(resolve(o)) && !curated.scenes.some((x) => x.id === resolve(o))) errors.push(`scene ${c.id}: opens ${o}, which is not a scene`);
  scenes.set(c.id, merged);
}

function resolve(id) {
  let x = id; const seen = new Set();
  while (aliases[x]) { if (seen.has(x)) { errors.push(`aliases.json loops at ${x}`); break; } seen.add(x); x = aliases[x]; }
  return x;
}
for (const [from, to] of Object.entries(aliases)) {
  if (scenes.has(from) || screens.has(from)) errors.push(`alias ${from} → ${to}: ${from} still exists, so the alias would hide it`);
  if (!scenes.has(resolve(to)) && !screens.has(resolve(to))) errors.push(`alias ${from} → ${to}: ${to} does not exist`);
}
const isEnd = (id) => scenes.has(resolve(id)) || screens.has(resolve(id));

/* renderings: the file is there and the element the scene points at is in it */
const pageCache = new Map();
const page = (rel) => { if (!pageCache.has(rel)) { const f = path.join(ROOT, rel); pageCache.set(rel, fs.existsSync(f) ? fs.readFileSync(f, "utf8") : null); } return pageCache.get(rel); };
for (const s of screens.values()) {
  const units = s.states?.length ? s.states.map((st) => [s.id + sep + st.key, st.renderings || {}]) : [[s.id, s.renderings || {}]];
  for (const [id, renderings] of units) {
    for (const [rid, t] of Object.entries(renderings)) {
      if (!renderingIds.includes(rid)) { errors.push(`${id}: rendering ${rid} is not declared in atlas.config.json`); continue; }
      const html = page(t.url);
      if (html === null) { errors.push(`${id}: ${rid} rendering file is missing: ${t.url}`); continue; }
      if (t.isolate && !html.includes(`id="${t.isolate}"`)) errors.push(`${id}: ${rid} rendering has no element with id ${t.isolate} in ${t.url}`);
    }
    /* a rendering fed by evidence is counted where its manifest is read, below */
    const drawnIds = config.renderings.filter((r) => !r.evidence).map((r) => r.id);
    const missing = drawnIds.filter((r) => !renderings[r]);
    if (missing.length === drawnIds.length) gaps.push(`no rendering at all: ${id}${s.missing?.["*"] ? " (reason recorded)" : " (no reason recorded)"}`);
    else if (missing.length) gaps.push(`${id}: no ${missing.join(", ")} rendering`);
  }
  if (s.thumb && !fs.existsSync(path.join(ROOT, s.thumb))) errors.push(`${s.id}: thumbnail is missing: ${s.thumb}`);
  for (const src of s.sources || []) if (src.path && !fs.existsSync(path.join(ROOT, src.path))) errors.push(`${s.id}: source does not exist: ${src.path}`);
}

/* scenarios */
const reached = new Set();
for (const sc of curated.scenarios) {
  if (!sc.title || !sc.actor || !sc.goal) errors.push(`scenario ${sc.id}: needs title, actor and goal`);
  if (!sc.steps?.length) errors.push(`scenario ${sc.id}: has no steps`);
  dup(sc.steps || [], `scenario ${sc.id} step`);
  (sc.steps || []).forEach((st, i) => {
    const scene = scenes.get(resolve(st.scene));
    if (!scene) { errors.push(`scenario ${sc.id} step ${i + 1}: scene ${st.scene} does not exist`); return; }
    reached.add(scene.screen);
    if (!st.title) errors.push(`scenario ${sc.id} step ${i + 1}: needs a title`);
    if (!st.do && i > 0) gaps.push(`scenario ${sc.id} step ${i + 1}: does not say what the person does to get here`);
    if (!st.expect) gaps.push(`scenario ${sc.id} step ${i + 1}: does not say what the person should see`);
    for (const src of st.sources || []) if (src.path && !fs.existsSync(path.join(ROOT, src.path))) errors.push(`scenario ${sc.id} step ${i + 1}: source does not exist: ${src.path}`);
  });
  for (const src of sc.sources || []) if (src.path && !fs.existsSync(path.join(ROOT, src.path))) errors.push(`scenario ${sc.id}: source does not exist: ${src.path}`);
}

/* links, decisions, review */
for (const l of curated.links) {
  if (!isEnd(l.from)) errors.push(`link from ${l.from}: not a screen or scene`);
  if (!isEnd(l.to)) errors.push(`link to ${l.to}: not a screen or scene`);
  if (l.kind && !LINK_KINDS.includes(l.kind)) errors.push(`link ${l.from} → ${l.to}: kind ${l.kind} is not one of ${LINK_KINDS.join(", ")}`);
  if (!l.action) gaps.push(`link ${l.from} → ${l.to}: does not say what the person does or what happens`);
}
for (const d of curated.decisions) {
  const t = d.target?.scene || d.target?.screen;
  /* a rule for a whole area names the area; it then applies to every screen in it */
  if (d.target?.area) { if (!curated.areas.some((a) => a.id === d.target.area)) errors.push(`decision ${d.id}: area ${d.target.area} is not declared`); }
  else if (!t || !isEnd(t)) errors.push(`decision ${d.id}: target ${t} is not a screen or scene; a decision is never dropped, re-point it`);
  if (d.target?.rendering && !renderingIds.includes(d.target.rendering)) errors.push(`decision ${d.id}: rendering ${d.target.rendering} is not declared`);
  if (!d.text || !d.status) errors.push(`decision ${d.id}: needs text and status`);
}
for (const c of review.comments || []) if (!scenes.has(resolve(c.target.scene))) errors.push(`comment ${c.id}: scene ${c.target.scene} is gone; the comment is kept, add an alias to where the scene went`);
for (const k of Object.keys(review.marks || {})) if (!scenes.has(resolve(k))) errors.push(`review mark on ${k}: scene is gone; the mark is kept, add an alias to where the scene went`);

/* the work list */
const stated = [...scenes.values()].filter((s) => s.intent?.goal || s.intent?.decision).length;
const unreached = [...screens.keys()].filter((id) => !reached.has(id));
if (unreached.length) gaps.push(`${unreached.length} of ${screens.size} screens are in no scenario`);
gaps.push(`${scenes.size - stated} of ${scenes.size} scenes have no stated purpose`);

const few = (list, n = 40) => (list.length > n ? [...list.slice(0, n), `… and ${list.length - n} more`] : list);
/* diagrams: each is data, answers one question, stays small, and agrees with the others */
const diagrams = json("data/curated/diagrams.json", []);
const basis = json("data/derived/diagram-basis.json", {});
const KINDS = ["actor", "capability", "external", "store", "state", "final", "question", "allow", "refuse", "note"];
const fits = (text) => { const out = [""]; for (const w of String(text || "").split(/\s+/)) { if ((out[out.length - 1] + " " + w).trim().length <= 24) out[out.length - 1] = (out[out.length - 1] + " " + w).trim(); else out.push(w); } return out.length <= 3; };
const dIds = new Map(diagrams.map((d) => [d.id, d]));
for (const d of diagrams) {
  const where = `diagram ${d.id}`;
  if (!d.question) errors.push(`${where}: no question; a diagram that answers no stated question cannot be checked for answering it`);
  if (!["overview", "lifecycle", "decision"].includes(d.type)) errors.push(`${where}: unknown type ${d.type}`);
  const nIds = new Set();
  for (const n of d.nodes || []) {
    if (nIds.has(n.id)) errors.push(`${where}: duplicate box ${n.id}`); nIds.add(n.id);
    if (!KINDS.includes(n.kind)) errors.push(`${where}: box ${n.id} has unknown kind ${n.kind}`);
    if (!fits(n.label)) errors.push(`${where}: label does not fit its box: “${n.label}”`);
    for (const s of n.scenes || []) if (!scenes.has(resolve(s)) && !screens.has(resolve(s))) errors.push(`${where}: box ${n.id} points at ${s}, which is not in the atlas`);
    if (n.detail && !dIds.has(n.detail)) errors.push(`${where}: box ${n.id} looks closer into ${n.detail}, which does not exist`);
    if (n.ref) {
      const [rd, rn] = n.ref.split("/"); const target = dIds.get(rd)?.nodes?.find((x) => x.id === rn);
      if (!target) errors.push(`${where}: box ${n.id} refers to ${n.ref}, which does not exist`);
      else if (!n.label.toLowerCase().includes(target.label.toLowerCase()) && !(n.summary || "").toLowerCase().includes(target.label.toLowerCase())) gaps.push(`${where}: box “${n.label}” refers to “${target.label}” in ${rd} and does not use that name`);
    }
    if (!(n.sources || []).length && !n.uncertain) gaps.push(`${where}: box “${n.label}” names no source and is not marked uncertain`);
    for (const s of n.sources || []) if (s.path && !fs.existsSync(path.join(ROOT, s.path.split("#")[0]))) errors.push(`${where}: source ${s.path} does not exist`);
  }
  for (const e of d.edges || []) {
    if (!nIds.has(e.from) || !nIds.has(e.to)) errors.push(`${where}: connection ${e.from} → ${e.to} has an end that is not a box`);
    for (const s of e.sources || []) if (s.path && !fs.existsSync(path.join(ROOT, s.path.split("#")[0]))) errors.push(`${where}: source ${s.path} does not exist`);
  }
  if ((d.nodes || []).length > 12) gaps.push(`${where}: ${d.nodes.length} boxes; split it and put the detail one level down`);
  if ((d.edges || []).length > 18) gaps.push(`${where}: ${d.edges.length} connections`);
  const linked = new Set((d.edges || []).flatMap((e) => [e.from, e.to]));
  for (const n of d.nodes || []) if (!linked.has(n.id) && d.nodes.length > 1) gaps.push(`${where}: box “${n.label}” is connected to nothing`);
  if (d.type === "lifecycle") {
    const out = new Set((d.edges || []).map((e) => e.from));
    for (const n of d.nodes || []) {
      if (n.kind === "final" && out.has(n.id)) errors.push(`${where}: “${n.label}” is drawn as a state that does not change again, and a transition leaves it`);
      if (n.kind === "state" && !out.has(n.id) && !n.uncertain) gaps.push(`${where}: nothing leaves “${n.label}”; is it final, or is a transition missing?`);
    }
  }
  if (d.type === "decision") {
    const out = new Set((d.edges || []).map((e) => e.from));
    for (const n of d.nodes || []) {
      if (n.kind === "question" && (d.edges || []).filter((e) => e.from === n.id).length < 2) gaps.push(`${where}: question “${n.label}” has fewer than two answers`);
      if (["allow", "refuse"].includes(n.kind) && out.has(n.id)) gaps.push(`${where}: outcome “${n.label}” leads on to something`);
    }
  }
  /* which diagrams a changed source may have made wrong */
  const then = basis[d.id];
  if (!then) gaps.push(`${where}: its sources have not been stamped (build/stamp.mjs); a later change to them will go unnoticed`);
  else for (const [p, digest] of Object.entries(then)) {
    const file = path.join(ROOT, p);
    const now = fileDigest(file);
    if (now !== digest) gaps.push(`${where}: source ${p} changed since the diagram was last checked against it`);
  }
}
/* a scene shows a thing in one state: it cannot sit under two states of one lifecycle */
{
  for (const d of diagrams.filter((x) => x.type === "lifecycle")) {
    const seen = new Map();
    for (const n of d.nodes || []) for (const s of n.scenes || []) { const k = resolve(s); if (scenes.has(k)) { if (seen.has(k) && seen.get(k) !== n.label) gaps.push(`diagram ${d.id}: scene ${k} is listed under two states, “${seen.get(k)}” and “${n.label}”`); seen.set(k, n.label); } }
  }
}

/* counterparts: screens that should mirror each other, and the ones deliberately left out */
{
  const cp = json("data/curated/counterparts.json", null);
  if (cp) {
    if (!cp.decision || !curated.decisions.some((d) => d.id === cp.decision)) errors.push("counterparts: names no recorded decision; a mirror rule is a person's decision and is recorded as one");
    const seen = new Set();
    for (const p of cp.pairs || []) {
      for (const id of [p.model, p.mirror]) { if (!screens.has(id)) errors.push(`counterparts: ${id} is not a screen`); if (seen.has(id)) gaps.push(`counterparts: ${id} is in more than one pair`); seen.add(id); }
      if (p.confidence === "guess") gaps.push(`counterparts: ${p.model} ↔ ${p.mirror} was inferred from names and nobody has confirmed it`);
    }
    for (const u of cp.unpaired || []) { if (!screens.has(u.screen)) errors.push(`counterparts: ${u.screen} is not a screen`); if (!u.why) gaps.push(`counterparts: ${u.screen} is left unpaired without a reason`); seen.add(u.screen); }
    for (const s of inventory.screens) if ((cp.between || []).includes(s.area) && !seen.has(s.id)) gaps.push(`counterparts: ${s.id} (${s.name}) is neither paired nor listed as unpaired`);
  }
}

/* findings: an agent's claims about scenes; verdicts: a person's answers to them */
const findings = json("data/findings/findings.json", []);
const findingIds = new Set();
for (const f of findings) {
  if (!f.id || findingIds.has(f.id)) errors.push(`finding ${f.id || "(no id)"}: missing or duplicate id`);
  findingIds.add(f.id);
  if (!f.scene || !scenes.has(resolve(f.scene))) errors.push(`finding ${f.id}: scene ${f.scene} is not in the atlas`);
  if (!f.claim) errors.push(`finding ${f.id}: no claim`);
  if (!(f.evidence || []).length) errors.push(`finding ${f.id}: no evidence; a finding without something to look at is an opinion`);
  /* A reviewer must have read what was already decided about the scene before challenging it. */
  const sid = resolve(f.scene), scr = scenes.get(sid)?.screen;
  for (const d of curated.decisions) {
    const t = resolve(d.target?.scene || d.target?.screen || "");
    if (!(t === sid || t === scr || (d.target?.area && d.target.area === screens.get(scr)?.area)) || (f.considered || []).includes(d.id)) continue;
    /* A decision made after a review round could not have been read by it: recheck, do not refuse. */
    if (f.round && [].concat(d.after ?? []).includes(f.round)) gaps.push(`finding ${f.id}: decision ${d.id} was recorded after round ${f.round}; check whether it answers the finding`);
    else errors.push(`finding ${f.id}: decision ${d.id} is recorded on this scene and the finding does not list it under "considered"`);
  }
  for (const e of f.evidence || []) if (e.path && !fs.existsSync(path.join(ROOT, e.path.split("#")[0]))) errors.push(`finding ${f.id}: evidence ${e.path} does not exist`);
  for (const s of [].concat(f.seen ?? [])) if (!SEEN[s]) errors.push(`finding ${f.id}: seen "${s}" is not one of ${Object.keys(SEEN).join(", ")}`);
}
/* the decision queue: findings grouped into questions answered once */
const queue = json("data/findings/queue.json", null);
{
  const q = checkQueue(queue, { findings, sceneExists: (s) => scenes.has(resolve(s)), pathExists: (p) => fs.existsSync(path.join(ROOT, p.split("#")[0])) });
  errors.push(...q.errors); gaps.push(...q.gaps);
}
const groupIds = new Set((queue?.groups || []).map((g) => g.id));
for (const k of Object.keys(review.verdicts || {})) if (!findingIds.has(k) && !groupIds.has(k)) gaps.push(`verdict on ${k}: the finding is gone; the verdict is kept`);
const index = groupIndex(queue);
const waiting = findings.filter((f) => !verdictFor(f, review.verdicts || {}, index)).length;
if (findings.length) console.log(`${findings.length} findings, ${waiting} waiting for a verdict`);
if (queue) console.log(`${(queue.groups || []).length} questions in the decision queue, ${(queue.groups || []).filter((g) => !(review.verdicts || {})[g.id]).length} unanswered`);
const unseen = findings.filter((f) => !f.seen).length;
if (unseen) gaps.push(`${unseen} finding(s) do not say what they were checked against (seen: drawing, code or running)`);
console.log(`${screens.size} screens, ${scenes.size} scenes, ${curated.scenarios.length} scenarios, ${curated.links.length} links, ${curated.decisions.length} decisions, ${(review.comments || []).length} comments, ${Object.keys(review.marks || {}).length} marks`);
if (gaps.length) console.log("\nGAPS\n" + few(gaps).map((g) => "  - " + g).join("\n"));
/* Evidence: renderings produced by something that ran (the application with fixtures, a recording),
   described by a manifest. A page of evidence must belong to a scene, exist, and say how it was made. */
for (const r of config.renderings || []) {
  if (!r.evidence) continue;
  const manifest = json(r.evidence, null);
  if (!manifest) { gaps.push(`rendering ${r.id}: no evidence yet at ${r.evidence}`); continue; }
  if (!manifest.mechanism) errors.push(`rendering ${r.id}: the evidence manifest does not say how the pages were made (mechanism)`);
  if (!["fixture", "live"].includes(manifest.kind)) errors.push(`rendering ${r.id}: the evidence manifest must say kind "fixture" or "live"`);
  const dir = path.dirname(path.join(ATLAS, r.evidence));
  let covered = 0;
  for (const e of manifest.scenes || []) {
    if (!scenes.has(e.scene)) { errors.push(`rendering ${r.id}: evidence for ${e.scene}, which is not a scene of this atlas`); continue; }
    if (e.ok === false || (e.problems || []).length) { gaps.push(`rendering ${r.id}: ${e.scene} was produced with problems: ${(e.problems || []).join("; ").slice(0, 200)}`); continue; }
    if (!e.file || !fs.existsSync(path.join(dir, e.file))) { errors.push(`rendering ${r.id}: ${e.scene} names a page that does not exist (${e.file})`); continue; }
    covered++;
  }
  console.log(`  evidence ${r.id}: ${covered} of ${scenes.size} scenes (${manifest.kind}; ${manifest.commit || "build not stated"})`);
  if (/dirty/.test(manifest.commit || "")) gaps.push(`rendering ${r.id}: the evidence was produced from uncommitted source (${manifest.commit})`);
}

if (errors.length) { console.error("\nERRORS\n" + errors.map((e) => "  - " + e).join("\n")); process.exit(1); }
if (process.argv.includes("--strict") && gaps.length) process.exit(2);
console.log("\nno errors");
