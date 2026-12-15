/* Atlas stamp: records the state of every source a diagram cites, so that a later
   change to one of them shows up in the check as "this diagram may be affected".

     node <atlas>/build/stamp.mjs [diagram-id ...]     after checking the diagram(s) against their sources

   Stamping says "I compared this diagram with these sources as they are now".
   Do not stamp to silence the check. Writes data/derived/diagram-basis.json. */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ATLAS = path.resolve(import.meta.dirname, "..");
const config = JSON.parse(fs.readFileSync(path.join(ATLAS, "atlas.config.json"), "utf8"));
const ROOT = path.resolve(ATLAS, config.serveRoot || ".");
const read = (p, d) => { try { return JSON.parse(fs.readFileSync(path.join(ATLAS, p), "utf8")); } catch { return d; } };
const diagrams = read("data/curated/diagrams.json", []);
const basis = read("data/derived/diagram-basis.json", {});
const only = process.argv.slice(2);
for (const d of diagrams) {
  if (only.length && !only.includes(d.id)) continue;
  const paths = new Set();
  for (const s of [...(d.sources || []), ...(d.nodes || []).flatMap((n) => n.sources || []), ...(d.edges || []).flatMap((e) => e.sources || [])]) if (s.path) paths.add(s.path.split("#")[0]);
  basis[d.id] = Object.fromEntries([...paths].sort().map((p) => { const f = path.join(ROOT, p); return [p, fs.existsSync(f) ? crypto.createHash("sha1").update(fs.readFileSync(f)).digest("hex").slice(0, 12) : "gone"]; }));
  console.log(`${d.id}: ${paths.size} sources stamped`);
}
const file = path.join(ATLAS, "data", "derived", "diagram-basis.json");
const out = JSON.stringify(basis, null, 1) + "\n", tmp = file + "." + process.pid + ".tmp";
fs.writeFileSync(tmp, out);
if (fs.statSync(tmp).size !== Buffer.byteLength(out)) { console.error("short write"); process.exit(1); }
fs.renameSync(tmp, file);
