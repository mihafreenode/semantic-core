/* Local server for the atlas. No dependencies, no build step.

   Run:   node <atlas>/build/serve.mjs [port]
   Open:  the URL it prints.

   It does three things:
     1. serves static files from the directory `serveRoot` in atlas.config.json
        names, so the atlas and the renderings it frames share one origin;
     2. answers GET /__atlas/stamp with the newest modification time under the
        watched directories, so the viewer reloads itself after an edit;
     3. reads and writes the review file (comments and review marks) through
        GET and PUT /__atlas/review;
     4. accepts PUT /__atlas/probe from the probe page and stores the measurements as
        data/derived/probe.json. Nothing else is ever written.

   It listens on 127.0.0.1 only. It is a review tool, not a deployment. */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ATLAS = path.resolve(import.meta.dirname, "..");
const config = JSON.parse(fs.readFileSync(path.join(ATLAS, "atlas.config.json"), "utf8"));
const ROOT = path.resolve(ATLAS, config.serveRoot || ".");
const REVIEW = path.join(ATLAS, "data", "review", "review.json");
const PROBE = path.join(ATLAS, "data", "derived", "probe.json");
const WATCH = [ATLAS, ...(config.watch || []).map((p) => path.resolve(ATLAS, p))];
const PORT = Number(process.argv[2] || config.port || 8140);
const REL = path.relative(ROOT, ATLAS).split(path.sep).join("/");
const PREFIX = REL ? "/" + REL : "";

const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".md": "text/plain; charset=utf-8",
  ".txt": "text/plain; charset=utf-8", ".yaml": "text/plain; charset=utf-8", ".yml": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".webp": "image/webp", ".woff2": "font/woff2", ".woff": "font/woff", ".ico": "image/x-icon",
};

/* Source files the atlas links to (code, tests) are shown as plain text; the project lists their extensions. */
for (const ext of config.textTypes || []) TYPES[ext.toLowerCase()] = "text/plain; charset=utf-8";

function newest(dir, depth = 0) {
  let t = 0;
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return 0; }
  for (const e of entries) {
    if (e.name === "node_modules" || e.name.startsWith(".")) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { if (depth < 6) t = Math.max(t, newest(full, depth + 1)); continue; }
    if (full === REVIEW || full === PROBE || full.endsWith(".tmp")) continue;
    try { t = Math.max(t, fs.statSync(full).mtimeMs); } catch { /* removed meanwhile */ }
  }
  return t;
}

function readReview() {
  if (!fs.existsSync(REVIEW)) return { version: 1, comments: [], marks: {} };
  return JSON.parse(fs.readFileSync(REVIEW, "utf8"));
}

function checkReview(r) {
  if (!r || typeof r !== "object" || !Array.isArray(r.comments) || typeof r.marks !== "object" || r.marks === null) {
    throw new Error("review file must be { version, comments: [], marks: {} }");
  }
  for (const c of r.comments) {
    if (!c.id || !c.target || !c.target.scene || typeof c.text !== "string") {
      throw new Error("every comment needs id, target.scene and text");
    }
  }
}

/* Write beside the file, then rename: a failed write never leaves a truncated review file. */
function writeReview(r) {
  fs.mkdirSync(path.dirname(REVIEW), { recursive: true });
  const body = JSON.stringify(r, null, 2) + "\n";
  const tmp = REVIEW + "." + process.pid + ".tmp";
  fs.writeFileSync(tmp, body);
  if (fs.statSync(tmp).size !== Buffer.byteLength(body)) throw new Error("short write; review file left untouched");
  fs.renameSync(tmp, REVIEW);
}

function send(res, code, body, type = "application/json; charset=utf-8") {
  res.writeHead(code, { "content-type": type, "cache-control": "no-store" });
  res.end(typeof body === "string" ? body : JSON.stringify(body));
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  let rel = decodeURIComponent(url.pathname);

  if (rel === "/__atlas/stamp") return send(res, 200, { stamp: Math.max(...WATCH.map((d) => newest(d))) });

  if (rel === "/__atlas/review") {
    if (req.method === "GET") return send(res, 200, readReview());
    if (req.method === "PUT") {
      const chunks = [];
      req.on("data", (c) => chunks.push(c));
      req.on("end", () => {
        try {
          const next = JSON.parse(Buffer.concat(chunks).toString("utf8"));
          checkReview(next);
          /* Refuse to shrink the record blindly: a stale tab must not erase newer comments. */
          const current = readReview();
          if ((next.base ?? -1) !== (current.revision ?? 0)) {
            return send(res, 409, { error: "review file changed since this page loaded it; reload", revision: current.revision ?? 0 });
          }
          delete next.base;
          next.revision = (current.revision ?? 0) + 1;
          writeReview(next);
          send(res, 200, { revision: next.revision });
        } catch (e) { send(res, 400, { error: String(e.message || e) }); }
      });
      return;
    }
    return send(res, 405, { error: "GET or PUT" });
  }

  if (rel === "/__atlas/probe" && req.method === "PUT") {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      try {
        const body = JSON.stringify(JSON.parse(Buffer.concat(chunks).toString("utf8")), null, 1) + "\n";
        const tmp = PROBE + "." + process.pid + ".tmp";
        fs.writeFileSync(tmp, body);
        if (fs.statSync(tmp).size !== Buffer.byteLength(body)) throw new Error("short write");
        fs.renameSync(tmp, PROBE);
        send(res, 200, { bytes: Buffer.byteLength(body) });
      } catch (e) { send(res, 400, { error: String(e.message || e) }); }
    });
    return;
  }

  if (rel === "/") { res.writeHead(302, { location: PREFIX + "/viewer/index.html" }); return res.end(); }
  const file = path.join(ROOT, path.normalize(rel).replace(/^[/\\]+/, ""));
  /* Sources are linked from the atlas, so the root is wide. Serve only known text and image
     types, and nothing that looks like configuration or a secret. */
  const type = TYPES[path.extname(file).toLowerCase()];
  const denied = /(^|[/\\])(\.[^/\\]+|appsettings[^/\\]*|secrets?[^/\\]*|.*\.env)([/\\]|$)/i.test(path.relative(ROOT, file));
  if (!file.startsWith(ROOT) || !type || denied || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    return send(res, 404, "not found", "text/plain");
  }
  res.writeHead(200, { "content-type": type, "cache-control": "no-store" });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, "127.0.0.1", () => console.log(`atlas on http://localhost:${PORT}${PREFIX}/viewer/index.html`));
