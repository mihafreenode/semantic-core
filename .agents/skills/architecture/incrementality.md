# Design for incrementality

From the first architecture, every operation over state that grows is examined for whether its cost can follow **the change and its necessary consequences**, independently of unrelated accumulated history.

A tiny change may legitimately invalidate millions of results; that is consequence, and it is paid. What is not owed is work over history the change does not touch, including the work of checking that nothing changed.

The principle is not "make everything incremental". It is three commitments:

1. **Know which operations walk accumulated history**, and on which paths they sit.
2. **Keep the option** of an incremental version open, even when the first implementation recomputes in full.
3. **Never trust an incremental result on its own word.** Full recomputation defines the answer, and the incremental path is checked against it.

Per-step correctness and per-step cost are not enough. Four properties are separate, and a design may hold some while failing another:

- **correctness**: the current result agrees with an authoritative reconstruction;
- **continuation validity**: the maintained state can safely support the next operation;
- **resource sustainability**: the system keeps operating within what it has, both in *work* repeated and in information that must stay *resident*, over its intended lifetime;
- **convergence**: recovery completes while new work keeps arriving.

They are separable, not unrelated. A continuation failure is a correctness failure that has not happened yet. Unsustainable resources and non-convergence both end as unavailability. And each can be bought with another: a bound on what is held, by weakening what can be answered. A design chooses among them knowingly.

It applies to an ordinary business application as much as to a log, a stream processor or a verifier. A balance summed from every movement since go-live, a close that re-reads all prior months, a nightly export of every customer, a start-up that replays everything and a schema change that rewrites a ten-year table are one shape.

This is advisory guidance. What supports it, what contradicts it and what is only inferred are in `docs/design-for-incrementality-research-2026-12-28.md`; section 10 summarises.

## 1. The seven kinds

| kind | what it means | the routine failure when it is missing |
| --- | --- | --- |
| **computation** | recalculate only the results a change affects | every write, read or start re-derives from the beginning; cost per operation grows with age |
| **verification** | reuse guarantees already established | every open, audit or health check re-checks everything; or a cheap partial check is reported as a full one |
| **persistence** | write only the state that changed | each save rewrites the whole |
| **synchronisation** | exchange deltas between participants | every exchange ships the full set; or a cursor silently skips what arrived late |
| **recovery** | resume from an established checkpoint | a restart replays all history, until recovery outlasts its deadline |
| **migration** | evolve stored data without wholesale reconstruction | a change of shape or rule needs a stop-the-world rewrite, or cannot be done at all |
| **testing** | identify which verification obligations a change affects | everything is rerun, so expensive evidence is rerun rarely; or a result is reused after its subject changed |

## 2. The questions

Ask these of the architecture, then of each operation over growing state. Write the answers down; "unknown" and "not yet" are answers.

1. **What grows without bound?** Include what grows quietly: deduplication indexes, audit trails, execution history, authorisation history, test evidence.
2. **What is the smallest meaningful unit of change**, has it a stable identity, and which ordering does the design need (of submission, commitment, acknowledgement or observation), established where?
3. **What are the necessary consequences of one change**, and which existing conclusions remain valid after it? (Section 4.)
4. **How is dependence represented**, so that a change finds what it touches? Recorded from what was read is stronger than declared, and still misses what was absent and what was never declared.
5. **What evidence permits reuse of a previous result, and what does that evidence assume?** A content digest, a rule or tool version, a sealed boundary, or a size and a timestamp. Weaker evidence is a priced choice when it is named, and a defect when it is not.
6. **After an update, is the state a valid basis for the next one?** This is a separate question from whether the visible result is right. (Section 3.)
7. **On resuming, what establishes that the source still contains what was already verified**, and not merely that it is longer? (Section 3.)
8. **What exactly does each position or frontier assert, what does it leave unknown, what makes two of them comparable, and what establishes that an intended operation was applied?** (Section 3.)
9. **Can processing resume after interruption**, keeping the progress already made, and does it converge while new work keeps arriving? (Section 7.)
10. **Can the incremental result be checked against full recomputation**, and how often is it?
11. **What happens when the incremental path cannot continue?** (Section 7.)
12. **What must stay resident, what need only remain answerable, and is each bounded over the intended lifetime?** Avoiding repeated work does not bound what is held.
13. **For how long does full recomputation remain possible, and what must be established before history or evidence is retired or superseded?** If history is trimmed, the oracle goes with it. (Section 7.)
14. **What does each design cost in total**: to build, to run routinely, to hold, to invalidate, to recover, to verify and to operate? (Section 5.)
15. **Which architectural decisions made today would make incremental processing prohibitively expensive or impossible to introduce later?** (Section 6.)

## 3. Two obligations, made executable

`F` is the full computation over state `S`; `Δ` a change; `R` the result; `A` the auxiliary state the incremental path retains.

```
(R', A') = Update(R, A, Δ)

R' ≡ F(S ⊕ Δ)              the result is right
Valid(S ⊕ Δ, R', A')       the state is a sound basis for the next update
```

They are distinct obligations, and not symmetric. `Valid` presupposes the first: a state from which the next result is derived cannot be a sound basis while the current result is wrong. So a valid basis with a wrong result is impossible by definition, and the only separation is the other way. A step can return the right answer and leave a basis from which the next step goes wrong: the visible result passes every check, and the fault appears one change later, or after a restore. So `Valid` is an **inductive invariant**: it holds initially, every `Update` preserves it, and it is what a checkpoint, a restore, an upgrade or a hand-over must re-establish before continuing. A result that was verified is not thereby a basis that was verified.

Keep three things apart. *Continuation validity*: the next input can be processed safely. *Reconstructibility*: the state could be rebuilt from what is still held. *Independent verifiability*: someone else could re-check the history. A system may keep the first and knowingly give up the others, as one that discards history it has validated does; losing the second or third is not losing the first. It does lose the recovery and the oracle: a basis that is later lost or doubted can no longer be re-established.

If `Update` must read all of `S`, it is not incremental, whatever it is called.

**The invariant rests on assumptions `Update` cannot preserve by itself.** State them; each is a way an incrementally correct design stops being sustainable.

| assumption | what it says | what establishes it |
| --- | --- | --- |
| **continuity** | the source now is the source that was verified, extended: nothing below the verified position was lost or replaced | evidence from the source at each resumption, never the position alone |
| **invalidation** | everything that can make a retained result stale is signalled or detectable | a declared list, checked when the source or rule changes |
| **resource** | resident state stays within a stated bound over the lifetime | a bound, or a measured growth rate and the date it runs out |
| **progress** | the path completes work faster than work arrives | a margin, measured under the load it shares |

**Continuity is five different facts**, and a check usually establishes fewer than it seems to:

- *identity*: this is the same source, the same incarnation of it;
- *position*: the frontier has not moved backwards. A larger position says nothing about what lies beneath it;
- *prefix continuity*: what was verified up to the position is still what the source holds up to it;
- *integrity*: what is stored there is what was written;
- *availability*: it can still be read.

**A frontier is a claim about a history, written as a number.** Read it in full: of which source and incarnation, in which ordering domain, at what position, meaning what, with what guarantee. It may mean the latest submitted, acknowledged, observed, visible, materialised or durable position, or a contiguous verified prefix; and it may be inclusive or exclusive. Two frontiers compare only where all of that is compatible, as two measurements compare only in the same units. Equal numbers need not be equal knowledge, and different numbers need not be divergence. Two consequences:

- **a high-water mark is not a contiguous prefix.** Having seen position 101 does not show that everything through 101 was examined;
- **compare only with what was established before the operation began.** What was learned while it was in flight is concurrent with it, not earlier, and comparing against it reports divergence where there is only concurrency;
- **a position that is occupied, or a frontier that has passed it, does not show that the intended operation was applied.** That takes the operation's own identity, the same meaning, and acceptance by the authority. Where these cannot be shown the outcome is unknown, which is neither success nor failure.

A source that loses its tail and is appended to again can pass an "is it longer?" check while the verified state describes history that no longer exists.

Nor is an equal record continuity. If A, B, C, D loses C, D and then X, D is appended, the record at the frontier is the same, only a suffix was lost, and the prefix differs. A comparison at the frontier establishes the prefix only when what is compared **binds the history beneath it**:

- a **commitment computed on append**: each record commits to its predecessor, or a head commits to everything beneath it, so equal commitments mean equal prefixes;
- a **protocol guarantee** that lets a small mark stand for the prefix: where each position-and-mark pair is created once, by one writer that never rewrites its own log, and an entry is accepted only if the entry before it matches the pair that writer holds, equal position and mark imply identical preceding entries. That is a property of the protocol, held by induction over its appends, and only of a source that enforces it;
- an **incarnation mark** (an epoch, a timeline, a generation) kept with the frontier's own record, where every loss or replacement of history moves the mark to a value never used before;
- anything else, an equal record or a sample included, establishes that record.

Which of these holds is a property of the source, to be read from its contract and not assumed.

Make both run: differential tests over generated histories, property tests, a proof where the stakes warrant. Full recomputation is then the **reference** that defines the answer, the **recovery** when incremental state is lost or distrusted, and the **oracle**. Recomputing from an authority that is already trusted is enough for correctness. It does not show that the history is the one seen before: establishing that historical identity takes evidence held apart from the source. The oracle costs something. It may be sampled or scheduled instead of run on every change, and a periodic full pass also resets whatever drift the incremental path accumulated.

What the properties need in order to hold:

- **Stated preconditions**: same rule version, same source, an admissible order, complete auxiliary state. *Prevents: a result built under one version extended under another.*
- **Auxiliary state travels with the result, or is rebuildable from the source.** *Prevents: a restore that looks correct and applies a retried change twice.*
- **Order is established, not assumed.** One writer does not mean sequential writes. Exclusive authority to write, serialised submission, the order of commitment, the order of acknowledgement and the order in which an application observes completions are five things, each needing its own guarantee. *Prevents: a high-water mark skipping what committed late; a completion observed late being read as divergence.*
- **Expected answers never come from the path under test.** *Prevents: two copies of one mistake agreeing.*
- **Transitions are compared, not only final states; splits, interruptions and admissible orders are varied.** *Prevents: a path right only for the batch sizes that were tried.*
- **Work is counted, not timed.** A test asserts how many full passes or reads an operation made. *Prevents: a full pass returning to a routine path unnoticed.*
- **Determinism, with exemptions named.** No ambient clock, random identity or dependence on what a warm process remembers. *Prevents: full and incremental being incomparable.*

A divergence is a finding about the model as much as the code: the incremental path is wrong, or the full definition does not say what was believed.

## 4. Meaning decides the consequences

Whether a conclusion survives a change is decided by what it means.

- **Where input only adds conclusions**, reuse is direct: a sum, a count, an append-only chain.
- **Where later input can change what earlier input is worth** (a correction, a revocation, a ranking, a conclusion drawn from absence), reuse is not automatic and not impossible. Such conclusions can be maintained with retractions, retained state and dependency tracking. Three designs are legitimate, and the choice is economic:
  - *maintain* it, paying retained state and the cost of propagating each retraction;
  - *recompute a scope*, the affected group, partition or segment, and nothing outside it;
  - *withdraw* the incremental path and read the whole before concluding, with the full pass bounded and stated.
- **A change of rule is a change to everything computed under it.** Results record their rule version; a new rule produces new results and does not edit old ones.
- **A partial check says what it did not establish.** A check of the latest segment is a check of that segment.

A model that cannot say what a conclusion rests on cannot say when it stops holding. A derived reading that names its rule, version and inputs is most of what any of the three designs needs.

## 5. The economics

Incremental processing is a trade. Weigh together:

- **what it costs to build and keep correct**: a second path, its invariant, its tests;
- **routine work saved** against **routine work added** to every write in order to maintain results;
- **state retained** in order to be incremental, and its growth;
- **invalidation**: finding what a change touches, and checking that nothing did;
- **recovery**: an incremental chain can take longer to restore than one full copy;
- **verification**: the oracle, and how often it runs;
- **operation**: what must be monitored, repaired and explained.

Periodic or on-demand full recomputation is often the better design: when the data is small and will stay small, when most of it changes anyway, when being wrong is costly and the full pass is cheap enough to schedule. Measure at the sizes the system will reach, and keep the measurement. Choosing full recomputation with the option preserved is a result of this guidance, not a departure from it.

## 6. Preserve the option

The principle is the obligation, not any technique.

**Obligations.** Whatever the first implementation does, the design can answer:

- what each unit of change and each derived result *is*, by a name that will be the same tomorrow;
- under which rule, schema and format version a result was produced;
- what a result was derived from, at some affordable grain;
- that the same input gives the same output;
- what makes a stored result stale, and that stale is not the same as false;
- which state is the authority and which only makes things fast. An accelerator is disposable and rebuilt from the source; the authority is never rebuilt from a copy of itself.

**Techniques**, used when the economics call for them: sealed segments that close and are never rewritten, checkpoints written atomically with their position, dependency indexes, content addressing, hash trees, retraction streams, per-partition recomputation. None is required.

**The review question.** *Which architectural decisions made today would make incremental processing prohibitively expensive or impossible to introduce later?* The usual answers:

- identity taken from position, name or arrival order, so that a harmless reordering makes old state unusable;
- deduplication or progress state stored only inside data that is subject to retention;
- results that do not record what they were computed from or under which version;
- a physical representation that forces a rewrite for a change of meaning;
- a feature the dependency model cannot represent;
- history discarded with nothing established to stand in for it;
- a derived store allowed to become the record.

No concept and no machinery is added on speculation. A decision that would foreclose the option is still a decision, made now and recorded.

## 7. When the path cannot continue, and when a full pass is owed a reason

**A history-proportional cost on a routine path carries a justification.** A routine path is one whose frequency does not fall as history grows: each request, write, start, health check, sync, commit or scheduled run. The justification states which operation and path; what it is proportional to and how fast that grows; why it is acceptable (bounded by something named, or the full pass is the point); the size or duration at which it stops being acceptable; the incremental alternative and what keeps it open; and how the work is made visible.

Full passes that legitimately stay: one from the authority at start, when the faster store is not the authority; a re-inspection after a crash, bounded by one segment; a full read where section 4 chose withdrawal; a scheduled full verification or rebuild, as oracle and drift reset; growth that is the guarantee, such as remembering every identity ever admitted so that a late retry is still recognised. Even then, answerability does not require residency: what must be answerable for ever need not be held in memory for ever, and bounding it by age instead changes the answer, which is a decision about meaning. "The data is small today" and "it can be optimised later", with nothing in the design saying how, are not justifications.

**Recovery must converge, not only make progress.** Keeping progress across attempts is necessary and not sufficient when the system keeps operating:

- progress towards a **fixed boundary** (the position observed when recovery began) is finite work; convergence on a **moving boundary** needs recovery throughput above the arrival rate, with a margin;
- measure that throughput **under the load it shares**: a recovery that reads a shared log or store competes with, and reads through, work unrelated to it;
- a common shape is to catch up to a fixed boundary, then close the remaining gap in a bounded final step;
- **detect inactivity, not total duration.** A deadline on the whole of recovery fails precisely when there is most to recover; a limit on time without progress does not. Keep a total bound as an alarm, not as a kill switch;
- a recovery that cannot converge will, where history is trimmed, eventually lose its source. That is then a refusal by name, not a slow success.

**When the incremental path cannot continue**, decide per operation, at design time:

- **Rebuild** an accelerator whose source is intact, and say that it happened.
- **Refuse, by name,** when the state is authoritative, the history needed is gone, an outcome is uncertain, or a budget would be exceeded.
- **Reset or degrade only as a declared, visible choice**: a specified reset, or an opt-in partial answer whose full corrective is named. Never silently, and never by reading a missing checkpoint as an empty one. Defaults that do this exist in widely used software; it is a common failure, not an accepted practice.
- **Before history or evidence is removed or superseded, establish what stands in for it**, including its auxiliary state, while it can still be checked. Advancing a checkpoint, or replacing a retained record with a newer one, erases the trace of whatever went wrong in between unless the old was verified first; and verifying and replacing must not be separable by a concurrent change.

## 8. An observation: failing because it worked

*An owner-supplied engineering observation from an in-development system; one measurement, not independent published evidence.*

A processor accumulated execution history through ordinary successful operation. Start-up reconstructed that history under a fixed 30-second deadline, and the readiness check re-examined historical records.

| executions | start-up | readiness |
| --- | --- | --- |
| 10,000 | 2.7 s | 2.0 s |
| 20,000 | 4.8 s | 4.0 s |
| 40,000 | 13.8 s | 7.9 s |
| 80,000 | timeout | 28.9 s |

At 80,000 executions one oversized unit stopped the whole host from serving any unit, and every retry began reconstruction again from the beginning. These were favourable measurements with contiguous inputs, not a capacity threshold.

**A system can become unavailable precisely because it has been operating successfully.** Functional correctness and passing tests at small history sizes do not establish sustainable operation. What the case teaches, in this guidance's terms:

- **Incremental verification.** Start-up re-established what earlier runs had already established. History verified once should not be verified again.
- **Reusable verified state.** A verified basis, with the position it is current to, lets a start read only the suffix. It must satisfy `Valid`, not merely exist.
- **Resumable reconstruction.** A retry that restarts from zero cannot finish work longer than its deadline, however often it is retried. Progress must survive the attempt.
- **Bounded readiness.** A health or readiness check is a routine path and should answer from maintained state in bounded work. A check that walks history fails as history grows, and reports the system unhealthy for having been used.
- **Total recovery time is not an operation deadline.** Recovery may legitimately take long; no single deadline-bound operation may be required to contain all of it. Split the work so that each step fits its deadline and the whole can exceed any one.
- **Three further questions the same investigation raised**, all still open there. An incremental reconstruction that no longer rescans history can still hold an ever-growing index in memory (residency, question 12). A readiness check that resumes from a verified position when the log is merely longer would not notice a lost and replaced tail; this is a counterexample found by reasoning, not an observed failure (continuity, question 7). And a recovery that keeps its progress may still never catch up with a log that grows while it runs (convergence, section 7).
- **One unit's history should not decide every unit's availability.**

Raising the timeout moves the threshold and leaves the curve. It is a postponement, and is recorded as one under section 7.

## 9. A worked case

*Synthetic.* A trading company keeps stock movements; a few hundred a day, without end.

The balance of an item at a location is the sum of its movements, computed on request. That is the right definition and a history-proportional cost on the most routine path, so it carries section 7's justification: acceptable while movements per item and location are a few thousand, with a stated count at which it stops.

The option is kept open by obligations only: each movement has a stable identity and a committed position; a correction is a new movement naming the one it corrects; the valuation rule has a version; a closed period records its closing balance and a digest of its contents.

When the count is reached, the economics are weighed. A maintained balance, updated in the same transaction as the movement, saves the read and adds work to every post. The two obligations: the maintained balance equals the sum after any admissible sequence, split or interruption; and after each post the balance and its position are a valid basis for the next, including after a restore. A second test counts rows read per post.

Meaning intervenes. A backdated movement in an open period changes every later "balance as at": a small change with large necessary consequences, paid by recomputing from that date and nothing earlier. Into a closed period it is refused by name or admitted as a correction in the current one, which is the book owner's decision, not the agent's.

Kept on purpose: the index of every external document number ever posted grows forever, because a duplicate invoice two years later must still be recognised.

## 10. What this rests on

- **Origin.** Distilled from systems built under one direction: one family of witnesses by this repository's rule.
- **Independent evidence.** Statements by some fifty unrelated open-source projects, read at passage depth, support most of it, refine several rules, and contradict two as absolutes: that reuse always rests on strong evidence, and that software never resets silently. Both are kept here as advice and worded accordingly.
- **Continuity, residency and convergence.** Added after the first version, prompted by owner-supplied observations from the same in-development system: one about a proposed design, one a hypothetical counterexample, none an independently established finding. Independent support exists for each: replication protocols that replaced a position with an epoch because positions alone let logs diverge, a database that numbers its timelines for the same reason, state backends bounded by disk and not memory, and replicas dropped or slots lost when they fall too far behind.
- **Ordering and frontiers.** The reading of a frontier as a claim, and the five kinds of order, were prompted by two further owner-supplied counterexamples, both hypothetical and under investigation. The system's first continuity check was withdrawn on inspection because ordinary concurrency would have reported false divergence, and its retained evidence was found to be replaceable without being checked; both findings are the owner's, reported from code inspection, with tests against a real broker pending; what was read for this guidance was the owner's working plan, not the code. Independent systems document the distinctions themselves: several differently defined positions for one replica, a reader's boundary held below a writer's, one producer whose concurrent sends can reorder.
- **Inferred.** The continuation invariant as a general principle, its four assumptions as a set, the conditions under which a frontier comparison suffices, and the separation of obligations from techniques. An independent review of those conditions found and removed two that admitted counterexamples; they have not been proved. Projects handle both case by case; none states them generally.
- **Not independently supported.** Counting work in tests, comparing transitions, and the order-of-commitment rule rest on the origin family alone. Section 8 is one owner-supplied observation. Section 9 is synthetic.

- **Untested in use.** Whether this guidance improves the first design an agent produces has not been measured. An experiment is designed and deferred (`docs/architecture-skill-experiment-01-design-2026-12-28.md`); the first real project to use this is the first evidence either way.

Nothing here is mechanically enforced by Semantic Core. Enforcement belongs to the system being designed. A design in which one of these questions does not apply should say which and why; that finding is worth carrying back.
