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

Current command: `node tools/verify-pin-mutations.mjs` (optionally followed by
mutation IDs). It copies the exporter, its checker dependency, the export test
file and package metadata into an isolated workspace; mutations never edit the
checkout. Each invocation retains its own JSON reports under
`node_modules/.cache/pin-mutations/run-*/` and prints that relative location.
It requires the same test inventory as the clean run and the failing test names
declared in each manifest entry, rejects reported execution failures and unrelated
suites, and requires passing clean and restored-copy runs. The test helper throws
on unexpected exporter exceptions instead of wrapping crashes in assertions.
Run it alone in a writable checkout, outside the protected pin.
Force termination may leave ignored workspaces and fixture directories, but does
not mutate the checkout. Refusal labels and assertions are trusted test evidence,
not proof that an oracle is correct or that a mutation caused every failure.
The full manifest requires its platform fixtures: a Windows volume generating
8.3 names is needed for P17. The normal suite skips that case when unavailable;
the verifier refuses an incomplete/skipped suite rather than claiming detection.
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

## Third review follow-up, 2026-12-02

The independent review of 81d3864aae349b4293b09f85bb9c79400d79c094 confirmed
the previous check and the relevance of all fifteen recorded detections. It also
found three boundary defects and insufficient safeguards in the verifier. Its
attachment is retained privately, unchanged, SHA-256
ea353cc2cd12176a398cf32d4adb652bd64899af2e332b9aac850513f9787e9a.
That attachment and the reviewer's private probes are not public evidence here;
the following fixtures, reports and controls are the implementer's verification.

### Boundary corrections

Non-bare Git-directory inputs now work: show-toplevel is requested only inside
a worktree, and a configured main checkout is resolved separately. Destination
ancestors with .git entries are checked against the selected common directory,
including beyond nested repositories. This protects a separate-Git-dir main
checkout omitted from the listing when the source is a linked worktree, while
allowing exports into unrelated projects. The linked submodule case is also
covered. Before the fix, the new probes exposed Git-directory failures and a
linked-submodule write into its main checkout.

Every boundary path uses native realpath resolution. The 8.3 fixture ran on this
Windows volume without skipping; P17 restores the JavaScript realpath fallback
and demonstrates why it is insufficient. UNC/device-prefixed paths are refused.
Missing core.worktree paths now receive an explicit refusal with the OS code.
The first short-path fixture used an unsuitable command invocation; it was
corrected to spawnSync with Windows argument handling before accepting its results.

The guard's limits are explicit: it cannot recover an unlisted main checkout if
its Git link has been removed/replaced and the separate Git directory retains no
path back. Resolving a registration does not validate its identity. Other aliases
outside native realpath/Git discovery, object providers, enclosing superprojects
and concurrent writers remain outside the stated guarantee.

### Verification corrections

Deliberate refusals carry a Refusal label; unexpected exceptions retain their
error names and OS codes. Exit status remains nonzero for both, and successful
JSON is unchanged. The test helper throws execution errors rather than converting
all nonzero tool exits into assertions. P7 uses a foreign object store containing
the selected commit, so its detection exercises repository selection rather than
an unavailable-object process error. P9 now removes the colon check specifically;
other forbidden characters stay covered by ordinary tests.

The verifier mutates an isolated copy of the exporter, checker dependency, export
tests and package metadata. It uses the checkout's Vitest configuration and
dependencies, retains reports in a unique directory per invocation, and checks
the exact test-name inventory against the clean run. Each manifest entry names
the regression assertions it must trigger. Diagnostic classification distinguishes
execution-error messages from assertions about expected error-code text. These
checks do not prove an oracle correct or establish causality from arbitrary text.

P11 and P15 use registered worktrees whose Git link is temporarily moved, so the
path guard is exercised independently of ancestor discovery. The link is restored
in finally. P13 requires the core.worktree assertion; other layouts now have
overlapping protection. P16 covers a destination junction around a nested
repository. P17-P20 cover short names, omitted-main ancestor discovery, configured
checkout junctions and the stale-registration error code. Tests include nested
repositories so one guard cannot silently mask a broken path check.

### Results and controls

Windows, Node 24.19.0, npm 11.17.0, Git 2.55.0.windows.3; dependencies unchanged.
The full npm run check passed with default CLI settings: 949 tests in 65 files,
typecheck, corpus/catalog and all witnesses current. No tests were skipped on
this machine. The two subprocess suites retain their explicit 30-second allowance.

Verification used three batches against the same exporter bytes. P1-P6 were detected
before the inherited-environment fixture was strengthened; that run then stopped
at surviving P7. The second batch detected P7 P8 P9 P10 P11 P13 P14 P15, then
rejected P16 because it also caused a UNC filesystem execution error. P16 was
narrowed to discard the canonical parent result while retaining its preflight,
so alias resolution is tested without bypassing the separate UNC refusal.
The final command selected P16 P17 P18 P19 P20, passed all 42 export tests before
and after, and detected all five. Together all 19 active mutations triggered their
declared assertions. Only the P7 fixture and P16 mutation changed between batches;
the exporter hash is identical and
the checkout exporter stayed byte-identical throughout. This does not claim one
uninterrupted 19-mutation invocation. The retained per-mutation reports
were also checked against the manifest and the clean test inventory while producing
this record. Two workers and a 120-second process bound were used; no timeout,
execution error or unrelated suite was counted as a detection.

```jsonl
{"phase":"first-batch","detected":6}
{"id":"P1","detected":true,"failedTests":2,"firstFailure":"commit-verified pin exports rejects converted bytes even when check-pin accepts their newly recorded fingerprint","failureKind":"AssertionError"}
{"id":"P2","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses a missing file","failureKind":"AssertionError"}
{"id":"P3","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses a extra file","failureKind":"AssertionError"}
{"id":"P4","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports resolves the selected tag without honoring local commit replacements","failureKind":"AssertionError"}
{"id":"P5","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports rehashes blob bytes even when Git reads a loose object stored under the wrong id","failureKind":"AssertionError"}
{"id":"P6","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses an existing empty destination without populating it","failureKind":"AssertionError"}
{"phase":"second-batch","detected":8}
{"id":"P7","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports ignores inherited GIT_DIR rather than selecting a different repository","failureKind":"AssertionError"}
{"id":"P8","detected":true,"failedTests":2,"firstFailure":"commit-verified pin exports refuses nonportable path trailing. before output exists","failureKind":"AssertionError"}
{"id":"P9","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses nonportable path colon:name before output exists","failureKind":"AssertionError"}
{"id":"P10","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses Unicode-normalisation collisions before output exists","failureKind":"AssertionError"}
{"id":"P11","detected":true,"failedTests":2,"firstFailure":"commit-verified pin exports resolves registered worktree junctions before checking boundaries","failureKind":"AssertionError"}
{"id":"P13","detected":true,"failedTests":3,"firstFailure":"commit-verified pin exports protects the current checkout with external metadata: core.worktree","failureKind":"AssertionError"}
{"id":"P14","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses a missing registered worktree with repair guidance before writing","failureKind":"AssertionError"}
{"id":"P15","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports resolves registered worktree junctions before checking boundaries","failureKind":"AssertionError"}
{"phase":"unmutated","passed":42,"selected":["P16","P17","P18","P19","P20"]}
{"id":"P16","detected":true,"failedTests":2,"firstFailure":"commit-verified pin exports resolves Windows short names before checking boundaries","failureKind":"AssertionError"}
{"id":"P17","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports resolves Windows short names before checking boundaries","failureKind":"AssertionError"}
{"id":"P18","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports protects the current checkout with external metadata: separate-git-dir","failureKind":"AssertionError"}
{"id":"P19","detected":true,"failedTests":2,"firstFailure":"commit-verified pin exports resolves configured checkout junctions even around a nested repository","failureKind":"AssertionError"}
{"id":"P20","detected":true,"failedTests":1,"firstFailure":"commit-verified pin exports refuses a missing registered worktree with repair guidance before writing","failureKind":"AssertionError"}
{"phase":"restored","passed":42,"detected":5,"survived":0}
```

A separate control copied the final tool and public verifier and injected a
ReferenceError into every export. It produced 37 failed tests;
the verifier rejected the run with exit 1 and no detected-mutation event. Both
the checkout source and the control project's source remained unchanged.
Reproduce this control in a disposable checkout by replacing its mutation manifest
with an entry whose find is const repo = canonical(args["--repo"]);, replacement
is const repo = missing_control_variable;, and expected failure is the full name
of the exports-the-same-raw-bytes test. The public verifier must exit nonzero
without a detected-mutation event.

An interruption control force-stopped the owned runner while its isolated copy
was mutated. The checkout source was unchanged. taskkill returned 255 because
one worker had already exited; the runner and remaining children were terminated,
and a separate process check confirmed all recorded processes stopped. This was
not counted as mutation detection. That run and a later run superseded by the
ancestor-discovery correction were retained as incomplete runs, not successes.
A preliminary complete-manifest attempt stopped at surviving P6: an explicit
existence precheck had made the mkdir mutation redundant. Expected EEXIST refusals
were consolidated around atomic directory/file creation, and the final run was
restarted. That incomplete run was not counted as successful verification.
P7 then survived with the foreign store containing the same commit and an ordinary
destination: both choices produced identical bytes. Its fixture now exports into
an unrelated Git project, where respecting the hostile GIT_DIR makes the boundary
decision observably wrong. The six successful detections were retained and only
P7 and the not-yet-verified mutations were rerun, as described above.

The controls and raw reports remain under node_modules/.cache. Forced termination
can leave ignored workspaces and fixture directories. The verifier currently
requires the complete export suite, including its Windows 8.3 fixture; it refuses
skipped/incomplete runs. Ordinary tests skip platform fixtures where unavailable.
No POSIX/macOS execution, file-symlink case or 256 MiB boundary test was added.
No downstream pin, inquiry semantics or release changed. These are implementer
results, not independent acceptance of this candidate.
