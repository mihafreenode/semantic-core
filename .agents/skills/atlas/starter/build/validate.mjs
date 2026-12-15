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
    const missing = renderingIds.filter((r) => !renderings[r]);
    if (missing.length === renderingIds.length) gaps.push(`no rendering at all: ${id}${s.missing?.["*"] ? " (reason recorded)" : " (no reason recorded)"}`);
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
  if (!t || !isEnd(t)) errors.push(`decision ${d.id}: target ${t} is not a screen or scene; a decision is never dropped, re-point it`);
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
console.log(`${screens.size} screens, ${scenes.size} scenes, ${curated.scenarios.length} scenarios, ${curated.links.length} links, ${curated.decisions.length} decisions, ${(review.comments || []).length} comments, ${Object.keys(review.marks || {}).length} marks`);
if (gaps.length) console.log("\nGAPS\n" + few(gaps).map((g) => "  - " + g).join("\n"));
if (errors.length) { console.error("\nERRORS\n" + errors.map((e) => "  - " + e).join("\n")); process.exit(1); }
if (process.argv.includes("--strict") && gaps.length) process.exit(2);
console.log("\nno errors");
