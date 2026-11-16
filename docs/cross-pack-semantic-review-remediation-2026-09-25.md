# Cross-pack review remediation: two defects fixed, the method narrowed, no promotion

Date: 2026-09-25. Subject: the findings of `docs/cross-pack-semantic-review-adversarial-2026-09-25.md` (below, "the adversarial record") that the owner accepted for repair. That record is the later evidence where it and `docs/cross-pack-semantic-review-2026-09-25.md` disagree. Neither review is rewritten. This record says what changed, how it was checked, and what was deliberately not built.

**AI-generated, human-directed.** Produced by the session that wrote the adversarial record, under the owner's instruction of 2026-09-25. The owner decided the narrowing rule for the divergence reading; this session chose its mechanical reading of "evidence of what runs" from the existing licence table and says so in section 3. The repair was made and checked by the session that proposed it, which is the builder's attestation and not an independent review.

## 1. Starting findings

| adversarial finding | severity | what it said | done here |
| --- | --- | --- | --- |
| F-13 | P2, executed | the model and the page name as settler whichever acceptance comes first in the input | repaired (section 2) |
| F-2 | P1, executed | every settled, contradicted proposition is presented as "Settled rule, implementation diverges", including one person's account of a past act accepted over a log, and a classification a second person disputes | repaired under the owner's narrowing (section 3) |
| F-20 | P3 | a settled divergence still raises a CONTRADICTION thread in the change analysis | classified and left (section 4) |
| section 6 and 2.4 | documentation | the `Acceptance`, `Conflict` and `resolveConcern` headers, the two constructions of rule against practice, the narrowed record rules | applied (section 5) |

Everything else in the adversarial record stays as it was: F-1 and F-11 to F-12 and F-14 (Evidence.of, pending a blind witness), F-3 to F-10 and F-15 to F-16 (the proposed DEPARTURE and MAY_SETTLE shapes, not built), F-17 to F-19 and F-21.

## 2. Fix 1: acceptances no longer depend on input order

**Counterexample before the fix** (probe run against the unchanged code; the proposition "the arrangement supports a critical function", supported by a register and contradicted by a usage log, accepted by `bank/Person/cro` and by `bank/Person/engineer`):

```text
CRO then engineer:  acceptedBy=bank/Person/cro
  page: ... is settled by bank/Person/cro on 2026-03-01T09:00:00.000Z. Classified in the function register. ...
engineer then CRO:  acceptedBy=bank/Person/engineer
  page: ... is settled by bank/Person/engineer on 2026-03-02T09:00:00.000Z. I read it the same way. ...
```

**The repair.** `standing()` read `model.acceptances.find(...)`, and the page's settled line did the same. Now:

- `acceptancesOf(model, proposition)` in `src/reconnaissance/model.ts` returns every acceptance of the proposition in canonical order: by the source's reference `system/type/id`, then by capture time, then by note. These are existing identities; acceptances have no id of their own. Two acceptances by one source are two historical facts and both are returned.
- `Standing.acceptedBy` changes from one `SubjectRef` to a list of every distinct acceptor in that order, and is still absent when nobody has accepted. Its header says it records who accepted, not who had standing, and that the first entry is not the authority.
- The page's settled line names every acceptance: `settled by A on D1. note And by B on D2. note`. With one acceptance the line is byte-identical to before.
- `accepted` and `settled` keep their meaning: any acceptance settles, and accepts where nothing contradicts.

**Consumers checked before the type changed.** Nothing in `src/` or `tools/` read `acceptedBy`; two tests did, and were updated to the list form. The frozen normative module does not read it: it collects acceptances itself, sorted by source (`src/normative/normative.ts:927`, `:720-724`), and digests each standing with `acceptedBy` forced to undefined (`:1318-1320`), which the canonical serialiser omits (`src/reconnaissance/digest.ts:107-122`). Section 7 confirms this by execution.

**One thing left order-sensitive on purpose.** The page's provenance line names the model digest, which hashes every list of the input in its written order, bearings as much as acceptances (`modelDigest`). It identifies the input as written and presents no settler. A test pins that it is the only line that differs between two acceptance orders.

## 3. Fix 2: a settled contradiction is a rule divergence only where the model can say both halves

**Counterexamples before the fix** (probes against the unchanged code):

```text
the shift lead accepts the operator's account; the controller log contradicts it
  page: - Settled rule, implementation diverges: F-30 "On line 3 in shift 2 the part was measured after operation 30." is settled by plant/Person/shift-lead ... Diverging evidence: E-LOG. Supporting: E-OPERATOR.
the DPO settles a classification; counsel's email contradicts it
  page: - Settled rule, implementation diverges: P-PDB "Occurrence 0814 is a personal data breach." is settled by bank/Person/dpo ... Diverging evidence: E-COUNSEL. Supporting: nothing.
a RULE proposition settled; only a person's email contradicts it
  page: - Settled rule, implementation diverges: P-ANY ... Diverging evidence: E-EMAIL. ...
```

The legitimate case read the same way before and after: a settled proposition about the role-assignment rule, contradicted by a UI component (IMPLEMENTATION) or by a trace (OBSERVATION).

**The owner's narrowing.** A proposition is presented as a settled rule the implementation diverges from only when both hold:

1. it is about a concept of kind RULE or OBLIGATION, which is what makes it prescriptive, not its acceptance; and
2. at least one contradicting artefact is evidence of what runs or was built.

**How condition 2 is read mechanically, from existing semantics.** The model's licence table already says what each kind of artefact licenses (`LICENSES`, and the model header): a test or an observed behaviour *demonstrates* executable behaviour, a built artefact *implements* (shows what was built), and a search by text or by references over what is built is "a reading of what is built and licenses like one". Documentation *asserts* intended meaning, a person's word *claims*, and a name or a search by name *suggests*. Condition 2 is therefore: some contradicting artefact's licence is `demonstrates`, `implements` or `searched`. No new classification of evidence was introduced. `licenceOf` reads the licence by the rule `standing()` applies to a supporting bearing, and a test checks that the two agree for every kind, a search by name and an unreached declaration. `standing()` itself was not changed.

Two judgements sit inside that reading, and both are the owner's to reverse:

- **Built artefacts count.** Excluding them would have removed the reading from the one legitimate witness the repository holds: a product owner's settled rule contradicted by a UI component (`tests/reconnaissance/reconstruction-2026-09-15.test.ts`, section 5). The reading's own words say "implementation diverges".
- **A search by text or by references counts.** The model header says it licenses like a reading of what is built.

**The repair.** `isSettledRuleDivergence(model, proposition)` in `src/reconnaissance/model.ts` reads the three conditions: settled, prescriptive by concept, contradicted by what runs or was built. It changes no standing. It is read by three places:

| place | where the reading holds | otherwise |
| --- | --- | --- |
| the page's Known discrepancies | "Settled rule, implementation diverges: ... Diverging evidence: ..." | "Settled proposition, contradicted: ... Contradicting evidence: ..." |
| the page's rule block | "... Implementation diverges: E-X; see Known discrepancies." | "... Contradicted by E-X; see Known discrepancies." |
| the draft check's DIFFERENCE_OMITTED message | "is settled with diverging evidence" | "is settled and contradicted" |

The neutral wording uses no departure, deviation, divergence, defect, concession or nonconformance vocabulary. What the draft check demands did not change: every settled or contradicted MEANING proposition is still demanded under "Current implementation differences", as before.

**After the fix** (the same probes):

```text
the shift lead's acceptance:   - Settled proposition, contradicted: F-30 ... Contradicting evidence: E-LOG. Supporting: E-OPERATOR.
the DPO's classification:      - Settled proposition, contradicted: P-PDB ... Contradicting evidence: E-COUNSEL. Supporting: nothing.
the rule and an email:         - Settled proposition, contradicted: P-ANY ... Contradicting evidence: E-EMAIL. ...
the rule and a UI component:   - Settled rule, implementation diverges: P-ANY ... Diverging evidence: E-UI. ...
the rule and a trace:          - Settled rule, implementation diverges: P-ANY ... Diverging evidence: E-TRACE. ...
```

Every standing is unchanged: CONTRADICTED, not accepted, settled, in each case.

**The one existing fixture that changed meaning.** The reconstruction test's settled rule, "an administrator may add a user of any role", was about an action and an authority and named no RULE concept. Under the owner's narrowing it now reads neutrally. That form is kept as `untaggedSettledPartnerModel`, with a new assertion that it reads "Settled proposition, contradicted". The settled fixture now names a "Role assignment rule" concept of kind RULE and still reads as a divergence, with the original assertions unchanged. The reconnaissance method now tells a modeller to name the rule's concept when recording a decision about a rule. A model built before this change reads neutrally until it does. That is the conservative cost of the owner's rule: the proposition is still listed under Known discrepancies and still demanded under the differences heading, and only the divergence label is withheld.

## 4. The change analysis: classified and left

A settled, contradicted statement in reach still raises a CONTRADICTION thread: "... is supported by X and contradicted by Y. No conflict record refines it. Is the rule wrong, too broad, or is the contradicting artefact a defect or a privileged exception?" (`src/reconnaissance/change.ts:336-346`). The thread reads the standing summary, which is CONTRADICTED, and every clause of it stays true after the presentation repair. For a settled proposition the question is redundant, because somebody has answered part of it. The thread's word "rule" for any contradicted statement predates this repair, and is posed as a question. **P3, left**, with no repair: deciding what a change analysis should ask of a settled proposition needs a reading of settlement the change analysis does not have, and DEPARTURE is not built to supply one.

## 5. Documentation and method

- **`Acceptance`** (`src/reconnaissance/model.ts`): records who accepted a proposition and does not establish whether that party had standing to settle it; points at Q58, open; every acceptance is read in canonical order.
- **`Conflict`** (`src/reconnaissance/model.ts`): propositions that cannot both hold as stated; a rule and a practice can both hold, so rule against practice is not automatically a conflict. It names the two existing constructions: A, the descriptive shorthand, which the divergence reading sees; and B, the explicit prescriptive form, which is honest before the rule is settled and is not listed as a difference. No relation is added.
- **`CONFIDENCES`** (`src/reconnaissance/model.ts`): a partition and a chosen cut, set by the reconnaissance pack's own stance, with the cuts stated. It is the one chosen cut in `src/` the adversarial record named. The catalog's and the packs' cuts it also named were not edited, because both are outside this task.
- **`resolveConcern`** (`src/library/concern.ts`): its first sentence is now marked unenforced, since the function records no evidence, resolver or reason; the semantics are unchanged.
- **The reconnaissance method** (`.agents/skills/reconnaissance/method.md`): "Settled is not the same as accepted" now states the narrowed reading and asks for the rule's concept, and says an acceptance is not standing. "Contradictions are data" now says a rule against a practice is not a conflict, and gives the two constructions.
- **The repository method** (`.agents/skills/repository-method/method.md`, section 13): six rules for records others act on, each narrowed as the adversarial record's section 6 proposed:
  1. sufficiency for a reader with no previous connection, for decisions, reviews, closures and freezes, with inputs by reference and what was not read only where it bears materially;
  2. the handling of contradicting evidence, only where it bears materially against a conclusion;
  3. a departure from method, with the rule, the reason, the decider and the date, and the aim only where the rule states one and an alternative is claimed;
  4. citing what demonstrates a fact instead of restating it;
  5. scales, with partition or overlap where it matters, no setter for a definition, and a setter and an instrument for a cut;
  6. a closing moment for frozen modules, released tags and closed records only.

  The table where the method's markers meet the working model now gives the narrowed divergence reading.

`Resolution.provenance` was not added.

## 6. Tests and mutations

**Tests.** A new file, `tests/reconnaissance/remediation-2026-09-25.test.ts`, holds eighteen tests:

- **Acceptance order:** A then B against B then A; one acceptance; three acceptances in all six orders; a repeated acceptance by one source on two dates; two identical acceptances; no acceptance; `accepted` and `settled` unchanged; the digest line as the only order-sensitive line.
- **Divergence reading:**
  - the shift lead's accepted account and the DPO's disputed classification read neutrally;
  - a settled RULE contradicted by each of IMPLEMENTATION, SCHEMA, CONTRACT, TEST, OBSERVATION and a text search reads as a divergence;
  - an OBLIGATION reads as a RULE does, and so does a relationship whose end is a RULE;
  - a settled RULE contradicted only by DOCUMENTATION, TESTIMONY, NAMING or a search by name reads neutrally;
  - a mixed contradiction reads as a divergence;
  - no divergence is inferred from acceptance on an ENTITY or ACTION proposition;
  - an unsettled or uncontradicted proposition reads as no divergence;
  - `licenceOf` agrees with `standing()` for every kind.

In existing tests, two assertions moved to the list form of `acceptedBy`. The reconstruction test's settled fixture names its RULE concept, and gained the neutral assertion for the untagged form (section 3).

**Mutations** (`mutations/reconnaissance.json`). Two existing mutations were retargeted to the new code with their intent unchanged:

- R31: `settled` computed as `accepted`.
- R39: the rule block hides a settled contradiction.

Nine were added:

| id | what it breaks |
| --- | --- |
| R69 | first acceptance in input order wins, and the others are dropped |
| R70 | acceptances by different sources keep their input order |
| R71 | the settled line names only the first acceptance |
| R72 | the divergence reading ignores what the proposition is about |
| R73 | the divergence reading ignores what contradicts it |
| R74 | a person's word and a document count as what runs |
| R75 | Known discrepancies calls every settled contradiction a divergence |
| R76 | the rule block does the same |
| R77 | the draft check's message does the same |

**Result.** 77 mutations, 77 dead, no survivors, no no-ops. They ran in two parts because of the incident below: R1 to R43 in the first run, and R44 to R77 after it. The source was unchanged between the two parts.

### The incident: the disk was full, and two files were truncated

This is recorded as a departure from an ordinary run. Drive C: had about 700 MB free during the work, and at 100% use it fluctuated around that level. A file write that truncates first and then runs out of space leaves an empty file. It happened twice.

1. **`mutations/reconnaissance.json`.** The first attempt to write the new manifest left it empty. Its error output was cut off at the time, and the cause was only established by the second incident. It was restored from the pinned copy at `../semantic-core/mutations/reconnaissance.json`, dated 2026-09-18, after three checks:
   - that tree's `src/reconnaissance` and `tests/reconnaissance` differ from this repository only in the hunks made today, each read in a diff;
   - its 68 entries have the id order this session had printed from the original manifest earlier the same day;
   - its R1, R2, R31 and R39 are byte-identical to what this session had printed.

   The change was then applied to a scratch copy, verified, and moved into place. Every entry's pattern resolves in the current source. Byte-identity with the lost file cannot be proven, so the owner should compare it with the last copy they hold.
2. **`src/reconnaissance/draft.ts`.** The mutation harness crashed with `ENOSPC` while restoring the file after R44 (`tools/mutate.mjs:52`, the `finally` restore), which left `draft.ts` empty. Before today it was identical to the 09-18 copy, as the diff above shows. It was rebuilt from that copy plus today's three edits, written to a temporary file, read back, and moved into place. Its diff against the 09-18 copy is exactly those three hunks.

   Every mutation pattern was then confirmed to resolve and no replacement to remain in place. The reconnaissance sources were backed up before the remaining 34 mutations ran, and matched the backup afterwards.

`tools/mutate.mjs` writes in place and restores in a `finally` that can itself fail. Making that write atomic would be a change to machinery beyond this task, so it was not made. It is left as a finding for the owner.

## 7. Validation

| check | result |
| --- | --- |
| typecheck | clean |
| tests | 49 files, 648 tests, all pass (18 of them new) |
| reconnaissance mutations | 77 of 77 dead |
| `npm run check` | exit 0: typecheck, tests, corpus, catalog, and the worked reconnaissance, scenario and inquiry examples all current, with no regeneration needed |
| `src/normative` and `packs/` | byte-identical: SHA-256 of all 29 files taken before the first edit and after the last |
| frozen normative behaviour | every pack case run through the frozen module twice. First against this repository. Then against a scratch tree identical but for `src/reconnaissance`, which there is the pre-change copy (the one containing `acceptance !== undefined`). All 44 cases give byte-identical canonical output: 41 evaluations, all 41 input digests, and 10 refusals. No evaluation carries `acceptedBy` |
| acceptance order | deterministic under every permutation tested (section 6). The only line of the page that moves with input order is the model digest (section 2) |

The probes of sections 2 and 3 were run before the fix, and again after it, against the same worlds.

The other mutation suites (kernel, inquiry, scenario, normative, packs) were not rerun. The only change outside `src/reconnaissance` is a comment in `src/library/concern.ts`. The frozen module's readings were compared case by case instead of by mutation. Rerunning four more suites on a full disk would risk another truncated source file, for no evidence those suites could add.

## 8. Not implemented, as instructed

- DEPARTURE, `Conflict.kind`, rule and practice fields.
- MAY_SETTLE, `settledBy` on `Standing`, a change to what `accepted` means, authority periods, purpose strings, delegation or authorisation machinery. The only acceptance change is the deterministic reporting of the acceptances that exist.
- `Evidence.of`, a wider RECORD kind, a change to `LICENSES` or to `standing()`, a second-evidence-record workaround, a change to inquiry scope rules. Q60 waits for the separate blind witness the adversarial record asked for.
- Q59's evaluation-dependent applicability, a sales-law world, a canonical "late" fact.
- Rejection or negative acceptance; valid-time machinery; `Resolution.provenance`.

No new semantic primitive was introduced. The three exported functions (`acceptancesOf`, `licenceOf`, `isSettledRuleDivergence`) are readings composed from existing concepts, kinds and licences, each with its consumers named in its header.

## 9. What stays open

- **Q58**, who may settle what: open, below threshold.
- **Q60**, one artefact with several epistemic uses: open, pending a blind repeat of the machine-log and notebook witness and an attack on the corrected shape.
- **Q59**: open. Its only candidate second witness is CISG Article 39(2) with Article 40.
- **The adversarial record's proposed questions 3 to 5**: what identifies one artefact; whether an inquiry scope should be checked against what it is about; whether a departure is a proposition or a record. Its first question is answered by the owner's narrowing, and its second is repaired here. None was entered in the register, which this task does not edit.
- **Remaining ambiguity of the narrowing:**
  - a rule a modeller records without naming its concept reads neutrally;
  - two judgements inside condition 2 (section 3) are the owner's to reverse;
  - the draft check's heading "Current implementation differences" still collects every contradicted MEANING proposition, genuine contradictions included, as it did before;
  - the page's line "Nobody with standing has settled it" for an unaccepted contradiction still uses the word standing where the model records only acceptance. That wording is P3 and was not changed here.
- **The change analysis's CONTRADICTION thread** on a settled proposition: P3, left (section 4).
