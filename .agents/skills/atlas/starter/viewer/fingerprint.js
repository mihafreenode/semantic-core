/* What a review mark was given to. When this changes, the mark is shown as stale, never
   silently kept or dropped. Content only, no identities: renaming a scene is not a change to
   what was reviewed. The drawing enters through the state's digest, which the inventory
   computes from line-ending-normalised text (build/digest.mjs), so a mark does not go stale
   because another checkout stores line endings differently.

   Kept free of the page so that it can be checked outside a browser. */
export function markFingerprint({ ui = null, intent = null, label = null, renderings = [], digest = null }) {
  const body = JSON.stringify([ui || null, intent || null, label || null, [...renderings].sort(), digest || null]);
  let h = 5381;
  for (let i = 0; i < body.length; i++) h = ((h << 5) + h + body.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
