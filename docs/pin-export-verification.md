# Pin export verification

Candidate: the commit containing this record; based on upstream
655e82eb144a6f7ff7e4359179fe6aa38fc88bfc. Tested on Windows with Node 24.19.0,
npm 11.17.0, Git 2.55.0.windows.3 and the unchanged dependency lockfile.
This is implementer verification, not independent acceptance.

The governing requirement is exact commit bytes in docs/adoption.md. The old
checker verifies correspondence to the supplied fingerprint, not to the named
commit. The new regression demonstrates that a converted tree can pass the
former and fail the latter. Intentional CRLF and binary data remain unchanged.

The real 655e82e witness was also exercised with the new tool: the original
CRLF-converted export was refused at its first differing file; a new raw-blob
export and the previously checked LF archive both verified all 665 files and
reported sha256:809d8b7f3d866ecc1f6c4ec1c300e4dd54b81223d8e8d6b469b5b9cc4be0bdca.
That value is for 655e82e, not for the newer candidate containing this record.

The first sandboxed junction fixture could not create a junction (EPERM).
The successful runs below used native filesystem access; no tests were skipped
and the full check used default Vitest settings. The filesystem-guard probe in
a disposable directory separately showed that Windows read-only attributes
refused an existing-file overwrite but allowed creation of another file.
No production pin or ACL was changed. Permissions, publisher authentication,
release creation and concurrent-writer behavior are not certified by these tests.

## Reproduction

Current assertion-only command: `node tools/verify-pin-mutations.mjs` (optionally
followed by mutation IDs). It runs only the export test file, retains per-run JSON
reports under `node_modules/.cache/pin-mutations/`, rejects non-assertion failures,
timeouts, runtime errors and unrelated suites, and requires passing clean and
restored runs. Run it alone in a writable checkout, outside the protected pin.
Its classifier has regression tests in `tests/tools/pin-export-mutations.test.ts`.
The older reproduction description below records the original run; the generic
`tools/mutate.mjs` process-exit count is not assertion-level verification and is
not the recommended command for this manifest.

The initial candidate used npm run check for its regression check. The standard
node tools/mutate.mjs mutations/pin-export.json command counts any failed test
process; the recorded run instead used the existing bounded inquiry
runner's assertion/error classifier, with only these substitutions:

- root becomes process.cwd(); run from the upstream checkout root;
- manifest becomes mutations/pin-export.json;
- test target becomes tests/tools/export-pin.test.ts;
- ignored JSON output becomes node_modules/.cache/pin-export-mutations.json.

Its 2-worker, 30000-ms test timeout and 120000-ms process timeout were unchanged.
The classifier requires passing unmutated/restored suites and rejects runtime
errors and timeout/process-error failures. Each detection below is an assertion.
The runner itself was held under node_modules/.cache, outside the published tree.

## Full regression

```text
Command: npm run check (defaults; native filesystem access)

> semantic-core@0.0.0 check
> npm run typecheck && npm test && npm run corpus && npm run catalog && npm run recon && npm run scenario && npm run inquiry


> semantic-core@0.0.0 typecheck
> tsc --noEmit


> semantic-core@0.0.0 test
> vitest run


 RUN  v5.0.0 [checkout]


 Test Files  64 passed (64)
      Tests  901 passed (901)
   Start at  11:08:40
   Duration  22.29s (tests 60%, transform 28%, import 11%, worker 1%)

  Transform  transforming modules took 16.44s · 28% of tracked time, re-done on every run
             persist transforms across runs with fsModuleCache: true
             learn more: https://vitest.dev/guide/improving-performance#caching-between-reruns


> semantic-core@0.0.0 corpus
> node tools/validate-corpus.mjs

corpus: 32 precedents over 4 source corpora; 1 single-witness, 1 single-family, 15 single-corpus, 3 unclear, 3 scenario(s) witnessing nothing; 128 citations over 18 families, 47% from designed scenarios.

> semantic-core@0.0.0 catalog
> node tools/validate-catalog.mjs

catalog: 203 entries over 201 lineages, 9 types, 80 condition tokens in use; 70 whose normative text we could not read, 49 not current, 51 ambiguous in type, 83 cited by no pack; 16 pack(s) rest on catalogued sources.

> semantic-core@0.0.0 recon
> node tools/recon.mjs example

recon: example analysis reaches 10 concepts from 3 seeds (5 before the investigation); 19 threads; 8 work items, 7-15 engineering-days mechanical, confidence low; 2 scenario(s).

> semantic-core@0.0.0 scenario
> node tools/scenario.mjs example

scenario: 2 run(s), 9 moments, 11 events; 5 gap(s): 1 modelling, 4 fixture.

> semantic-core@0.0.0 inquiry
> node tools/inquiry.mjs example

inquiry: all witnesses current.
Exit code: 0
```

## Focused mutation verification

```text
Command: bounded runner adapted from docs/inquiry/validation/run-mutations.mjs; manifest=mutations/pin-export.json; tests=tests/tools/export-pin.test.ts; 2 workers, 30000 ms timeout; native filesystem access
{"phase":"unmutated","selected":["P1","P2","P3","P4"],"passed":15,"failures":0}
{"id":"P1","detected":true,"failedTests":2,"firstFailure":"commit-verified pin exports rejects converted bytes even when check-pin accepts their newly recorded fingerprint","message":"AssertionError: expected +0 to be 1 // Object.is equality"}
{"id":"P2","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses a missing file","message":"AssertionError: expected +0 to be 1 // Object.is equality"}
{"id":"P3","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses a extra file","message":"AssertionError: expected +0 to be 1 // Object.is equality"}
{"id":"P4","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports resolves the selected tag without honoring local commit replacements","message":"AssertionError: expected 11 to be 10 // Object.is equality"}
{"phase":"restored","passed":15,"detected":4,"survived":0,"noops":0}
Exit code: 0
```

## Review follow-up, 2026-12-01

This section supersedes the initial candidate's single-run timing evidence above,
not its recorded results. The owner supplied an independent review of PR #4 at
8825f8f03f7badce9f4a6ba5f65ca3b1b7a8b8dd reporting three timeout failures in twelve
full-suite/check runs, a destination-boundary gap across linked worktrees, and
surviving mutations. The supplied attachment was retained unchanged privately;
its SHA-256 is e5950741d5f1ac23d08fd3bcdc83f5670ae01366abb1e131c1fba6673f2e7fe3.
The reviewer's private probe logs were not available in this checkout and were
not independently rerun. The probes and measurements below are this implementer's.

The new main/linked/sibling worktree probes reproduced the boundary gap before
the fix. Export now excludes all registered worktrees and both private and shared
Git metadata, including bare repositories. Missing registrations fail closed;
the exporter does not repair or prune them. The two subprocess test suites now
have explicit 30-second test allowances, and the export fixture hooks have the
same allowance. The export subprocess helper has a 20-second process bound and
rethrows process failures rather than treating them as refusals. Global Vitest
settings and dependencies are unchanged.

Fourteen additional export cases cover the worktree directions and review gaps:
empty destinations, bare repositories, inherited GIT_DIR, corrupt loose blobs,
reserved path characters, trailing dots/spaces and Unicode collisions. The corrupt
blob fixture initially hit Windows read-only object permissions; it now changes
only its disposable object's mode and restores both bytes and mode in finally.
That fixture setup failure was not counted as a mutation detection.

Adoption guidance now names exclusions at every depth and their possible executable
content, unchecked NTFS streams and hard-link identity, verification of a linked
pin's resolved target, and short-ref ambiguity. No generic permissions installer,
publisher authentication, release, downstream pin update or semantic-model change
is included. The two near-equivalent defence-in-depth survivors (exclusive file
writes and post-export verification) were not turned into artificial mutation tests.

### Regression and timing

The same Windows/Node/npm/Git environment as above, with native filesystem access
for junctions. npm run check passed: 915 tests in 64 files, typecheck, corpus,
catalog and all generated examples current. It used no CLI worker or timeout
overrides. Then nine consecutive full Vitest runs passed with only JSON reporting
options; no skipped tests or runtime errors. Together: ten clean full-suite runs.
These observations support the local timeout correction, not a universal timing
guarantee. The 30-second allowance is part of the checked-in suites.

| Repeat after full check | Tests passed | Files | Wall seconds | Longest pin test, ms |
| --- | --- | --- | --- | --- |
| 1 | 915 | 64 | 28.544 | 2397.1 |
| 2 | 915 | 64 | 27.731 | 2535.3 |
| 3 | 915 | 64 | 29.522 | 2835.0 |
| 4 | 915 | 64 | 26.763 | 2505.6 |
| 5 | 915 | 64 | 25.312 | 2049.1 |
| 6 | 915 | 64 | 32.339 | 4152.6 |
| 7 | 915 | 64 | 27.587 | 2575.9 |
| 8 | 915 | 64 | 26.631 | 2151.3 |
| 9 | 915 | 64 | 28.701 | 2595.0 |

The repeat script ran node node_modules/vitest/vitest.mjs run --reporter=json
--outputFile=<report> sequentially, with a 180-second outer process bound, and
asserted success, zero failed/pending tests and zero runtime-error suites for
every report. The focused run separately passed all 31 pin/export tests.

### Expanded mutations

The bounded runner described above used the expanded P1-P12 manifest, with its
unchanged two-worker, 30000-ms test and 120000-ms process bounds. All detections
below were assertion failures; all 29 export tests passed before and after.

```jsonl
{"phase":"unmutated","selected":["P1","P2","P3","P4","P5","P6","P7","P8","P9","P10","P11","P12"],"passed":29,"failures":0}
{"id":"P1","detected":true,"failedTests":2,"firstFailure":"commit-verified pin exports rejects converted bytes even when check-pin accepts their newly recorded fingerprint","failureKind":"AssertionError"}
{"id":"P2","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses a missing file","failureKind":"AssertionError"}
{"id":"P3","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses a extra file","failureKind":"AssertionError"}
{"id":"P4","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports resolves the selected tag without honoring local commit replacements","failureKind":"AssertionError"}
{"id":"P5","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports rehashes blob bytes even when Git reads a loose object stored under the wrong id","failureKind":"AssertionError"}
{"id":"P6","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses an existing empty destination without populating it","failureKind":"AssertionError"}
{"id":"P7","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports ignores inherited GIT_DIR rather than selecting a different repository","failureKind":"AssertionError"}
{"id":"P8","detected":true,"failedTests":2,"firstFailure":"commit-verified pin exports refuses nonportable path trailing. before output exists","failureKind":"AssertionError"}
{"id":"P9","detected":true,"failedTests":2,"firstFailure":"commit-verified pin exports refuses nonportable path colon:name before output exists","failureKind":"AssertionError"}
{"id":"P10","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses Unicode-normalisation collisions before output exists","failureKind":"AssertionError"}
{"id":"P11","detected":true,"failedTests":5,"firstFailure":"commit-verified pin exports never overwrites an existing destination or writes inside the source clone","failureKind":"AssertionError"}
{"id":"P12","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports keeps a bare clone's Git directory outside the allowed destination","failureKind":"AssertionError"}
{"phase":"restored","passed":29,"detected":12,"survived":0,"noops":0}
```

The full check, repeat JSON reports and mutation output remain under the ignored
node_modules/.cache directory. This is implementer verification of the follow-up,
not independent acceptance. No POSIX/macOS execution, file-symlink coverage or
256 MiB boundary test was added; the original platform limits remain.

## Second review follow-up, 2026-12-02

The independent delta review of 0aba3fb0b6d5f00249498599db5fe6d034b4e11e
confirmed the timeout fix and earlier mutation results, but found a regression
in the boundary rewrite: worktree listings can omit the current checkout when
its Git metadata lives elsewhere. This invalidated acceptance of that candidate.
The supplied review was retained privately, unchanged, with SHA-256
3967a34d6f2644aa1bd2ac5f8ce77c9eb30ddc901a23991dec960eb004cfddce.
That hash cannot be independently checked from the public repository alone.
The reviewer's private probes were not rerun here; new fixtures supply the
implementer evidence below.

For non-bare sources, the exporter again includes the canonical current checkout
from rev-parse --show-toplevel, alongside every registered worktree and private
and shared Git metadata. It adds no writes, repair or pruning to the source.
Missing registrations now name the failed path and suggest repairing it or
inspecting git worktree prune --dry-run before deliberately pruning stale entries.

The separate-git-dir and core.worktree fixtures failed by assertion against the
unchanged candidate. The initial submodule fixture failed during setup because
an absolute submodule argument was used on Windows; it was corrected to a relative
path and that setup failure was not counted as detection. P13 removes precisely
the restored current-checkout boundary: all three layout tests then fail by
assertion, including the corrected submodule case. Each layout also checks refusal
inside its Git metadata and successful export outside the source. Three other
new cases cover missing registrations and both directions of junction resolution.

The weak P12 mutation is retired, not silently redefined. P13 drops the current
checkout; P14 allows a missing registration; P15 keeps a registered junction's
unresolved path; P16 keeps the destination parent's unresolved path. P1-P11 remain
active, with P11 adjusted for the restored current boundary. Dropping private or
common metadata individually is still redundant with other boundaries in these
fixtures; no independent mutation guarantee is claimed for each list member.
The near-equivalent exclusive-write and final-verification cases remain as before.

The formerly private verifier is now tools/verify-pin-mutations.mjs. It runs only
the export file, rejects non-assertion failures, unrelated suites, runtime errors,
skips, process-status mismatches and timeouts, retains a JSON report for each run,
requires passing clean/restored runs, and restores original source bytes in finally.
Nine classifier tests include the review's unrelated-inquiry false-detection case.
This does not change the generic tools/mutate.mjs runner or explain the unrelated
inquiry failures reported in that review; its process-exit count is not evidence
of assertion-level detection. Use the checked-in focused verifier for this manifest.

Adoption guidance now states the Git 2.36 minimum (with upstream references), the
separate current-checkout boundary, and that borrowed object providers and the
rest of a submodule's superproject are not traversed or protected as source roots.
This is a destination guard for the selected repository, not a sandbox boundary.

### Validation

Windows, Node 24.19.0, npm 11.17.0, Git 2.55.0.windows.3; dependencies unchanged.
Native filesystem access was used for junction fixtures. npm run check passed
with no worker or timeout CLI overrides: 930 tests in 65 files, typecheck, corpus,
catalog and all generated witnesses current. The focused run passed 44 tests
(35 export plus 9 classifier tests). The established 30-second test allowance
is unchanged; this follow-up does not claim another series of full-suite repeats.

Command: node tools/verify-pin-mutations.mjs. Two workers, the checked-in suite's
30-second test allowance and a 120-second outer process bound; no skipped tests,
runtime/process errors or timeout-only detections. All 15 active mutations failed
assertions and all 35 export tests passed before and after:

```jsonl
{"phase":"unmutated","passed":35,"selected":["P1","P2","P3","P4","P5","P6","P7","P8","P9","P10","P11","P13","P14","P15","P16"]}
{"id":"P1","detected":true,"failedTests":2,"firstFailure":"commit-verified pin exports rejects converted bytes even when check-pin accepts their newly recorded fingerprint","failureKind":"AssertionError"}
{"id":"P2","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses a missing file","failureKind":"AssertionError"}
{"id":"P3","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses a extra file","failureKind":"AssertionError"}
{"id":"P4","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports resolves the selected tag without honoring local commit replacements","failureKind":"AssertionError"}
{"id":"P5","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports rehashes blob bytes even when Git reads a loose object stored under the wrong id","failureKind":"AssertionError"}
{"id":"P6","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses an existing empty destination without populating it","failureKind":"AssertionError"}
{"id":"P7","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports ignores inherited GIT_DIR rather than selecting a different repository","failureKind":"AssertionError"}
{"id":"P8","detected":true,"failedTests":2,"firstFailure":"commit-verified pin exports refuses nonportable path trailing. before output exists","failureKind":"AssertionError"}
{"id":"P9","detected":true,"failedTests":2,"firstFailure":"commit-verified pin exports refuses nonportable path colon:name before output exists","failureKind":"AssertionError"}
{"id":"P10","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses Unicode-normalisation collisions before output exists","failureKind":"AssertionError"}
{"id":"P11","detected":true,"failedTests":5,"firstFailure":"commit-verified pin exports refuses output across registered worktrees: main to linked","failureKind":"AssertionError"}
{"id":"P13","detected":true,"failedTests":3,"firstFailure":"commit-verified pin exports protects the current checkout with external metadata: separate-git-dir","failureKind":"AssertionError"}
{"id":"P14","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses a missing registered worktree with repair guidance before writing","failureKind":"AssertionError"}
{"id":"P15","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports resolves registered worktree junctions before checking boundaries","failureKind":"AssertionError"}
{"id":"P16","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports resolves a junction in the destination parent before checking boundaries","failureKind":"AssertionError"}
{"phase":"restored","passed":35,"detected":15,"survived":0}
```

Raw full-check and focused-run reports remain under node_modules/.cache; the
verifier's per-mutation reports are in node_modules/.cache/pin-mutations. Source
paths and full diagnostic text remain local; the summaries above carry test names
and failure kinds. This is implementer verification, not independent acceptance.
No POSIX/macOS run, file-symlink case, alternate-provider protection or 256 MiB
boundary test was added. No release, downstream pin or inquiry model was changed.
