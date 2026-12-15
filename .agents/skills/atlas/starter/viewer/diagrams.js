/* Atlas diagrams: a few focused pictures drawn from data/curated/diagrams.json.

   Three kinds, each for one question:
     overview    what are the major parts, who uses them, what passes between them
     lifecycle   which states exist, which transitions and actions are permitted
     decision    why a particular outcome occurs

   A diagram is data (nodes, edges, sources, what is not known), never a drawing.
   The layout is computed here, so two diagrams cannot drift apart by hand, and
   a node can lead to scenes, to sources and to a more detailed diagram. */

const NS = "http://www.w3.org/2000/svg";
const W = 190, H = 62, GX = 46, GY = 74, PAD = 28, BAND = 30;
const svg = (tag, attrs = {}, ...kids) => {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) n.setAttribute(k, v);
  n.append(...kids.filter(Boolean));
  return n;
};

/* What a shape and a colour mean is fixed here, once, for every diagram. */
export const KINDS = {
  actor: { label: "Person or role", cls: "k-actor" },
  capability: { label: "What the product does", cls: "k-capability" },
  external: { label: "Outside system", cls: "k-external" },
  store: { label: "What is kept", cls: "k-store" },
  state: { label: "State", cls: "k-state" },
  final: { label: "State that does not change again", cls: "k-final" },
  question: { label: "Question", cls: "k-question" },
  allow: { label: "Outcome: possible", cls: "k-allow" },
  refuse: { label: "Outcome: not possible", cls: "k-refuse" },
  note: { label: "Outcome", cls: "k-note" },
};
export const LIMITS = { nodes: 12, edges: 18, label: 44, edgeLabel: 34 };

export function wrap(text, max = 24, lines = 3) {
  const words = String(text || "").split(/\s+/), out = [""];
  for (const w of words) {
    if ((out[out.length - 1] + " " + w).trim().length <= max) out[out.length - 1] = (out[out.length - 1] + " " + w).trim();
    else out.push(w);
  }
  const cut = out.length > lines;
  const kept = out.slice(0, lines);
  if (cut) kept[lines - 1] = kept[lines - 1].replace(/.{0,2}$/, "…");
  return { lines: kept, cut };
}

/* Rank by longest path; an edge that would point upward is a way back and is drawn at the side. */
export function layout(d) {
  const nodes = d.nodes.map((n) => ({ ...n })), byId = new Map(nodes.map((n) => [n.id, n]));
  const edges = d.edges.filter((e) => byId.has(e.from) && byId.has(e.to)).map((e) => ({ ...e }));
  const problems = [];
  if (d.type === "overview") {
    const bands = [...new Set(nodes.map((n) => n.band || ""))];
    for (const n of nodes) n.rank = bands.indexOf(n.band || "");
    d._bands = bands;
  } else {
    const state = new Map();
    const visit = (id, depth) => {
      const n = byId.get(id);
      if (state.get(id) === 1) return;
      n.rank = Math.max(n.rank ?? 0, depth);
      state.set(id, 1);
      for (const e of edges.filter((x) => x.from === id)) {
        if (state.get(e.to) === 1) { e.back = true; continue; }
        if (!e.back) visit(e.to, n.rank + 1);
      }
      state.set(id, 2);
    };
    const incoming = new Set(edges.map((e) => e.to));
    const roots = nodes.filter((n) => !incoming.has(n.id));
    for (const r of roots.length ? roots : nodes.slice(0, 1)) visit(r.id, 0);
    for (const n of nodes) if (n.rank == null) { n.rank = 0; problems.push(`“${n.label}” is not connected to anything`); }
    for (const e of edges) if (!e.back && byId.get(e.to).rank <= byId.get(e.from).rank) e.back = true;
  }
  const ranks = [];
  for (const n of nodes) (ranks[n.rank] ||= []).push(n);
  const widest = Math.max(...ranks.filter(Boolean).map((r) => r.length));
  /* connections that go around the outside need room for their line and their label */
  const rankOf = (id) => byId.get(id).rank;
  const aroundLeft = edges.some((e) => !e.back && Math.abs(rankOf(e.to) - rankOf(e.from)) > 1), aroundRight = edges.some((e) => e.back && rankOf(e.to) !== rankOf(e.from));
  const left = (d.type === "overview" ? 120 : 40) + (aroundLeft ? 170 : 0);
  const width = left + widest * W + (widest - 1) * GX + PAD + (aroundRight ? 200 : 20);
  ranks.forEach((row, r) => {
    if (!row) return;
    const rowW = row.length * W + (row.length - 1) * GX, x0 = left + (widest * W + (widest - 1) * GX - rowW) / 2;
    row.forEach((n, i) => { n.x = x0 + i * (W + GX); n.y = PAD + r * (H + GY) + (d.type === "overview" ? BAND / 2 : 0); });
  });
  const height = PAD * 2 + ranks.length * H + (ranks.length - 1) * GY + (d.type === "overview" ? BAND : 0);
  return { nodes, edges, byId, width, height, ranks, problems };
}

function edgePath(a, b, e, index, span) {
  const ax = a.x + W / 2, bx = b.x + W / 2;
  if (e.back || a.rank === b.rank) {
    /* same row: straight across; way back: around the outside */
    if (a.rank === b.rank) { const y = a.y + H / 2 + (index % 2 ? 10 : -10); const x1 = a.x < b.x ? a.x + W : a.x, x2 = a.x < b.x ? b.x : b.x + W; return { d: `M${x1},${y} L${x2},${y}`, lx: (x1 + x2) / 2, ly: y - 6 }; }
    const side = span.max + W + 26 + (index % 3) * 12;   /* outside every box, not only these two */
    return { d: `M${a.x + W},${a.y + H / 2} C${side},${a.y + H / 2} ${side},${b.y + H / 2} ${b.x + W},${b.y + H / 2}`, lx: side + 60, ly: (a.y + b.y) / 2 + H / 2 + (index % 3) * 18 };
  }
  if (Math.abs(b.rank - a.rank) > 1) {
    /* a connection that skips a row goes around the left, never behind the boxes between */
    const side = span.min - 24 - (index % 3) * 12;
    return { d: `M${a.x},${a.y + H / 2} C${side},${a.y + H / 2} ${side},${b.y + H / 2} ${b.x},${b.y + H / 2}`, lx: side - 50, ly: (a.y + b.y) / 2 + H / 2 + (index % 3) * 18 };
  }
  /* in an overview a connection may point up a band: leave from the top, arrive at the bottom */
  const down = b.rank > a.rank, y1 = down ? a.y + H : a.y, y2 = down ? b.y : b.y + H, mid = (y1 + y2) / 2;
  /* labels of neighbouring connections sit at different heights in the gap between rows */
  const t = [0.5, 0.26, 0.74][index % 3];
  return { d: `M${ax},${y1} C${ax},${mid} ${bx},${mid} ${bx},${y2}`, lx: ax + (bx - ax) * (3 * t * t - 2 * t * t * t), ly: y1 + (y2 - y1) * t + 4 };
}

/* Presentation faults that can be measured: these are reported, never silently tolerated. */
export function check(d, L, labels = []) {
  const out = [...L.problems];
  /* connection labels: on top of each other, on top of a box, or outside the picture */
  let overlap = 0, onBox = 0, outside = 0;
  const hit = (p, q) => p.x < q.x + q.w && q.x < p.x + p.w && p.y < q.y + q.h && q.y < p.y + p.h;
  labels.forEach((p, i) => {
    if (p.x < 0 || p.x + p.w > L.width || p.y < 0 || p.y + p.h > L.height) outside++;
    if (L.nodes.some((n) => hit(p, { x: n.x, y: n.y, w: W, h: H }))) onBox++;
    for (let j = i + 1; j < labels.length; j++) if (hit(p, labels[j])) overlap++;
  });
  if (overlap) out.push(`${overlap} pair(s) of connection labels overlap`);
  if (onBox) out.push(`${onBox} connection label(s) sit on a box`);
  if (outside) out.push(`${outside} connection label(s) run outside the picture`);
  if (L.nodes.length > LIMITS.nodes) out.push(`${L.nodes.length} boxes: more than ${LIMITS.nodes} is a diagram to split, with the detail one level down`);
  if (L.edges.length > LIMITS.edges) out.push(`${L.edges.length} connections: more than ${LIMITS.edges} cannot be followed`);
  for (const n of L.nodes) {
    if (wrap(n.label).cut) out.push(`label does not fit its box: “${n.label}”`);
    if (!KINDS[n.kind]) out.push(`“${n.label}” has no known kind (${n.kind || "none"})`);
  }
  for (const e of L.edges) if ((e.label || "").length > LIMITS.edgeLabel) out.push(`connection label too long to read on a line: “${e.label}”`);
  const around = L.edges.filter((e) => e.back || Math.abs(L.byId.get(e.from).rank - L.byId.get(e.to).rank) > 1).length;
  if (around > 5) out.push(`${around} connections go around the outside: too many to follow, split the diagram`);
  /* straight-line crossings between neighbouring rows */
  let crossings = 0;
  const flat = L.edges.filter((e) => !e.back).map((e) => [L.byId.get(e.from), L.byId.get(e.to)]).filter(([a, b]) => b.rank === a.rank + 1);
  for (let i = 0; i < flat.length; i++) for (let j = i + 1; j < flat.length; j++) {
    const [a, b] = flat[i], [c, e] = flat[j];
    if (a.rank === c.rank && (a.x - c.x) * (b.x - e.x) < 0) crossings++;
  }
  if (crossings > 2) out.push(`${crossings} connections cross: reorder the boxes or split the diagram`);
  const unsourced = L.nodes.filter((n) => !(n.sources || []).length && !n.uncertain).length;
  if (unsourced) out.push(`${unsourced} box(es) name no source and are not marked uncertain`);
  return out;
}

export function draw(d, { onPick, picked } = {}) {
  const L = layout(d);
  const root = svg("svg", { class: "diagram", viewBox: `0 0 ${L.width} ${L.height}`, width: L.width, height: L.height, role: "img", "aria-label": d.title });
  root.append(svg("defs", {}, svg("marker", { id: "arrow", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" }, svg("path", { d: "M0,0 L10,5 L0,10 z", class: "arrowhead" }))));
  if (d.type === "overview") (d._bands || []).forEach((b, r) => {
    const y = PAD + r * (H + GY) - 14;
    root.append(svg("rect", { x: 8, y, width: L.width - 16, height: H + BAND + 28, rx: 10, class: "band" }), Object.assign(svg("text", { x: 20, y: y + 20, class: "band-label" }), { textContent: b }));
  });
  const rects = [], span = { min: Math.min(...L.nodes.map((n) => n.x)), max: Math.max(...L.nodes.map((n) => n.x)) };
  /* within a row gap, order labels by where their connection starts so neighbours get different heights */
  const order = new Map(); [...L.edges].sort((p, q) => L.byId.get(p.from).rank - L.byId.get(q.from).rank || L.byId.get(p.from).x - L.byId.get(q.from).x || L.byId.get(p.to).x - L.byId.get(q.to).x).forEach((e, i) => order.set(e, i));
  const gEdges = svg("g", { class: "edges" }), gLabels = svg("g", { class: "edge-labels" }), gNodes = svg("g", { class: "nodes" });
  L.edges.forEach((e, i) => {
    const p = edgePath(L.byId.get(e.from), L.byId.get(e.to), e, order.get(e), span);
    gEdges.append(svg("path", { d: p.d, class: "edge" + (e.uncertain ? " uncertain" : "") + (e.kind ? " e-" + e.kind : ""), "marker-end": "url(#arrow)" }));
    if (e.label) {
      const t = Object.assign(svg("text", { x: p.lx, y: p.ly, class: "edge-label", "text-anchor": "middle" }), { textContent: (e.uncertain ? "? " : "") + e.label });
      const w = ((e.uncertain ? 2 : 0) + e.label.length) * 6.2 + 12;
      rects.push({ x: p.lx - w / 2, y: p.ly - 12, w, h: 17, label: e.label });
      gLabels.append(svg("rect", { x: p.lx - w / 2, y: p.ly - 12, width: w, height: 17, rx: 4, class: "edge-label-bg" }), t);
    }
  });
  for (const n of L.nodes) {
    const k = KINDS[n.kind] || { cls: "k-note" }, w = wrap(n.label);
    const g = svg("g", { class: `node ${k.cls}` + (n.uncertain ? " uncertain" : "") + (picked === n.id ? " picked" : "") + (n.detail ? " has-detail" : ""), tabindex: 0, role: "button", "aria-label": n.label, transform: `translate(${n.x},${n.y})` });
    const shape = n.kind === "question" ? svg("path", { d: `M14,0 H${W - 14} L${W},${H / 2} L${W - 14},${H} H14 L0,${H / 2} z`, class: "box" })
      : n.kind === "actor" ? svg("rect", { width: W, height: H, rx: H / 2, class: "box" })
      : svg("rect", { width: W, height: H, rx: 9, class: "box" });
    g.append(shape);
    if (n.kind === "final") g.append(svg("rect", { x: 4, y: 4, width: W - 8, height: H - 8, rx: 6, class: "box-inner" }));
    const y0 = H / 2 - (w.lines.length - 1) * 8 + 4;
    w.lines.forEach((line, i) => g.append(Object.assign(svg("text", { x: W / 2, y: y0 + i * 16, "text-anchor": "middle", class: "node-label" }), { textContent: line })));
    const marks = [(n.scenes || []).length ? `${n.scenes.length} screen${n.scenes.length > 1 ? "s" : ""}` : null, n.detail ? "more ▸" : null, n.uncertain ? "not established" : null].filter(Boolean).join(" · ");
    if (marks) g.append(Object.assign(svg("text", { x: W - 4, y: -6, "text-anchor": "end", class: "node-mark" }), { textContent: marks }));
    const pick = () => onPick?.(n);
    g.addEventListener("click", pick);
    g.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); pick(); } });
    gNodes.append(g);
  }
  root.append(gEdges, gLabels, gNodes);
  return { svg: root, layout: L, problems: check(d, L, rects) };
}
