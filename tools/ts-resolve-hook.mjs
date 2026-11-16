/**
 * Lets Node run this repository's TypeScript source without a build.
 *
 * The source imports with `.js` specifiers, as TypeScript's `bundler`
 * resolution and vitest expect, while the files on disk are `.ts`. Node 24
 * strips types natively but does not rewrite extensions, so this hook maps a
 * `.js` specifier onto the `.ts` file when the `.js` does not exist and the
 * `.ts` does. Nothing else is touched. Registered by tools/recon.mjs.
 */

import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

export async function resolve(specifier, context, next) {
  if (specifier.endsWith(".js") && specifier.startsWith(".") && context.parentURL !== undefined) {
    const asJs = new URL(specifier, context.parentURL);
    const asTs = new URL(specifier.replace(/\.js$/, ".ts"), context.parentURL);
    if (!existsSync(fileURLToPath(asJs)) && existsSync(fileURLToPath(asTs))) {
      return { url: asTs.href, shortCircuit: true };
    }
  }
  return next(specifier, context);
}
