# Design for incrementality: evidence from unrelated open-source projects

Date: 2026-12-28. **Research record.** AI-generated, human-directed. It supports the advisory guidance in `.agents/skills/architecture/incrementality.md` and changes nothing else: no machinery, no register, catalog or corpus entry. The guidance was written first, from two systems built under one direction; this record asks whether independently developed projects support, refine or contradict it, and looks for counterexamples as actively as for support.

## 1. Method and its limits

Three research passes, one per slice (compilers and build systems; databases and stream processors; backup systems, logs and verification tools), read project-authored material: implementation code, official documentation, design proposals, release notes, issue threads and specifications. Each returned findings with a URL and a short quotation.

The passes read pages through an extraction step, so every quotation in section 3 was then checked a second time against the raw page text, fetched directly on 2026-12-28. A source appears in section 3 only if its quotation was found verbatim (inline code marks and typographic quotes aside). What that does and does not mean:

- **Depth is a section or a passage, not a document.** No source here was read in full unless marked. A quotation shows that the project says the thing; it does not show how the project behaves in every case.
- **Many URLs are unpinned** (`master`, `stable`, `latest`, a current documentation page). They are marked `u`. They will drift; the quotation is what was there on the retrieval date.
- **No test suite or commit history was read.** Claims about how projects test rest on code comments, a script's docstring and documentation.
- **Leads that were not confirmed are in section 7** and carry no weight.

## 2. Kinds of evidence, kept apart

| kind | what it is here | what it licenses |
| --- | --- | --- |
| **independent** | section 3: statements by projects with no connection to this repository or to each other's design | that an unrelated project made this choice or met this failure |
| **owner-supplied observation** | one set of measurements from an in-development system, supplied by this repository's owner (section 5) | that the effect was measured once, under stated favourable conditions; not a capacity threshold, not published, not independent |
| **origin family** | the failures and repairs the guidance was first distilled from: two systems of one direction, read on 2026-12-28 | one family of witnesses, by this repository's rule |
| **inferred lesson** | a generalisation this record draws across sources; marked *inferred* wherever it appears | nothing beyond the sources under it; no source states it as a general principle unless said |
| **synthetic** | the worked case in the guidance | illustration only |

## 3. Sources

Retrieved 2026-12-28. `u` = unpinned URL. Kind: C code, D official documentation, P design proposal or specification, R release note, I issue thread, B blog by a maintainer.

| id | project, source | quotation | kind |
| --- | --- | --- | --- |
| S1 | Rust, [1.52.1 release post](https://blog.rust-lang.org/2021/05/10/Rust-1.52.1/) | "a bug in incremental compilation that predates the 1.52.0 release and could result in miscompilation"; "upgrade to 1.52.1, which disables incremental compilation" | R |
| S2 | rustc, [`query/plumbing.rs` at 1.75.0](https://raw.githubusercontent.com/rust-lang/rust/1.75.0/compiler/rustc_query_system/src/query/plumbing.rs) | "Re-hashing results is fairly expensive, so we can't currently afford to verify every hash." | C |
| S3 | rustc, [`persist/file_format.rs`](https://raw.githubusercontent.com/rust-lang/rust/master/compiler/rustc_incremental/src/persist/file_format.rs) u | "checks that it was produced by a matching compiler version" | C |
| S4 | rustc dev guide, [incremental compilation in detail](https://rustc-dev-guide.rust-lang.org/queries/incremental-compilation-in-detail.html) u | "It is the main reason why incremental compilation can be slower than non-incremental compilation." | D |
| S5 | Go, [`cmd/go/internal/cache/cache.go`](https://raw.githubusercontent.com/golang/go/master/src/cmd/go/internal/cache/cache.go) u | "in verify mode we are double-checking that the cache entries are entirely reproducible" | C |
| S6 | Go, [1.10 release notes](https://go.dev/doc/go1.10) | "Modification times are no longer consulted or relevant." | R |
| S7 | Ninja, [manual](https://ninja-build.org/manual.html) u | "when convenience and speed are in conflict, prefer speed." | D |
| S8 | ccache, [manual](https://ccache.dev/manual/latest.html) u | "it currently can't check with 100% accuracy if the existence of a new header file should invalidate the result" | D |
| S9 | Bazel, [remote caching](https://bazel.build/remote/caching) u | "When an input file is modified during a build, Bazel might upload invalid results to the remote cache." | D |
| S10 | TypeScript, [`assumeChangesOnlyAffectDirectDependencies`](https://www.typescriptlang.org/tsconfig/assumeChangesOnlyAffectDirectDependencies.html) u | "at the expense of having to run the full build occasionally to get all compiler error messages" | D |
| S11 | TypeScript, [4.0 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html) | "none of the information from the last compilation would be cached in a .tsbuildinfo file" | R |
| S12 | Zig, [issue 20663](https://github.com/ziglang/zig/issues/20663) and [0.15.1 release notes](https://ziglang.org/download/0.15.1/release-notes.html) | "essentially assumes that `usingnamespace` is never used; it is not modeled in the dependency system"; "removal of this feature makes Incremental Compilation fundamentally simpler" | I, R |
| S13 | Cargo, [profiles](https://doc.rust-lang.org/cargo/reference/profiles.html) u | the release profile listing: "incremental = false" | D |
| S14 | Shake, [why](https://shakebuild.com/why) u | "Shake avoids rebuilding results where the dependencies are rebuilt but do not change" | D |
| S15 | Gradle, [build cache concepts](https://docs.gradle.org/current/userguide/build_cache_concepts.html) u | "Caching those tasks would even waste good resources by storing all those redundant results in the cache." | D |
| S16 | rust-analyzer, [durable incrementality](https://rust-analyzer.github.io/blog/2023/07/24/durable-incrementality.html) | "even just the graph of queries can be pretty large!" | B |
| S17 | a Rust maintainer, [fast Rust builds](https://matklad.github.io/2021/09/04/fast-rust-builds.html) | "For from-scratch builds, incremental adds an extra dependency-tracking overhead." | B |
| S18 | PostgreSQL 17, [`wal_consistency_checking`](https://www.postgresql.org/docs/17/runtime-config-developer.html) | "test whether the buffers modified by the record match the stored images" | D |
| S19 | PostgreSQL 17, [amcheck](https://www.postgresql.org/docs/17/amcheck.html) | "verification will typically take several times longer" | D |
| S20 | PostgreSQL 17, [`REFRESH MATERIALIZED VIEW`](https://www.postgresql.org/docs/17/sql-refreshmaterializedview.html) | "completely replaces the contents of a materialized view" | D |
| S21 | pg_ivm, [README](https://github.com/sraoss/pg_ivm) u | "IVM is not effective when a base table is modified frequently"; "the contents of `pgivm.pg_ivm_immv` are not included in `pg_dump` output" | D |
| S22 | PostgreSQL 17, [continuous archiving](https://www.postgresql.org/docs/17/continuous-archiving.html) | "If the required summary files are not present, an attempt to take an incremental backup will fail."; "it's simpler to ignore the existence of incremental backups and simply take full backups" | D |
| S23 | PostgreSQL 17, [pg_combinebackup](https://www.postgresql.org/docs/17/app-pgcombinebackup.html) | "verify that the backups have the correct relationship to each other, not that each individual backup is intact" | D |
| S24 | PostgreSQL 17, [`pg_replication_slots`](https://www.postgresql.org/docs/17/view-pg-replication-slots.html) | "lost means that this slot is no longer usable" | D |
| S25 | PostgreSQL 17, [pg_upgrade](https://www.postgresql.org/docs/17/pgupgrade.html) | "Logical slots on clusters before version 17.0 will silently be ignored." | D |
| S26 | PostgreSQL 17, [`ALTER TABLE`](https://www.postgresql.org/docs/17/sql-altertable.html) | "changing the type of an existing column will require the entire table and its indexes to be rewritten" | D |
| S27 | Kafka 4.1, [design: log compaction](https://kafka.apache.org/41/design/design/) | "it is possible for a consumer to miss delete markers if it lags by more than delete.retention.ms" | D |
| S28 | Kafka, [KIP-360](https://cwiki.apache.org/confluence/pages/viewpage.action?pageId=89068820) | "Resetting the sequence number is fundamentally unsafe because it violates the uniqueness of produced records." | P |
| S29 | Kafka 4.1, [consumer configuration](https://kafka.apache.org/41/configuration/consumer-configs/), `auto.offset.reset` | "latest: automatically reset the offset to the latest offset"; "none: throw exception to the consumer if no previous offset is found" | D |
| S30 | Flink 1.20, [savepoints](https://nightlies.apache.org/flink/flink-docs-release-1.20/docs/ops/state/savepoints/) | "the auto generated IDs of the stateful operators will most likely change after the reordering"; "state for an operator that has been deleted, this will therefore fail" | D |
| S31 | Flink 1.20, [dynamic tables](https://nightlies.apache.org/flink/flink-docs-release-1.20/docs/dev/table/concepts/dynamic_tables/) | "Queries that have to update previously emitted results need to maintain all emitted rows to update them."; "recompute and update a large fraction of the emitted result rows even if only a single input record is added" | D |
| S32 | Flink 1.20, [state backends](https://nightlies.apache.org/flink/flink-docs-release-1.20/docs/ops/state/state_backends/) | "Recovery time of incremental checkpoints may be longer or shorter compared to full checkpoints." | D |
| S33 | dbt, [incremental models best practice](https://docs.getdbt.com/best-practices/materializations/4-incremental-models) u and [incremental models](https://docs.getdbt.com/docs/build/incremental-models) u | "It's the easiest and most accurate option." (of a full table build); "they also inevitably drift from the source data over time"; "None of the on_schema_change behaviors backfill values in old records" | D |
| S34 | ClickHouse, [`CREATE VIEW`](https://clickhouse.com/docs/sql-reference/statements/create/view) u | "Materialized views in ClickHouse are implemented more like insert triggers." | D |
| S35 | Apache Iceberg, [evolution](https://iceberg.apache.org/docs/latest/evolution/) u | "Formats that track columns by name can inadvertently un-delete a column if a name is reused" | D |
| S36 | Materialize, [top-k](https://materialize.com/docs/transform-data/idiomatic-materialize-sql/top-k/) u | "recomputes the results from scratch for that partition (instead of using incremental computation)" | D |
| S37 | a Kafka author, [Questioning the Lambda Architecture](https://www.oreilly.com/radar/questioning-the-lambda-architecture/) | "The real advantage isn't about efficiency at all" | B |
| S38 | restic, [working with repositories](https://restic.readthedocs.io/en/stable/045_working_with_repos.html) u | "By default, the check command does not verify that the actual pack files on disk in the repository are unmodified" | D |
| S39 | restic, [0.16.4 release post](https://restic.net/blog/2024-02-04/restic-0.16.4-released/) | "If you used the max compression level, run restic check --read-data." | R |
| S40 | BorgBackup, [check](https://borgbackup.readthedocs.io/en/stable/usage/check.html) u and [FAQ](https://borgbackup.readthedocs.io/en/stable/faq.html) u | "a complete cryptographic verification and hence very time consuming"; "the file is assumed unchanged and thus its contents won't get chunked (again)" | D |
| S41 | BorgBackup, [change log, CVE-2023-36811](https://borgbackup.readthedocs.io/en/stable/changes.html) u | "Borg now considers archives without TAM as garbage or an attack." | R |
| S42 | rsync, [manual](https://download.samba.org/pub/rsync/rsync.1) u | "Normally rsync will skip any files that are already the same size and have the same modification timestamp." | D |
| S43 | duplicity, [manual](https://duplicity.gitlab.io/stable/duplicity.1.html) u | "deleting, for instance, a full backup set may make related incremental backup sets unusable" | D |
| S44 | OpenZFS, [zfs-receive](https://openzfs.github.io/openzfs-docs/man/master/8/zfs-receive.8.html) u | "its most recent snapshot must match the incremental stream's source" | D |
| S45 | Git, [commit-graph](https://git-scm.com/docs/commit-graph) u and [fsck](https://git-scm.com/docs/git-fsck) u | "The commit-graph will not be read or written when replace-objects or grafts are present."; "Corruption in blob objects will not be detected at all." | D |
| S46 | Certificate Transparency, [RFC 6962](https://www.rfc-editor.org/rfc/rfc6962.txt) sections 2.1.1 and 2.1.2 | "Merkle consistency proofs prove the append-only property of the tree." | P |
| S47 | Go checksum database, [design proposal 25530](https://go.googlesource.com/proposal/+/master/design/25530-sumdb.md) u | "no observed log ever drops a record from an earlier observed log"; "it will complain loudly on standard error and fail the build" | P |
| S48 | Bitcoin Core, [0.11.0 release notes](https://bitcoincore.org/en/releases/0.11.0/) and [`init.cpp`](https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/init.cpp) u | "going back to unpruned state requires re-downloading the entire blockchain"; "Prune mode is incompatible with -reindex-chainstate. Use full -reindex instead." | R, C |
| S49 | Bitcoin Core, [assumeutxo design](https://raw.githubusercontent.com/bitcoin/bitcoin/master/doc/design/assumeutxo.md) u | "the background chainstate, which is responsible for doing full validation of the assumed-valid parts of the chain" | P |
| S50 | TUF, [specification](https://theupdateframework.github.io/specification/latest/) u, 5.3 | "MUST be exactly the version in the trusted root metadata (version N) incremented by one" | P |
| S51 | mypy, [issue 9554](https://github.com/python/mypy/issues/9554) | "that updates its cache so it isn't stale, and `bar` doesn't get reprocessed" | I |
| S52 | mypy, [additional features](https://mypy.readthedocs.io/en/stable/additional_features.html) u | "repeatedly updating cache data incrementally could result in drift over a long time period" | D |
| S53 | mypy, [`misc/incremental_checker.py`](https://raw.githubusercontent.com/python/mypy/master/misc/incremental_checker.py) u | "re-runs mypy on the commits with incremental mode enabled to make sure it returns the same results" | C |
| S54 | Why3, [manual pages](https://www.why3.org/doc/manpages.html) u | "has not been run on the current task, but on an earlier version of that task" | D |
| S55 | Jest, [CLI](https://jestjs.io/docs/cli) u | "requires a static dependency graph (ie. no dynamic requires)" | D |

## 4. What the evidence does to each claim

Each entry: what the sources establish, what they do not, and the consequence drawn for the guidance.

**Full recomputation defines the answer and checks the incremental path. Supported, and priced.**
- Establishes: a compiler re-runs queries and compares hashes (S2); a build cache has a mode that recomputes and compares (S5); a type checker ships a script that replays real history in full mode and then incrementally (S53); a database can apply each log record and compare with a stored image (S18) and verify an index by a full pass (S19).
- Refines: the comparison is itself expensive, so it is sampled (S2), a developer option (S18), or several times slower (S19). Keeping a second implementation as oracle is a permanent cost; one author argues the gain from a single path is not speed but having one thing to maintain (S37). Repeated incremental update is said by two projects to drift, with a periodic full rebuild as the remedy (S33, S52).
- Does not establish: that any of these projects runs the comparison on every change.
- Consequence: the guidance keeps the oracle and now says it may be sampled or scheduled, that its cost is part of the economics, and that a periodic full pass is also a drift reset.

**Reuse needs evidence. Supported as advice; contradicted as an absolute.**
- Establishes: one toolchain moved from modification times to content, flags and tool identity (S6); a compiler refuses persisted state from another compiler version (S3).
- Contradicts: a build tool keeps timestamps on purpose and says it prefers speed (S7); a file synchroniser and a backup tool default to size and time and word it as skipped or "assumed" (S42, S40); a compiler cache admits a case it cannot detect (S8).
- Consequence: the rule becomes "say what the evidence is and what it assumes". Weaker evidence is a priced choice, not a defect, when it is named.

**Recorded dependencies are stronger than declared ones. Supported, with two gaps.**
- Refines: reads that were recorded cannot show that a file which did not exist now does (S8); declared inputs are only as good as the isolation that enforces them, and a poisoned shared cache cannot be repaired selectively (S9); a test selector states its condition as a static dependency graph (S55).
- Consequence: the guidance names absence and undeclared inputs as what a dependency record misses.

**Auxiliary state is part of the state. Supported independently.**
- Establishes: producer deduplication state lived in the log and was lost when the log was trimmed (S28); a maintained view's contents survive a dump while its maintenance metadata does not (S21); an upgrade keeps the data and drops replication slots, in one case silently (S25).
- Refines (*inferred* from a design document not raw-checked here, section 7): auxiliary state that is derivable from the source need not travel; it must be rebuildable.

**Later input can change what earlier input is worth. Supported; the earlier wording overclaimed.**
- Establishes non-monotone results are maintained incrementally: by retraction with retained state (S31), with a re-scan scoped to the affected group or partition (S21, S36).
- Establishes a tiny change can have a very large necessary consequence: one input record, "a large fraction" of the output (S31); a toolchain or flag change invalidates everything by design (S3, S6).
- Establishes withdrawal as a legitimate choice: an accelerator is switched off wholesale when history can be reinterpreted (S45); a view engine declines to maintain under change to existing data (S34); a later rule turns accepted records into invalid ones and a one-off full pass is required (S41).
- Does not establish: any compiler or build-system withdrawal framed in terms of monotonicity. The withdrawals found there were for bugs and economics (S1, S13).
- Consequence: section 4 of the guidance no longer says reuse is unsound under non-monotone semantics. It says such conclusions need retraction, retained state and dependency tracking, names the three designs (maintain, recompute a scope, withdraw), and states the objective as cost following the change and its necessary consequences.

**A partial check says what it did not establish. Supported.** S38, S40, S45 each document the gap of the cheap check; one project's remedy after a write-path bug was the full pass (S39).

**Some full passes stay, and incrementality is sometimes refused. Supported widely.** Core materialized views are full recomputation (S20); release builds default to non-incremental (S13); a stable release disabled incremental compilation (S1); documentation advises small databases to ignore incremental backup (S22); caching is refused where it loses (S15); a fast mode is shipped that needs an occasional full build (S10).

**When the incremental path cannot continue: rebuild or refuse, never silently. Supported as a norm; contradicted as a description of practice.**
- Establishes named refusals (S22, S24, S30, S44, S47, S48) and a divergence turned into a hard error (S2).
- Contradicts as practice: a consumer option resets to the latest position (S29); a schema change default leaves a new column out, with old records never backfilled (S33); a slot is silently ignored (S25); a lagging reader can miss deletions (S27).
- Refines: a third legitimate behaviour exists, a specified and declared reset (S50, where trusted metadata is deliberately deleted on key rotation, per the agent's reading; the quotation checked is the N+1 rule), and an opt-in partial answer with the full pass as its stated corrective (S10).
- Consequence: the guidance adds "reset or degrade only as a declared, visible choice".

**The oracle can expire. Supported.** A pruned node cannot recompute locally (S48); a compacted log supports the latest state and not the history (S27); a slot whose log is gone is lost (S24).

**Determinism is a precondition. Supported, with an exemption.** A verify mode exists to show entries are reproducible, and the same code notes this "may be unrealistic in some cases" (S5).

**Incremental is not always faster or cheaper. Supported.** S4, S17, S21, S32, S15, S16.

## 5. The hypotheses put to the evidence

**H1. Cost should follow the change and its necessary consequences, independent of unrelated history.** Adopted. S31, S3 and S6 show large legitimate consequences. S16 adds a refinement adopted as well: checking that nothing changed is itself work, and it too must not follow unrelated state.

**H2. A correct visible result and a valid basis for the next update are distinct obligations.** Adopted as an explicit invariant; see section 6.

**H3. Monotonicity is not incremental maintainability.** Adopted; see the fifth entry of section 4. The only source that claims generality for maintaining non-monotone queries was read as an abstract only (section 7), so the guidance rests on the three documented mechanisms and makes no claim of generality.

**H4. The economics should be explicit, and periodic full recomputation can be the better design.** Adopted. S33 treats a full build as the default and incremental as forced by cost; S22, S20, S13 and S15 choose full by default in some setting; S32 and S4 show the incremental path costing more elsewhere (recovery, hashing); S37 counts the maintenance of two paths.

**H5. Obligations are separate from techniques.** Adopted, as a structural judgement more than a finding. What supports it: the projects agree on what must be answerable (what a result was computed from, under which version, whether it can be extended) and disagree freely on technique (timestamps in S7 and S42, content digests in S6, Merkle trees in S46, segments, per-file indexes in S16). *Inferred.*

**H6. Incremental verification applied to engineering artefacts themselves.** Promising; recorded as future work in section 8, not built.

**The owner-supplied observation.** A processor's execution history grew through ordinary successful operation. Start-up reconstructed that history under a fixed 30-second deadline, and readiness re-examined historical records. Measured: 10,000 executions, 2.7 s start-up and 2.0 s readiness; 20,000, 4.8 s and 4.0 s; 40,000, 13.8 s and 7.9 s; 80,000, start-up timed out and readiness took 28.9 s. At that point one oversized unit stopped the whole host from serving any unit, and every retry began reconstruction again from the start. These were favourable measurements with contiguous inputs and are not a capacity threshold. It is an engineering observation from an in-development system, supplied by the owner: one measurement, neither independent nor published. It is used in the guidance as an example of history-dependent availability failure, labelled as such.

## 6. Does anything here merit a separate principle?

**A verified result is not a verified basis for continuing.** This is the strongest cross-cutting finding. Projects from unrelated lineages separate the two, each in its own terms:

| project | the result | the basis for continuing |
| --- | --- | --- |
| a transparency log (S46, S47) | an entry is in the log | the log now extends the log previously seen |
| incremental backup (S22, S23) | each backup is intact | the backups stand in the right relation to each other |
| snapshot replication (S44) | a received dataset is readable | its latest snapshot still matches the next stream's source |
| an update framework (S50) | a target is verified | trusted metadata at version N, from which only N+1 is accepted |
| a compiler (S2, S3) | a loaded result matches its fingerprint | the persisted state was written by this compiler version |
| a stream processor (S30) | a checkpoint recovers the job | a savepoint restores under a changed job |

Failures where the two were conflated: a type checker's run produced correct output and left a cache that made a later run miss errors, open about five years (S51); a view restored with its contents and without what maintains it (S21); an upgrade that keeps data and drops slots (S25); a build that reported errors correctly and persisted nothing to continue from (S11).

What the sources do not establish: none states this as a general principle or as a formal inductive invariant. Each handles it case by case. **The generalisation is inferred here.**

Assessment. It is wider than incrementality: it applies to backup, upgrade, failover, replication and trust chains whether or not anything is computed incrementally. That is a reason to think it could stand as its own concern. It is not yet a reason to write one: the evidence is documentary, read at passage depth, and nothing has tried to break it. **Recommendation:** carry it inside the incrementality guidance now, as the continuation invariant, and treat it as the leading candidate for a concern of its own, to be written only after a design review has used it and reported where it did not fit.

Two weaker candidates, noted and not pursued:

- **History-dependent availability.** A system can become unavailable because it has been operating successfully (section 5, one owner-supplied observation; S16 and S4 show validation cost following state in compilers). It reads as incrementality applied to start-up and health checks. Kept as a section of the guidance.
- **Evidence strength is a priced choice** (S7, S40, S42 against S6). It reads as the existing rule "say how you know" applied to caches. Kept as one sentence.

**Decisions made today that foreclose or enable.** The review question the owner asked for has named answers in the sources. Foreclosing or costly: a language feature the dependency model could not represent, later removed (S12); operator identities generated from position and not assigned (S30); columns tracked by name or position (S35); deduplication state stored only in data subject to retention (S28); a physical representation that forces a rewrite on a type change (S26); a view defined over inserted batches and not over table state (S34); pruning as a one-way door (S48). Enabling: content and tool identity stamped into every artefact (S6); a Merkle structure that makes both proofs logarithmic (S46); a client-side record of what it has already seen (S47).

## 7. Not verified

Carried as leads only; nothing in the guidance rests on them.

- *Build Systems à la Carte* (early cutoff, verifying and constructive traces): not readable; the Shake site (S14) is the only checked source for early cutoff.
- DBSP and the DBLog paper: abstracts only. Gupta and Mumick, the counting algorithm and delete-and-rederive: not fetched.
- The restic design document on rebuilding indexes from pack headers; Borg's handling of corrupt indexes and caches; Flink's capability table for checkpoints against savepoints; Debezium snapshot modes; Kafka's `isolation.level`; SQLite's schema representation; Bazel and pytest-testmon on test caching: reported by a research pass, not raw-checked.
- The default value of `auto.offset.reset`: not on the page text checked.
- Whether artefacts built before Rust 1.52.0 were correct while state was wrong: the release post does not say.
- Leino and Wüstholz on fine-grained caching of verification results; the Dafny manual on caching; the regression-test-selection literature (safe selection, and a study reported to have found safety violations in selection tools by comparing with running everything): not readable.
- Not attempted: Nix, Make, Kotlin, Roslyn, Unison, Differential Dataflow source, CockroachDB, RocksDB, Datomic, Noria, event-store snapshots, Isabelle, Coq, Lean, Infer, model checkers, assurance-case maintenance.

## 8. Future work: the same guidance turned on engineering itself

Not built, not planned here; recorded because the fit is close.

An agent-assisted project accumulates specifications, proofs, decisions, test evidence and reviews, and re-establishes them when something changes. That is verification over growing state. The sources suggest what would have to be true for reuse of an earlier result to be sound:

- **A named state for "established about an earlier version".** A proof tool calls it obsolete and keeps it apart from failed (S54). This repository already has the same distinction for evidence: staleness is a need to re-evaluate, not a verdict of falsity.
- **The result records what it was established under**: tool and version, inputs by digest (S54, S3, S6). The frozen evaluation here already carries a digest of everything that can change its reading.
- **Selection is sound only relative to a dependency model**, and each tool states its model's hole (S55, S8).
- **A full replay stays the reference** (S53, S54: a replay that exits non-zero on any difference).
- **Retained verification state can poison later runs while every visible answer is right** (S51). An evidence cache needs the continuation invariant as much as a compiler's.

The question worth a first experiment: given one change to a specification or an implementation, can the set of affected obligations (tests, review findings, evaluations, decisions resting on a superseded reading) be derived from recorded dependence, and does a full re-verification agree with it? This repository's rule against speculative machinery applies; the experiment would come before any mechanism.

## 9. Claims to sources

| claim in the guidance | independent sources | standing |
| --- | --- | --- |
| cost follows the change and its necessary consequences | S31, S3, S6, S16 | supported |
| full recomputation as reference, recovery and oracle | S2, S5, S18, S19, S53 | supported; cost refined by S2, S19, S37 |
| periodic full pass as drift reset | S33, S52, S10 | supported |
| continuation invariant: valid basis is a separate obligation | S46, S47, S22, S23, S44, S50, S3, S30; failures S51, S21, S25, S11 | supported case by case; generalisation inferred |
| auxiliary state is part of the state | S28, S21, S25 | supported |
| order of commitment, not numbering | none raw-checked | origin family and S33 (late rows) only |
| evidence for reuse, and what it assumes | S6, S3 for; S7, S40, S42, S8 against the absolute | refined |
| recorded dependence, and what it misses | S8, S9, S55 | refined |
| non-monotone conclusions: maintain, recompute a scope, or withdraw | S31, S21, S36, S45, S34, S41 | supported; wording corrected |
| a partial check says what it did not establish | S38, S40, S45, S39 | supported |
| economics; full recomputation can be the better design | S33, S22, S20, S13, S15, S32, S4, S17, S37 | supported |
| decisions that foreclose or enable | S12, S30, S35, S28, S26, S34, S48; S6, S46, S47 | supported by named cases |
| rebuild, refuse by name, or declared reset; never silent | S22, S24, S30, S44, S47, S48, S2; practice to the contrary S29, S33, S25, S27 | norm supported; not a description of practice |
| the oracle can expire | S48, S27, S24 | supported |
| determinism as precondition | S5 | supported, with stated exemptions |
| history-dependent availability failure | none independent | one owner-supplied observation |
| work counted in tests; transitions compared; splits varied | none independent | origin family only |
| obligations apart from techniques | cross-reading of S6, S7, S16, S42, S46 | inferred |

## 10. Addendum: continuity, residency and convergence

Added 2026-12-28, after the guidance was first merged. Prompted by further owner-supplied observations from the same in-development system as section 5. Their standing, stated once: **(A)** is about a *proposed* design, an incremental reconstruction that would stop rescanning history and still hold an ever-growing identity index in memory; **(B)** is a *hypothetical counterexample found by reasoning*, not an observed failure; **(C)** is a concern raised about a recovery procedure, not a measurement. None is an independent finding and none is presented as one. The pass was deliberately small: nine further quotations, each checked on the raw page as in section 1, same limits.

### 10.1 Further sources

| id | project, source | quotation | kind |
| --- | --- | --- | --- |
| S56 | Kafka, [KIP-101](https://cwiki.apache.org/confluence/display/KAFKA/KIP-101+-+Alter+Replication+Protocol+to+use+Leader+Epoch+rather+than+High+Watermark+for+Truncation) | "either create an unexpected lineage in the log, or worse cause runtime outages due to replica divergence"; "Leader Epoch: A 32 bit, monotonically increasing number representing a continuous period of leadership" | P |
| S57 | PostgreSQL 17, [continuous archiving, timelines](https://www.postgresql.org/docs/17/continuous-archiving.html) | "To deal with this problem, PostgreSQL has a notion of timelines."; "a new timeline does not overwrite the WAL data generated by previous timelines" | D |
| S58 | Kafka 4.1, [broker configuration](https://kafka.apache.org/41/configuration/broker-configs/), `replica.lag.time.max.ms` | "hasn't consumed up to the leader's log end offset for at least this time, the leader will remove the follower from ISR" | D |
| S59 | Kafka 4.1, same page, `producer.id.expiration.ms` | "producer IDs may expire sooner if the last write from the producer ID is deleted due to the topic's retention settings" | D |
| S60 | Kafka 4.1, [consumer configuration](https://kafka.apache.org/41/configuration/consumer-configs/), `max.poll.interval.ms` | "an upper bound on the amount of time that the consumer can be idle before fetching more records" | D |
| S61 | Kubernetes, [liveness, readiness and startup probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/) u | "If a startup probe is configured, Kubernetes does not execute liveness or readiness probes until the startup probe succeeds" | D |
| S62 | Flink 1.20, [state backends](https://nightlies.apache.org/flink/flink-docs-release-1.20/docs/ops/state/state_backends/) | "the amount of state that you can keep is only limited by the amount of disk space available" | D |
| S63 | PostgreSQL 17, [replication configuration](https://www.postgresql.org/docs/17/runtime-config-replication.html), `max_slot_wal_keep_size` | "the standby using the slot may no longer be able to continue replication due to removal of required WAL files" | D |
| S64 | Ongaro and Ousterhout, [In Search of an Understandable Consensus Algorithm (Extended Version)](https://raft.github.io/raft.pdf), section 5.3 | "If two entries in different logs have the same index and term, then the logs are identical in all preceding entries."; "The consistency check acts as an induction step" | paper by the protocol's authors; section 5.3 read from the PDF text |

### 10.2 Did the guidance already distinguish these?

- **Work repeated**: yes; it was the guidance's subject.
- **Information that must stay resident**: partly. One question asked whether retained state is bounded. Nothing separated *resident* from *answerable*, and one passage listed "remembering every identity ever admitted" as legitimate growth without saying it need not be held in memory. Corrected.
- **Continuation validity**: partly. The invariant existed, and "same source" was a stated precondition. Nothing said how a resuming process *establishes* that the source is the same one, extended; position was not distinguished from prefix. This was the real gap. Corrected, in section 3 of the guidance.
- **Convergence**: no. The guidance required that progress survive an attempt and said nothing about a boundary that moves. Added, in section 7.

### 10.3 What the independent sources establish

**A position does not establish a prefix.** A replication protocol truncated by position and found that this could "create an unexpected lineage in the log"; it replaced the position with a position and an epoch (S56). A database numbers its timelines so that a history written after recovery does not overwrite, or pass for, the one before (S57). A transparency log does not accept a larger tree as a continuation of a smaller one without a consistency proof (S46, S47); a snapshot stream applies only where the receiver's latest snapshot is the one the stream was cut from (S44). These are four unrelated lineages making the distinction that observation B rests on. *Does not establish:* that the specific hypothetical in B occurs in the owner's system; that is the owner's to test.

**Which weaker check suffices is a property of the source, and an equal record is not one of them.** The first version of this addendum said that comparing one record at the verified frontier establishes the prefix if the source can only lose a suffix and differing records differ. **That was wrong**, and the owner's review supplied the counterexample: A, B, C, D loses C, D and X, D is appended; the frontier record is equal, only a suffix was lost, and the prefix differs. What makes a frontier comparison sufficient is that the compared value *binds the history beneath it*:

- *By commitment.* A tree head commits to every leaf, so a consistency proof between two heads establishes the prefix (S46).
- *By protocol.* In Raft, "If two entries in different logs have the same index and term, then the logs are identical in all preceding entries" (S64, section 5.3). This does not follow from the entries being equal. The paper gives two properties and a reason for each. That entries with the same index and term store the same command follows because a leader "creates at most one entry with a given log index in a given term" and entries never change position. That the preceding entries are identical is guaranteed by the AppendEntries consistency check: a follower refuses new entries unless it holds the entry with the index and term immediately preceding them, and that check "acts as an induction step". The mark stands for the prefix only because every append is guarded so. *Does not establish:* anything about a log that carries positions and terms without enforcing the check, or about any other system; S56 adopts an epoch for a related purpose and was not read for an equivalent proof. *Inferred here:* the paper states the property between different logs. Using it for one source across time, what was verified then against what is held now, follows by the same induction only together with what section 5.3 does not restate: one leader per term, a leader that never overwrites its own log, and stable storage.
- *By incarnation.* A position and an epoch or timeline suffice where every loss or replacement of history moves the mark to a value never used before, and the mark compared is the one recorded with the frontier's own record (S56, S57, as mechanisms; neither was read for a proof).

The three conditions in the guidance generalise these, with a residual: anything else establishes only the record compared. **The generalisation is inferred**; each source establishes its own case.

**Resident and answerable are separate.** A state backend is documented as keeping state "limited by the amount of disk space" and not by memory (S62); a node validates everything while holding none of the history (S48). The counterweight: bounding retained identity by age or by retention changes what can be answered, since producer identities "may expire sooner" when their last write is trimmed (S59, with S28). So the bound is available, and it is bought from the guarantee.

**Recovery races arrival and retention.** A follower that has not caught up with a moving log end within a time limit is removed from the in-sync set (S58); a standby that falls too far behind loses the log it needs (S63, S24). Both define "caught up" against a boundary that moves. *Does not establish:* how often either happens, or that sharing load with unrelated work was the cause in any case; that part of observation C has no independent support here.

**Deadlines of different kinds are kept apart.** An orchestrator suspends its liveness and readiness probes until a separate start-up probe succeeds (S61), which exists because one deadline could not serve both a slow start and a hung process. A consumer has a separate limit on time between polls (S60): a limit on inactivity, distinct from any limit on total work.

### 10.4 Are the four properties independent?

The owner asked whether correctness, continuation validity, resource sustainability and convergence can each hold while another fails. Cases at hand:

Each row was re-examined after the owner's review against one standard: the case must establish that the particular property named failed, not something near it. Three rows changed; section 10.7 says how.

| holds | fails | case | what it establishes, and what it does not |
| --- | --- | --- | --- |
| correctness | continuation validity | a type checker's run reports correctly and leaves a cache from which a later run misses errors (S51) | independent; the maintainer's account of the mechanism. The clearest case in the record |
| correctness | continuation validity | a maintained view dumped and restored: contents present, maintenance metadata "not included" (S21) | independent for the missing basis; the source does not say what a later update then does |
| continuation validity | correctness | a view maintained exactly as designed, over inserted batches, that does not follow changes to existing source data (S34) | **not a counterexample, and none is possible.** Continuation validity presupposes current correctness: a state from which the next result is derived is not a sound basis while the current result is wrong. The case holds only if correctness is redefined as what the design promises. This direction is excluded by definition, not merely unwitnessed |
| correctness, continuation validity | resource sustainability (work) | a start-up that reconstructs correctly and exceeds its deadline at 80,000 executions (section 5) | one owner-supplied measurement; it is a failure of work against a deadline, not of convergence, since no new work was arriving |
| correctness, continuation validity | resource sustainability (residency) | a correct query that must "maintain all emitted rows" (S31); observation A | S31 establishes the requirement to hold the state, not an exhaustion; A is owner-supplied and about a proposal. **No observed failure of residency is in this record** |
| resource sustainability | continuation validity | producer identities are expired or trimmed to bound state; a producer that returns then meets a broker without its state, where resetting is "fundamentally unsafe" (S59, S28) | independent: the bound removes exactly what the next operation needs. The guidance calls the same choice a change of meaning; both are true, since the bound alters what can be answered and thereby what can safely continue. That the two settings interact as described is read from two passages, not one statement, and current behaviour was not checked |
| (not established) | convergence | a follower not at the leader's log end within a time limit is removed from the in-sync set (S58); a standby that lags far enough "may no longer be able to continue replication" (S63) | independent for a protocol that defines "caught up" against a moving boundary and acts on it. Neither is an incident, neither shows the other three properties holding, and S63 strictly establishes loss of the source, with non-convergence as its inferred cause |

A row citing diverging replicas (S56) as convergence holding while correctness fails was removed after review: divergence after truncation by position is itself a failure of prefix continuity, so it shows two properties failing together and separates nothing.

**Continuation validity, reconstructibility and independent verifiability are three things.** The first version of this table cited a pruned node (S48) as resources sustained and continuation validity lost. **That was wrong.** A pruned node holds what it needs to validate the next block; what it gave up is the ability to rebuild its state from what it holds (*reconstructibility*) and to re-check or serve the history itself (*independent verifiability*). S48 is evidence for those, and for "the oracle can expire", and not for a loss of continuation validity. The same standard removed two rows from the table in section 6: a node starting from a snapshot (S49), which does process the next block and is waiting only for independent verification, and a proof session (S54), which is evidence for reusing a result and not a basis for continuing. Six lineages remain there.

**What this shows, and its limit.** Separation is *observed* in one direction only: correctness holding while continuation validity fails (S51), and, in one owner-supplied measurement, both holding while work against a deadline fails. For residency and convergence there is a documented mechanism and no observed failure; continuation validity holding while correctness fails is impossible by definition, since the first presupposes the second. So the properties are worth asking about separately, and the claim that each can fail alone is a possibility supported unevenly. They are also not independent in the strong sense:

- a continuation failure is a correctness failure of some *later* result; at any one moment they differ, and over time one becomes the other;
- unsustainable resources and non-convergence are different causes with one symptom, unavailability, and convergence depends on resources, since throughput is one;
- sustainability can be bought from continuation validity (S59 with S28), and separately from reconstructibility (S48), so the properties trade.

### 10.5 The proposed principle

*"A system can be incrementally correct and computationally efficient, yet eventually become unavailable through unbounded retained state, invalid continuation assumptions or insufficient recovery throughput."*

Supported in substance, and imprecise in three places:

1. **Invalid continuation assumptions make a system wrong before they make it unavailable.** Unavailability is the *better* outcome, the one where the failure is detected and refused. The sentence names only that outcome.
2. **"Incrementally correct" already assumes continuity.** If the source did not continue, the system was not incrementally correct; it was correct under an assumption nobody established. The sentence reads as though correctness had been secured.
3. **"Unbounded" is relative.** What matters is growth against the resources and the lifetime intended. A system with a short life, or one that is recovered rarely and offline, can be sound with what the sentence forbids.

Refined, as adopted in the guidance's opening: per-step correctness and per-step cost are not enough; correctness, continuation validity, resource sustainability and convergence are separable, a design can hold any while failing another, and failing them ends as a wrong answer or as unavailability depending on which fails and whether it is noticed.

### 10.6 What changed in the guidance

Four properties in the opening; one question added (what establishes on resuming that the source still contains what was verified) and two refined (resident against answerable; resuming *and* converging); the invariant's four assumptions, continuity, invalidation, resource and progress, stated as a table; continuity taken apart into identity, position, prefix continuity, integrity and availability, with the conditions under which a weaker check suffices; a short passage on recovery that must converge; three sentences in the owner-supplied observation, each labelled. No technique is recommended: compact or disk-backed indexes, bounded working sets, verified recovery bases and selective reconstruction remain techniques, chosen by the economics.

Not done: no experiment, no change to any other system, no new concern.

### 10.7 Corrections after the owner's review

Two claims of the first version of this addendum were withdrawn, both for the same fault: the evidence established something adjacent to what was claimed.

1. *One equal frontier record establishes the prefix, given suffix-only loss.* Refuted by a four-record counterexample. Replaced by history-binding comparison, with Raft's Log Matching Property read and cited (S64) as a protocol property, distinct from record equality.
2. *A pruned node shows continuation validity lost.* It shows reconstructibility and independent verifiability given up, with continuation validity kept. Replaced in the separability table by identity state bounded by expiry (S59, S28).

Reviewing the remaining rows by the same standard also moved the measured start-up from the convergence row to work against a deadline, removed "models said to drift" (S33) from the row for correctness failing under valid continuation, because late rows missed by a cursor are a continuation fault, and marked which rows establish a mechanism and which an incident. After the review, the table holds no observed failure of residency and no recorded incident of non-convergence; both rest on documented mechanisms.

3. *An independent review of these two corrections* (a fresh agent, given the files and the paper's text and asked to break them) found further faults of the same kind, all accepted. The protocol condition as first reworded still admitted the four-record counterexample with a re-issued mark; it now requires that each position-and-mark pair be created once, by one writer. The incarnation condition said the mark must change, and a mark that changes back defeats it; it now requires a value never used before. The account of Raft merged the reasons for two properties and is now given as the paper gives it, with the across-time use marked as inferred. In the tables, the diverging-replicas row and two rows of section 6 were removed, the convergence row no longer claims that the other properties held, and the summary no longer says that each separation was observed.

### 10.8 Ordering, frontiers and confirmation identity

Added 2026-12-28. Two further owner-supplied observations, **both hypothetical counterexamples under investigation, neither a confirmed defect**: one authorised process submits A and B concurrently, A commits at 100 and B at 101, the application sees B's completion first, and a check against the highest observed position reports divergence; and a confirmation that a position is occupied is taken to mean the intended operation was committed. Assessed against a few further sources, checked as before.

| id | project, source | quotation | kind |
| --- | --- | --- | --- |
| S65 | Kafka 4.1, [producer configuration](https://kafka.apache.org/41/configuration/producer-configs/), `max.in.flight.requests.per.connection` | "there is a risk of message reordering after a failed send due to retries" | D |
| S66 | Kafka 4.1, [consumer configuration](https://kafka.apache.org/41/configuration/consumer-configs/), `isolation.level` | "will only return messages up to the last stable offset (LSO), which is the one less than the offset of the first open transaction" | D |
| S67 | PostgreSQL 17, [`pg_stat_replication`](https://www.postgresql.org/docs/17/monitoring-stats.html) | columns `sent_lsn`, `write_lsn`, `flush_lsn`, `replay_lsn`; the last is "Last write-ahead log location replayed into the database on this standby server" | D |
| S68 | PostgreSQL 17, [snapshot functions](https://www.postgresql.org/docs/17/functions-info.html) | "pg_snapshot's textual representation is xmin:xmax:xip_list"; xmax is "One past the highest completed transaction ID" | D |
| S69 | Kafka 4.1, [`KafkaConsumer`](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html) | "The committed offset should always be the offset of the next message that your application will read." | D |
| S70 | Kafka 4.1, [`KafkaProducer`](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/producer/KafkaProducer.html) | "Callbacks for records being sent to the same partition are guaranteed to execute in order." | D |
| S71 | PostgreSQL 17, [`CREATE SEQUENCE`](https://www.postgresql.org/docs/17/sql-createsequence.html) | "sequence objects cannot be used if “gapless” assignment of sequence numbers is needed" | D |

Two further passages of S64 are used: section 8, "The solution is for clients to assign unique serial numbers to every command", and section 5.4.2, "a leader cannot immediately conclude that an entry from a previous term is committed once it is stored on a majority of servers".

**One writer is not sequential writes. Supported as a distinction.** One producer with several requests in flight can have its messages reordered by retries unless a further guarantee is switched on (S65). That acknowledgements arrive in order is given as a specific guarantee, and only within one partition (S70), which shows it is not implied by there being one writer. Numbers assigned before commit are not commit order, and have gaps (S71). *Does not establish:* the owner's scenario itself, an application observing completions out of commit order and misreading it; no source read here describes that failure. *Not measured:* whether agents commonly infer one kind of order from another. That is a claim about agents and nothing here bears on it.

**A frontier is a claim, and one system holds several. Supported.** One standby is described by four positions, sent, written, flushed and replayed (S67). A reader's boundary is deliberately held below the writer's: a committed-read consumer sees only to the last stable offset and "will not be able to read up to the high watermark" while a transaction is open (S66). A snapshot is not one number but a lower bound, an upper bound and a list of what is still in progress between them (S68), which is the difference between a high-water mark and a contiguous prefix made explicit. And an endpoint convention has to be stated: a committed offset is the *next* message, not the last (S69).

**A position does not identify an operation. Supported.** A consensus protocol does not treat an entry stored on a majority as committed in every case (S64, 5.4.2), and identifies a client's command by a serial number of its own so that a retry is recognised (S64, 8). With S56, where a position can come to hold a different record after truncation, these are three statements that occupancy, content and operation identity are separate.

**A notation, for research and not imposed on implementations**, proposed by the owner:

```
F = (source, incarnation, domain, position, semantics, guarantees)
```

A frontier is a proposition about a history, encoded as a position. Two frontiers are comparable only where source, incarnation and ordering domain agree and semantics, endpoint convention and guarantees are compatible; comparing them otherwise is comparing measurements without their units. Every source above fits: S67 is four frontiers differing only in semantics and guarantee; S66 is two differing in visibility; S56 and S57 add the incarnation; S68 shows a semantics that one position cannot carry.

**The five review questions proposed, assessed.**

| proposed question | disposition |
| --- | --- |
| Which ordering guarantees does this design actually require, and where are they established? | adopted, as a refinement of the existing question on the unit of change |
| What exactly does each frontier assert, and what does it leave unknown? | adopted, as one new question, merged with the next |
| What establishes that two positions are meaningfully comparable? | merged into the same question |
| Does observing a later position establish completeness of the earlier prefix? | not a separate question; stated as a consequence in the text (a high-water mark is not a contiguous prefix) |
| Does confirmation identify the intended operation or merely an occupied position? | not a separate question; stated as a consequence in the text |

Net: one question added, one refined, fifteen in all.

**Where this belongs.** Inside incrementality, as a refinement of continuity: a frontier is how verified state names the history it rests on. It is also the strongest material yet for the candidate *temporal identity* (incarnation, and the identity of an operation as distinct from its position), and the five kinds of order touch *compositional correctness*. No new candidate is added. If temporal identity is ever written, this passage would move there.

### 10.9 Comparison, confirmation and retiring evidence

Added 2026-12-28. Further owner-supplied findings from the same implementation. Their standing: **the owner's findings, which the owner reports as from code inspection. What was inspected for this record was the owner's working plan only; the implementation code was not read here, and the counterexamples against a real broker are pending.** No new source was fetched for this part; it is assessed against sources already held.

What was reported, in neutral terms:

1. A proposed continuity check, "an own append below the highest position seen is a divergence", was withdrawn. One logical writer uses several producers; an earlier append can be acknowledged after a later one, so the check would report divergence under ordinary concurrency. The corrected rule compares the position an append receives only with the highest end *known before that append was sent*.
2. Confirming that a frontier has passed an operation's expected position does not establish that the intended operation was applied. Confirmation needs the operation's identity, its meaning, and acceptance by the authority; otherwise the answer is that the outcome is unknown.
3. A record of "the last thing seen" that is overwritten whenever a newer one arrives can erase the only evidence of a loss; and a full reconstruction shows that the present history is valid, not that it is the one seen before.

**Do they generalise?**

- *Compare only with what was established before the operation began.* **Yes, as an inferred principle.** It is the ordinary rule that two events are ordered only where something establishes the order, applied to positions: an observation made while an operation is in flight is concurrent with it. S70 shows acknowledgement order being a specific guarantee, given within one partition, and so not available across producers; S65 shows one writer reordered by its own concurrency. *Not verified here:* the standard literature on ordering in distributed systems, which was not fetched; this entry rests on the two sources and on the reasoning.
- *Confirmation needs identity, meaning and authority.* **Yes, with independent support.** A consensus protocol identifies a client's command by a serial number so that a retry is recognised, and does not treat an entry stored on a majority as committed in every case (S64, sections 8 and 5.4.2); a broker that has lost a producer's state cannot safely reset it (S28). The third outcome, unknown, is what the candidate concern *uncertainty* asks about.
- *Evidence may be superseded only after it has been used.* **Yes, with independent support.** An update framework accepts version N+1 only from trusted version N (S50); a checksum-database client keeps its own timeline of tree heads and accepts a new one only against the old (S47, S46). In each, the old evidence is what the new is verified against, and is replaced only then. That verification and replacement must not be separable by a concurrent change is **inferred**; no source here was read for it.
- *Reconstruction proves validity, not identity.* **Yes, and it qualifies a claim this guidance made.** The guidance called full recomputation the recovery when incremental state is distrusted. For *correctness* that stands: recomputation from an authority that is already trusted suffices. What it cannot establish is *historical identity*, that the history is the one seen before; that alone requires independent evidence. S47 and S46 exist for this reason: the client holds evidence apart from the log. Corrected in section 3 of the guidance.

A conclusion from the owner's plan worth keeping, as theirs: no check of constant cost proves an unchanged prefix against arbitrary replacement. It agrees with the conditions in 10.3, each of which gets its force from a commitment, a protocol or an incarnation mark and not from the comparison.

**What changed in the guidance.** No question was added. Three existing ones were sharpened: what a frontier asserts now also asks what establishes that an intended operation was applied; how long full recomputation remains possible now also asks what must be established before history or evidence is retired or superseded; and the passage on frontiers gained the rule about comparing only with what was established beforehand. One sentence limits full recomputation as recovery.

**Whether architecture guidance should ask these four things.** What ordering guarantees exist, what proposition a frontier represents, what establishes an operation's outcome, and when evidence may be retired: the guidance now asks all four, inside existing questions 2, 8 and 13. That they deserve asking is supported; that capable agents omit them is the owner's observation and is not measured here.
