import { readdirSync, statSync } from "node:fs";
import path from "node:path";

/** Every .ts file under a directory, sorted, for source-scanning tests. */
export function sourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...sourceFiles(full));
    else if (entry.endsWith(".ts")) out.push(full);
  }
  return out.sort();
}
