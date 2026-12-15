/* Atlas viewer. Plain modules, no build, no dependencies.

   It reads the data contract (atlas.config.json, data/derived, data/curated,
   data/review) and knows nothing about the application it shows: every
   project-specific fact arrives as data. */

const BASE = new URL("..", import.meta.url);          // the atlas directory
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === "class") n.className = v;
    else if (k === "text") n.textContent = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? "" : v);
  }
  for (const kid of kids.flat()) if (kid !== null && kid !== undefined && kid !== false) n.append(kid);
  return n;
};
const $ = (id) => document.getElementById(id);
const getJson = async (rel, fallback) => {
  const r = await fetch(new URL(rel, BASE), { cache: "no-store" });
  if (!r.ok) { if (fallback !== undefined) return fallback; throw new Error(rel + ": " + r.status); }
  return r.json();
};

/* ---------- model ---------- */

const A = { config: null, screens: new Map(), scenes: new Map(), scenarios: [], links: [], decisions: [], areas: [], review: null, problems: [] };
let serverBacked = true;

async function load() {
  const [config, inventory, areas, scenes, scenarios, links, decisions, aliases] = await Promise.all([
    getJson("atlas.config.json"),
    getJson("data/derived/inventory.json"),
    getJson("data/curated/areas.json", []),
    getJson("data/curated/scenes.json", []),
    getJson("data/curated/scenarios.json", []),
    getJson("data/curated/links.json", []),
    getJson("data/curated/decisions.json", []),
    getJson("data/curated/aliases.json", {}),
  ]);
  A.config = config; A.aliases = aliases; A.problems = [];
  A.screens = new Map(inventory.screens.map((s) => [s.id, s]));
  A.derivedAt = inventory.derived;

  /* Every drawn state of every screen is a scene without anyone writing it down.
     A curated scene with the same id adds to it; a curated scene with a new id is a new scene. */
  A.scenes = new Map();
  for (const s of A.screens.values()) {
    if (!s.states?.length) A.scenes.set(s.id, { id: s.id, screen: s.id, state: null, implicit: true });
    for (const st of s.states || []) {
      const id = sceneIdOf(s.id, st.key);
      A.scenes.set(id, { id, screen: s.id, state: st.key, implicit: true });
    }
  }
  for (const c of scenes) {
    const base = A.scenes.get(c.id) || {};
    A.scenes.set(c.id, { ...base, ...c, implicit: false });
    if (!A.screens.has(c.screen ?? base.screen)) A.problems.push(`scene ${c.id}: screen ${c.screen} is not in the inventory`);
  }
  A.scenarios = scenarios; A.links = links; A.decisions = decisions;

  const known = new Map(areas.map((a, i) => [a.id, { ...a, order: i }]));
  for (const s of A.screens.values()) if (!known.has(s.area)) known.set(s.area, { id: s.area, name: s.area, order: known.size });
  A.areas = [...known.values()].sort((a, b) => a.order - b.order);

  try {
    const r = await fetch("/__atlas/review", { cache: "no-store" });
    if (!r.ok) throw new Error(String(r.status));
    A.review = await r.json();
  } catch {
    serverBacked = false;
    A.review = await getJson("data/review/review.json", { version: 1, comments: [], marks: {} });
  }
  A.review.comments ||= []; A.review.marks ||= {};
}

const sceneIdOf = (screen, state) => (state ? `${screen}${A.config.sceneSeparator || "--"}${state}` : screen);
const resolveId = (id) => { let x = id, n = 0; while (A.aliases?.[x] && n++ < 8) x = A.aliases[x]; return x; };
const sceneOf = (id) => A.scenes.get(resolveId(id));
const screenOf = (scene) => A.screens.get(scene.screen);
const stateOf = (scene) => (screenOf(scene)?.states || []).find((s) => s.key === scene.state) || null;
const sceneTitle = (scene) => scene.title || [screenOf(scene)?.name || scene.screen, stateOf(scene)?.label].filter(Boolean).join(" — ");
const renderingOf = (scene, rid) => (stateOf(scene)?.renderings || screenOf(scene)?.renderings || {})[rid] || null;
/* A link end may name a screen or a scene. */
const endScreen = (id) => (A.screens.has(resolveId(id)) ? resolveId(id) : sceneOf(id)?.screen);

/* What a review mark was given to: when this changes, the mark is shown as stale, never silently kept or dropped. */
function fingerprint(scene) {
  const st = stateOf(scene);
  /* Content only, no identities: renaming a scene is not a change to what was reviewed. */
  const body = JSON.stringify([scene.ui || null, scene.intent || null, st?.label || null, Object.keys(st?.renderings || screenOf(scene)?.renderings || {}).sort(), st?.digest || screenOf(scene)?.digest || null]);
  let h = 5381;
  for (let i = 0; i < body.length; i++) h = ((h << 5) + h + body.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

/* ---------- location and session ---------- */

const loc = { view: "map", scenario: null, step: 0, scene: null, r: null, vp: null };
function parseHash() {
  const [pathPart, query = ""] = location.hash.replace(/^#\/?/, "").split("?");
  const p = pathPart.split("/").map(decodeURIComponent);
  const q = new URLSearchParams(query);
  loc.r = q.get("r") || localStorage.getItem("atlas.r") || "both";
  loc.vp = q.get("vp") || localStorage.getItem("atlas.vp") || A.config.viewports[0].id;
  loc.scenario = null; loc.scene = null; loc.step = 0;
  if (p[0] === "run" && p[1]) { loc.view = "run"; loc.scenario = p[1]; loc.step = Math.max(0, Number(p[2] || 1) - 1); }
  else if (p[0] === "scene" && p[1]) { loc.view = "scene"; loc.scene = p[1]; }
  else { loc.view = "map"; loc.scenario = q.get("scenario"); }
}
function go(pathPart, extra = {}) {
  const q = new URLSearchParams({ r: loc.r, vp: loc.vp, ...extra });
  location.hash = "#/" + pathPart + "?" + q;
}
const here = () => location.hash.replace(/^#\/?/, "").split("?")[0] || "map";

/* The state a person builds up while looking at a scene: what is selected, which details are open.
   It belongs to the scene, not to a rendering, which is why switching rendering keeps it. */
const session = JSON.parse(sessionStorage.getItem("atlas.session") || "{}");
function ui(scene) {
  if (!session[scene.id]) session[scene.id] = { selected: scene.ui?.selected ?? null, open: [...(scene.ui?.open || [])] };
  return session[scene.id];
}
const keepSession = () => sessionStorage.setItem("atlas.session", JSON.stringify(session));

/* ---------- review persistence ---------- */

let saveTimer = null;
function saveReview() {
  clearTimeout(saveTimer);
  $("save").textContent = "saving…";
  saveTimer = setTimeout(async () => {
    if (!serverBacked) {
      $("save").textContent = "not saved: open the atlas through its server";
      $("save").classList.add("bad");
      return;
    }
    const r = await fetch("/__atlas/review", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...A.review, base: A.review.revision ?? 0 }) });
    const body = await r.json().catch(() => ({}));
    if (r.ok) { A.review.revision = body.revision; $("save").textContent = "saved"; $("save").classList.remove("bad"); }
    else { $("save").textContent = body.error || "save failed"; $("save").classList.add("bad"); }
  }, 250);
}
const commentsFor = (sceneId) => A.review.comments.filter((c) => resolveId(c.target.scene) === sceneId);
const markFor = (scene) => {
  const m = A.review.marks[scene.id] || Object.entries(A.review.marks).find(([k]) => resolveId(k) === scene.id)?.[1];
  if (!m) return null;
  return { ...m, stale: m.fingerprint !== fingerprint(scene) };
};

/* ---------- frames ---------- */

let picking = null;      // a callback while the reviewer is choosing an element to comment on
const frames = new Set();

function frameFor(scene, rid, viewport, { overlay = false } = {}) {
  const rendering = A.config.renderings.find((r) => r.id === rid);
  const target = renderingOf(scene, rid);
  const box = el("section", { class: "frame" + (overlay ? " overlay" : ""), "data-rendering": rid });
  box.append(el("header", { class: "frame-head" }, el("span", { class: "tag", text: rendering.label }), el("span", { class: "frame-title", text: overlay ? sceneTitle(scene) : "" }),
    target ? el("a", { class: "open", href: "/" + target.url + (target.hash ? "#" + target.hash : target.isolate ? "#" + target.isolate : ""), target: "_blank", rel: "noopener", text: "open source ↗" }) : null));
  if (!target) {
    const why = screenOf(scene)?.missing?.[rid] || screenOf(scene)?.missing?.["*"];
    box.append(el("div", { class: "absent" }, el("strong", { text: `No ${rendering.label.toLowerCase()} rendering of this scene.` }), why ? el("p", { text: why }) : null));
    return box;
  }
  const width = overlay ? Math.min(viewport.width, viewport.overlayWidth || 520) : viewport.width;
  const scaler = el("div", { class: "scaler" });
  const iframe = el("iframe", { title: `${rendering.label}: ${sceneTitle(scene)}`, loading: "eager" });
  iframe.style.width = width + "px"; iframe.style.height = viewport.height + "px";
  scaler.append(iframe); box.append(scaler);

  const fit = () => {
    const s = Math.min(1, scaler.clientWidth / width);
    iframe.style.transform = `scale(${s})`;
    scaler.style.height = iframe.offsetHeight * s + "px";
  };
  const record = { iframe, scene, rid, fit };
  frames.add(record);
  new ResizeObserver(fit).observe(scaler);

  iframe.addEventListener("load", () => {
    let doc;
    try { doc = iframe.contentDocument; } catch { return; }
    if (!doc?.body) return;
    prepare(doc, target, rendering);
    const grow = () => { iframe.style.height = Math.max(overlay ? 200 : viewport.height, doc.documentElement.scrollHeight) + "px"; fit(); };
    grow(); setTimeout(grow, 300);
    applySelection(record);
    doc.addEventListener("click", (e) => onFrameClick(e, record), true);
  });
  iframe.src = "/" + target.url + (target.hash ? "#" + target.hash : "");
  return box;
}

/* Show one scene out of a page that draws many: hide everything that is not on the path to it,
   and flatten the path, so that a page laid out as navigation-plus-content does not leave the
   scene squeezed into the navigation's column. One rendering may be served by several page
   families with different chrome; a target names its family with `frame`. */
function prepare(doc, target, renderingDef) {
  const rendering = { ...renderingDef, ...(target.frame ? A.config.frames?.[target.frame] || {} : {}) };
  const style = doc.createElement("style");
  style.textContent = `
    [data-atlas-hidden]{display:none !important}
    [data-atlas-path]{display:block !important;width:auto !important;max-width:none !important;margin:0 !important;padding:0 !important;border:0 !important;box-shadow:none !important}
    html,body{margin:0 !important;padding:0 !important}
    [data-atlas-selected]{outline:3px solid #d9480f !important; outline-offset:-3px; background-image:linear-gradient(#d9480f1f,#d9480f1f) !important}
    [data-atlas-pick] *{cursor:crosshair !important}
    ${(rendering.css || "")}`;
  doc.head.append(style);
  for (const sel of rendering.hide || []) doc.querySelectorAll(sel).forEach((n) => n.setAttribute("data-atlas-hidden", ""));
  if (target.isolate) {
    const keep = doc.getElementById(target.isolate);
    if (keep) {
      for (let n = keep; n && n !== doc.body; n = n.parentElement) {
        if (n !== keep && rendering.flatten !== false) n.setAttribute("data-atlas-path", "");
        for (const sib of n.parentElement.children) if (sib !== n && !["STYLE", "SCRIPT", "LINK"].includes(sib.tagName)) sib.setAttribute("data-atlas-hidden", "");
      }
      /* The body is on the path too: a page whose body is the grid would keep the scene in its first column. */
      if (rendering.flatten !== false) doc.body.setAttribute("data-atlas-path", "");
      for (const sel of rendering.hideInside || []) keep.querySelectorAll(sel).forEach((n) => n.setAttribute("data-atlas-hidden", ""));
    }
  }
}

const norm = (s) => (s || "").replace(/\s+/g, " ").trim();
function rowKey(row) {
  const sel = A.config.selection?.key || "td, th, [role=cell]";
  const explicit = row.getAttribute("data-key") || row.getAttribute("data-id");
  if (explicit) return explicit;
  const cell = row.querySelector(sel);
  return norm((cell || row).textContent).slice(0, 80);
}
function applySelection(record) {
  let doc; try { doc = record.iframe.contentDocument; } catch { return; }
  if (!doc) return;
  doc.querySelectorAll("[data-atlas-selected]").forEach((n) => n.removeAttribute("data-atlas-selected"));
  const want = ui(record.scene).selected;
  if (!want) return;
  const rows = doc.querySelectorAll(A.config.selection?.row || "tbody tr, [role=row], li");
  for (const row of rows) {
    if (row.closest("[data-atlas-hidden]") || row.closest("[aria-hidden=true]")) continue;
    if (rowKey(row) === want) row.setAttribute("data-atlas-selected", "");
  }
}
function onFrameClick(e, record) {
  if (picking) {
    e.preventDefault(); e.stopPropagation();
    const n = e.target.closest("button, a, th, td, li, label, h1, h2, h3, h4, p, span, div") || e.target;
    const cb = picking; picking = null;
    frames.forEach((f) => { try { f.iframe.contentDocument.documentElement.removeAttribute("data-atlas-pick"); } catch { /* gone */ } });
    cb({ label: norm(n.textContent).slice(0, 80) || n.tagName.toLowerCase(), rendering: record.rid });
    return;
  }
  const row = e.target.closest(A.config.selection?.row || "tbody tr, [role=row], li");
  if (!row) return;
  const state = ui(record.scene);
  const key = rowKey(row);
  state.selected = state.selected === key ? null : key;
  keepSession();
  frames.forEach((f) => { if (f.scene.id === record.scene.id) applySelection(f); });
  renderSelectionNote(record.scene);
}

/* ---------- views ---------- */

function renderBar() {
  const seg = (host, items, current, set) => {
    host.replaceChildren(...items.map((it) => el("button", { class: "seg-btn" + (it.id === current ? " on" : ""), "aria-pressed": String(it.id === current), text: it.label, onclick: () => set(it.id) })));
  };
  seg($("rendering"), [...A.config.renderings, { id: "both", label: "Both" }], loc.r, (id) => { localStorage.setItem("atlas.r", id); loc.r = id; go(here()); });
  seg($("viewport"), A.config.viewports, loc.vp, (id) => { localStorage.setItem("atlas.vp", id); loc.vp = id; go(here()); });
  $("brand").textContent = A.config.title || "Atlas";
  document.title = A.config.title || "Atlas";
}

function renderRail() {
  const rail = $("rail");
  const byArea = new Map();
  for (const s of A.scenarios) { if (!byArea.has(s.area)) byArea.set(s.area, []); byArea.get(s.area).push(s); }
  const kids = [el("a", { class: "rail-map" + (loc.view === "map" && !loc.scenario ? " on" : ""), href: "#/map", text: "Map of everything" })];
  for (const area of A.areas) {
    const list = byArea.get(area.id); if (!list) continue;
    kids.push(el("h2", { text: area.name }));
    for (const s of list) {
      const done = s.steps.filter((st) => { const sc = sceneOf(st.scene); return sc && markFor(sc)?.mark === "reviewed" && !markFor(sc).stale; }).length;
      kids.push(el("div", { class: "rail-item" + (loc.scenario === s.id ? " on" : "") },
        el("a", { href: `#/map?scenario=${encodeURIComponent(s.id)}`, class: "rail-title", text: s.title + (s.status === "draft" ? " (draft)" : "") }),
        el("div", { class: "rail-meta" }, el("span", { text: `${s.actor || ""} · ${s.steps.length} steps · ${done}/${s.steps.length} reviewed` }),
          el("a", { href: `#/run/${encodeURIComponent(s.id)}/1`, class: "rail-run", text: "walk ▸" }))));
    }
  }
  if (A.problems.length) kids.push(el("details", { class: "problems" }, el("summary", { text: `${A.problems.length} data problems` }), ...A.problems.map((p) => el("p", { text: p }))));
  rail.replaceChildren(...kids);
}

function renderMap() {
  const main = $("main"); frames.clear();
  const scenario = A.scenarios.find((s) => s.id === loc.scenario) || null;
  const onPath = new Map();
  if (scenario) scenario.steps.forEach((st, i) => { const sc = sceneOf(st.scene); if (sc) { if (!onPath.has(sc.screen)) onPath.set(sc.screen, []); onPath.get(sc.screen).push(i + 1); } });

  const wrap = el("div", { class: "map" });
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.classList.add("wires");
  wrap.append(svg);
  if (scenario) wrap.append(el("div", { class: "map-head" }, el("h1", { text: scenario.title }), el("p", { text: scenario.goal || "" }),
    el("a", { class: "btn primary", href: `#/run/${encodeURIComponent(scenario.id)}/1`, text: "Walk this scenario ▸" })));
  else wrap.append(el("div", { class: "map-head" }, el("h1", { text: A.config.title }), el("p", { text: A.config.summary || "" }), legend()));

  const cards = new Map();
  for (const area of A.areas) {
    const screens = [...A.screens.values()].filter((s) => s.area === area.id);
    if (!screens.length) continue;
    const groups = new Map();
    for (const s of screens) { const g = s.group || ""; if (!groups.has(g)) groups.set(g, []); groups.get(g).push(s); }
    const col = el("section", { class: "area" }, el("h2", { text: area.name }), area.summary ? el("p", { class: "area-sum", text: area.summary }) : null);
    for (const [g, list] of groups) {
      col.append(el("h3", { text: g }));
      const grid = el("div", { class: "cards" });
      for (const s of list) { const c = card(s, onPath.get(s.id)); cards.set(s.id, c); grid.append(c); }
      col.append(grid);
    }
    wrap.append(col);
  }
  main.replaceChildren(wrap);
  /* Every link at once is a tangle nobody can read. Show the chosen scenario's path;
     show a screen's own links only while that screen has the pointer or the focus. */
  let focus = null;
  const redraw = () => drawWires(svg, wrap, cards, scenario, focus);
  for (const [id, c] of cards) {
    const on = () => { focus = id; redraw(); }, off = () => { focus = null; redraw(); };
    c.addEventListener("mouseenter", on); c.addEventListener("focus", on);
    c.addEventListener("mouseleave", off); c.addEventListener("blur", off);
  }
  requestAnimationFrame(redraw);
  new ResizeObserver(redraw).observe(wrap);
  renderMapSide(scenario);
}

function legend() {
  return el("p", { class: "legend" }, "Each card is a screen. ", el("span", { class: "dot r-ok" }), " rendering exists ", el("span", { class: "dot r-no" }), " missing · ",
    el("span", { class: "pill reviewed", text: "n/m" }), " scenes reviewed · ", el("span", { class: "pill needs", text: "n" }), " need change · ", el("span", { class: "pill talk", text: "n" }), " open comments. Point at a card to see where it leads and what leads to it; pick a scenario to see its path.");
}

function card(s, steps) {
  const scenes = [...A.scenes.values()].filter((sc) => sc.screen === s.id);
  const marks = scenes.map((sc) => markFor(sc));
  const reviewed = marks.filter((m) => m?.mark === "reviewed" && !m.stale).length;
  const needs = marks.filter((m) => m?.mark === "needs-change").length;
  const stale = marks.filter((m) => m?.stale).length;
  const talk = scenes.reduce((n, sc) => n + commentsFor(sc.id).filter((c) => c.status !== "resolved").length, 0);
  const has = (rid) => scenes.some((sc) => renderingOf(sc, rid));
  const first = scenes.find((sc) => A.config.renderings.some((r) => renderingOf(sc, r.id))) || scenes[0];
  return el("a", { class: "card" + (steps ? " on-path" : "") + (first && !A.config.renderings.some((r) => has(r.id)) ? " undrawn" : ""), href: `#/scene/${encodeURIComponent(first.id)}?r=${loc.r}&vp=${loc.vp}`, "data-screen": s.id, title: s.id },
    steps ? el("span", { class: "steps", text: steps.join(" · ") }) : null,
    s.thumb ? el("img", { class: "thumb", src: "/" + s.thumb, alt: "", loading: "lazy" }) : el("div", { class: "thumb none", text: s.kind || "" }),
    el("span", { class: "card-name", text: s.name }),
    el("span", { class: "card-meta" },
      el("span", { class: "kind", text: s.kind || "" }),
      ...(s.badges || []).map((b) => el("span", { class: "badge " + (b.tone || ""), text: b.label, title: b.title || "" })),
      ...A.config.renderings.map((r) => el("span", { class: "dot " + (has(r.id) ? "r-ok" : "r-no"), title: r.label + (has(r.id) ? "" : " missing") })),
      el("span", { class: "pill reviewed", text: `${reviewed}/${scenes.length}` }),
      needs ? el("span", { class: "pill needs", text: String(needs) }) : null,
      stale ? el("span", { class: "pill stale", text: `${stale} changed`, title: "changed since it was reviewed" }) : null,
      talk ? el("span", { class: "pill talk", text: String(talk) }) : null));
}

function drawWires(svg, wrap, cards, scenario, focus) {
  const box = wrap.getBoundingClientRect();
  svg.setAttribute("width", wrap.scrollWidth); svg.setAttribute("height", wrap.scrollHeight);
  svg.replaceChildren();
  const centre = (id) => { const c = cards.get(id); if (!c) return null; const r = c.getBoundingClientRect(); return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, w: r.width, h: r.height }; };
  const line = (a, b, cls, label) => {
    if (!a || !b) return;
    const dx = b.x - a.x, dy = b.y - a.y;
    const bend = Math.abs(dx) < 4 ? 40 : 0;
    const p = document.createElementNS(svg.namespaceURI, "path");
    p.setAttribute("d", `M${a.x},${a.y} C${a.x + dx * 0.5 + bend},${a.y} ${b.x - dx * 0.5 + bend},${b.y} ${b.x},${b.y}`);
    p.setAttribute("class", cls);
    if (label) { const t = document.createElementNS(svg.namespaceURI, "title"); t.textContent = label; p.append(t); }
    svg.append(p);
    void dy;
  };
  for (const l of A.links) {
    const a = endScreen(l.from), b = endScreen(l.to);
    if (a && b && a !== b && (a === focus || b === focus)) line(centre(a), centre(b), "wire " + (l.kind || "navigate"), `${l.action || ""} (${l.kind || "navigate"})`);
  }
  if (scenario) {
    const seq = scenario.steps.map((st) => sceneOf(st.scene)?.screen).filter(Boolean);
    for (let i = 1; i < seq.length; i++) if (seq[i] !== seq[i - 1]) line(centre(seq[i - 1]), centre(seq[i]), "wire path");
  }
}

function renderMapSide(scenario) {
  const side = $("side");
  if (!scenario) {
    const scenes = [...A.scenes.values()];
    const marks = scenes.map((s) => markFor(s));
    const open = A.review.comments.filter((c) => c.status !== "resolved");
    const orphan = [...A.review.comments.filter((c) => !sceneOf(c.target.scene)), ...Object.keys(A.review.marks).filter((k) => !sceneOf(k))];
    side.replaceChildren(el("h2", { text: "Review so far" }),
      el("dl", { class: "facts" },
        el("dt", { text: "Screens" }), el("dd", { text: String(A.screens.size) }),
        el("dt", { text: "Scenes" }), el("dd", { text: String(scenes.length) }),
        el("dt", { text: "Reviewed" }), el("dd", { text: String(marks.filter((m) => m?.mark === "reviewed" && !m.stale).length) }),
        el("dt", { text: "Need change" }), el("dd", { text: String(marks.filter((m) => m?.mark === "needs-change").length) }),
        el("dt", { text: "Changed since review" }), el("dd", { text: String(marks.filter((m) => m?.stale).length) }),
        el("dt", { text: "Open comments" }), el("dd", { text: String(open.length) }),
        el("dt", { text: "Detached" }), el("dd", { text: String(orphan.length), title: "comments or marks whose scene is no longer in the atlas; they are kept" })),
      el("h3", { text: "Open comments" }),
      ...(open.length ? open.slice().reverse().map((c) => el("a", { class: "comment-link", href: `#/scene/${encodeURIComponent(resolveId(c.target.scene))}` }, el("strong", { text: sceneOf(c.target.scene) ? sceneTitle(sceneOf(c.target.scene)) : c.target.scene + " (detached)" }), el("span", { text: c.text }))) : [el("p", { class: "quiet", text: "None yet. Open a screen and write what you see." })]),
      A.derivedAt ? el("p", { class: "quiet", text: `Inventory derived from ${A.derivedAt.from || "project sources"}.` }) : null);
    return;
  }
  side.replaceChildren(el("h2", { text: "Scenario" }),
    el("dl", { class: "facts" }, el("dt", { text: "Who" }), el("dd", { text: scenario.actor || "" }), el("dt", { text: "Goal" }), el("dd", { text: scenario.goal || "" }), scenario.when ? el("dt", { text: "When" }) : null, scenario.when ? el("dd", { text: scenario.when }) : null),
    scenario.origin ? el("p", { class: scenario.status === "draft" ? "gap" : "quiet", text: (scenario.status === "draft" ? "Draft. " : "") + scenario.origin }) : null,
    el("ol", { class: "steps-list" }, ...scenario.steps.map((st, i) => el("li", {}, el("a", { href: `#/run/${encodeURIComponent(scenario.id)}/${i + 1}`, text: st.title }), sceneOf(st.scene) ? null : el("span", { class: "bad", text: " scene missing: " + st.scene })))),
    sources(scenario.sources));
}

function sources(list) {
  if (!list?.length) return null;
  const groups = new Map();
  for (const s of list) { const k = s.kind || "doc"; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(s); }
  const item = (s) => el("li", {}, s.path ? el("a", { href: "/" + s.path + (s.anchor ? "#" + s.anchor : ""), target: "_blank", rel: "noopener", text: s.label || s.path }) : el("span", { text: s.label }), s.note ? el("span", { class: "quiet", text: " " + s.note }) : null);
  /* A long list of one kind is folded: the panel is for the scene, and the sources are one click away. */
  return el("div", {}, el("h3", { text: "Sources" }), ...[...groups].map(([kind, items]) => el("details", { class: "src-group", open: items.length <= 3 }, el("summary", {}, el("span", { class: "src-kind", text: kind }), el("span", { class: "quiet", text: items.length > 1 ? ` ${items.length}` : "" })), el("ul", { class: "sources" }, ...items.map(item)))));
}

function renderStage() {
  const main = $("main"); frames.clear();
  let scenario = null, step = null, scene = null;
  if (loc.view === "run") {
    scenario = A.scenarios.find((s) => s.id === loc.scenario);
    if (!scenario) { main.replaceChildren(el("p", { class: "bad", text: "No such scenario: " + loc.scenario })); return; }
    loc.step = Math.min(loc.step, scenario.steps.length - 1);
    step = scenario.steps[loc.step]; scene = sceneOf(step.scene);
  } else scene = sceneOf(loc.scene);
  if (!scene) { main.replaceChildren(el("p", { class: "bad", text: "This scene is not in the atlas: " + (step?.scene || loc.scene) + ". Comments made on it are kept." })); $("side").replaceChildren(); return; }

  const screen = screenOf(scene);
  const viewport = A.config.viewports.find((v) => v.id === loc.vp) || A.config.viewports[0];
  const rids = loc.r === "both" ? A.config.renderings.map((r) => r.id) : [loc.r];
  const head = el("div", { class: "stage-head" });
  if (scenario) {
    const to = (i) => go(`run/${encodeURIComponent(scenario.id)}/${i + 1}`);
    head.append(el("button", { class: "btn", disabled: loc.step === 0, onclick: () => to(loc.step - 1), text: "◂ Back" }),
      el("div", { class: "pips" }, ...scenario.steps.map((st, i) => el("button", { class: "pip" + (i === loc.step ? " on" : ""), title: st.title, "aria-label": `Step ${i + 1}: ${st.title}`, onclick: () => to(i), text: String(i + 1) }))),
      el("button", { class: "btn primary", disabled: loc.step === scenario.steps.length - 1, onclick: () => to(loc.step + 1), text: "Next ▸" }),
      el("h1", { text: step.title }));
  } else {
    head.append(el("h1", { text: screen.name }),
      el("div", { class: "seg" }, ...(screen.states || []).map((st) => { const id = sceneIdOf(screen.id, st.key); return el("a", { class: "seg-btn" + (id === scene.id ? " on" : ""), href: `#/scene/${encodeURIComponent(id)}?r=${loc.r}&vp=${loc.vp}`, text: st.label || st.key }); }),
        ...[...A.scenes.values()].filter((s) => s.screen === screen.id && !s.implicit && !(screen.states || []).some((st) => sceneIdOf(screen.id, st.key) === s.id)).map((s) => el("a", { class: "seg-btn" + (s.id === scene.id ? " on" : ""), href: `#/scene/${encodeURIComponent(s.id)}?r=${loc.r}&vp=${loc.vp}`, text: s.title || s.id }))));
  }

  const state = ui(scene);
  const stage = el("div", { class: "stage cols-" + rids.length });
  for (const rid of rids) {
    const col = el("div", { class: "stage-col" }, frameFor(scene, rid, viewport));
    for (const openId of state.open) { const o = sceneOf(openId); if (o) col.append(frameFor(o, rid, viewport, { overlay: true })); }
    stage.append(col);
  }

  /* Details that can be opened from here: links of kind "open". Open ones stay open across renderings and steps of this scene. */
  const openable = A.links.filter((l) => l.kind === "open" && (resolveId(l.from) === scene.id || resolveId(l.from) === scene.screen));
  const tray = el("div", { class: "tray" }, el("span", { class: "selection-note", id: "selection-note" }));
  for (const l of openable) {
    const target = sceneOf(l.to) || [...A.scenes.values()].find((s) => s.screen === resolveId(l.to));
    if (!target) continue;
    const on = state.open.includes(target.id);
    tray.append(el("button", { class: "chip" + (on ? " on" : ""), "aria-pressed": String(on), text: (on ? "▾ " : "▸ ") + (l.action || sceneTitle(target)), onclick: () => { state.open = on ? state.open.filter((x) => x !== target.id) : [...state.open, target.id]; keepSession(); renderStage(); } }));
  }
  main.replaceChildren(head, tray, stage);
  renderSelectionNote(scene);
  renderSide(scene, scenario, step);
  renderCrumbs(scene, scenario);
}

function renderSelectionNote(scene) {
  const n = $("selection-note"); if (!n) return;
  const s = ui(scene).selected;
  n.textContent = s ? `Selected: ${s}` : "";
}

function renderCrumbs(scene, scenario) {
  const screen = scene ? screenOf(scene) : null;
  const area = screen ? A.areas.find((a) => a.id === screen.area) : null;
  $("crumbs").replaceChildren(...[
    area ? el("span", { text: area.name }) : null,
    scenario ? el("a", { href: `#/map?scenario=${encodeURIComponent(scenario.id)}`, text: scenario.title }) : null,
    scene ? el("span", { class: "mono", text: scene.id }) : null,
  ].filter(Boolean));
}

function renderSide(scene, scenario, step) {
  const side = $("side");
  const screen = screenOf(scene);
  const kids = [];
  if (step) {
    kids.push(el("h2", { text: `Step ${loc.step + 1} of ${scenario.steps.length}` }),
      step.situation ? el("p", { class: "situation", text: step.situation }) : null,
      el("dl", { class: "facts" },
        step.do ? el("dt", { text: "Do" }) : null, step.do ? el("dd", { text: step.do }) : null,
        step.expect ? el("dt", { text: "Expect" }) : null, step.expect ? el("dd", { text: step.expect }) : null,
        step.why ? el("dt", { text: "Why" }) : null, step.why ? el("dd", { text: step.why }) : null),
      step.gap ? el("p", { class: "gap", text: "Gap: " + step.gap }) : null);
  }
  const intent = scene.intent;
  kids.push(el("h2", { text: "What this scene is for" }));
  if (intent) {
    const list = (label, items, cls) => (items?.length ? [el("dt", { text: label }), el("dd", {}, el("ul", { class: cls || "" }, ...items.map((i) => el("li", { text: i }))))] : []);
    kids.push(el("dl", { class: "facts" },
      intent.actor ? el("dt", { text: "Who" }) : null, intent.actor ? el("dd", { text: intent.actor }) : null,
      intent.goal ? el("dt", { text: "Wants to" }) : null, intent.goal ? el("dd", { text: intent.goal }) : null,
      intent.decision ? el("dt", { text: "Decides" }) : null, intent.decision ? el("dd", { text: intent.decision }) : null,
      ...list("Needs to see", intent.needs), ...list("On request", intent.onDemand), ...list("Diagnostic only", intent.diagnostic)));
  } else {
    kids.push(el("p", { class: "gap", text: "Nobody has written what a person has to understand and do here. Until that exists, nothing on this screen has a stated reason to be on its main surface." }));
  }
  const st = stateOf(scene);
  if (st?.note) kids.push(el("p", { class: "quiet", text: st.note }));

  const onward = A.links.filter((l) => l.kind !== "open" && (resolveId(l.from) === scene.id || resolveId(l.from) === scene.screen));
  if (onward.length) kids.push(el("h3", { text: "From here" }), el("ul", { class: "onward" }, ...onward.map((l) => {
    const t = sceneOf(l.to) || [...A.scenes.values()].find((s) => s.screen === resolveId(l.to));
    return el("li", {}, el("span", { class: "link-kind " + (l.kind || "navigate"), text: l.kind || "navigate" }), t ? el("a", { href: `#/scene/${encodeURIComponent(t.id)}?r=${loc.r}&vp=${loc.vp}`, text: l.action || sceneTitle(t) }) : el("span", { class: "bad", text: (l.action || "") + " → " + l.to + " (not in the atlas)" }), t && l.action ? el("span", { class: "quiet", text: " → " + (screenOf(t)?.name || t.id) }) : null);
  })));

  const decisions = A.decisions.filter((d) => [scene.id, scene.screen].includes(resolveId(d.target.scene || d.target.screen)));
  if (decisions.length) kids.push(el("h3", { text: "Accepted decisions" }), el("ul", { class: "decisions" }, ...decisions.map((d) => el("li", {}, el("strong", { text: d.id + " " }), el("span", { text: d.text }), el("span", { class: "quiet", text: ` (${[d.status, d.date, d.target.rendering, d.target.element].filter(Boolean).join(" · ")}) ` }), d.source?.path ? el("a", { href: "/" + d.source.path, target: "_blank", rel: "noopener", text: d.source.label || "source" }) : null))));

  kids.push(el("dl", { class: "facts small" }, ...(screen.facts || []).flatMap((f) => [el("dt", { text: f.label }), el("dd", { text: f.value })])));
  const src = sources([...(step?.sources || []), ...(scene.sources || []), ...(st?.sources || []), ...(screen.sources || [])]);
  if (src) kids.push(src);

  /* review */
  const mark = markFor(scene);
  const setMark = (m) => {
    if (m === null) delete A.review.marks[scene.id];
    else A.review.marks[scene.id] = { mark: m, at: new Date().toISOString(), fingerprint: fingerprint(scene) };
    saveReview(); renderSide(scene, scenario, step); renderRail();
  };
  kids.push(el("h2", { text: "Review" }),
    mark?.stale ? el("p", { class: "gap", text: `Marked “${mark.mark}” on ${mark.at.slice(0, 10)}, and the scene has changed since. Look again, then mark it again.` }) : null,
    el("div", { class: "seg" },
      el("button", { class: "seg-btn" + (mark?.mark === "reviewed" && !mark.stale ? " on" : ""), text: "Reviewed", onclick: () => setMark("reviewed") }),
      el("button", { class: "seg-btn" + (mark?.mark === "needs-change" ? " on" : ""), text: "Needs change", onclick: () => setMark("needs-change") }),
      el("button", { class: "seg-btn" + (!mark ? " on" : ""), text: "Not looked at", onclick: () => setMark(null) })));

  const list = commentsFor(scene.id);
  const text = el("textarea", { rows: "3", placeholder: "What should change, or what is unclear, on this scene?" });
  let element = null;
  const about = el("select", {}, el("option", { value: "", text: "the scene (content, flow)" }), ...A.config.renderings.map((r) => el("option", { value: r.id, text: `the ${r.label.toLowerCase()} rendering (look)` })));
  const picked = el("span", { class: "quiet" });
  const pick = el("button", { class: "btn", text: "Point at an element", onclick: () => {
    picked.textContent = "click the element in the screen…";
    frames.forEach((f) => { try { f.iframe.contentDocument.documentElement.setAttribute("data-atlas-pick", ""); } catch { /* cross-origin or gone */ } });
    picking = (hit) => { element = hit.label; picked.textContent = "about: “" + hit.label + "”"; };
  } });
  const add = el("button", { class: "btn primary", text: "Add comment", onclick: () => {
    if (!text.value.trim()) return;
    A.review.comments.push({ id: "c-" + Date.now().toString(36) + "-" + A.review.comments.length, target: { scene: scene.id, ...(about.value ? { rendering: about.value } : {}), ...(element ? { element } : {}), ...(ui(scene).selected ? { selected: ui(scene).selected } : {}) }, text: text.value.trim(), at: new Date().toISOString(), status: "open" });
    saveReview(); renderSide(scene, scenario, step); renderRail();
  } });
  kids.push(el("h3", { text: `Comments (${list.filter((c) => c.status !== "resolved").length} open)` }),
    ...list.map((c) => el("div", { class: "comment" + (c.status === "resolved" ? " resolved" : "") },
      el("p", { text: c.text }),
      el("p", { class: "quiet", text: [c.at?.slice(0, 16).replace("T", " "), c.target.rendering ? c.target.rendering + " rendering" : "scene", c.target.element ? "“" + c.target.element + "”" : null, c.target.selected ? "with " + c.target.selected + " selected" : null].filter(Boolean).join(" · ") }),
      el("button", { class: "link", text: c.status === "resolved" ? "reopen" : "resolve", onclick: () => { c.status = c.status === "resolved" ? "open" : "resolved"; c.statusAt = new Date().toISOString(); saveReview(); renderSide(scene, scenario, step); renderRail(); } }))),
    el("div", { class: "comment-form" }, text, el("label", {}, "About ", about), el("div", { class: "row" }, pick, picked), add));
  side.replaceChildren(...kids.filter(Boolean));
}

function exportReview() {
  const lines = ["# Atlas review export", "", `Exported ${new Date().toISOString()}.`, ""];
  const scenes = new Set([...A.review.comments.filter((c) => c.status !== "resolved").map((c) => resolveId(c.target.scene)), ...Object.entries(A.review.marks).filter(([, m]) => m.mark === "needs-change").map(([k]) => resolveId(k))]);
  for (const id of scenes) {
    const sc = sceneOf(id);
    lines.push(`## ${sc ? sceneTitle(sc) : id + " (no longer in the atlas)"}`, "", `- scene: \`${id}\``);
    if (sc) for (const s of screenOf(sc).sources || []) if (s.path) lines.push(`- ${s.kind}: \`${s.path}\``);
    const m = sc && markFor(sc); if (m) lines.push(`- mark: ${m.mark}${m.stale ? " (scene changed since)" : ""}`);
    lines.push("");
    for (const c of commentsFor(id).filter((c) => c.status !== "resolved")) lines.push(`- [ ] ${c.text}  \n  _${[c.target.rendering ? c.target.rendering + " rendering" : "scene", c.target.element ? "element “" + c.target.element + "”" : null, c.target.selected ? "selected " + c.target.selected : null, c.id].filter(Boolean).join("; ")}_`);
    lines.push("");
  }
  const a = el("a", { href: URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/markdown" })), download: "atlas-review.md" });
  document.body.append(a); a.click(); a.remove();
}

function render() {
  parseHash(); renderBar(); renderRail();
  document.body.dataset.view = loc.view;
  if (loc.view === "map") { $("crumbs").replaceChildren(); renderMap(); } else renderStage();
}

/* ---------- start ---------- */

async function start() {
  try { await load(); } catch (e) { $("main").replaceChildren(el("p", { class: "bad", text: "The atlas could not load its data: " + e.message + ". Start it with its serve script." })); return; }
  $("export").addEventListener("click", exportReview);
  if (!serverBacked) { $("save").textContent = "read-only: not opened through the atlas server"; $("save").classList.add("bad"); }
  window.addEventListener("hashchange", render);
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("textarea, input, select") || loc.view !== "run") return;
    const s = A.scenarios.find((x) => x.id === loc.scenario); if (!s) return;
    if (e.key === "ArrowRight" && loc.step < s.steps.length - 1) go(`run/${encodeURIComponent(s.id)}/${loc.step + 2}`);
    if (e.key === "ArrowLeft" && loc.step > 0) go(`run/${encodeURIComponent(s.id)}/${loc.step}`);
  });
  render();
  /* Edit a data file or a mock, save, and the atlas shows it: no build in between. */
  let stamp = null;
  setInterval(async () => {
    if (!serverBacked || document.hidden) return;
    try {
      const r = await (await fetch("/__atlas/stamp", { cache: "no-store" })).json();
      /* A full reload, so an edit to the viewer itself shows too. Where you are is in the address and what you had selected and opened is in the session, so nothing is lost; a half-written comment holds the reload back. */
      if (stamp !== null && r.stamp !== stamp) { if ($("side").querySelector("textarea")?.value) return; location.reload(); return; }
      stamp = r.stamp;
    } catch { /* server stopped */ }
  }, 1500);
}
start();
