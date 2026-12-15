/* Digests that do not depend on the checkout.

   One commit can be checked out with LF line endings on one machine and CRLF on another
   (automatic conversion), and an editor may add a byte-order mark. None of that is a change
   to what a person reviewed, so text is normalised before it is hashed: a leading BOM is
   dropped and CRLF and lone CR become LF. A file that holds a NUL byte is binary and is
   hashed as it is.

   Use these for every digest the atlas compares across time or machines: a state's digest
   in the inventory (build/discover.mjs), the diagram basis (build/stamp.mjs) and its check
   (build/validate.mjs). */
import crypto from "node:crypto";
import fs from "node:fs";

export const normaliseText = (text) => String(text).replace(/^﻿/, "").replace(/\r\n?/g, "\n");

const hash = (data, algorithm, length) => crypto.createHash(algorithm).update(data).digest("hex").slice(0, length);

/** Digest of a piece of text, independent of its line endings. */
export const textDigest = (text, { algorithm = "sha256", length = 12 } = {}) => hash(normaliseText(text), algorithm, length);

/** Digest of a file: as text when it is text, as bytes when it is binary; "gone" when it does not exist. */
export function fileDigest(file, { algorithm = "sha1", length = 12 } = {}) {
  if (!fs.existsSync(file)) return "gone";
  const bytes = fs.readFileSync(file);
  return bytes.includes(0) ? hash(bytes, algorithm, length) : hash(normaliseText(bytes.toString("utf8")), algorithm, length);
}
