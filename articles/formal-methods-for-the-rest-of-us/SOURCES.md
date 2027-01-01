# Source ledger

Received as user attachments for preservation in semantic-core. Ingest and fresh replay on 2026-12-31 UTC by Codex under human direction. Original creation dates, model version and session history are unverified. The filenames and hashes below identify the received bytes. The repository date records capture only.

| Source | SHA-256 | Standing |
| --- | --- | --- |
| [All-ten-bugs.md](evidence/original/All-ten-bugs.md) | 28ae8a412b66063fc612d10a5d6100d8aa69ea471a366c47bf6279234cf0247b | Preliminary draft including personal observations and prompts. No editorial approval inferred. |
| [Two-trucks.zip](evidence/original/Two-trucks.zip) | e1610f4628ebecdd70a0d4479e82ecd85ec346f224ef1c74048688fcb198ef02 | Supplied archive with 13 files. The [extraction](two-trucks/) preserves every member byte for byte, including an identical draft. |

The [bundle notes](two-trucks/README.md) describe a synthetic, deliberately flawed exercise created by one assistant. The [rule](two-trucks/RULE.md) governs that exercise alone. The code records a particular interpretation. The three supplied transcripts report a prior run. Prompts and instructions in the attachments are part of the record. No private source was consulted.

[replay.py](replay.py) checks both hashes and archive members before execution. [Windows output](evidence/replay/windows.txt) is the new run. Its subset calculation was written after inspecting the original. The [claims](CLAIMS.md), [review notes](EXPERIMENTS.md) and [backlog](BACKLOG.md) are subsequent analysis. Keep future changes in dated records with the input revision, tool versions, command, full result and claim IDs affected. Preserve failures alongside repairs.

The series connection draws on [the previous review obligations, items 1–4](../design-for-incrementality/OBLIGATIONS.md) at repository revision f2f0808379d558117a891df9acf77358b41b73d1. They supply an analogy about distinguishability, without establishing any packing result.

## Additional research · 2027-01-01

The [integration review](RESEARCH-REVIEW-2027-01-01.md) connects the third draft and B1–B8 to material merged from main at `06a139c`. Keep the linked files as the source copies.

- [Flink teardown](../formal-methods/flink-39330.md) and [requirements from comparison](../formal-methods/requirements-from-comparison.md) are readings of linked public sources. The questions drawn from them are editorial interpretations.
- [Empty warehouse](../formal-methods/empty-warehouse.md), [verification pipeline](../formal-methods/verification-pipeline.md) and [route checker](../formal-methods/route-checker.md) pair anonymised accounts with new illustrations. The illustrations can be checked locally. Historical outcomes retain the qualifications in each note.
- [Runnable counterexamples](../../docs/formal-methods/counterexamples.mjs) are separate constructed exercises. Their checks are independent of the two-truck replay.

## Search order · 2027-01-01

[Reaching the wrong answer twice as efficiently](evidence/search-order/README.md) is a synthetic companion to [B1](evidence/b1/README.md). Every choice is available. One is never priced. The [card exercise](evidence/search-order/cards.mjs) compares 72 pairs of eager and lazy traces. Its [output](evidence/search-order/results.txt) counts preparations and evaluations, without timing the example. [Possible review questions](evidence/search-order/review-questions.md) remain proposals. No change to D1–D24 or P1–P6.
