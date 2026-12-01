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

Run npm run check and node tools/mutate.mjs mutations/pin-export.json in a
checkout, outside any protected pin. The standard mutation command counts any
failed test process; the recorded run instead used the existing bounded inquiry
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
