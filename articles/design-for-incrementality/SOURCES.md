# Design for incrementality | Source review

This record preserves first-edition readings. See [the reconciliation](RECONCILIATION.md) and [current source ledger](evidence/sources.json) for the revised claims and the OpenZFS 2.3, Iceberg 1.10.0 and Jest 30.0 links used on the current page.

Reviewed 2026-12-29. An independent agent read the standalone draft, its two
downloads as text and the repository research, then checked the passages
below against the publishers' texts. The supplied source ledger was checked
after that first pass. The readings below are paraphrases. They establish
what each source says. The warehouse, its recovery rules and the seven
small simulations are our examples. The simulations do not run the seven
upstream projects.

## What matches the repository

The handoff names commit `b621d930db56368eebb7aed945f9fbb80ebd053c`.
Comparing Git blobs at that commit and review base `c02d48e` with the supplied
SHA-256 values gave the same results at both revisions.

| Document | SHA-256 of Git contents |
| --- | --- |
| [Architecture guidance](../../.agents/skills/architecture/incrementality.md) | `e029a858dddfcdd8d91986f4d0601389ae03f9df1d0b4db2696b55e3591c6799` |
| [Research, 2026-12-28](../../docs/design-for-incrementality-research-2026-12-28.md) | `4228a334aaed0e3b8e9426e7e25af2101c7bd7013809f248d23e2dd7ad61111d` |

All seven distinct row digests in the supplied ledger also matched the
research, hashing the UTF-8 line without its terminator. The rows were S4
(35), S32 (63), S35 (66), S44 (75), S47 (78), S55 (86) and S57 (234).
These matches establish transcription. For example, the ledger associates
S57 with both timelines and WAL. S57 supports the first only. The WAL
argument below uses different passages. S4 concerns overhead and S32
concerns recovery time. Their linked documents have the additional passages
needed for the examples.

The seven categories follow the guidance §1. The distinction between
the current result and a valid basis for an update follows §3. The four
rows of the opening chart, timeout, contiguity and restart behaviour
match the owner's observation in §8. The record gives neither raw samples
nor a completed startup duration at 80,000 executions. It cannot establish
a growth law, a general capacity limit or who personally ran the test.
The reasoning about a replaced prefix and a growing queue is separate
from what the owner observed.

Research §§10.7–10.9 matter to the recovery story. Fix the source,
incarnation, ordering domain, visibility, endpoint convention and meaning
of a position before comparing it. An occupied offset alone cannot
confirm an intended operation. Recomputing a valid state from today's
authority cannot establish continuity with yesterday's input. That
requires evidence kept independently of the records under suspicion.

## Literature and operational claims

| Passage checked | Reach and qualification |
| --- | --- |
| Hammer et al., [Incremental Computation with Names](https://www.cs.tufts.edu/~jfoster/papers/oopsla15.pdf#page=1), OOPSLA 2015, p. 748, abstract, §4 and [Theorem B.13](https://www.cs.tufts.edu/~jfoster/papers/oopsla15.pdf#page=25) | The draft's short quotation and [DOI](https://doi.org/10.1145/2814270.2814305) match the paper. DOI resolution was unavailable to the review client. The theorem relates satisfactory incremental derivations from a consistent graph to ordinary derivations under explicit pointer conditions. Its subject is the Nominal Adapton calculus. Our updater needs its own argument. |
| Apache Kafka [KafkaConsumer](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html), 4.1.2, *Offsets and Consumer Position* and `endOffsets` (S66, S69) | Poll delivery advances the consumer's position. A commit saves a restart position. Offsets can skip. The default end offset tracks replication, while a committed read can stop earlier at the last stable offset. None alone observes an external database transaction. A known delivered item still in flight differs from an absent offset. |
| Brun et al., [Verified Progress Tracking for Timely Dataflow](https://drops.dagstuhl.de/storage/00lipics/lipics-vol193-itp2021/LIPIcs.ITP.2021.10/LIPIcs.ITP.2021.10.pdf#page=12), ITP 2021, §5, p. 10:12 | At a location a frontier gives a lower bound on possible incoming timestamps. Minimal elements with positive counts form an antichain. No promise that any particular time will occur follows. A warehouse vector of exclusive offsets is a separate convention. |
| Ongaro and Ousterhout, [In Search of an Understandable Consensus Algorithm](https://raft.github.io/raft.pdf#page=7), extended version, §5.3 (S64) | Log Matching relies on Raft's entry creation rules and the consistency check on AppendEntries. A corresponding index and term suffice inside that protocol. Repeating an ordinary receipt ID has no comparable force. |
| PostgreSQL 17, [§25.3.6](https://www.postgresql.org/docs/17/continuous-archiving.html#BACKUP-TIMELINES) (S57) | Archive recovery creates a new timeline. The history file identifies the parent and branch point. A numeric log position alone omits this information. |
| SQLite, [changes()](https://sqlite.org/lang_corefunc.html#changes), [C interface](https://www.sqlite.org/c3ref/changes.html), [UPSERT §2](https://sqlite.org/lang_upsert.html), [transactions §§2.2–2.3](https://sqlite.org/lang_transaction.html), and [Node 24.19.0 SQLite API](https://raw.githubusercontent.com/nodejs/node/v24.19.0/doc/api/sqlite.md), `statement.run` and `database.isTransaction` | On a single connection, the completed INSERT contributes zero or one direct row, provided no other DML intervenes. The caller must separately check the UPDATE count and roll back on a stale or unexpected cursor. A valid ID at the expected offset could still be the wrong record. The example assumes a trusted input. Busy writers, power loss and storage integrity require separate evidence. |
| Rust team, [Announcing Rust 1.52.1](https://blog.rust-lang.org/2021/05/10/Rust-1.52.1/), 2021-05-10, fingerprint discussion (S1) | An internal check compared a recomputed result's fingerprint with the cached expectation and exposed an older bug capable of miscompilation. The release report does not establish a correct visible output followed by a wrong one, or a full clean build comparison. |
| PostgreSQL 17, [§28.5](https://www.postgresql.org/docs/17/wal-configuration.html), opening paragraphs and `checkpoint_timeout` | More frequent checkpoints can reduce replay at the cost of more frequent dirty-page flushes. This is a trade-off motivating the queue example. It supplies neither the rates nor a guarantee that a worker will catch up. |

## Seven examples

| Simulation and passage checked | What survives the comparison |
| --- | --- |
| Computation, [Rust Compiler Development Guide](https://rustc-dev-guide.rust-lang.org/queries/incremental-compilation-in-detail.html), *Improving accuracy*, red-green algorithm (S4) | A rerun can leave the result unchanged. Green inputs can spare a dependent query another evaluation. The printer uses direct string equality and a fixed dependency. It omits fingerprints and graph maintenance. |
| Verification, [Go Modules Reference](https://go.dev/ref/mod#checksum-database), *Checksum database*, and [proposal 25530](https://go.googlesource.com/proposal/+/master/design/25530-sumdb.md), client checks (S47) | For a database lookup the Go command checks inclusion and consistency against the client's observed history. Literal arrays illustrate the two questions given trusted observations. They provide no authentication. |
| Persistence, [Flink 1.20 state backends](https://nightlies.apache.org/flink/flink-docs-release-1.20/docs/ops/state/state_backends/), *Incremental Checkpoints* and changelog upload discussion (S32), plus the project's [2018-01-30 worked example](https://flink.apache.org/2018/01/30/managing-large-state-in-apache-flink-an-intro-to-incremental-checkpointing/), CP 3 | RocksDB incremental checkpoints can reuse files from previous checkpoints. Compaction can lead to reuploading old data. File identities in the toy manifest stand for immutable files. Counting files gives no bound on bytes. |
| Synchronisation, OpenZFS master, [zfs-receive(8)](https://openzfs.github.io/openzfs-docs/man/master/8/zfs-receive.8.html), Description and `-F` (S44), [zfsprops(7)](https://openzfs.github.io/openzfs-docs/man/master/7/zfsprops.7.html), `guid` | The ordinary incremental receive requires the most recent destination snapshot to match the stream base. S1 denotes snapshot identity. The simulation tests this necessary condition only. It sends no stream and models neither rollback nor raw encryption constraints. |
| Recovery, PostgreSQL 17 [§28.5](https://www.postgresql.org/docs/17/wal-configuration.html), [§28.6](https://www.postgresql.org/docs/17/wal-internals.html) and [17.0 xlog.c](https://raw.githubusercontent.com/postgres/postgres/REL_17_0/src/backend/access/transam/xlog.c), `CreateCheckPoint`, `XLOG_CHECKPOINT_REDO` | The checkpoint record directs recovery to the redo point. At an online checkpoint other writes can intervene. A shutdown checkpoint can use the checkpoint record itself. The toy log uses absolute assignments and folds the start marker into the first change. |
| Migration, Apache Iceberg [Evolution](https://iceberg.apache.org/docs/latest/evolution/), 1.12.0, *Schema Evolution* and *Correctness* (S35), [specification](https://iceberg.apache.org/spec/), *Default values* | A rename can preserve field identity through metadata. A new field gets a fresh ID. For the new optional field in an old row the example assumes no explicit initial default. A defined initial default could give a different value. |
| Testing, [Jest 30.5 CLI](https://jestjs.io/docs/cli#--onlychanged), `--onlyChanged` (S55) | Selection requires a static dependency graph in a Git or Mercurial repository. The example shows how an omitted edge changes reachability. It says nothing about whether a particular plugin would be detected in a real project. |

The SQLite, Go, rustc and OpenZFS manuals and the Iceberg specification
are moving texts. The Iceberg evolution and Jest pages also follow the
current release. The versions above are the ones visible on review where
the publisher identified one. The Node 24 API shortcut was unavailable
so the review used the tagged source documentation. Recheck the relevant
passage before broadening a claim. Offline tests cannot detect a change
in the upstream documentation.
