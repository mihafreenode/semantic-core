# Reconciliation of the first independent review

Historical record for the reconciled second candidate, clarified after the [second review](SECOND-REVIEW.md). AI-generated under human direction, 2026-12-29. Human review was outstanding at this stage. This record supersedes the pending status in the [second candidate log](CHANGES.md). The article, proofs, experiments and release checks work from this branch alone.

| Input | Generated HTML SHA-256 |
| --- | --- |
| First edition reviewed by Claude Fable 5.2 | `5c58285364ee5324a2b787f20474c226e6eea97951baf94d420bcd7a3c97e714` |
| Disclosure | `e0684e5c79dc8a257d6946a3cb9139a64aae944af372ff1b99e9e43e3184b2b5` |
| Five counterexamples, before reconciliation | `af72e524abea0808d474016d8aef10237a436e4c3833cb9f852c37d1f3144b01` |

The lead and six readers shared a model family. Their verdict of **publish after minor corrections** applied to the first row only. The draft's eight files were compared against that row, then against the third row. Neither the review nor the proposed patch was merged. The corrections here were made in the publication sources. The reviewer deliberately left the two digests open.

## Decisions on the article

Grouped references identify issues considered together. These notes describe edits, not closure of every related finding. In particular, the converse of inclusion, further reproducibility suggestions and optional editorial and font changes remain outside the first correction pass.

| Findings | Disposition and evidence |
| --- | --- |
| L-7, A-1, A-2, A-12, E-3, E-6, E-13 | Changed `recovery-03/06/07/08/09`. The lead rated the missing answer P1, the defence P2. The answer now names the work done on the probe path. The earlier formula is scoped in its text and alt. The diagram distinguishes a new target from an interruption in its caption. Serving uses the same atomic observation. Eventual service remains open. See the contract boundary below. |
| E-1, E-2, L-3 | Changed `observation-10` and `seven-kinds-27`. Keeping IDs early permits a simple scan while it fits the budget. The defence was right that the old ending retained IDs. Its final sentence was easy to misread. |
| C-1, C-3, C-4, C-5 | The second candidate already limited the 16 exits to observations on reopening, specified intervening DML including zero rows, and retained the wrong-ID probe. The reviewer withdrew the objection that exits cannot distinguish transactions. We also decline to generalise that SQLite never has anything to repair. No claim that IMMEDIATE is necessary. A deliberate abort in the new panel is a separate observation. |
| C-2, E-4, E-18, E-20 | The owner’s account in the architectural guidance describes startup, the host and retries. The opening attributes the report. The timing traces are unavailable. `cost-05` separates cumulative warehouse work from one timing. The fixed series header and worked chronology remain. |
| L-4, A-3, A-4, A-8, A-9, A-13, E-7, E-8, E-16, E-17 | Edited the representations at their boundaries, the meaning of a visible record, simultaneous preparation vs ordered commit, and the units of scan work. The queue claim already assumes constant rates. Declining service is outside that model. A vector alone supplies no transaction protocol. We make no converse claim about inclusion. The new gap example depends on a visible record. |
| L-5, L-6, A-5, A-6, A-7, D-1, D-5, E-9, E-14, E-15 | The balance and next-state closure assumptions now precede the common-suffix proof. The bound is stated in distinguishable states. Constrained retries can invalidate its separating suffix. We keep the concrete ID invariant and make no general representation or converse theorem claim. The split check is paired with an independent calculation. See [the distinct counting paper](https://www.tau.ac.il/~nogaa/PDFS/amsz4.pdf#page=15), Proposition 3.7, for a related technique. Lean's `lowerBound` proves the warehouse claim. |
| D-2, D-11 | Checked [Theorem B.13](https://www.cs.tufts.edu/~jfoster/papers/oopsla15.pdf#page=25), hypothesis (iii), conclusion (4), and the other derivation and pointer conditions. The graph consistency invariant is explicit. We credit it without attributing restart or warehouse correctness to that paper. |
| D-3, D-4, D-6, D-7, D-8, D-9, D-10 | Credited Kafka’s offset storage pattern, separated the application cut from Timely progress, clarified high watermarks and added the Rust fallback. Narrowed the PostgreSQL claim to §28.5. The ledger has one date for the collection. The article now uses OpenZFS 2.3, Iceberg 1.10.0 and Jest 30.0 documentation. The earlier [source report](SOURCES.md) records the first version's readings. Unversioned pages may drift. Left the test observation in plain language. |
| A-10, A-11, C-6, C-7 | `restart-03/06/11/13` distinguish the last message from the last distinct arrival, the first invalid index from a wrong result and the finite experiment from induction. Wrong final balances are summed from the table. The lost-ID example has a different restore policy and its own shortest-path predicate. No larger count theorem inferred. |
| C-8, E-10, E-11, E-12 | Changed the heading and scope. The download observes the missing-file refusal and executes a parser fault missed by the static selection. Its cached label comparison was already present. Its outputs are checked. None of these simulations tests an upstream product. |
| E-5, E-19 | The disclosure identifies the worked-example voice. The process exits are attributed to the test. The square keeps its retry because preserving an already counted ID is the difficult case. The new diagrams supply contrasting transitions. |
| L-8, E-21, E-22, E-23, E-24, E-25, E-26, F-6 | Equations and the recovery machine now pan at narrow widths. Each new trace has two layouts and a text alternative. Added row and column headings, named tables, figure captions, atomic receipt announcements, a changing frontier caption, a separate depth label and singular rate handling. Kept offline downloads, outlined original figures, pressed receipt buttons and self-contained fonts. Real assistive technology, print and mobile download behaviour remain untested. |
| F-7, F-11, F-12 | Kept the supplied hero, including its embedded Content Credentials. Its size, generator metadata and redistribution decision remain visible to the owner here. No new asset licence is asserted. Font notices remain in CSS and the artwork directory. The owner asked to keep verification material off the page. The disclosure names the version reviewed and human review status. |

### Why the generation check alone is insufficient

The draft suggested a never-reused generation or chained digest as evidence. Neither alone establishes the balance and ID set. In [the solver model](proofs/progress.py), `evidence` implies the saved prefix equals the observed one, `continuous` relates the observed and live prefixes, and `pass` also requires the invariant and matching source and rule. [Lean](proofs/Warehouse.lean) assumes sound validation. A trusted chain of updates starting from valid state and an unaltered checkpoint must accompany the source guarantee. On uncertainty, revalidate, rebuild or block. The probe's history-independent work is a design prescription for fixed partitions and maintained evidence. Neither formalism proves that evidence is available cheaply, proves detector timeliness or translates to the other formalism.

## Verification decisions

* **F-1, L-1.** Added full-source digests for both Lean modules and a release comparison of elaborated theorem types and axiom dependencies. The type comparison alone cannot see a change inside a definition. A reviewer still needs to read any proposed replacement pins.
* **F-2, F-5.** The lead rated prose binding P2, reviewer F P1. Retained block digests for localising edits and tracing sources. Re-recording an incorrect sentence still passes. The rendering and solver checks do not prove that the TeX, alternative text and statement mean the same thing. The 59 solver checks include elementary identities and contract consequences.
* **F-3, L-2, F-8, C-9.** Kept the existing local Pages workflow. The ordinary suite omits the formal and browser release steps. No CI or deployment added. The Windows workaround for unrelated generated examples uses a clean LF checkout and `npm test -- --maxWorkers=2 --testTimeout=60000`. See [release instructions](README.md).
* **F-4, F-9, F-10, F-13.** That revision checked the page digest independently, required four nonempty suite files, and required a test entry and digest for every registered article. Presence does not establish test quality. The site inventory and reader checks cover the registered article output. They cannot detect arbitrary leaks, stale upstream links or make unrelated catalog pages byte-identical. The research revision identifies a source snapshot. It need not be an ancestor.

## Differential review after reconciliation

The reconciled candidate’s HTML SHA-256 is `f2fd5f19a46a54a0251ec3fdce8517f968d021b7be3c9beffcea59634c8082ad`. Relative to the first edition, 46 earlier blocks changed and eight were added, including the disclosure. Relative to the five-example draft, 42 blocks changed and none were removed or added.

The source report records historical readings. The solver log computes the number of branch conditions from the list it checks. No report from an informal reading of the working copy was retained here. The subsequent formal review of this revision is identified in [the second review decisions](SECOND-REVIEW.md).
