# What the experiments establish

Review and rerun on 2026-12-29, Windows, Node 24.19.0 with SQLite 3.53.3.
From the repository root, run

```sh
node --test articles/design-for-incrementality/experiments.test.mjs
```

The test runs both downloads as separate programs. No server, npm install
or original database is needed. The SQLite program makes and removes its
own temporary directory.

## What was supplied

Before inspecting the handoff I expected that only the exit after COMMIT
would expose the new prefix. Every other exit should expose exactly the
old IDs, balance and next position. A rejected offset should leave no
trace. For each of the seven analogies I looked for an input that would
make the shortcut unsafe.

The two Base64 downloads decoded from the standalone HTML matched the
following ZIP members byte for byte. These digests identify the inputs
to review. They do not authenticate the contributor.

| Member under `semantic-core-incrementality/article/` | Original SHA-256 |
| --- | --- |
| `src/receipts.mjs` | `bb5ba444ff849ce781e0b56b4efcb6d678e8db71885e1dc685c4a2923da47e77` |
| `test/seven.mjs` | `22254101e53f6f435525bfaaaf56d18f1483d2644f59d58ac5b3dabcea4d8eea` |

I inspected both as text. The reviewed versions here expose the receipt
operations for testing, obtain the trace directly from SQLite, validate
the domain and fix the run instruction for the seven examples. The
original checker looked only at the three named IDs. An extra, unrelated
ID could escape detection, and the reference sum silently ignored an
unknown input. The tests now exercise both cases.

## One observation, reported twice

The handoff's `evidence/measurement.json` agrees with the four rows in
[the architecture guidance, §8](../../.agents/skills/architecture/incrementality.md)
and [the research, §5](../../docs/design-for-incrementality-research-2026-12-28.md).
I checked both Git blobs at the supplied revision and the review base
listed in [SOURCES.md](SOURCES.md). One owner report underlies both.
Startup exceeded its 30-second budget at 80,000 executions. Its completion
time is unknown. The 28.9 seconds measure readiness alone. We have no raw
traces, original harness or environment to repeat this measurement or
establish that the two timings were consecutive. The warehouse exercises
below cannot reproduce it.

## Restarts

The independent check enumerates words as padded ternary integers and
represents subsets with three bits. It prices the distinct IDs in the
prefix, then the distinct IDs in the suffix missing from the restored
mask. This computes a final balance independently of the updater and
the displayed error formula. At each cut it checks the actual restored
and final states. It compares all aggregate cells and the first failures
at every selectable depth, including zero.

| Maximum length | Histories | Cuts per policy | Policy | Invalid at restart | Wrong at end |
| ---: | ---: | ---: | --- | ---: | ---: |
| 6 | 1,093 | 7,108 | All | 0 | 0 |
| 6 | 1,093 | 7,108 | Last | 4,386 | 2,208 |
| 6 | 1,093 | 7,108 | None | 6,015 | 4,329 |
| 8 | 9,841 | 83,653 | All | 0 | 0 |
| 8 | 9,841 | 83,653 | Last | 59,064 | 39,474 |
| 8 | 9,841 | 83,653 | None | 73,812 | 61,176 |

All balances matched at restart. The length-six results reproduce
the supplied `evidence/model.json` restart rows. A different fault
breaks the overcount claim if the subset premise is dropped. Start with
R17 and a balance of twelve, plant R42 in the index, then deliver R42.
The result is twelve too low. This finite check gives no induction argument.

## Transactions and process exits

The test compares the displayed SQL with statements captured on their
way to SQLite, ignoring parameter spelling, comments and spacing. It
checks the actual insert count, balance, IDs and cursor at each step of
all 81 length-four words. The illustrated word alone was exercised with
process exits. All 16 exits exposed the expected prefix, and all 16
replays reached 36 with the three IDs and cursor four. Stale and future
offsets rolled back. Four changes to statements sent to the engine had
observable consequences.

| Perturbation | Witness |
| --- | --- |
| Add twelve unconditionally | Two copies of R17 paid 24. |
| Advance only on insert | Two copies left the cursor at one. Offset two was refused. |
| Accept any nonnegative offset | A new database accepted offset one before zero. |
| Commit on the error path | A rejected insert leaked R42. Its subsequent valid delivery paid zero. |

The unmodified guard accepts a wrong known ID at the right position.
The caller supplies the trusted record. The process exits cover statement
boundaries only. They leave power loss, exits during COMMIT, competing
writers and changes of source untested.

## Seven examples

The seven CLI results matched the supplied `evidence/seven.json` values
and the expected contrasts in the test. The negative cases give a stale
label, a replaced prefix, an incomplete file set, an older base, a missed
write, a misplaced field and a missed dependent test. They run local
simulations. [SOURCES.md](SOURCES.md) records the separate review of the
upstream projects.
