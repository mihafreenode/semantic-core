# Independent mathematical review of the submitted v3

Review record, 2026-12-29. An AI reviewer read the standalone HTML as inert data, using the equation descriptions, surrounding prose and embedded program text. I sent my obligations and initial counterexamples to the integrating agent before seeing the ZIP, handoff, other review or proof files. We shared a model family and repository guidance. This gives a separate reading with limited independence. I then read the submitted equation map, solver generators, controller query and examples as text. I did not run the submitted programs or certify the supplied solver traces. This record concerns the submission, before repairs.

The SHA-256 digest identifies the submitted page.

| Input | SHA-256 |
|---|---|
| Standalone v3 | `d7cd51448bf7a0334cfd616d03106c85a61c919289a738edaa31cab76785d782` |

## What survives and what needs a stronger argument

| Display in reading order | Independent obligation and assessment of the submission |
|---|---|
| 1. Occurrence and sum | Use a finite history and count each represented ID once. The pointwise occurrence and contribution identities are useful. The fold in `proofs/receipts.py` leaves the construction and uniqueness of the support to the reader. |
| 2. Memory and continuation | The two `resume` premises in `indistinguishable-continuations` make a valid congruence argument if correctness for a whole suffix is the contract. They cannot establish that contract from a one-message updater. Show propagation by induction on the suffix, including the empty one. The rank arithmetic omits the link from subsets to reachable memories. Every subset must be attainable, unequal sizes separated now, and equal sizes distinguished by retrying one ID from their symmetric difference. A zero price or a rule forbidding retries can defeat this bound. |
| 3–5. Update, validity and preservation | Check both output fields for a new ID and a retry. The three-ID `invariant-step` allows arbitrary counts, with exactly three coordinates. The `others` scalar in `arbitrary-support` stands for an unchanged rest of the sum. A general proof must justify this decomposition and join it to the occurrence set, arbitrary runs, splits and intact restoration. A step valid from valid states licenses no damaged restore. |
| 6. Cut and order | A fixed visible log and componentwise order give inclusion. At a missing offset distinct cuts may select the same records. The supplied `separating-offset` distinguishes abstract positions only. My initial concern about whether P1 has a third record is resolved for the supplied `test/laws.mjs` fixture, which places R89 there. The draft's `showGap` uses only the first two records of P1. |
| 7. Ready | The proposed one-step argument is useful for validation credit under strong contracts. Its application to the actual prefix at the advertised frontier remains open in the submission. See below. |
| 8. Histories and cuts | Finite sums are appropriate. Before reading the supplied tests, I enumerated base-three words independently, taking digits least significant first, and computed prefix and suffix masks at every cut. For a saved mask I added the number of suffix bits missing from that mask to the prefix bit count. The 1,093 histories and 7,108 cuts per policy gave invalid counts 0, 4,386, 6,015 and final error counts 0, 2,208, 4,329 in all, last, none order. The supplied independent test uses a related strategy. Neither enumeration establishes an unbounded theorem. |
| 9. Overcount | Prove by induction that suffix processing charges exactly those distinct IDs absent at restart. The supplied local identities require a further link to the executed fold. With prefix A, saved balance 12, saved set containing B alone and suffix B, the final error is negative twelve. The subset premise matters. |
| 10. Work | The given base and successor arithmetic is appropriate for a scan *after* each arrival and one abstract membership query per update. It needs the recurrence and induction principle to conclude for arbitrary length. A JavaScript set insertion may itself do work. No cost in seconds follows. |
| 11. Queue | `completed` is defined as the lesser of cumulative capacity and supply. Under this explicit constant-flow service law, the exact-real interval and first-hit obligations address my initial concern about substituting a candidate time without excluding an earlier hit. I initially asked for strictly positive initial lag. Zero initial lag also works for the displayed division with positive margin, with first hit at time zero. Positive initial lag matters for the no-catch claim at nonpositive margin. |

## What the recovery proof actually tests

In the ZIP's `article/proofs/progress.py`, validation requires `V saved b D` directly. Evidence implies saved and observed prefixes coincide. Continuity implies observed and previous live prefixes coincide. These are sound *assumptions* for an ideal independent check. Treating the resulting acceptance lemma as proof of the check itself would be circular. There is real work left for the controller, including invalidation, blocking gaps and checking both coordinates before admission. The separate `admit-at-target` case helps test for a policy that never admits anyone. A satisfiable general context alone would leave that possibility open.

Three distinctions change the scope of the result.

1. **What the cut covers.** `liveNext` is built from the same delivered record as `savedNext`. There is no independent map from the source at a partition and offset to the required ID, nor a projection of that source at the next cut. The reference extension equations are premises. Consuming a trusted next record needs a source contract. Advancing its own coordinate needs a proof. A numeric offset check in the one-partition SQLite demonstration also relies on the caller supplying the right ID.
2. **What the target identifies.** Capture target 2 for A,B with checkpoint 1 covering A. Replace B by C under the same labels, then replay C. Checking the prefix through 1 succeeds. A,C now reaches 2 while omitting B. This defeats the reading that the startup target binds the original records. A position-only interpretation survives. To promise the original work, require an incarnation that changes on any such replacement, or evidence binding the target prefix itself. Reacquire the target when that basis changes. The supplied `newTarget` updates numeric positions and inhibits service for a step. It has no successor terms for the target source and rule. The default arguments in the single-stream test's `ready` also take these labels from the current source unless supplied explicitly.
3. **What a successful observation implies.** The inductive latch invariant supplies rule compatibility alongside `readyClaim`. It does not imply progress. An unending series of available next records can take the `advance` branch ahead of `reached` forever. The diagram abstracts interruption, rebuilding and the service schedule. The single-stream predicate in `test/laws.mjs` checks snapshots, without executing the two-stream controller through these transitions.

These are the distinctions raised by the repository's [architecture guidance, sections 3 and 7](../../.agents/skills/architecture/incrementality.md). In particular a prefix already validated and a target still ahead of it have different exposure to replacement.

## New mutation probe

I separately ran the following finite experiment. Two streams each have two records, with two possible IDs represented by bits 1 and 2. Start both frontiers at either 0 or 1. Read the next record of either partition. Compare a true cut reconstruction to two faults independently, advancing the other coordinate or substituting the other ID. Both faults satisfy componentwise nondecrease and a total increase of one, the numeric checks in `replay-preserves-state`. Out of 128 transitions the wrong coordinate changed the required set in 56 cases and the substituted ID changed it in 112. All intact transitions agreed. This probes the missing connection to the cut, independently of any solver run.

```js
let trials = 0, wrongAxis = 0, wrongId = 0
for (let word = 0; word < 16; word++) {
  const logs = [0, 1].map(p => [0, 1].map(o => 1 << ((word >> (2*p + o)) & 1)))
  const cut = f => logs.flatMap((xs, p) => xs.slice(0, f[p])).reduce((m, x) => m | x, 0)
  for (const a of [0, 1]) for (const b of [0, 1]) for (const p of [0, 1]) {
    const f = [a, b], x = logs[p][f[p]], seen = cut(f) | x
    const right = f.map((v, i) => v + (i === p))
    const swapped = f.map((v, i) => v + (i !== p))
    if (cut(right) !== seen || !swapped.every((v, i) => v >= f[i]) ||
        swapped[0] + swapped[1] !== a + b + 1) throw Error("Probe failed")
    if (cut(swapped) !== seen) wrongAxis++
    if ((cut(f) | (3 ^ x)) !== cut(right)) wrongId++
    trials++
  }
}
console.log({trials, wrongAxis, wrongId})
```

For example, start at zero on both streams. P0 starts with B and P1 with A. Read B and advance P1. The published balance is twelve, exactly right for the claimed cut. The retained ID is wrong. The next A distinguishes the two.

The draft browser code has a related blind spot. Its `valid` loops over known IDs only, so adding a foreign key to an otherwise correct set escapes detection. `full` silently skips unknown input IDs. The summary announces agreement at restart independently of the measured counter. Enforce the alphabet, reject extra members and derive the text from measured results. A hash tying prose or an outlined equation to a reviewed file can detect a later edit. It cannot establish the initial correspondence to a theorem.
