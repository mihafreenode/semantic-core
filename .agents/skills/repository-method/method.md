# The repository method

How a documentation-driven repository operates: which documents exist, what authority each has, how decisions, questions, observations, plans, reviews and corrections are recorded, and the conventions that keep the whole thing trustworthy over months of work by several people and several coding agents. Distilled from one repository's practice and stripped of everything that was that repository's; what remains is the system. Each rule keeps the failure it was written to prevent, because a rule without its reason gets worked around.

## 1. The idea in one paragraph

The repository is the single source of truth. Every fact, decision, question, plan and review is a text file in it, with a clear owner, a clear authority level and a clear place it belongs. Nothing is silently overwritten: corrections are struck through and dated, rejections are marked with a reason, and answered questions stay in their table with the answer. Status is a falsifiable claim backed by named evidence, never a narrative. Derived documents (summaries, wiki mirrors, dashboards, tracker items) are regenerated from their sources and never edited first. And every rule states the failure it prevents, so a later reader can tell whether it still applies.

## 2. Principles

Every convention below is a consequence of one of these.

1. **One source of truth per fact, and everything else is derived.** A summary page, a wiki mirror, a dashboard, a tracker ticket: each is downstream of exactly one repository file, and when they disagree the file wins and the copy is regenerated. Never change status in the derived copy first.
2. **Authority is explicit, and most documents have none.** A document says at the top whether it is normative, proposed, descriptive or archival. A proposal that reads like a requirement will be built as one. What confers normativity is a process step (an approval, a ruling), never the fact of having been written.
3. **Nothing is deleted; corrections are visible.** A wrong sentence is struck through with the date and the correction beside it, because decisions were taken on the strength of the original and a reader needs to see that. A rejected item is marked `dismissed — <reason>`, never removed, or it is re-noticed and re-argued every cycle.
4. **Status is a claim about the world, so it must be falsifiable.** `Done` names the tests, types or files that make it checkable. A `Done` with no evidence is treated as `Not started`. `Partially done` says what remains, in one clause.
5. **Say how you know.** Every rule, count or fact states how it was established: read from source, confirmed by the owner, measured over a dataset, or inferred. An unverified claim carries `[unverified]`, removed only by checking. A count derived from a symptom measures the symptom.
6. **Labels are not content.** A file extension, a version stamp, a status field or a heading is a claim about the bytes, not the bytes. Read the payload before trusting the label. An occurrence proves a thing existed, never that it still does; only the owner of a format can say what is obsolete.
7. **Write the reference before the thing, not after.** Rules, edge cases and permissions are decisions made while building. A specification reconstructed afterwards from finished code cannot tell an intended behaviour from an accidental one and describes both in the same voice. (A reconstruction over a working model with standings is the exception that proves the rule: it can tell them apart, because the standing says which voice each sentence speaks in. `workflows/from-a-reconstruction.md` rests on that.)
8. **A process that mandates an artefact nobody writes decays into one people work around.** Keep required artefacts minimal and cheap. Prefer a table row to a document, a two-line entry to a polished one. An unwritten observation is worth nothing; a scruffy one is worth something.
9. **A record maintained by hand decays silently; the commit log is the evidence.** Any hand-maintained line (who holds a shared resource, what the current version is) is a courtesy. Skills and scripts derive state at run time rather than remembering it.
10. **Every exclusion names its reason.** A filter, a scope boundary, a disabled command or an out-of-scope section says why, and the weakest evidence for an exclusion is labelled as such rather than hidden. A filter whose reasoning is invisible is one users stop trusting.
11. **Mark, never block.** Validation, advisory rules and requiredness are shown, not enforced, in the records people work in. People work in messy intermediate states. (Machinery that refuses an invalid model is a different thing: it guards a source, not a working surface.)
12. **Small scope, stated plan, stated validation.** Agents and people alike say what they will change before changing it, change only that, run the smallest relevant check, and report what was validated and what was not.

## 3. Document topology

The repository is organised by kind of statement, not by team or by feature. Each folder holds one kind, with one authority level, and each folder's README says what belongs there and what does not.

```text
AGENTS.md                      the working agreement for agents and people; process, never content
<tool shim>                    a thin tool-specific file, if the agent tool needs one, that says "read AGENTS.md first"
semantic-core.pin.md           when semantic-core is pinned: which release is below and how it got there
semantic-core/                 the pinned release; read and run, never written

model/                         the project's semantic model, when it keeps one; evidence beside it
docs/
  product-spec.md              what the product does: top-level synthesis, normative for behaviour once approved
  architecture.md              how it is built: top-level synthesis, normative for structure once approved
  roadmap.md                   release scope and evolution
  research/                    ARCHIVE. Investigations as they were carried out. Never amended.
    README.md                    area documents (current guidance) apart from preserved archives (verbatim)
    <area>.md                    the guidance, every normative claim linked to its archive source
    <investigation>/             the verbatim archive of one investigation
  engineering/                 normative rules for code: standards, definition of done, checks, layout
    domain-rules.md              facts about the domain that constrain every layer; each says how it was established
  epics/                       business-level narrative per epic: purpose, capabilities, features F<n>, stories S<n>.<m>
  planning/                    turns the above into sequencing
    epic-catalog.md              AUTHORITATIVE for epic names, dependencies, status
    status-definitions.md        the allowed status vocabulary, one section per value
    open-decisions.md            the decision register: blockers with owner, target and rulings
    release-waves.md             sequencing; a wave is a dependency order, not a release tier
    tasks/                       the work-order backlog, one file per epic; the source for the tracker
      README.md                    task format, status rules, id space, labels
      <epic>.md                    work orders T-<epic>-<n>; AUTHORITATIVE for task status
      backlog-summary.md           DERIVED overview; regenerated, never edited first
  design/                      the user-experience track (modules/design-track.md), when there is one
  reviews/YYYYMMDD-review.md   dated reviews of a range against the normative documents; findings F<n>
  wiki/README.md               the page manifest: which published page mirrors which file

plans/                         operational traces; created freely, archived when done
  YYYYMMDD-<slug>.md             a plan for one piece of work
  YYYYMMDD-<slug>/plan.md        a multi-document plan, with tasks.md, notes.md, research.md beside it
  YYYYMMDD-<initials>-session-log.md   one person's record of one day's small tasks
  ask-<topic>.md, answer-<topic>.md    correspondence with an external party, kept as a pair
  archive/                       completed, abandoned or superseded plans

src/AGENTS.md                  solution state and operational knowledge; links to docs/engineering for the rules
src/<layer>/AGENTS.md          per layer: only the rules of that layer that have already been broken
paths.local.md                 ignored by version control; resolves role names to machine-local paths
```

The names are examples. What is not an example: one kind of statement per place, one authority level per place, and the project's working agreement as the one document that says where each kind lives.

### 3.1 Authority levels, and where each lives

| level | meaning | examples |
| --- | --- | --- |
| **Normative** | an implementer must obey it | product spec, architecture, engineering rules, domain rules, an approved area spec, a ruled decision |
| **Authoritative for a fact** | the one place a fact is changed | the epic catalog for epic status, the per-epic task file for task status, a status board for an area's state |
| **Proposed** | written, not yet approved; an implementer who finds it has found a proposal | any spec not stamped `Approved`, positions in a brief, a reconstructed specification |
| **Descriptive** | records what currently is | a prototype spec, `src/AGENTS.md` current state, a reconstruction's functional draft |
| **Operational** | working traces, created freely | plans, session logs, design prompts |
| **Ungated** | anyone writes, nothing is required, nothing is normative | the observations log |
| **Archival** | never amended; corrections go in a living document that links back | research archives, review reports (except through their own revision table), evidence records |
| **Derived** | regenerated from a source, never edited first | backlog summary, wiki mirror, meeting reading-papers, every page rendered from a model |

### 3.2 The relationship rules between folders

- **Research area documents govern the technical rules; engineering restates and links.** Where a rule is restated it links to its source, and if they disagree the source wins.
- **`docs/engineering/` holds normative rules; `src/AGENTS.md` holds state and what has gone wrong.** When a rule discovered beside the code deserves to be general, promote it into engineering and leave a link. Never grow a second rule set.
- **Per-layer `AGENTS.md` files hold only rules already broken**, each naming the automated test that fails when it is broken again. A test checks that every layer folder has one and that it links to the normative source.
- **Planning documents do not duplicate each other.** The catalog is authoritative for status, the waves for sequencing, the register for blockers; diagrams match the prose.

## 4. The working agreement (`AGENTS.md`)

One file at the root, read first by every agent and every new contributor. It is about process, never about product content. A tool-specific file, where a tool needs one, is a thin shim that says "read `AGENTS.md` first" and loads whatever context every session should start with. Where semantic-core is pinned, the same file routes into the pin for the method and says where the project's own material lives (`docs/adoption.md`, "Pinned mode"); the two halves sit in one file.

### 4.1 The default workflow

1. **Orient**: understand the request, identify the affected files and the smallest reasonable scope, check the relevant repository guidance before changing behaviour, interfaces or architecture.
2. **Plan**: state the approach before editing; call out assumptions, uncertainties, dependencies; ask when requirements conflict.
3. **Execute**: small, focused, reversible changes; prefer editing existing files to adding structure; no drive-by cleanup.
4. **Validate**: the smallest relevant check; if it cannot run, say so and state the risk.
5. **Report**: what changed, risks, follow-ups, and which documents or plans should be updated.

### 4.2 The sections it carries

- **Source of truth**: which file governs which kind of question, including the external references that are legitimate (a vendor format specification, a platform's documentation) and their boundary: a reference for ground rules, never a specification for the project's own decisions.
- **Machine-local paths**: no committed file contains one. Committed documents name external inputs by role (the vendor checkout, the export directory); each machine resolves roles in an ignored `paths.local.md`, and scripts use environment variables for the same roles.
- **Planning conventions** and **plan lifecycle** (section 5).
- **Scope control**, **decision rules** (ask; proceed with an explicit assumption; stop and surface), **file and change safety**, **implementation rules**, **testing and validation**.
- **Documentation alignment**: name which documents a change affects; never leave code and documents inconsistent silently; user-facing documents change only on request, plan traces change freely.
- **Wiki sync** (section 14). **Commit messages and branch names** (section 15).
- **Communication**: state the plan and the files before editing; be concrete.
- **Planning threshold**: read-only work needs no trace; any file-changing task persists one (a bullet in the session log for trivial work, a plan file for multi-file work); confirm the brief plan with the person directing the work before editing.
- **Escalation**: the things that always need a human before proceeding: data deletion or migration, authentication changes, payment or security logic, production infrastructure.
- **Precedence**: a more specific `AGENTS.md` in a subdirectory wins; direct instructions from the person directing the work win over everything.

### 4.3 Two conventions that only appear once the failure has happened

- **If code and documents disagree, do not silently choose one.** Surface it and propose the smallest safe step.
- **When documents are not updated, note the documentation impact clearly.** Deferring is fine; hiding the deferral is not.

## 5. Plans and session logs

`plans/` is the operational trace: cheap to create, never required to be pretty, archived when done.

### 5.1 Naming

- `plans/YYYYMMDD-short-kebab-slug.md` for a single-file plan; `plans/YYYYMMDD-short-kebab-slug/plan.md` for one that needs companions (`tasks.md`, `notes.md`, `research.md`).
- `plans/YYYYMMDD-<initials>-session-log.md` for one person's rolling record of a day's small tasks. **The initials are not optional.** Two people writing `YYYYMMDD-session-log.md` on the same day produce a collision that surfaces only when the branches meet; it has happened.
- A session log is one person's record of their own session. Never merge two people's logs, never resolve a collision by picking a side, never rename an old unprefixed log, because links point at it.

### 5.2 What a plan carries

A header table (status, date, scope, companion documents, primary sources), then the goal, the starting point as surveyed, the steps or phases, the open questions with owners, and an iteration log. A large plan grows its build trace beneath the proposal, so the proposal stays readable. When the direction changes, the plan gets a status banner at the top, not a rewrite:

```markdown
> ## STATUS — PAUSED / RETARGETED (YYYY-MM-DD)
> **This is not the current plan of record.** …
> | Still valid | No longer reflects current direction |
> | :--- | :--- |
> | the capability catalogue | the stage sequencing and milestones |
```

### 5.3 What a session-log entry carries

Request, intended change, outcome. For a trivial task that is three bullets. For a day on which a ruling landed, a short narrative: what was asked, what was answered and by whom, what was committed file by file, what was deliberately not done, and which downstream mirror now needs re-syncing. The log is accurate when written and decays from then; a later session treats the commit log as the evidence and the session log as the starting point.

### 5.4 Plan-scoped task ids

An iteration plan may carry its own task table with its own id space, deliberately outside the implementation work-order space. A plan task never becomes a work order by renaming; work orders are created at approval by the hand-off contract (`modules/design-track.md`, or the project's equivalent).

## 6. The task backlog

`docs/planning/tasks/<epic>.md` is the source for the issue tracker, one file per epic. The tracker mirrors it; when they disagree, the file wins.

### 6.1 The work-order shape

Each task is self-contained: a developer executes it without first reading other documents. References are backup, not content. The shape is in `templates/records.md`: layer, labels, status, evidence, tracker key; then goal, context, steps, expected result, constraints, blocked-by, references.

### 6.2 Status rules

- **Status is falsifiable.** Evidence names types, files, tests or scripts; never a narrative, never a commit message alone. `Done` with no evidence is treated as `Not started`.
- **`Partially done` says what remains**, in one clause on the evidence line, or it decays into a status nobody can act on.
- **Two provenance markers qualify a status:** `(verified)`, checked against the code by the person recording it; `(reported)`, came from the implementing team and not independently checked: a claim under review, not a fact.
- **A named, passing test can prove something narrower than the sentence it is attached to.** Tasks recorded as delivered have been found defective for exactly this reason. State what the test proves, not what the task promised.
- When every task in a file shares one status, one blockquote may say so. The moment one diverges, every task gets its own fields.

### 6.3 Id space

Ids are permanent and never reused, including after a task is dropped or absorbed. The epic file that owns a prefix owns its whole number range. A retired range, from a parallel breakdown that was folded in, is documented in a crosswalk table in the owning file and nothing new is issued inside it; old references in source comments and archived plans resolve through the crosswalk.

### 6.4 Sections within each epic file

1. **Active**: buildable now.
2. **Cross-cutting (absorbed)**: work assigned here by a decision in the register.
3. **Blocked, product decision**: foundations safe, full execution waits on a named decision.
4. **Deferred, needs a decision elsewhere (opt-in)**: compact bullets, not full work orders; promoted to work orders when the decision lands.

### 6.5 Estimates

Kept at the level they were actually estimated at. If the team estimated at feature granularity, re-cutting per task would invent precision that was never estimated. The figures stay where they are and the tasks point at them. (A reconnaissance estimate carries its arithmetic and its assumptions beside the figure; the backlog cites the estimator brief and copies no number out of it.)

## 7. The planning package

`docs/planning/` translates the normative documents into sequencing: the epic catalog (authoritative for names, purpose, capabilities, dependencies, status; one identical section per epic), the status definitions (one section per allowed value, each with *use when* bullets; blocked work stays visible instead of being removed), the release waves (a dependency order, not a release tier), the decision register (section 8), and diagrams that match the prose.

**Update order when anything changes:** the register if a blocker moved; the catalog if status, dependencies or scope moved; the waves if sequencing moved; the diagrams if either moved. A verification checklist in the folder's README (names consistent across files, statuses valid, waves match dependencies, open decisions match blocked work, diagrams match text) is run before and after the package is touched.

## 8. Open questions and decisions

Two devices, used everywhere.

### 8.1 The decision register (`open-decisions.md`)

A table of blockers that materially affect readiness or placement, plus a full section per decision beneath the table once it is argued or ruled. The row shape is in `templates/records.md`. Rules:

- **The owner is a role, not a person.** Product owner, architecture owner, domain owner.
- **Ruled rows stay in the table**, with the ruling summarised and a pointer to the full section, which records the reasoning, the options rejected and why, and what the ruling deliberately does not do.
- **A ruling can be amended the day the implementation disproves part of it.** The amendment is dated and stays visible beside the original.
- **A premise can turn out to be false.** The row is struck through, the correction dated, and the narrower questions that survive are listed. The status becomes `Open — narrowed`.
- **Decisions settled by building** (a team built before the plan reached them) are reviewed after the fact and ratified, corrected, or turned into a blocking review finding; the register records which.
- **An abstract question is converted into a concrete proposal before it is put to its owner.** "Confirm the authoritative sample set" cannot be answered in the abstract; a plan lists a named candidate set with each item's reason for inclusion, and the owner confirms, amends or rejects a list.

### 8.2 The open-questions table (in every plan, spec and brief)

| Question | Owner | Status / notes |
| :--- | :--- | :--- |
| ~~**Closed question**~~ | — | **Answered YYYY-MM-DD:** the answer, and where it is recorded. |
| **Open question** | a role or person | what depends on it; what the cheapest rule would be |

Answered rows are struck through, never deleted, with the date and the decision, so the rationale survives. A question may be closed without an answer when a later decision made it moot; say so. A question may be reopened; the row says what would reopen it. When a question has an obvious cheapest rule, the row proposes it rather than leaving the reader to invent one. (Where a project keeps semantic-core's open-questions record, `templates/open-question.md` in the modelling skill is the long form and this table is the short one; a row may point at a `Q<n>`.)

### 8.3 Positions versus decisions

A brief or plan may list **positions**, the design stances taken in discussion. They are numbered and tabulated, and each row says `proposed` unless a process step made it binding, in which case it says *Decided YYYY-MM-DD* and by what. A later row may narrow or revise an earlier one; the earlier one is annotated, not overwritten, because a decision was taken on the strength of it, and revising one is a different act from filling a gap.

## 9. The observations log

An ungated running log where anyone writes down a thing they noticed, the moment they noticed it, without deciding what to do about it. It exists because the other records (a status board, a changelog) are outputs of meetings, and things noticed on an ordinary day by someone not in a meeting were being lost or arriving as a surprise at the review.

### 9.1 The entry

```markdown
### O-<n> — <short title, a sentence about the screen or the behaviour>

*<date> · <who> · <screen or area> · `open`*

What you noticed. Why it matters, if it is not obvious.
```

Newest first. Two lines is fine. Do not polish.

### 9.2 The gates

1. **Could the next iteration change the thing because of this?** If the honest answer is "the data is like that" or "the standard requires it", it is a fact and belongs where facts live (section 12). The exception is where the product fails to follow a rule; that is a misalignment and an observation.
2. **Did you see it, or did you work it out?** A consequence derived from data or rules is a hypothesis about a screen. Check it. If filed unchecked, the entry opens with **Derived — noticed by reading the rules, not on screen; the location is a prediction.** (A reconnaissance OBSERVATION record is the first kind; a proposition INFERRED from reading is the second.)

Neither gate narrows who may write.

### 9.3 The rules

- **Write for a reader, not for a developer.** No file names, no code, no colour values. An entry written as a fix instruction decides the solution before the problem is discussed.
- **Noticing is free; triage is the slow part.** That is what `open` means.
- **Nothing is deleted.** Rejected entries are `dismissed — <reason>`.
- **An iteration picks entries up, and the entry keeps the pointer** (`→ T-<n>`). The log records that it was noticed and where it went; it does not track progress.
- **If an entry grows into an argument, it has outgrown the file.** Move it to the spec (behaviour) or the plan (work) and leave the pointer.

Status vocabulary: `open` · `→ T-<n>` · `→ spec` · `dismissed — <reason>` · `done`.

### 9.4 Where a finding goes

The log is cheap and gated on nothing, which makes it the default destination for anything nobody knows where else to put; that is how it collects true, useful findings that are not observations, and a finding in the wrong place costs more than one nobody wrote down. So the process carries a routing table:

| what you have | where it goes |
| :--- | :--- |
| something you met on a screen and misread | the observations log |
| settled behaviour in an area being specified | `docs/…/specs/<area>.md`, or the product spec |
| work to do in the running iteration | the iteration plan's `tasks.md` |
| a rule the real product must obey (domain, data, vendor format) | `domain-rules.md`, stating how it was established |
| a fact about what the current build is | the descriptive spec of that build |
| something the user experience has to accommodate, and why | the domain brief |
| what a review decided | the status board and the changelog |
| a gap found while implementing an approved area | back to the reference first, then the application |
| an argument that has outgrown an entry | the spec if behaviour, the plan if work |
| a request for different behaviour | a change analysis, never a rule (`.agents/skills/reconnaissance/examples/reading-stakeholder-material.md`, "A request is not a contradiction") |

A finding can be several of these at once, and then it is written in each place in its own terms. Excluding a finding from the log without naming where it goes is how it gets lost.

## 10. Reviews

Periodic reviews of a range of commits against the normative documents, written as dated reports in `docs/reviews/`. They exist to catch one failure above all: **a deviation from the canonical architecture that was papered over by editing the governing document in the same range.** A reconnaissance's review of drafts against the source (`.agents/skills/reconnaissance/workflows/document.md`, "Review the drafts against the source") is a review in this sense, and its record takes this shape.

### 10.1 Report shape

- **Metadata**: branch, exact range, the previous review's tag (verified still an ancestor), authors and counts, the finding-number range and how it was determined, the reviewer.
- **Revision history**: a table. Amendments are accepted practice, including by the people reviewed, provided they are logged here with date, scope and change. An unlogged amendment is a rewrite.
- **Verdict**: *Conforms* · *Deviations need argument* · *Blocking issues*. One paragraph.
- **Scope reviewed**: the documentation read at the baseline first, then at the head; the areas of the diff examined; **verified by execution, not by reading** (builds, test counts, script outputs, each matching a claim in a commit body); **not covered**, with why.
- **Findings** `F<n>`, in a **shared number space across all reviews**, taken from the previous review's tag message and cross-checked against every report in history, unmerged ones included.
- **Documentation changes in this range**: did any governing document move, and was the move argued?
- **Required fixes**: id, severity, owner, summary, remedy document.
- **Deviations put up for acceptance**, with the ruling once made. **Open questions.**

### 10.2 A finding

The shape is in `templates/records.md`: a one-line claim; severity (*Blocking* · *Needs argument* · *Note*, with "settled YYYY-MM-DD; now ordinary work" when it moves); classification (*Undocumented deviation* · *Documented deviation* · *Ungoverned* · *Conforms, worth recording*); the governing text quoted at the baseline; what was implemented, with file and line; the evidence, meaning how the reviewer knows (command run, count, diff); and the decision, dated, with the deciding factor.

Severity is about urgency; classification is about governance. A self-identified deviation recorded by the implementer before the review is the behaviour the process wants, and needs a decision, not a correction. Conforming work worth recording gets a finding too, so the report is a fair account and so the reason later findings are narrow rather than structural is on the record. Each review is pinned by a tag (`review/<branch>/YYYYMMDD`) whose message records the finding range issued.

A finding is held to the rules it enforces. A negative claim in a finding rests on a search that was run and whose output was read, with the query and the hit count in the record. A review that overturns one of its own findings records the correction as dated work beside the review, never by editing the finding.

### 10.3 The remediation briefing

A separate plan file addressed to the implementing team: why they are getting it; what is not being asked (no new tickets, no re-planning, no refactors riding along); a table mapping findings to the existing work orders and tracker items they fold into; the order of work. **Findings live in the review, work lives in the backlog, the tracker mirrors the backlog.** Each finding is also posted as a comment on its owning tracker item with the same evidence and fix, so nobody has to open the report to do the work. The briefing ends with the change of practice the findings imply, which is worth more than any individual fix.

## 11. Correspondence with external parties: `ask` and `answer` pairs

When a question can only be closed by someone outside the repository (a vendor, a platform team, a format owner), the exchange is kept as a pair of files in `plans/`.

**`ask-<topic>.md`**: "This document is the message. Send it as it stands." Header: to, from (with the work order it serves), date, which earlier answer it responds to. Then: what this is, in one paragraph; **what we settled** (the shape); **what our own tests have proved**, kept apart from the shape because it is a different kind of claim; and **the one question only you can close**, stated as the only thing the document asks. It says whether anything is waiting on the reply.

**`answer-<topic>.md`**: header: to, from, which ask it answers, date recorded. Then **how far this can be trusted** ("given verbally, reconstructed in our own words, not reviewed by them"); the answer quoted; a **point-by-point table** of what was asked against whether it was answered (`Yes` · `Expectation only` · `Not answered` · `Answered semantically`); the reasoning offered, each argument labelled as argument-from-purpose or evidence; **what we did about the gap** (measured it ourselves instead of relying on the expectation); what remains open.

The point of the shape: a verbal "I would say it preserves them" is recorded as exactly that, not upgraded into a guarantee, and the gap between the two is closed by measurement. (In a working model the answer is TESTIMONY, and it stands CLAIMED until something in the system bears it out.)

## 12. Facts with provenance

### 12.1 `domain-rules.md`

Ground rules of the domain and the data model that constrain every layer. Facts, not decisions; none of them is the project's to change. Each rule states how it was established (confirmed by the owner on a date, against which sources; or measured over which dataset with which counts); why it had to be asked rather than read, where that applies (a value that is free text at its origin cannot be enumerated from any assembly); the rule itself, as bullets; what it means for code; and the traps it closes.

The header states what belongs (a rule confirmed against a source of truth that outlives any one feature) and what does not (product decisions, user-experience positions, coding conventions, findings about a prototype), each with its home. The file records why it was created: a confirmed constraint had been filed in a document whose audience made it read as a local decision, and there had been nowhere else to put it.

### 12.2 `docs/research/` is an archive

Investigations are kept verbatim as they were carried out. Area documents beside them hold the current guidance, every normative claim linked to its archive source. **Amending a completed research record with something learned later falsifies it.** A rule confirmed after the fact goes in a living document that links back. (Evidence records in a working model follow the same rule: a re-read at a new revision is a new record, and the old one stays.)

### 12.3 The reference-layer distinction

When rules come from more than one kind of source, keep them visibly distinct in the data and on every surface: **observed** (mined from real data; evidence of practice, says nothing about what is permitted), **authored** (the project's assertion), **imported** (what the vendor ships). Collapsing them into one "rules" surface is how an assertion later gets mistaken for evidence. Which layer a rule came from is itself recorded in the data, because a consumer that never reads the brief still needs it.

## 13. The corrections discipline

How the documents stay trustworthy while being wrong sometimes.

- **Strike through, date, correct beside.** The original stays because decisions were taken on it: `~~<the wrong figure>~~ **corrected YYYY-MM-DD, and wrong in both directions:** <the right one>`.
- **A `[corrected]` block above a wrong section** tells the reader what not to carry forward before they read it, and states the lesson once.
- **Confidence markers.** `[unverified]` on any claim reconstructed from general knowledge rather than checked against the source; do not remove it without checking. `[inferred]` on a reading derived from parameter values rather than from documentation.
- **Met versus predicted.** An observation says whether it was seen or derived.
- **Verified versus reported.** A status says whether the recorder checked the code.
- **Corroborated versus decoded.** Decode only what is confirmed against a second source; show the rest raw and say so. Naming a value from a catalogue is a guess wearing a resolution's clothes.
- **Check for the presence of the new thing, not the absence of the old one.** A task has been reported outstanding because someone searched for old code still existing rather than for new code being present.
- **A count keyed off a symptom measures the symptom.** When a figure was derived from a defect's visible label, the corrected figure and the location of the fault are both recorded.
- **When a rule is removed or revised, record what it gives up.**
- **A revisions table at the foot of every living document**: date and one line per change.

### Six rules for records others act on

Each rule is narrowed to where its failure happens. None is a template to fill for every record.

1. **Sufficient for a reader with no previous connection.** A decision, review, closure or freeze that another competent party is expected to act on without re-deriving the work carries enough for a competent reader with no part in it to reconstruct the significant reasoning. That means the inputs by reference (file, revision, fixture or case id), never copied; who did each piece of work and who reviewed it; and the significant matters with the judgements made on them. Record what was not read only where the omission bears materially on the conclusion. *Prevents:* a repair confirmed only by the session that built it, and a finding that survives only because its reviewer could re-derive it.
2. **Contradicting evidence against a conclusion.** Where evidence bears materially against a conclusion the record draws, the record says how it was handled: held open with the conclusion qualified, resolved by a refined statement, settled by a named party with a reason, or found to be an artefact of the comparison. A working model holds contradictions as data by design, and a handling item for every one of them duplicates the model. *Prevents:* a conclusion that silently sets aside the evidence against it.
3. **A departure from the method.** Where a record or a session departs from the repository's method or guidance, it names the rule or guidance departed from, the reason, who decided and the date. It says how the original aim was met only where the rule states an aim and an alternative is claimed to satisfy it. Taking an option a rule itself offers is not a departure. A refusal in machinery stays a refusal. *Prevents:* a silent departure that the next reader takes for the method.
4. **Cite what demonstrates a fact; do not restate it.** Where an artefact, a test or a fixture already demonstrates a fact, a record cites it rather than restating it as a second source of truth. A summary is allowed where the reader needs one, and each of its rows names what demonstrates it. This is how rule 1 is met without copying. *Prevents:* a checklist row that goes on asserting what the artefact no longer shows.
5. **Scales.** For a vocabulary of classes or verdicts, say whether it is a partition or admits overlap wherever a consumer might otherwise assume exactly one class. A definition needs no setter. A chosen cut or threshold records who set it and by what instrument. Annotate where the question matters, not every enumeration. *Prevents:* a threshold someone chose being read as a fact about the world.
6. **A closing moment.** A frozen module, a released tag and a closed decision, review or closure record each name the moment they closed. After it, a change is a dated item with its reason, author and reviewer, made beside the record by the corrections discipline above, never an edit in place. Records meant to change (a working model, a register, a catalog, a table of open questions) have no closing moment and keep their own revision rules. *Prevents:* a closed record quietly rewritten after decisions were taken on it.

### Where the two vocabularies meet

A project that keeps a working model already derives most of these markers. Do not maintain them twice; the standing is the source and the marker is how it reads in a record.

| the method says | the working model says |
| --- | --- |
| how it was established: read from source, confirmed, measured, inferred | the licences that support the proposition: `asserts` (documentation), `demonstrates` (a test, an observation), `implements` (a symbol, a schema, a contract), `claims` (a person), `suggests` (a name, a search by name), `searched` (a search by text or references), `declares` (a declaration nothing reaches) |
| `[unverified]` | CLAIMED, SUSPECTED or UNSUPPORTED standing |
| `[inferred]` | INFERRED standing: implementation, schema or contract and nothing else |
| `(verified)` beside a status | an evidence record at a named revision bears on it |
| `(reported)` beside a status | TESTIMONY bears on it and nothing in the system does yet |
| met versus predicted | an OBSERVATION record versus a proposition inferred from reading |
| observed, authored, imported | the anchor's system role (`db/…`, `docs/…`, `vendor/…`) and the evidence kind |
| a decision, ruled, by whom, when | an `Acceptance` with its provenance |
| a contradiction kept visible | a CONTRADICTS bearing and a conflict; a settled rule with diverging evidence where the proposition names a RULE or OBLIGATION concept and something that runs or was built contradicts it, and otherwise a settled proposition that is contradicted |
| struck through and corrected | the old bearing stays and a new one arrives; a withdrawn difference keeps its reasoning |
| labels are not content | a name only suggests; a search by name only suggests; a declaration is not enforcement until something reaches it |
| a count keyed off a symptom | a SEARCH whose enumeration was by name |

## 14. Mirroring to a wiki

For readers without repository access, curated documents are published to a wiki space. The repository is the source; the wiki is a published mirror, and where they differ the repository governs and the page is re-synced.

- **A manifest** (`docs/wiki/README.md`) maps each page to its one source file, with its parent page and publish state (`not yet published`). For a page rendered from a working model, the manifest records the page file and the model digest the page carries.
- **What is deliberately not mirrored is listed with its reason:** estimates and budget detail; per-task work orders whose status changes daily (the tracker owns that view); verbatim research archives (linked as provenance); unapproved specifications (publishing one invites readers to treat it as a decision) unless the page's own stamp says what it is; review reports.
- **The wiki is never the approval channel.**
- **Large mirrors are generated by script**, byte-exact, prepended with a *this is a mirror, do not edit* notice naming the source commit, and read back to verify. Publishing through a model reproduces the whole document as tool input, which is the one step where wording drifts on a page whose whole job is to be a faithful copy.
- **Pages owned by other groups are absent from the manifest on purpose**, so nothing publishes over them.
- Changing a mirrored source obliges flagging the re-sync in the report, and re-publishing when the change is user-facing. `check-artefacts` over the published folder is the mechanical half for rendered pages.

## 15. Conventions

### 15.1 Commit messages

```text
<designation>: <type>(<scope>): <subject>
```

- `<designation>` is the tracker key when the work has a ticket, else the bare task id; never both, never the branch slug. Resolve in order: the task's tracker line, the task id of the work order or plan, the branch name. If none yields one, omit the prefix; do not invent a designation.
- `<type>`: `feat` · `fix` · `docs` · `test` · `refactor` · `build` · `chore` · `style`; `!` for breaking.
- `<scope>` optional, lowercase, the area; omit rather than restate the designation.
- Subject imperative, lowercase start, no period; the whole line at most 72 characters.
- A body when the why is not obvious. One commit per concern, reasoning in the body.
- The project decides whether tool or assistant attribution trailers are carried and the convention says which; a message ends with its last line of real content, and the convention overrides any style inferred from the log.

### 15.2 Branches

`<designation>-<short-kebab-slug>`; `research/<designation>` for investigations producing documents; `users/<name>/<designation>` for personal work in progress.

### 15.3 Rebase; do not cherry-pick the same change onto two branches

A commit subject appearing twice in one range means anyone bisecting or citing by hash has two candidates. A change should have one hash.

### 15.4 Cite by subject, not by hash, until pushed

Unpushed hashes are invalidated by a rebase within the hour, and documents that name them age into dead references.

### 15.5 File naming

`YYYYMMDD-kebab-slug` for anything dated. Task ids `T-<epic>-<n>`, observations `O-<n>`, findings `F<n>`, decisions `D<n>`, gaps `G<n>`, questions `Q<n>`: each a permanent id in its own space, never reused. A working model's identifiers (`P-…`, `E-…`, `C-…`) are a further space, and a record cites them as `[[ID]]` so a check can resolve them.

## 16. Skills: procedures over documents

Recurring procedures are packaged as skills or scripts.

- **The document is the authority; the skill is the procedure.** Where they disagree, the document wins. A skill's first instruction is to read the governing section.
- **Derive, never remember.** Nothing in a skill hardcodes a date, a commit or a task id. It fetches, computes state from the repository and the newest session log, and reports numbers.
- **Read-only skills say so** and stop after recommending one next action. Mutating skills run only on the user's word.
- **Preconditions are checked before anything else** (is the copy current; is the turn over; is the log pushed), each one added after the failure it prevents.
- **Each skill ends with "Traps this skill exists to prevent"**, one line per past failure.
- **Byte-exact transfers go through a script, never through model context.** A file reproduced by a model cannot be checked against the original even in principle.
- A report skill that feeds budget or staffing decisions carries the warning that a wrong number is worse than no number, persists its judgements so they are auditable, and refuses to compute figures from stale derived pages.

## 17. Adopting it

`workflows/initialise.md` has the order that worked for a repository without a model; `workflows/from-a-reconstruction.md` has the order for a repository whose material is a reconstructed working model. Both begin with the working agreement, because everything else hangs off it, and both end with skills, for whatever procedure has been done by hand three times and gone wrong once.
