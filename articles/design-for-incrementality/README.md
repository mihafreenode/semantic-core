# Design for incrementality

[Third review decisions](CHANGES.md#third-review-decisions) · [Second review decisions](SECOND-REVIEW.md) · [First review decisions](RECONCILIATION.md) · [First review and scope](REVIEW.md) · [Independent report](REVIEWER.md) · [Sources](SOURCES.md) · [Experiments](EXPERIMENTS.md)

From the repository root with Node 24, `npm run site` builds the preview at `site/articles/design-for-incrementality/index.html`. Open the file directly. `npm run article:check` runs the Node checks without browser or proof tools. The repository's `npm run check` includes them. None of these commands publishes.

## Checking a release

Use Node 24 with built-in SQLite, Lean 4.19.0 (standard library only), Python 3.12 with `z3-solver==4.13.4.0`, and Playwright for Node with its Chromium browser. The Windows release used Playwright 1.62.1 with the local Chrome 159 binary selected through CHROMIUM. Playwright’s own browser install may use a different build. The optional tools can live outside the project. For example, with Lean and Python already on PATH, in a disposable environment on POSIX systems run

```sh
python -m pip install z3-solver==4.13.4.0 matplotlib==3.10.8 PyMuPDF==1.26.6 reportlab==4.4.10
tools_dir=$(mktemp -d)
npm install --prefix "$tools_dir" playwright@1.62.1
"$tools_dir/node_modules/.bin/playwright" install chromium
NODE_PATH="$tools_dir/node_modules" npm run article:release
```

For the wider repository checks on Windows, clone with `git clone -c core.autocrlf=false` to preserve LF in generated examples. We ran `npm test -- --maxWorkers=2 --testTimeout=60000` to avoid contention. This is separate from the article checks. On Windows use the same release commands with the corresponding executable paths and PowerShell environment variables. `PYTHON`, `LEAN` and `CHROMIUM` override the Python, Lean and browser executable paths. `NODE_PATH` may point to a provisioned directory containing Playwright. The checks run offline once the tools are installed. Missing tools, solver uncertainty, a surviving mutation or drift in the generated page fail the release. The reader needs none of these tools to open the page.

`article:release` runs the Node checks again, builds the site and runs [the release checks](test/release.mjs). It rebuilds the original seventeen SVGs with the three Python drawing packages, compares the new [warehouse traces](COUNTEREXAMPLES.md) with their Lean models, compares the staged bytes to a fresh render, checks the navigation and article file list, and opens the page in an offline browser. Run this command against the exact candidate before starting the [manual Pages workflow](../../docs/inspection-site.md#publish-from-main).

The [article test runner](../check.mjs) counts passing tests by suite. It excludes skips, pending tests and the synthetic file result emitted by Node for a script with no tests. The Node tests check LF-normalised SHA-256 digests of the two full Lean sources. The release runs Lean with warnings as errors and checks the elaborated types, selected definitions and axiom dependencies against `evidence/Warehouse.txt` and `evidence/Tickets.txt`. For an intentional proof change, compare the proposed statements from `inspect` in [the checker](test/lean.mjs) with the old ones, inspect definitions and anonymous examples separately, and seek review before updating either record. Every registered article needs a passing test in each suite and an HTML digest. Inspect [the separate Lean examples](test/ticket-contracts.lean) when changing a panel. Changing recorded hashes without checking the underlying claims defeats drift detection. Release checks are local and mandatory for this review. A passing Node suite alone does not run the proofs.

## Editing

* Edit the nine numbered fragments in `src/sections/`. The comments name review blocks and are removed from the page. The only other authored browser inputs are the head, style, controls and approved assets. The two example downloads are embedded from their executable files. Keep the shared portion of `receipts.mjs` before the browser marker.
* The timing table reads `evidence/measurement.json`. The two experiment tables come from the SQLite trace and exhaustive run during rendering. The source check compares LF-normalised repository readings against the dated ledger. When research changes, inspect the cited passages and update the recorded revision and hashes deliberately.
* Review each changed block's claims and links. In `evidence/coverage.json`, record its basis and SHA-256 of the trimmed UTF-8 fragment with LF endings. A name starting with `@` refers to `evidence/equations.json`. Other names refer to `evidence/sources.json`. Keep the review and the checks aligned. The 128 block entries cover editorial choices as well as facts. The bounded tree fingerprint in `evidence/prefixes.sha256` comes from sorting the 110 Lean output lines after removing spaces following commas, then joining with LF and no final newline. Compare the full records at release. Recompute the page digest in a fresh Node process after editing any renderer or imported module.
* For an equation edit, review the MathText, alternative text, formal statement, domain, mutations and implementation together. [Rebuild the drawings](artwork/README.md) when typesetting changes. The 17 SVGs are versioned build inputs. The page build needs no PDF renderer. The solver digest covers the exact UTF-8 SMT-LIB export assembled in `proofs/check.py`. Review the new sequent before changing a digest. The proof scripts use `python -B` to avoid bytecode in the checkout.
* After reviewing the output, record the SHA-256 of the generated HTML in `evidence/page.sha256`. The digest covers CSS, fonts, artwork, client code, tables and downloads as well as prose. Rerun the release check. Checksums are change detectors. They confer no authority on the underlying claims.

The article is a self-contained essay. The surrounding [site](../../docs/inspection-site.md) remains the place to inspect the corpus and catalog.
