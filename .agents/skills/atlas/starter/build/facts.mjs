/* Atlas facts: turns the probe's measurements into things worth a reviewer's look.

     node <atlas>/build/facts.mjs            writes data/derived/facts.json and prints a summary

   A fact is something measured: it is true of the drawing. Whether it is a problem
   is not decided here. Every fact names the scenes it was seen in, so a reviewer can
   open them, and a kind, so that the same kind can be searched for everywhere at once.

   Kinds:
     overflow            the page is wider than the viewport
     clipped             text is cut off by its own box
     inert-rendering     nearly every control of a rendering is marked disabled: the drawing is a
                         picture, its disabled marks mean nothing, and availability of controls
                         cannot be read from it (disabled and never-enabled are then not reported)
     never-enabled       a control that is disabled in every drawn state of its screen
     disabled            a disabled control (listed per scene, for lifecycle review)
     viewport-only       a control that exists at one viewport and not at another
     rendering-differs   a control one rendering has and the other lacks
     layout-transform    within one rendering, a table is laid out differently at another width
                         (stacked into cards, or scrolling sideways), or a group changes its columns
     lost-at-width       labels, text, controls or help that the widest viewport shows and a
                         narrower one does not
     structure-differs   at the same width, two renderings build the scene differently: a table in
                         one and stacked cards in the other, other columns, other labels
     content-differs     at the widest viewport, text one rendering shows and the other lacks
     breakpoint          the widths at which a scene's layout changes differ between its renderings,
                         or from the widths most scenes of that rendering change at
     height-differs      the same words need more than twice the height in one rendering
     small-targets       at a narrow viewport one rendering's controls are small and the other's are not
     whitespace          the content uses under half of a wide viewport
     misaligned          blocks that start a few pixels off an edge many others share
     repeated            the same sentence three or more times on one screen
     heavy               far more to read than the other scenes
     action-not-from-here   a lifecycle diagram names an action, the scene shows a control with that
                         name, and the diagram has no such transition out of the state the scene shows
     action-not-offered  the diagram has a transition out of the scene's state and no rendering of
                         the scene shows a control with that name
     unmeasured          the probe saw nothing in a frame, or it did not load: nothing below is known
                         about that scene at that width, and nothing is concluded from it
     mirror-undrawn      a screen is recorded as the counterpart of another, the other is drawn in a
                         rendering and this one is not, or one of its states is not
     mirror-differs      a paired state is built differently from its counterpart in the same rendering
     still-there         a finding a person agreed with, or a decision, carries a check
                         ({ "absent": [text], "present": [text] }) and the drawing does not meet it:
                         not corrected yet, or corrected once and back again
     internal-term       a word from atlas.config.json review.internalTerms in visible text */
import fs from "node:fs";
import path from "node:path";

import { groupIndex, verdictFor } from "../viewer/queue.js";

const ATLAS = path.resolve(import.meta.dirname, "..");
const read = (p, d) => { try { return JSON.parse(fs.readFileSync(path.join(ATLAS, p), "utf8")); } catch { return d; } };
const config = read("atlas.config.json", {});
const probe = read("data/derived/probe.json", null);
if (!probe) { console.error("no data/derived/probe.json: open viewer/probe.html through the atlas server first"); process.exit(1); }

const SEP = config.sceneSeparator || "--";
const vps = probe.probed.viewports.map((v) => v.id);
const first = vps[0];
const terms = (config.review?.internalTerms || []).map((t) => t.toLowerCase());
const norm = (s) => (s || "").toLowerCase().replace(/\s+/g, " ").trim();
const facts = [];
const inventory = read("data/derived/inventory.json", { screens: [] });
const kindOfScreen = new Map((inventory.screens || []).map((s) => [s.id, s.kind]));
/* a dialog or a drawer is narrow on purpose; shown alone on a wide viewport it is mostly empty */
const OVERLAY = config.review?.overlayKinds || ["dialog", "drawer", "modal", "popover", "sheet", "panel"];
const isOverlay = (sceneId) => OVERLAY.includes(kindOfScreen.get(sceneId.split(SEP)[0]));
const unmeasuredList = [];
for (const [id, entry] of Object.entries(probe.scenes)) for (const [rid, per] of Object.entries(entry.renderings)) for (const [vp, m] of Object.entries(per)) {
  if (m.unmeasured || (!m.error && !(m.lines || []).length && !(m.controls || []).length)) { unmeasuredList.push([id, rid, vp, m.unmeasured || "nothing visible"]); per[vp] = { error: "unmeasured" }; }
}
const add = (kind, scene, rendering, detail, extra = {}) => facts.push({ kind, scene, rendering, detail, ...extra });
const addFact = add;
const pairsOf = (ids) => ids.flatMap((a, i) => ids.slice(i + 1).map((b) => [a, b]));

/* A static mock often disables every control so that nothing can be clicked. Such a
   rendering says nothing about which controls are available in which state. */
const inert = new Set();
{
  const tally = {};
  for (const entry of Object.values(probe.scenes)) for (const [rid, perVp] of Object.entries(entry.renderings)) {
    const t = (tally[rid] ||= { all: 0, off: 0 });
    for (const c of perVp[first]?.controls || []) if (/button/.test(c.kind)) { t.all++; if (c.disabled) t.off++; }
  }
  for (const [rid, t] of Object.entries(tally)) if (t.all >= 10 && t.off / t.all >= 0.8) {
    inert.add(rid);
    add("inert-rendering", null, rid, `${t.off} of ${t.all} buttons are marked disabled; availability of controls cannot be read from this rendering`);
  }
}

const byScreen = new Map();
const words = [];
for (const [id, entry] of Object.entries(probe.scenes)) {
  const screen = id.split(SEP)[0];
  for (const [rid, perVp] of Object.entries(entry.renderings)) {
    const base = perVp[first] || {};
    if (base.error) { add("probe-error", id, rid, base.error); continue; }
    for (const vp of vps) {
      const m = perVp[vp]; if (!m || m.error) continue;
      if (m.overflowX > 4) add("overflow", id, rid, `${m.overflowX}px wider than the ${vp} viewport`, { viewport: vp, outside: m.outside });
      if (m.clippedCount) add("clipped", id, rid, `${m.clippedCount} cut-off text(s) at ${vp}`, { viewport: vp, examples: m.clipped.slice(0, 4) });
    }
    if (!inert.has(rid)) for (const c of base.controls || []) if (c.disabled && c.label) add("disabled", id, rid, c.label, { title: c.title });
    for (const r of base.repeated || []) add("repeated", id, rid, `${r.times}×: ${r.text}`);
    if (base.words != null) words.push({ id, rid, words: base.words });
    const text = norm(base.text);
    for (const t of terms) if (text.includes(t)) add("internal-term", id, rid, t);

    /* a control present at one viewport and absent at another */
    const sets = Object.fromEntries(vps.map((vp) => [vp, new Set((perVp[vp]?.controls || []).map((c) => norm(c.label)).filter(Boolean))]));
    for (const vp of vps) for (const label of sets[vp]) {
      const missing = vps.filter((o) => !sets[o].has(label));
      if (missing.length && missing.length < vps.length && vp === vps.find((o) => sets[o].has(label))) add("viewport-only", id, rid, label, { presentAt: vps.filter((o) => sets[o].has(label)), absentAt: missing });
    }
    const key = screen + "|" + rid;
    if (!byScreen.has(key)) byScreen.set(key, []);
    byScreen.get(key).push({ id, controls: base.controls || [] });
  }
  /* what one rendering offers and the other does not */
  const rids = Object.keys(entry.renderings).filter((r) => entry.renderings[r][first] && !entry.renderings[r][first].error);
  for (const [ra, rb] of pairsOf(rids)) {
    const [a, b] = [ra, rb].map((r) => new Set((entry.renderings[r][first].controls || []).filter((c) => /button/.test(c.kind)).map((c) => norm(c.label)).filter(Boolean)));
    const onlyA = [...a].filter((x) => !b.has(x)), onlyB = [...b].filter((x) => !a.has(x));
    if (onlyA.length || onlyB.length) add("rendering-differs", id, null, `${ra} only: ${onlyA.join(" | ") || "—"}; ${rb} only: ${onlyB.join(" | ") || "—"}`, { between: [ra, rb] });
  }
}

/* The same scene at several widths and in several renderings. */
const widthOf = Object.fromEntries(probe.probed.viewports.map((v) => [v.id, v.width]));
const tableSig = (st) => (st?.tables || []).map((t) => t.mode).join("+") || "none";
const bpTally = {};
for (const [id, entry] of Object.entries(probe.scenes)) {
  const rids = Object.keys(entry.renderings).filter((r) => !entry.renderings[r][first]?.error && entry.renderings[r][first]?.structure);
  for (const rid of rids) {
    const perVp = entry.renderings[rid], wide = perVp[first];
    for (const vp of vps.slice(1)) {
      const m = perVp[vp]; if (!m?.structure) continue;
      const a = wide.structure, b = m.structure;
      a.tables.forEach((t, i) => {
        const u = b.tables[i];
        if (u && u.mode !== t.mode) add("layout-transform", id, rid, `table “${t.headers.slice(0, 3).join(", ") || "no headers"}…” is ${t.mode} at ${first} and ${u.mode} at ${vp}${u.headersVisible < t.headersVisible ? (u.mode === "stacked" && u.labelled >= u.cols - 1 && u.cols > 1 ? "; each stacked value keeps its label" : `; ${t.headersVisible - u.headersVisible} column heading(s) disappear${u.mode === "stacked" ? ` and ${u.labelled || 0} of ${u.cols} stacked values carry a label` : ""}`) : ""}`, { viewport: vp, pattern: `${rid}: table ${t.mode}→${u.mode} at ${vp}`, height: [a.height, b.height] });
      });
      const relabelled = new Set(a.tables.flatMap((t, i) => { const u = b.tables[i]; return u && u.mode === "stacked" && u.cols > 1 && u.labelled >= u.cols - 1 ? t.headers : []; }));
      const lostLabels = a.labels.filter((l) => !b.labels.includes(l) && !relabelled.has(l));
      const lostLines = (wide.lines || []).filter((l) => !(m.lines || []).includes(l) && !lostLabels.includes(l));
      const lostControls = [...new Set((wide.controls || []).map((c) => norm(c.label)).filter(Boolean))].filter((l) => !(m.controls || []).some((c) => norm(c.label) === l));
      if (lostLabels.length) add("lost-at-width", id, rid, `${lostLabels.length} label(s) not shown at ${vp}: ${lostLabels.slice(0, 5).join(" | ")}`, { viewport: vp, what: "labels", pattern: `${rid}: labels lost at ${vp}` });
      if (lostLines.length) add("lost-at-width", id, rid, `${lostLines.length} text(s) not shown at ${vp}: ${lostLines.slice(0, 4).map((l) => l.slice(0, 50)).join(" | ")}`, { viewport: vp, what: "text", pattern: `${rid}: text lost at ${vp}` });
      if (lostControls.length) add("lost-at-width", id, rid, `${lostControls.length} control(s) not shown at ${vp}: ${lostControls.slice(0, 5).join(" | ")}`, { viewport: vp, what: "controls", pattern: `${rid}: controls lost at ${vp}` });
      if (b.help < a.help) add("lost-at-width", id, rid, `${a.help - b.help} help affordance(s) not shown at ${vp}`, { viewport: vp, what: "help", pattern: `${rid}: help lost at ${vp}` });
    }
    for (const vp of vps) {
      const st = perVp[vp]?.structure; if (!st) continue;
      if (widthOf[vp] >= 1000 && st.used > 0 && st.used < 50 && !isOverlay(id)) add("whitespace", id, rid, `content uses ${st.used}% of the ${vp} width`, { viewport: vp });
      if (st.offEdge >= 2) add("misaligned", id, rid, `${st.offEdge} block(s) start a few pixels off a shared edge at ${vp}`, { viewport: vp });
    }
    for (const b of wide.breakpoints || []) { const k = rid + "|" + b.between[0]; (bpTally[k] ||= []).push(id); }
  }
  for (const [ra, rb] of pairsOf(rids)) {
    const add = (kind, scene, rid, text, extra = {}) => addFact(kind, scene, rid, text, { between: [ra, rb], ...extra });
    for (const vp of vps) {
      const a = entry.renderings[ra][vp]?.structure, b = entry.renderings[rb][vp]?.structure; if (!a || !b) continue;
      if (tableSig(a) !== tableSig(b)) add("structure-differs", id, null, `at ${vp}: ${ra} lays its table(s) out as ${tableSig(a)}, ${rb} as ${tableSig(b)}`, { viewport: vp, pattern: `table ${tableSig(a)} vs ${tableSig(b)} at ${vp}` });
      else a.tables.forEach((t, i) => { const u = b.tables[i]; if (u && (t.cols !== u.cols || t.headers.join("|") !== u.headers.join("|"))) add("structure-differs", id, null, `at ${vp}: table columns differ: ${ra} ${t.cols} (${t.headers.slice(0, 6).join(", ")}), ${rb} ${u.cols} (${u.headers.slice(0, 6).join(", ")})`, { viewport: vp }); });
      const la = a.labels.filter((l) => !b.labels.includes(l)), lb = b.labels.filter((l) => !a.labels.includes(l));
      if ((la.length || lb.length) && tableSig(a) === tableSig(b)) add("structure-differs", id, null, `at ${vp}: labels only in ${ra}: ${la.slice(0, 5).join(" | ") || "—"}; only in ${rb}: ${lb.slice(0, 5).join(" | ") || "—"}`, { viewport: vp });
    }
    for (const vp of vps) {
      /* the same words, and one rendering needs more than twice the height for them */
      const ma = entry.renderings[ra][vp], mb = entry.renderings[rb][vp]; if (!ma?.structure || !mb?.structure) continue;
      const la = new Set(ma.lines || []), lb = new Set(mb.lines || []), both = [...la].filter((l) => lb.has(l)).length;
      const ha = ma.structure.height, hb = mb.structure.height;
      if (both >= 3 && both / Math.max(la.size, lb.size) > 0.7 && Math.max(ha, hb) > 2 * Math.min(ha, hb) && Math.max(ha, hb) > 400) add("height-differs", id, null, `at ${vp} the same content is ${ha} px tall in ${ra} and ${hb} px in ${rb}`, { viewport: vp, pattern: `${ha > hb ? ra : rb} more than twice as tall at ${vp}` });
      const sa = ma.smallTargets || 0, sb = mb.smallTargets || 0;
      if (widthOf[vp] < 600 && (sa >= 3) !== (sb >= 3)) add("small-targets", id, sa > sb ? ra : rb, `at ${vp} ${Math.max(sa, sb)} control(s) are under 32 px in ${sa > sb ? ra : rb} and ${Math.min(sa, sb)} in ${sa > sb ? rb : ra}`, { viewport: vp, pattern: `${sa > sb ? ra : rb}: small controls at ${vp}` });
    }
    const A = entry.renderings[ra][first].lines || [], B = entry.renderings[rb][first].lines || [];
    const oa = A.filter((l) => !B.includes(l)), ob = B.filter((l) => !A.includes(l));
    if (oa.length + ob.length) add("content-differs", id, null, `${oa.length} text(s) only in ${ra}, ${ob.length} only in ${rb}`, { viewport: first, examples: { [ra]: oa.slice(0, 4).map((l) => l.slice(0, 70)), [rb]: ob.slice(0, 4).map((l) => l.slice(0, 70)) } });
    const wa = (entry.renderings[ra][first].breakpoints || []).map((b) => b.between[0]), wb = (entry.renderings[rb][first].breakpoints || []).map((b) => b.between[0]);
    if (wa.join() !== wb.join() && (wa.length || wb.length)) add("breakpoint", id, null, `layout changes at ${wa.map((w) => `${w}–${w + 40}`).join(", ") || "no width"} px in ${ra} and at ${wb.map((w) => `${w}–${w + 40}`).join(", ") || "no width"} px in ${rb}`, { widths: { [ra]: wa, [rb]: wb } });
  }
}
/* a width at which only a few scenes of a rendering change is worth a look */
{
  const perRid = {};
  for (const [k, list] of Object.entries(bpTally)) { const [rid, w] = k.split("|"); (perRid[rid] ||= []).push([Number(w), list]); }
  for (const [rid, rows] of Object.entries(perRid)) {
    const most = Math.max(...rows.map(([, l]) => l.length));
    for (const [w, list] of rows) if (list.length <= 2 && most >= 8) for (const id of list) add("breakpoint", id, rid, `layout changes between ${w} and ${w + 40} px; only ${list.length} scene(s) of this rendering change there`, { width: w });
  }
  facts.breakpoints = Object.fromEntries(Object.entries(perRid).map(([rid, rows]) => [rid, Object.fromEntries(rows.sort((a, b) => b[0] - a[0]).map(([w, l]) => [w + 40, l.length]))]));
}

/* One pattern seen on many scenes is one thing to decide, not many. A project records
   what it has decided in atlas.config.json review.adaptations:
     { "kind": "layout-transform", "rendering": "design", "match": "stacked", "reason": "…", "decision": "D-007" } */
{
  const tally = {};
  for (const f of facts) if (f.pattern) (tally[f.pattern] ||= new Set()).add(f.scene);
  const accepted = config.review?.adaptations || [];
  for (const f of facts) {
    if (f.pattern) f.sharedWith = tally[f.pattern].size;
    const hit = accepted.find((a) => a.kind === f.kind && (!a.rendering || a.rendering === f.rendering) && (!a.viewport || a.viewport === f.viewport) && (!a.match || new RegExp(a.match, "i").test(f.detail)));
    if (hit) f.explained = { reason: hit.reason, ...(hit.decision ? { decision: hit.decision } : {}), ...(hit.source ? { source: hit.source } : {}) };
  }
}

/* disabled wherever it is drawn */
for (const [key, list] of byScreen) {
  if (list.length < 2) continue;
  const [screen, rid] = key.split("|");
  if (inert.has(rid)) continue;
  const seen = new Map();
  for (const s of list) for (const c of s.controls) {
    const l = norm(c.label); if (!l) continue;
    const e = seen.get(l) || { on: 0, off: 0 }; c.disabled ? e.off++ : e.on++; seen.set(l, e);
  }
  for (const [label, e] of seen) if (e.off >= 2 && e.on === 0) add("never-enabled", screen, rid, label, { states: list.length, disabledIn: e.off });
}

/* far more to read than its peers */
if (words.length > 8) {
  const sorted = words.map((w) => w.words).sort((a, b) => a - b);
  const p90 = sorted[Math.floor(sorted.length * 0.9)], median = sorted[Math.floor(sorted.length / 2)];
  for (const w of words) if (w.words > p90) add("heavy", w.id, w.rid, `${w.words} words; the median scene has ${median}`);
}

/* What a lifecycle diagram permits, against the controls a scene draws. The match is by
   name, so a control worded differently from the diagram shows up here too: that is a
   naming difference to settle, in the drawing or in the diagram. */
{
  const everyDiagram = read("data/curated/diagrams.json", []);
  const diagrams = everyDiagram.filter((d) => d.type === "lifecycle");
  /* only what a person does is looked for on a screen; what happens by itself has no control */
  const people = new Set(everyDiagram.flatMap((d) => d.nodes.filter((n) => n.kind === "actor").map((n) => norm(n.label))));
  /* an edge may name the control exactly (`control`); otherwise the first word of its label, the verb, is looked for */
  const verb = (t) => t.split(/\W+/).find((w) => w.length > 2 && !["the", "this", "that"].includes(w)) || t;
  const byPerson = (e) => e.actor && (!people.size || norm(e.actor).split(/\s*(?:,|\/| or | and )\s*/).some((a) => people.has(a)));
  const aliases = read("data/curated/aliases.json", {});
  const resolve = (id) => { let x = id, n = 0; while (aliases[x] && n++ < 8) x = aliases[x]; return x; };
  for (const d of diagrams) {
    const all = new Set(d.edges.map((e) => norm(e.label)).filter(Boolean));
    for (const n of d.nodes) {
      const here = new Set(d.edges.filter((e) => e.from === n.id && !e.uncertain && byPerson(e)).map((e) => norm(e.control || e.label)).filter(Boolean));
      const maybe = new Set(d.edges.filter((e) => e.from === n.id).map((e) => norm(e.label)).filter(Boolean));
      /* a state is shown on several screens and an action lives on one of them: the action is
         missing only when no screen that shows the state offers it */
      const measured = [], offered = new Set();
      for (const sid of n.scenes || []) {
        const entry = probe.scenes[resolve(sid)]; if (!entry) continue;
        measured.push(resolve(sid));
        const drawn = new Set(Object.values(entry.renderings).flatMap((r) => (r[first]?.controls || []).map((c) => norm(c.label))).filter(Boolean));
        for (const a of all) if (!maybe.has(a) && drawn.has(a)) add("action-not-from-here", resolve(sid), null, `“${a}” is drawn, and ${d.title} has no “${a}” out of “${n.label}”`, { diagram: d.id, node: n.id });
        for (const a of here) if ([...drawn].some((c) => c.includes(a) || a.includes(c) || c.split(/\W+/).includes(verb(a)))) offered.add(a);
      }
      if (measured.length) for (const a of here) if (!offered.has(a)) add("action-not-offered", measured[0], null, `${d.title} allows “${a}” from “${n.label}”; none of the ${measured.length} scene(s) that show this state draws a control with that name`, { diagram: d.id, node: n.id, scenes: measured });
    }
  }
}

for (const [id, rid, vp, why] of unmeasuredList) add("unmeasured", id, rid, `not measured at ${vp}: ${why}. Run the probe again for this scene`, { viewport: vp });

/* Counterparts: screens the owner has said should mirror each other (data/curated/counterparts.json).
   The comparison is of what is drawn and how it is built. A named exception is left alone. */
{
  const cp = read("data/curated/counterparts.json", null);
  if (cp?.pairs?.length) {
    const byId = new Map((inventory.screens || []).map((s) => [s.id, s]));
    const rids = cp.renderings || Object.keys(probe.scenes[Object.keys(probe.scenes)[0]]?.renderings || {});
    const statesOf = (s) => (s.states?.length ? s.states : [{ key: null }]).map((st) => ({ key: st.key, label: st.label || st.key, id: st.key ? s.id + SEP + st.key : s.id, has: (rid) => !!(st.renderings || s.renderings || {})[rid] }));
    const builtAs = (m) => { if (!m?.structure) return null; const t = m.structure.tables || [], g = m.structure.groups || [];
      return [t.length ? `${t.length} table(s): ${t.map((x) => x.mode).join(", ")}` : "no table", g.length ? `card groups in ${g.map((x) => x.columns).join("/")} column(s)` : "no card groups"].join(", "); };
    for (const pair of cp.pairs) {
      const a = byId.get(pair.model), b = byId.get(pair.mirror); if (!a || !b) continue;
      const sa = statesOf(a), sb = statesOf(b), tag = { counterpart: true, decision: cp.decision, pair: [a.id, b.id] };
      for (const rid of rids) {
        /* either side may be the one that is behind: the rule says they match, not which is finished */
        for (const [x, sx, y, sy] of [[a, sa, b, sb], [b, sb, a, sa]]) {
          const drawnX = sx.filter((s) => s.has(rid)), drawnY = sy.filter((s) => s.has(rid));
          if (drawnX.length && !drawnY.length) add("mirror-undrawn", sy[0].id, rid, `“${y.name}” has no ${rid} rendering at all; its counterpart “${x.name}” has ${drawnX.length} state(s) drawn`, { ...tag, pattern: `counterpart has no ${rid} rendering` });
          else if (drawnX.length) for (const s of sy.filter((s) => !s.has(rid))) add("mirror-undrawn", s.id, rid, `state “${s.label}” of “${y.name}” has no ${rid} rendering; its counterpart “${x.name}” is drawn in ${rid}`, { ...tag, pattern: `state without a ${rid} rendering where the counterpart has one` });
        }
        if (!sa.some((s) => s.has(rid)) && !sb.some((s) => s.has(rid))) add("mirror-undrawn", sb[0].id, rid, `neither “${b.name}” nor its counterpart “${a.name}” has a ${rid} rendering`, { ...tag, pattern: `neither counterpart has a ${rid} rendering` });
        const map = pair.states || Object.fromEntries(sa.filter((s) => sb.some((t) => t.key === s.key)).map((s) => [s.key, s.key]));
        for (const [ka, kb] of Object.entries(map)) {
          const x = sa.find((s) => String(s.key) === ka), y = sb.find((s) => String(s.key) === kb); if (!x || !y || !x.has(rid) || !y.has(rid)) continue;
          if (pair.except) continue;
          /* one fact per pair of states: where it differs first, and at which other widths */
          const diff = vps.map((vp) => [vp, builtAs(probe.scenes[x.id]?.renderings?.[rid]?.[vp]), builtAs(probe.scenes[y.id]?.renderings?.[rid]?.[vp])]).filter(([, bx, by]) => bx && by && bx !== by);
          if (diff.length) add("mirror-differs", y.id, rid, `“${b.name} — ${y.label}” is built differently from its counterpart “${a.name} — ${x.label}” at ${diff.map((d) => d[0]).join(", ")}. At ${diff[0][0]}: ${diff[0][2]}; the counterpart: ${diff[0][1]}`, { ...tag, viewport: diff[0][0], other: x.id, at: diff.map((d) => d[0]) });
        }
      }
    }
  }
}

/* Agreed corrections and recorded decisions, checked against what is drawn now. */
{
  const findings = read("data/findings/findings.json", []);
  const verdicts = read("data/review/review.json", {}).verdicts || {};
  const index = groupIndex(read("data/findings/queue.json", null));
  const aliases = read("data/curated/aliases.json", {});
  const resolve = (id) => { let x = id, n = 0; while (aliases[x] && n++ < 8) x = aliases[x]; return x; };
  const checked = [
    ...findings.filter((f) => f.check && verdictFor(f, verdicts, index)?.verdict === "agree").map((f) => ({ ...f, what: "agreed finding " + f.id })),
    ...read("data/curated/decisions.json", []).filter((d) => d.check && d.target?.scene).map((d) => ({ scene: d.target.scene, rendering: d.target.rendering, check: d.check, what: "decision " + d.id })),
  ];
  for (const c of checked) {
    const entry = probe.scenes[resolve(c.scene)]; if (!entry) continue;
    for (const [rid, perVp] of Object.entries(entry.renderings)) {
      if (c.rendering && c.rendering !== "both" && c.rendering !== rid) continue;
      const text = norm(perVp[first]?.text);
      for (const t of c.check.absent || []) if (text.includes(norm(t))) add("still-there", resolve(c.scene), rid, `${c.what}: “${t}” should be gone and is visible`);
      for (const t of c.check.present || []) if (!text.includes(norm(t))) add("still-there", resolve(c.scene), rid, `${c.what}: “${t}” should be visible and is not`);
    }
  }
}

const counts = {};
for (const f of facts) counts[f.kind] = (counts[f.kind] || 0) + 1;
const unexplained = facts.filter((f) => !f.explained).length;
const out = JSON.stringify({ from: "data/derived/probe.json", counts, breakpoints: facts.breakpoints, facts }, null, 1) + "\n";
const file = path.join(ATLAS, "data", "derived", "facts.json");
const tmp = file + "." + process.pid + ".tmp";
fs.writeFileSync(tmp, out);
if (fs.statSync(tmp).size !== Buffer.byteLength(out)) { console.error("short write"); process.exit(1); }
fs.renameSync(tmp, file);
console.log(`${facts.length} facts from ${Object.keys(probe.scenes).length} scenes`);
for (const [k, n] of Object.entries(counts).sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  ${k}`);
console.log(`${unexplained} unexplained, ${facts.length - unexplained} covered by a recorded adaptation`);
console.log("These are measurements. None of them is a verdict.");
