/**
 * A digest of a working model: what a rendered document names as the model
 * it was rendered from.
 *
 * Evidence carries the revision it was read at, and `staleness` answers
 * which propositions rest on artefacts that have since changed. Nothing
 * answered the same question one layer up: which rendered documents rest on
 * a model that has since changed. A workspace that committed pages and
 * portals found out by regenerating everything and comparing, after each of
 * five snapshots, and caught two real cases by remembering to look. The
 * digest is the smaller half of the answer. Every perspective stamps its
 * document with the digest of the model it read; a reader who opens the
 * page sees which model it speaks for, and `check-artefacts` compares the
 * stamp with the model as it stands.
 *
 * The digest is SHA-256 over a canonical serialisation of the built model:
 * maps as entries sorted by key, object keys sorted, arrays in the order the
 * model holds them. Two models built from the same input have one digest;
 * any change to what the model holds changes it, and since every perspective
 * is a function of the model, an equal digest under equal machinery means
 * an equal document. SHA-256 is written out here because `src/` imports no
 * platform module, so that a perspective can be evaluated anywhere the
 * language runs; it is checked against the platform's implementation in the
 * tests.
 *
 * Classification: MACHINERY.
 */

import type { WorkingModel } from "./model.js";

const K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe,
  0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7,
  0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
  0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

const INITIAL = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];

function rotr(value: number, bits: number): number {
  return (value >>> bits) | (value << (32 - bits));
}

function at(words: Uint32Array, index: number): number {
  return words[index] ?? 0;
}

/** SHA-256 of a string's UTF-8 bytes, as lowercase hex. */
export function sha256Hex(text: string): string {
  const bytes = new TextEncoder().encode(text);
  const padded = new Uint8Array(((bytes.length + 9 + 63) >> 6) << 6);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  const bits = bytes.length * 8;
  view.setUint32(padded.length - 8, Math.floor(bits / 0x100000000), false);
  view.setUint32(padded.length - 4, bits >>> 0, false);

  const state = new Uint32Array(INITIAL);
  const w = new Uint32Array(64);
  for (let offset = 0; offset < padded.length; offset += 64) {
    for (let i = 0; i < 16; i += 1) w[i] = view.getUint32(offset + i * 4, false);
    for (let i = 16; i < 64; i += 1) {
      const w15 = at(w, i - 15);
      const w2 = at(w, i - 2);
      const s0 = rotr(w15, 7) ^ rotr(w15, 18) ^ (w15 >>> 3);
      const s1 = rotr(w2, 17) ^ rotr(w2, 19) ^ (w2 >>> 10);
      w[i] = (at(w, i - 16) + s0 + at(w, i - 7) + s1) >>> 0;
    }
    let a = at(state, 0);
    let b = at(state, 1);
    let c = at(state, 2);
    let d = at(state, 3);
    let e = at(state, 4);
    let f = at(state, 5);
    let g = at(state, 6);
    let h = at(state, 7);
    for (let i = 0; i < 64; i += 1) {
      const s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const choose = (e & f) ^ (~e & g);
      const t1 = (h + s1 + choose + at(K, i) + at(w, i)) >>> 0;
      const s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const majority = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (s0 + majority) >>> 0;
      h = g;
      g = f;
      f = e;
      e = (d + t1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) >>> 0;
    }
    state[0] = (at(state, 0) + a) >>> 0;
    state[1] = (at(state, 1) + b) >>> 0;
    state[2] = (at(state, 2) + c) >>> 0;
    state[3] = (at(state, 3) + d) >>> 0;
    state[4] = (at(state, 4) + e) >>> 0;
    state[5] = (at(state, 5) + f) >>> 0;
    state[6] = (at(state, 6) + g) >>> 0;
    state[7] = (at(state, 7) + h) >>> 0;
  }
  return [...state].map((word) => word.toString(16).padStart(8, "0")).join("");
}

/** A canonical serialisation: maps and objects by sorted key, arrays in order, `undefined` members omitted. */
export function canonical(value: unknown): string {
  if (value instanceof Map) {
    const entries = [...value.entries()].map(([key, entry]) => [String(key), entry] as const).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    return `{${entries.map(([key, entry]) => `${JSON.stringify(key)}:${canonical(entry)}`).join(",")}}`;
  }
  if (value instanceof Set) return `[${[...value].map(canonical).sort().join(",")}]`;
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const keys = Object.keys(record)
      .filter((key) => record[key] !== undefined)
      .sort();
    return `{${keys.map((key) => `${JSON.stringify(key)}:${canonical(record[key])}`).join(",")}}`;
  }
  return JSON.stringify(value) ?? "null";
}

/** The digest of a working model: `sha256:` and 64 hex digits, the same form as a pinned tree's hash. */
export function modelDigest(model: WorkingModel): string {
  const text = canonical({
    concepts: model.concepts,
    propositions: model.propositions,
    evidence: model.evidence,
    bearings: model.bearings,
    conflicts: model.conflicts,
    resolutions: model.resolutions,
    acceptances: model.acceptances,
  });
  return `sha256:${sha256Hex(text)}`;
}
