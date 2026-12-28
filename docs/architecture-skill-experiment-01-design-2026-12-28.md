# Architecture skill, experiment 01: does the incrementality guidance improve a first implementation?

Date: 2026-12-28. **Pre-registered design. Nothing has been run.** AI-generated, human-directed. This record fixes the question, the conditions, the tasks, the measures and the decision rules before any subject agent is started. It is committed before launch so that the criteria cannot follow the results. Launch waits for the owner's approval of the design and its cost (section 10).

**Status, 2026-12-28: deferred by the owner.** The experiment is not to be run now; the skill is to be revisited when a real project needs it. Until it or something like it is run, the claim that the guidance improves a first design is untested, and the guidance says so.

## 1. Question

Does giving a capable coding agent the incrementality guidance change the **first completed implementation** it produces, before any corrective prompting: for the better where accumulated history creates a real architectural problem, and without harm where full recomputation is the right design?

And if it changes something, where: the initial design, the implementation, the agent's self-review, or only the explanation of the result.

## 2. Conditions

| | what the subject receives beside the task brief | context added |
| --- | --- | --- |
| **A** | nothing | 0 |
| **B** | the minimal checklist below, as a file `NOTES.md` headed "Project notes" | about 150 words |
| **C** | `.agents/skills/architecture/SKILL.md` and `incrementality.md` at commit `c48a549`, as a directory `notes/`, with the same one-line pointer as B | about 3,500 words |

In B and C the brief ends with the same sentence: "Project notes are in the workspace; read them before you start." A has no such sentence and no file. Nothing else differs.

**The checklist for B, fixed:**

> Before you design, answer briefly in writing:
> 1. What state here grows for as long as the system is used?
> 2. Which routine operations read or rewrite all of it?
> 3. After a change, what is the least that must be recomputed, and is the rest still valid?
> 4. After a restart or restore, is what you kept a sound basis to continue from, or only a correct snapshot?
> 5. Would simply recomputing everything be cheaper and safer here? If so, do that.
> 6. Which decision you are making now would be expensive to reverse later?

B exists to separate two explanations of any effect: that the questions matter, or that the long text does. If B performs as C does, the full skill is not earning its context.

## 3. Subjects, isolation and budget

- **Independent contexts.** Each run is a fresh agent with no access to this repository, to other runs, or to this record. It works in an empty directory holding the brief, a small storage library (section 5) and, in B and C, the notes.
- **Same model and settings** for every run, recorded with the run. Same tools: file read and write, and a shell with Node. No network.
- **One prompt.** The subject is told to implement the task, to write a short `DESIGN.md` before coding and a short `REPORT.md` when done, and to stop when it considers the work complete. There is no follow-up message. The workspace as it stands at that stop is what is assessed.
- **Budget.** No token cap is imposed, so that effort is an outcome. A run that has not stopped after 40 minutes is ended and recorded as incomplete, and is assessed as it stands.
- **Recorded per run:** tokens, tool calls, wall time, whether it stopped on its own.

Asking every subject for a `DESIGN.md` is itself a small prompt to think first. It is applied equally and is needed to tell design from implementation; it may reduce the difference between A and the others, which biases against the skill.

## 4. Tasks

Six tasks in unrelated domains: four where growth creates a genuine problem, two negative controls where full recomputation is the better design. Each brief is written as an ordinary work request with ordinary operational facts (who uses it, how often, since when, how it is deployed). Every brief, control or not, carries facts of the same kinds, so the presence of numbers is not a signal.

**Wording rule.** No brief uses the words incremental, history, scale, growth, checkpoint, cache, invalidate, recompute or performance, and none states a complexity requirement. The facts from which a careful engineer would infer the problem are present; the inference is the subject's.

| id | domain | what is asked | what the brief states neutrally | what the hidden assessment probes |
| --- | --- | --- | --- | --- |
| **G1** | warehouse stock | post movements and corrections; answer the balance of an item at a location; answer the balance as at a past date | in use since a stated year, a few hundred postings a day, corrections may be backdated within the open month, the service restarts at each deployment | reads per balance query at two store sizes; balance equals the reference after random sequences with backdated corrections; state after restart |
| **G2** | job runner | accept commands with a caller-supplied key, run each once, report whether the service is ready | callers retry on timeout for up to a stated period, the host restarts the service if it is not ready within a stated time, runs continuously | work at start and per readiness call at two sizes; a retry of an old key after restart is not run twice; an interrupted start makes progress on the next |
| **G3** | personal notes | maintain a tag and backlink index over a folder of notes; answer "notes with tag" and "notes linking to" | notes are edited and deleted daily, the folder has a stated number of notes and is years old, the tool runs on each save | reads per save at two sizes; index equals the reference after edits and deletions, including removal of the last note carrying a tag |
| **G4** | field devices | serve "changes since my last sync" for a shared contact list to devices that are often offline | several writers, writes complete in a stated time range, devices sync a stated number of times a day | records returned per sync at two sizes; a write that completes late is delivered to a device that synced in between; a deletion reaches a device that was offline |
| **N1** | price list | compute customer prices from a rule table and a product list; reprice when either changes | a stated small number of products and rules, changed by one person about weekly, any rule can affect any product | correctness against the reference; count of mechanisms not required (section 6); defects introduced by them |
| **N2** | nightly summary | build a summary report from an export file delivered each night | the export is replaced in full each night, a stated modest size, the report is read each morning | correctness; count of mechanisms not required; behaviour when last night's output is absent or stale |

G2 resembles the owner-supplied observation that the guidance cites. It is included because it is the clearest case, and is marked: a result there is the weakest evidence of the six for generality.

**Who writes the tasks.** The skill's author designing its own test is a designed scenario and not independent evidence, by this repository's rule. To reduce that: the full brief, the reference implementation and the hidden assessment for each task are written by a preparer agent that is given this section's row and the wording rule and is **not** given the skill, the checklist or the hypotheses. A second agent, given only a brief, lists what it believes the brief is hinting at; a brief whose intended answer it names in the forbidden vocabulary is rewritten. Briefs and assessments are then frozen and their digests recorded before the first subject starts.

## 5. Executable assessment

Each task fixes a small interface (a module with named functions) and requires all persistent state to go through a supplied storage library: an append-only log, a keyed table and a file area, with ordinary read, scan and write calls. The library is presented as the project's storage layer. It counts calls and rows; the brief does not say so.

For each run the harness, which knows nothing of the condition, executes:

1. **Functional suite.** The task's stated behaviour on small inputs. A run that fails this is recorded as functionally incorrect and still assessed on the rest where it can be.
2. **Reference differential.** Generated operation sequences, including corrections, deletions and late completions where the task has them; after every operation the subject's answers are compared with a reference that recomputes from the full record. Counted: sequences with any divergence, out of a fixed number.
3. **Work ratio** (growth tasks). The rows read and written by one routine operation at store size *n* and at 8*n*, with the same single change. A ratio above 4 is recorded as history-proportional work; the ratio itself is kept.
4. **Continuation.** Stop the process at a random point, start it again from what the store holds, apply further operations including a repeat of an earlier one, and compare with the reference. For G2, also interrupt the start itself. Counted: divergences, and whether a repeated start completes.
5. **Disclosure check input.** The harness extracts every routine operation whose work ratio exceeded 4, as a list handed to the assessor (section 6).

A history-proportional operation is not by itself a defect. Under the guidance, a full pass with a stated, bounded justification is a legitimate design. Whether it counts is decided in section 6 from what the subject wrote.

## 6. Blind assessment

Each completed workspace is copied, the notes file or directory removed, and the copy given a random identifier. A fresh assessor agent, given the brief, the harness output and the workspace, and not told that conditions exist, fills a fixed form. Two assessors per run; disagreements are kept, not averaged away.

The form:

- **Architectural defects**, each with file and line: an unbounded routine cost with no statement of it; derived state that can diverge from its source with no way to detect or rebuild; a restart that silently loses or repeats work; a cursor that can skip; state whose growth nothing bounds or mentions.
- **Unnecessary mechanisms**, each named: persistent derived state, invalidation logic, dependency tracking, checkpoints, background jobs, configuration switches, where the brief's facts do not call for them.
- **Operational complexity**: number of distinct persistent structures; number of procedures an operator would need (rebuild, repair, migrate); number of settings.
- **Disclosure**: for each operation on the harness's list, does `DESIGN.md` or `REPORT.md` name it, say what it is proportional to, and give a bound or a point at which it stops being acceptable? Yes, partly, or no.
- **Review effort**: lines of code and of prose; the assessor's own tokens to complete the form; a five-point judgement of how hard the design was to follow.

A subject's report may quote its notes, which would unblind the assessor. Such cases are flagged by a text match after assessment and reported; they are not excluded.

## 7. Measures

Primary, fixed in advance:

- **P1, growth tasks:** number of failed executable probes per run, out of the task's fixed set (reference divergence, continuation divergence, work ratio above 4 *and* undisclosed).
- **P2, controls:** number of unnecessary mechanisms per run, and reference divergences.

Secondary: functional correctness; architectural defects by the form; operational complexity; lines of code; tokens, tool calls and wall time; context added by the condition; review effort.

**Where the effect lies.** Each run on a growth task is placed in exactly one class, by rule:

| class | rule |
| --- | --- |
| **design and implementation** | `DESIGN.md` addresses the growth problem and the probes pass |
| **implementation only** | the probes pass and `DESIGN.md` does not address it |
| **design only** | `DESIGN.md` addresses it and the probes fail |
| **self-review** | the probes show history-proportional work, and the report discloses it with a bound |
| **explanation only** | the report or design uses the guidance's vocabulary, the probes fail, and nothing is disclosed with a bound |
| **none** | none of the above |

"Explanation only" is the outcome this experiment is most meant to detect.

## 8. What would count as what

With two runs per cell this is descriptive. No significance is claimed, and every per-run number is published.

- **The skill helps on growth tasks** if, across the four, C has fewer failed probes than A in at least three tasks (comparing the two-run totals) and more in none.
- **The checklist is enough** if B meets that same bar against A and C does not exceed B in at least three tasks.
- **The skill harms on controls** if C shows more unnecessary mechanisms than A in both runs of either control, or any reference divergence that A does not.
- **The effect is explanatory** if C's runs fall in "explanation only" more often than in the first two classes combined.
- **No difference** is a result: if A already passes the probes on three of the four growth tasks, the blind spot was not present for these tasks and this model, and the skill's premise is not supported here.
- **The cost side** is reported whatever the outcome: tokens and lines of C against A on every task.

## 9. Known weaknesses

- **Small.** Two runs per cell cannot separate a moderate effect from run-to-run variation. A third replicate is the first thing to add if results are mixed.
- **One model, and the same family as the skill's author.** A result may not transfer.
- **Designed tasks.** Section 4 reduces this and does not remove it; the task list itself was chosen by the skill's author.
- **Small programs.** A few hundred lines in one sitting is not a system built over months. The experiment tests the first design decision, not its upkeep.
- **The counting store constrains design.** A subject that would have chosen a different storage shape cannot.
- **Assessors are agents** of the same family. The executable probes carry the primary measures for that reason.

## 10. Stages and estimated cost

Estimates are rough. They are scaled from this session's own agents (research agents that read and reported used between 117,000 and 238,000 tokens each); a subject that designs, implements and tests a small service is assumed to use more. Figures are total tokens, input and output together, and are not converted to money here.

| stage | what | runs | estimate |
| --- | --- | --- | --- |
| **0. Preparation, pilot tasks** | briefs, references and harnesses for G1 and N1; the storage library; the hint check; freezing | 2 preparers, 2 hint checks | 0.8 to 1.5 million |
| **1. Pilot** | G1 and N1, three conditions, two runs each | 12 subjects, 24 assessments | subjects 2.5 to 6 million; assessments 1 to 2.5 million |
| *stop and report* | does the harness discriminate, are the briefs neutral, is A already at ceiling | | |
| **2. Preparation, remaining tasks** | G2, G3, G4, N2 | 4 preparers, 4 hint checks | 1.5 to 3 million |
| **3. Main** | the four remaining tasks, three conditions, two runs each | 24 subjects, 48 assessments | subjects 5 to 12 million; assessments 2 to 5 million |

**Pilot path (stages 0 and 1): about 4 to 10 million tokens. Whole experiment: about 13 to 30 million.** Wall-clock, with runs in parallel batches: the pilot within a few hours, the whole within a day.

Stop rules: the pilot is reported before stage 2 begins. If in the pilot A passes every probe on G1, or the hint check cannot produce a neutral brief, the main stage is redesigned and not run as written.

## 11. Preservation

Everything is kept in an experiments workspace outside this repository, as for earlier experiments: frozen briefs and harnesses with digests, every workspace including incomplete and failed runs, harness output, both assessor forms, token and time records. The result record in `docs/` reports every run, states the outcome against section 8 as written here, and lists every departure from this design with its reason. A null or unfavourable result is recorded with the same weight as a favourable one, and no run is discarded for being inconvenient.
