# Decisions after the second independent review

Historical record of the second correction pass. Its five examples and 91 prefixes predate [the sixth example and third review](CHANGES.md#third-review-decisions).

AI-generated under human direction. Human review was pending at this stage.

The review of the [reconciled candidate](RECONCILIATION.md#differential-review-after-reconciliation) recommended publication after minor corrections. This is a subsequent revision. The corrected HTML SHA-256 was `6c4975c4e1ff7f591a47a1c317b867e7a32a65786b01d3f30aad06b822b4dbc9`.

This revision changes 21 of 127 article fragments, preserving their IDs. The renderer also names the failure measured in each caption.

## Article findings

| Finding | Decision |
| --- | --- |
| V-1, V-16 | Identify the drafts reviewed by Claude Fable 5.2, subsequent changes and pending human review. Avoid assumptions about who has read the draft or what review branches will be published. Separate kernel proofs, solver assumptions and execution. The SQL, diagrams and actual readiness procedure have no end-to-end proof. |
| V-2, V-3 | Accept narrower claims. An advancing cursor can miss a visible delivery under the specified rule. Equal positions do not establish that the saved IDs match the current source. No claim against explicit hole tracking or immutable sources. |
| V-4 | Keep the fifth example with a different claim. The review was right that clearing a view trivially removes its rows. The new question is whether the scanner can decide current membership from the stored acknowledgement. [The proof](proofs/Tickets.lean) supplies two executions that defeat every such yes-or-no classifier. An unavailable rebuilding warehouse may be behaving correctly. |
| V-5, V-9 | Explain shortest paths and the method once. The caption identifies the exact failure. Shorten the position conversion while retaining its dense, completed-prefix premise. See [the witness record](COUNTEREXAMPLES.md) for proof boundaries and adaptation. |
| V-6, V-15 | Separate keeping the evidence today from optimising the updater later. The opening is an owner report. The timing trend lacks raw measurements or a causal explanation. |
| V-7, V-11 | Make validation volatile, require coordinated invalidation and consistent snapshot reads, and name the possible cost of a new rule. Decline the proposed universal cost claim. Staying offline entails no mandatory scan, and a compatible change may permit reuse. A transaction over local state cannot by itself establish source continuity. The in-memory check is design advice. |
| V-8, V-14 | Name the distinct-count case of Proposition 3.7. Link to the graph-consistency theorem on PDF page 25. Clarify PostgreSQL’s redo record, the Kafka Javadoc and the Rust compiler checks. Unversioned primary links may drift. |
| V-10, V-12 | Identify the JavaScript skip and the direct resubmission. Retain the reducer example because a second calculation at the same offset differs from a duplicate at a later offset. Give the counts after the abort as well as after the commit. |
| V-13 | Separate finite enumeration from the general overcount proof under its subset and correct-balance assumptions. |

## Checks and residual limits

* **M-1.** [The reading of both SVG layouts](test/trace-check.mjs) checks the two paths, displayed states, label order, connector and arrowhead counts, captions and text alternatives. The release also checks visibility and text bounds in Chromium. A count cannot certify that an arrow points at the right box. Inspect the drawings after changes.
* **M-2, M-4.** [Separate Lean requirements](test/ticket-contracts.lean) reference each theorem with its expected type. They check a longer bad path, a good path, the failure predicates and a third calculation. The release also compares selected definitions and the replay constructors. A reviewer must still check that the predicates match the English. Deleting a proof and refreshing its generated records alone cannot bypass the separate requirements.
* **M-3, M-7.** [The runner](../check.mjs) requires completed tests per suite even on additional registered articles. A comment-only file must fail. Passing empty assertions or deliberately editing the runner can still defeat the check.
* **M-5.** The Node checks compare the JavaScript tree to the recorded fingerprint of all 91 Lean rows, as well as to the SQLite harness. Release runs Lean and compares the rows themselves. The harness shares assumptions and some caller logic. Agreement is bounded.
* **M-6.** The [first reconciliation](RECONCILIATION.md) is a summary of decisions. Earlier informal reader and trial claims without corresponding records have been removed. The [witness record](COUNTEREXAMPLES.md) explains the prior experiment and the scope of the public replays.
* **M-8, M-9.** Keep the documented local release and Windows LF workaround. The basic repository check does not exercise all tools. No CI or deployment is added. Tool versions describe the verification environment and are not universally enforced.
* **M-10.** Compare key rendered counts to the history enumeration, SQL experiment dimensions and independent operation counts. Prose meaning, other literals and source interpretation still need human review.

The review reports refer to two draft revisions. Neither review evaluates the final edited page. In particular, a human reader should check the opening account, whether the proposed beliefs reflect actual engineering mistakes, the scope of the five examples, and whether to ship the supplied illustration with its embedded Content Credentials.
