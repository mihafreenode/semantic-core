# Initialise the method in a repository you own

Load when the method is to be adopted in a repository that has no reconnaissance model: a new project, or a maintained one whose records have decayed. When a validated working model exists, load `workflows/from-a-reconstruction.md` instead; it includes this order and says what each record is filled from.

## Preconditions

Check before writing anything, each one after a failure it prevents:

- **The repository is the one that owns the work.** Not a pinned `semantic-core/` tree (read and run, never written), and not a system under observation (read-only; `.agents/skills/reconnaissance/SKILL.md`, third rule). If the person directing the work names a repository that a reconnaissance is currently observing, the observation is over for that repository the moment the method's records are written into it, and its owner says so in its working agreement; the agent does not decide that. The one narrower thing that has crossed into an observed repository on a recorded decision, open questions and pointers to them, is not this workflow and is not a mode; `docs/adoption.md`, "One crossing, recorded as a case", has it.
- **The brief plan is confirmed before editing.** State which files will be created, which existing files will be moved or renamed, and what will be left alone. This is the method's own planning threshold applied to its adoption.
- **Nothing existing is deleted or overwritten silently.** An existing document that the method would replace is kept and linked from its successor, with a dated note saying what replaced it and why; the method's first act must not break its own third principle.
- **Names are asked for once, then respected.** The tracker (if any), the wiki (if any), the epic names, the initials people use in session logs, and the cadence of reviews are the project's facts. Ask for the ones the first step needs; do not invent them and do not ask again.

## The order that worked

Each step was added after a specific failure, and the failure is recorded beside the rule in `method.md`. Adopt in this order, and stop after any step; a project that has only the first three is better off than one that has all ten badly.

1. **The working agreement first** (`templates/agents-skeleton.md`): the workflow, scope rules, planning threshold, commit convention, and the rule that no committed file contains a machine-local path. Everything else hangs off it. Where semantic-core is pinned, the same file routes into the pin (`docs/adoption.md`, "Pinned mode") and says where the project's model, evidence and questions live; write both halves now.
2. **`plans/` with session logs**, initials in the name from day one. Create the folder with its README and the first session log: today's, recording this adoption as its first entry.
3. **A decision register and the strike-through convention for questions**, before the first irreversible decision is taken. The register may start empty; the convention starts binding.
4. **A task backlog with Status and Evidence**, and the `(verified)` and `(reported)` markers, before any team reports anything as done. The status vocabulary goes in `status-definitions.md` with a *use when* per value.
5. **A place for facts with provenance** (`domain-rules.md`), and the rule that research is an archive.
6. **An ungated observations log** and its routing table, the moment more than one person is looking at the product.
7. **The design-track process document** (`modules/design-track.md`), only if the project defines its user experience through reviewed iterations, and before the first review meeting: lifecycle, what approved means, versioning, the spec template, the board. Write the spec from the first day of the first iteration.
8. **Reviews on a cadence**, with a shared finding-number space and the rule that the documents are read at the baseline first.
9. **The wiki manifest**, once there are readers without repository access.
10. **Skills**, for whatever procedure has been done by hand three times and gone wrong once.

## What the first commit contains

The working agreement; `plans/README.md` and today's session log; `docs/planning/open-decisions.md` with its table header and the strike-through convention stated; `docs/planning/tasks/README.md` with the work-order shape and the status rules, and `status-definitions.md`; an empty `docs/engineering/domain-rules.md` with its header saying what belongs and what does not; `docs/research/README.md` saying that the folder is an archive. Nothing else until the project needs it (principle 8: an artefact nobody writes decays into one people work around).

Every created living document carries the header table and the revisions table from `templates/records.md`, with today's date and one line: *created; adopted the repository method*.

## Bringing decayed records back

When records exist and have decayed, do not rewrite them. For each:

- a status nobody can act on gets its evidence line asked for, and until it arrives the status is treated as `Not started` and the row says so, dated;
- a derived copy that was edited first is regenerated from its source, and the edits that were only in the copy are recorded in the source as dated corrections, struck-through original beside;
- a question that was deleted when answered cannot be restored; the answer is recorded as a decision with the note that its question was not kept, so the gap is visible;
- a document without an authority stamp gets the one it has earned (proposed, descriptive, archival), never the one it was being read as. A document read as normative for months is still proposed if no step approved it, and saying so is a finding for the register, not an insult to the document.

## Completion report

1. Which of the ten steps were taken, and which were deliberately not, with the reason recorded in the working agreement.
2. The files created, moved and linked; nothing deleted.
3. The project facts asked for and where each was recorded.
4. The first entries: the session log, and any decision or question already open.
5. What the next contributor should read first, in one line: the working agreement.
