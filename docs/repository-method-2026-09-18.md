# The repository method: design record

Date: 2026-09-18. Subject: an optional third skill, `.agents/skills/repository-method/`, describing how a documentation-driven repository operates with people and coding agents, and a workflow that lays out a reconnaissance's results as that repository's records. The method was distilled from one repository's working practice, supplied as a domain-neutral extraction; this record says what was kept, what was set apart, what was changed on the way in, and what waits for the first use.

## 1. Verdict

**One skill, guidance only. No machinery, no new record kind in the model, no test.**

The method is about where statements live and what each may be trusted for, which is exactly what the reconnaissance's working model already derives for one kind of statement (a proposition about a system) and never decided for the others (a plan, a decision, an observation, a review finding, a task). The skill supplies the topology for those; the model supplies the standing for the one it covers; and the workflow `from-a-reconstruction.md` is the seam between them. Nothing in it needed a refusal that guidance cannot carry, and the one refusal it leans on (`check-draft` over an authored specification) already exists.

## 2. What was adopted, in this repository's terms

- **The principles**, twelve, each with the failure it was written against. Several are the reconnaissance epistemics in other words (say how you know; labels are not content; nothing is deleted, corrections are visible; status is falsifiable), and `method.md`, "Where the two vocabularies meet", maps each marker of the one onto the standing of the other so that a project keeps them once.
- **The topology and the authority levels**: one kind of statement per place, one level per place, the working agreement as the one document that says where each lives. Two rows were added for the pinned arrangement (`semantic-core.pin.md`, `semantic-core/`, `model/`), and the levels gained the reconstruction's cases: a reconstructed specification is *Proposed* at most, a functional draft is *Descriptive*, an evidence record is *Archival*, a rendered page is *Derived*.
- **The records**: plans and session logs, the work order with status and evidence, the decision register with ruled rows that stay, the open-questions table with struck-through answers, the ungated observations log with its two gates and routing table, the dated review with a shared finding-number space, the ask/answer pair, facts with provenance, the corrections discipline, the wiki manifest, the commit and naming conventions, skills as procedures over documents.
- **The order of adoption**, as `workflows/initialise.md`, with the preconditions the reconnaissance skill already imposes: the destination owns the work; the pin is never written; a system under observation is never written.
- **Principle 7 as the licence for the reconstruction workflow.** The method says a specification reconstructed from finished code cannot tell an intended behaviour from an accidental one. The working model can, because every proposition carries a standing, and `from-a-reconstruction.md` turns that into a voice table: what a settled, a demonstrated, an inferred, a claimed, a suspected and a contradicted sentence each say about themselves. That is the one place the two methods do more together than either does alone, and it is why the workflow exists.

- **One section in `PHILOSOPHY.md`**, "Writing something down confers nothing": the other statements a repository holds are claims like the model is, authority comes from a step and not from writing, a record says how it came to be, and a rule carries the failure it was written against. It is the part of the method that is a stance rather than a convention, and it belonged beside the other stances.

## 3. What was set apart

**The design track** (an area-by-area prototype reviewed and approved by a group on a cadence, semantic versioning of the prototype, a checked-out shared canvas, a status board) is a way of working that not every project has, and the method's own rule about required artefacts says a process nobody follows decays into one people work around. It is `modules/design-track.md`, loaded only when the project works that way, with the pattern for any future module stated at its top: one document that confers normativity, one lifecycle, one board, the failures beside the rules.

## 4. What was changed on the way in

- **Everything that identified the source.** The tool names (the wiki product, the agent tool whose shim file the source named), the counts that fingerprinted one repository's history (how many occurrences proved what, how many commit subjects appeared twice, how many tasks were found defective), and the particulars of its process (a cadence, a status vocabulary, an id prefix for design tasks) were replaced by the lesson each carried or made an example. The skill's portability rule is the reconnaissance skill's: it carries a method, not a history.
- **The commit attribution rule.** The source forbade assistant attribution trailers outright. Whether a project carries them is the project's convention; the skill says the convention decides and that a message ends with its last line of real content.
- **Principle 11, "mark, never block", gained a clause** separating a working surface (records people edit in intermediate states) from a source guarded by machinery (a model the factory refuses to build wrongly). Without it the principle reads as an argument against every refusal in `src/reconnaissance`, which it is not.
- **The observations routing table gained a row** for a request, which goes to a change analysis and never becomes a rule, because the reconnaissance skill already draws that line and a project with both would otherwise have two answers.

## 5. What the reconstruction workflow refuses

Listed in the workflow and worth repeating here because they are the method's own third and fifth principles applied to its adoption: no reconstructed document is stamped normative or approved; no decision row without an acceptance, a resolution or a documented decision; no open question closed by inference; no task done because the behaviour exists; no plan, log, meeting, changelog entry or version number for anything before today; no estimate copied without its arithmetic; no evidence record, finding or rendered page amended; nothing written into the pin or into a system under observation. Where the person directing the work overrides one, the deviation is dated in the working agreement.

## 6. Deliberately not built

- **A generator of records from the model.** The decision register could be derived from the acceptances and conflicts mechanically, and probably should be once a second project wants it; today it is authored from them by the workflow's table, because one project has not yet shown which fields a row needs beyond what the model holds, and a renderer built now would be a guess about a second witness.
- **A machine-readable provenance block on reconstructed records**, which would let `check-artefacts` list stale specifications beside stale pages. The block is prose today; the first upgrade under a laid-out repository will say whether the prose was ever read.
- **A check of the authority stamp**: nothing refuses `Approved` in a header with no approval recorded. It is a claim in prose about a process step, and the method's answer to such claims is a review, not a parser.
- **A leak test over the skill's text.** The portability rule is guidance, checked by reading before release; a denylist of tool and product names would be wrong in both directions, since the adoption document names agent tools legitimately.

## 7. What the first use found, the same day

The skill was pinned into a workspace holding a complete reconstruction (several hundred concepts and propositions, several hundred evidence records over five layers, five areas published in two projections) and met a request the method has no place for: put guidance beside the code, in the observed repository, saying per directory what is decided, unresolved and in conflict, without moving the model. Two things blocked it, and both are recorded as open questions rather than answered:

- **The method is binary** (Q44). A repository owns the work or receives nothing. What the person directing the work decided to let cross was questions and pointers only, as a dated decision with an author; the model stayed the source and the crossed text says it decides nothing. It is recorded in `docs/adoption.md` as a case and deliberately not as a mode, with accretion named as the failure to watch. The workspace asked that no mode be built on its one witness, and none was.
- **Anchoring by layer makes the guidance underivable** (Q45). The anchor's first segment is the layer, so the matrix can be built and the anchor survives a move; the price is that the model cannot say which directory anything lives in. Hand-written per-directory guidance is then the second source of truth the method exists to refuse. The workspace is trying an authored area-to-directories mapping first, because it answers the prior question of whether readers want directory granularity at all. Upstream added one sentence to the recording guidance: where location may be wanted, write the path into the excerpt at capture time.

Two things came back as evidence rather than as requests. The before-and-after of the reachability guard's narrowing, now under Q41: the narrowing removed nine dependency refusals and found one genuine enforcement claim the name trigger had passed over. And an error rate for the review stage itself: on re-tracing a careful adversarial pass before applying it, three of fourteen findings did not survive. That became a step in the documentation workflow, "Re-trace the findings before applying them". A defect also came back and was fixed (Q46): a findings file omitting an optional list crashed the factory instead of being refused with a sentence.

## 8. What the first use should watch

Whether `check-draft` fits a specification that is longer than a functional draft and split across areas (the check is per page file, and a specification may span several); whether the voice table produces sentences owners will correct rather than argue with; whether the decision register wants more than an acceptance carries (the options rejected, what the ruling does not do), which would be a finding about `Acceptance` and not about the method; and whether anyone reads a reconstructed record's provenance block, which decides the second item in section 6.
