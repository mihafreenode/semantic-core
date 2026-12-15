/* Atlas probe: deterministic measurements of every scene, taken in a real browser.

   Open <atlas>/viewer/probe.html through the atlas server (add ?only=<text> to probe
   scenes whose id contains the text). Facts only: what overflows, what is clipped,
   which controls exist and whether they are enabled, how much there is to read.
   Whether any of it is right is a judgment, and is made elsewhere. */
import { A, load, prepare, renderingOf, sceneTitle } from "./atlas.js";

const status = document.getElementById("status");
const stage = document.getElementById("stage");
const norm = (s) => (s || "").replace(/\s+/g, " ").trim();
const only = new URLSearchParams(location.search).get("only");
const SWEEP = { from: 1600, to: 320, step: 40 };

function visible(el, win) {
  if (el.closest("[data-atlas-hidden],[aria-hidden=true],[hidden]")) return false;
  const cs = win.getComputedStyle(el);
  if (cs.display === "none" || cs.visibility === "hidden") return false;
  const r = el.getBoundingClientRect();
  /* one pixel is how a page hides text from the eye and keeps it for a screen reader */
  return r.width > 1 && r.height > 1;
}

/* How the content is built at this width: tables and how they are laid out, groups of
   repeated blocks (cards) and in how many columns, the labels, the help on offer, and
   how much of the width is used. Compared across widths and renderings by facts.mjs. */
function structure(doc, win, width) {
  const out = { tables: [], groups: [], labels: [], help: 0 };
  for (const t of doc.body.querySelectorAll("table, [role=table], [role=grid]")) {
    if (!visible(t, win)) continue;
    const rows = [...t.querySelectorAll("tr, [role=row]")].filter((r) => visible(r, win));
    const headCells = [...t.querySelectorAll("th, [role=columnheader]")];
    const headers = headCells.filter((h) => visible(h, win)).map((h) => norm(h.textContent)).filter(Boolean);
    const body = rows.find((r) => r.querySelector("td, [role=cell]"));
    const cells = body ? [...body.children].filter((c) => visible(c, win)) : [];
    const tops = new Set(cells.map((c) => Math.round(c.getBoundingClientRect().top / 6)));
    /* a stacked cell that still says what it is: a label attribute the styles print, or an accessible name */
    const printed = (c) => { const b = win.getComputedStyle(c, "::before").content; return (c.getAttribute("data-label") || "").trim() && b && b !== "none" && b !== '""'; };
    const labelled = cells.filter((c) => printed(c) || c.getAttribute("aria-label") || c.querySelector("label, dt, .label")).length;
    /* sideways scrolling needs something that scrolls; otherwise the excess is simply cut off */
    let box = t.parentElement, scroller = null, cut = false;
    for (let p = t.parentElement, n = 0; p && n < 4; p = p.parentElement, n++) { const o = win.getComputedStyle(p).overflowX; if (o === "auto" || o === "scroll") { scroller = p; break; } if (o === "hidden" || o === "clip") cut = true; }
    if (scroller) box = scroller;
    const wider = t.scrollWidth > (box?.clientWidth || width) + 2;
    out.tables.push({
      headers: headCells.map((h) => norm(h.textContent)).filter(Boolean).slice(0, 12), headersVisible: headers.length,
      rows: rows.length, cols: cells.length, labelled,
      /* a row whose cells sit on several lines is no longer a table row to the eye */
      mode: !cells.length ? "empty" : tops.size > 1 ? "stacked" : wider ? (!scroller && cut ? "cut-off" : "scrolls") : "table",
    });
  }
  const seen = new Set();
  for (const parent of doc.body.querySelectorAll("*")) {
    if (parent.closest("table,[role=table],[role=grid],nav,[data-atlas-hidden]") || !visible(parent, win)) continue;
    const kids = [...parent.children].filter((k) => visible(k, win));
    if (kids.length < 3) continue;
    const sig = (k) => k.tagName + "." + [...k.classList].sort().join(".");
    const first = sig(kids[0]);
    const same = kids.filter((k) => sig(k) === first && k.querySelectorAll("*").length >= 2 && norm(k.textContent).length > 12);
    if (same.length < 3 || same.length < kids.length * 0.6 || seen.has(first)) continue;
    seen.add(first);
    const lefts = new Set(same.map((k) => Math.round(k.getBoundingClientRect().left / 8)));
    out.groups.push({ of: first.toLowerCase().slice(0, 60), count: same.length, columns: lefts.size });
  }
  out.groups = out.groups.slice(0, 8);
  out.labels = [...new Set([...doc.body.querySelectorAll("th, dt, label, legend, [role=columnheader]")].filter((e) => visible(e, win)).map((e) => norm(e.textContent)).filter(Boolean))].slice(0, 60);
  out.help = [...doc.body.querySelectorAll("[title], details > summary, [aria-describedby], [role=tooltip], .help, .hint")].filter((e) => visible(e, win)).length;
  let left = Infinity, right = 0, bottom = 0; const edges = new Map();
  for (const el of doc.body.querySelectorAll("*")) {
    if (el.childElementCount || !el.textContent.trim() || !visible(el, win)) continue;
    const r = el.getBoundingClientRect(); left = Math.min(left, r.left); right = Math.max(right, r.right); bottom = Math.max(bottom, r.bottom);
  }
  for (const el of doc.body.querySelectorAll("h1,h2,h3,h4,p,table,ul,dl,section > div")) {
    if (!visible(el, win)) continue; const k = Math.round(el.getBoundingClientRect().left / 4); edges.set(k, (edges.get(k) || 0) + 1);
  }
  out.used = right > left ? Math.round(((Math.min(right, width) - Math.max(left, 0)) / width) * 100) : 0;
  out.height = Math.round(bottom);
  /* blocks that start a few pixels away from an edge many other blocks share */
  const strong = [...edges].filter(([, n]) => n >= 3).map(([k]) => k);
  out.offEdge = [...edges].filter(([k, n]) => n === 1 && strong.some((e) => Math.abs(e - k) === 1)).length;
  return out;
}

/* A cheap signature of the layout, for finding the widths at which it changes. */
function signature(doc, win, width) {
  const st = structure(doc, win, width);
  const controls = [...doc.body.querySelectorAll("button, a[href], input, select, summary")].filter((e) => visible(e, win)).length;
  return [st.tables.map((t) => (t.mode === "scrolls" ? "table" : t.mode) + t.cols).join(","), st.groups.map((g) => g.columns).join(","), "c" + controls, "l" + st.labels.length].join("|");
}

function measure(doc, win, width, withText) {
  const root = doc.documentElement;
  const out = { overflowX: Math.max(0, root.scrollWidth - width) };

  /* text cut off by its own box */
  const clipped = [];
  for (const el of doc.body.querySelectorAll("*")) {
    if (!el.childElementCount && el.textContent.trim() && visible(el, win)) {
      const cs = win.getComputedStyle(el);
      if ((cs.overflowX === "hidden" || cs.textOverflow === "ellipsis") && el.scrollWidth > el.clientWidth + 1) clipped.push(norm(el.textContent).slice(0, 60));
    }
  }
  out.clipped = clipped.slice(0, 12); out.clippedCount = clipped.length;

  /* boxes sticking out of the viewport to the right */
  const outside = [];
  for (const el of doc.body.querySelectorAll("button, a, input, select, table, img, [role=button]")) {
    if (!visible(el, win)) continue;
    const r = el.getBoundingClientRect();
    if (r.right > width + 1 && !el.closest("[style*='overflow'], .scroll, [class*='scroll']")) outside.push(norm(el.textContent || el.getAttribute("aria-label") || el.tagName).slice(0, 40));
  }
  out.outside = outside.slice(0, 12); out.outsideCount = outside.length;

  /* controls */
  const controls = [];
  for (const el of doc.body.querySelectorAll("button, a[href], input, select, textarea, summary, [role=button], [role=tab], [role=link], [role=menuitem]")) {
    if (!visible(el, win)) continue;
    const r = el.getBoundingClientRect();
    const label = norm(el.getAttribute("aria-label") || el.textContent || el.getAttribute("placeholder") || el.getAttribute("value") || el.getAttribute("name") || "").slice(0, 70);
    const disabled = el.disabled === true || el.getAttribute("aria-disabled") === "true" || el.hasAttribute("disabled") || /\bdisabled\b|is-disabled/.test(el.className || "");
    controls.push({ label, kind: el.getAttribute("role") || el.tagName.toLowerCase(), disabled, w: Math.round(r.width), h: Math.round(r.height), ...(el.getAttribute("title") ? { title: norm(el.getAttribute("title")).slice(0, 100) } : {}) });
  }
  out.controls = controls;
  out.structure = structure(doc, win, width);
  out.smallTargets = controls.filter((c) => (c.w < 32 || c.h < 32) && !["summary", "a"].includes(c.kind)).length;

  {
    /* an element's own words, so text that sits beside a child element (an icon, a strong) is not dropped */
    const own = (el) => norm([...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(" "));
    const having = [...doc.body.querySelectorAll("*")].filter((el) => !["SCRIPT", "STYLE"].includes(el.tagName) && own(el) && visible(el, win));
    out.lines = [...new Set(having.map(own).filter((t) => t.length > 2))].slice(0, 400);
  }
  if (withText) {
    const keep = [...doc.body.querySelectorAll("*")].filter((el) => !el.childElementCount && el.textContent.trim() && visible(el, win) && !["SCRIPT", "STYLE"].includes(el.tagName));
    const texts = keep.map((el) => norm(el.textContent));
    out.words = texts.join(" ").split(" ").filter(Boolean).length;
    const counts = new Map();
    for (const t of texts) if (t.length > 14) counts.set(t, (counts.get(t) || 0) + 1);
    out.repeated = [...counts].filter(([, n]) => n >= 3).map(([t, n]) => ({ text: t.slice(0, 80), times: n })).slice(0, 12);
    out.headings = [...doc.body.querySelectorAll("h1,h2,h3,h4,[role=heading]")].filter((el) => visible(el, win)).map((el) => norm(el.textContent).slice(0, 80)).slice(0, 30);
    /* the screen as a reader meets it, top to bottom, for a reviewer who cannot open a browser */
    const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
    const lines = []; let last = null;
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const t = norm(n.textContent); if (!t) continue;
      const p = n.parentElement; if (!p || ["SCRIPT", "STYLE"].includes(p.tagName) || !visible(p, win)) continue;
      const block = p.closest("p,li,tr,h1,h2,h3,h4,button,label,dt,dd,figcaption,summary,div,section") || p;
      if (block === last) lines[lines.length - 1] += " " + t; else { lines.push((/^H\d$/.test(block.tagName) ? "# " : block.tagName === "BUTTON" ? "[" : "") + t + (block.tagName === "BUTTON" ? "]" : "")); last = block; }
    }
    out.text = lines.join("\n").slice(0, 6000);
  }
  return out;
}

/* A frame that measures as empty is far more often a page that had not finished drawing than an
   empty page. Measure again with more time; if it is still empty, say so instead of recording
   an empty scene as if it were a fact about the scene. */
async function probeOne(scene, rid, viewport, withText, sweep) {
  let m;
  for (const settle of [60, 400, 1500]) {
    m = await probeOnce(scene, rid, viewport, withText, sweep, settle);
    if (m.error || (m.lines || []).length || (m.controls || []).length) return m;
  }
  return { ...m, unmeasured: "nothing visible after three attempts" };
}
function probeOnce(scene, rid, viewport, withText, sweep, settle) {
  return new Promise((resolve) => {
    const target = renderingOf(scene, rid);
    const rendering = A.config.renderings.find((r) => r.id === rid);
    const iframe = document.createElement("iframe");
    iframe.style.cssText = `width:${viewport.width}px;height:${viewport.height}px;border:0`;
    const done = (v) => { iframe.remove(); resolve(v); };
    const timer = setTimeout(() => done({ error: "did not load in 15 s" }), 15000);
    iframe.addEventListener("load", () => {
      setTimeout(() => {
        clearTimeout(timer);
        try {
          const doc = iframe.contentDocument;
          prepare(doc, target, rendering);
          requestAnimationFrame(() => setTimeout(() => {
            try {
              const m = measure(doc, iframe.contentWindow, viewport.width, withText);
              if (sweep) {
                /* Narrow the same page step by step and note where its layout changes. */
                const changes = []; let last = null;
                for (let w = sweep.from; w >= sweep.to; w -= sweep.step) {
                  iframe.style.width = w + "px";
                  const sig = signature(doc, iframe.contentWindow, w);
                  if (last !== null && sig !== last.sig) changes.push({ between: [w, last.w], from: last.sig, to: sig });
                  last = { w, sig };
                }
                m.breakpoints = changes;
              }
              done(m);
            } catch (e) { done({ error: String(e.message || e) }); }
          }, settle));
        } catch (e) { done({ error: String(e.message || e) }); }
      }, 80 + settle);
    });
    stage.append(iframe);
    iframe.src = "/" + target.url + (target.hash ? "#" + target.hash : "");
  });
}

async function run() {
  await load();
  const scenes = [...A.scenes.values()].filter((s) => s.implicit !== false || !A.scenes.get(`${s.screen}${A.config.sceneSeparator || "--"}${s.state}`) || s.id === `${s.screen}${A.config.sceneSeparator || "--"}${s.state}`)
    .filter((s) => !only || s.id.includes(only));
  /* one measurement per drawn state: authored variants of a state share its drawing */
  const seen = new Set(); const units = [];
  for (const s of scenes) { const k = s.screen + "|" + s.state; if (!seen.has(k)) { seen.add(k); units.push(s); } }
  const result = { probed: { sweep: SWEEP, viewports: A.config.viewports.map((v) => ({ id: v.id, width: v.width })), renderings: A.config.renderings.map((r) => r.id) }, scenes: {} };
  let n = 0;
  for (const scene of units) {
    const entry = { title: sceneTitle(scene), renderings: {} };
    for (const r of A.config.renderings) {
      if (!renderingOf(scene, r.id)) continue;
      entry.renderings[r.id] = {};
      for (const [i, vp] of A.config.viewports.entries()) entry.renderings[r.id][vp.id] = await probeOne(scene, r.id, vp, i === 0, i === 0 ? SWEEP : null);
    }
    const key = scene.state ? `${scene.screen}${A.config.sceneSeparator || "--"}${scene.state}` : scene.screen;
    result.scenes[key] = entry;
    status.textContent = `${++n} of ${units.length}: ${key}`;
  }
  const flat = Object.entries(result.scenes).flatMap(([id, e]) => Object.entries(e.renderings).flatMap(([r, vps]) => Object.entries(vps).map(([vp, m]) => ({ id, r, vp, m }))));
  const summary = {
    scenes: units.length, measurements: flat.length,
    errors: flat.filter((x) => x.m.error).length,
    overflowing: flat.filter((x) => x.m.overflowX > 0).length,
    withClippedText: flat.filter((x) => x.m.clippedCount > 0).length,
    disabledControls: flat.filter((x) => x.vp === A.config.viewports[0].id).reduce((k, x) => k + (x.m.controls || []).filter((c) => c.disabled).length, 0),
  };
  result.summary = summary;
  document.getElementById("summary").textContent = JSON.stringify(summary, null, 1);
  /* a partial run (?only=) replaces only the scenes it measured */
  if (only) { try { const old = await (await fetch(new URL("../data/derived/probe.json", import.meta.url), { cache: "no-store" })).json(); result.scenes = { ...old.scenes, ...result.scenes }; } catch { /* no earlier run */ } }
  const unmeasured = Object.values(result.scenes).flatMap((e) => Object.values(e.renderings).flatMap((r) => Object.values(r))).filter((x) => x.unmeasured || x.error).length;
  const res = await fetch("/__atlas/probe", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(result) });
  status.textContent = res.ok ? `Done. Saved data/derived/probe.json.${unmeasured ? ` ${unmeasured} measurement(s) failed or saw nothing: facts.mjs lists them; run again with ?only=<scene id>.` : ""}` : "Done, but not saved: " + (await res.text());
  window.__probe = result;
}
run().catch((e) => { status.textContent = "Probe failed: " + e.message; });
