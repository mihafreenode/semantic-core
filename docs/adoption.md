# Adopting semantic-core

Two modes, chosen by what the work is for.

> **Fork for experiments. Pin a release for maintained projects.**
>
> Fork semantic-core when semantic-core itself is part of the experiment. Pin semantic-core when you are building something with it.

A fork is not the inferior integration. It is the deliberately cheap way to explore, and most adoption should start there. The second mode exists for the smaller number of projects that turn out to be worth maintaining.

| | fork | pinned release |
| --- | --- | --- |
| for | experiments, prototypes, disposable projects, agent evaluations, pack exploration | a project with its own identity that will be maintained |
| may change semantic-core | yes, including concepts, opinions, tests and structure | no; the snapshot is upstream and stays clean |
| upstream boundary | not preserved; divergence is expected | preserved, and the point of the arrangement |
| the project's own semantics | anywhere | owned by the repository that contains the pin, above it in the tree |
| updating | pull, or do not | select a newer tag deliberately |
| may be discarded | yes | that is what maintained means |

## 1. Fork, for experiments

Fork the repository, open it with a coding agent, give it a domain and whatever evidence you already have. Change anything. Add concepts to the kernel, weaken a refusal to see what breaks, rewrite a precedent, delete the parts that do not fit your world. The experiment may be thrown away, and it is worth more when nothing was preserved for ceremony's sake.

No release management applies to exploratory work. Do not record a pin, do not keep a clean boundary, do not plan a merge back. If something learned in the fork contradicts a rule here, that is a finding, and a finding travels back as a scenario and an open question, not as a pull request against a diverged tree.

The invitation in `README.md` is this mode: the most useful test of these abstractions is an unrelated system, run by someone who is free to break them.

## 2. Pin a released tag, for maintained projects

When an experiment becomes a project worth maintaining, or when a project is meant to have an independent identity from the beginning, it gets its own repository, and the released semantic-core tree sits inside that repository as a subdirectory.

```text
situation-room/                  # the maintained project: owns everything here
  AGENTS.md                      # says what this project means, and routes into the pin
  semantic-core.pin.md           # which release is below, and how it got there
  model/                         # this project's semantic model
  evidence/
  src/
  tests/

  semantic-core/                 # the pinned release, exactly as tagged
    AGENTS.md
    .agents/
    src/
    corpus/
    docs/
    ...
```

Two facts are meant to be legible from the tree alone, before anything is read:

- **semantic-core is below the project root.** It is material the project stands on, present in the repository, traversable from it. Not installed, not resolved, not fetched, not a second checkout that has to happen to be there.
- **the model is above it.** `situation-room/model/` is the project's, owned by the repository that contains the pin. Never `situation-room/semantic-core/model/`, and never a detached model repository that references semantic-core remotely.

The directory names are the project's business; `model/` and `evidence/` are examples, not requirements, and the project's `AGENTS.md` says where its own material actually lives. What is not negotiable is the ownership line: the project's model is in the repository containing the pin, and the pin contains nothing of the project's.

### Which repository owns the semantic work

Where the pin goes is decided by a question that is easy to mistake for a simpler one. Not *which repository contains the software?* but **which repository owns the semantic work being performed?** For a maintained implementation project those are the same repository, and the shape above is the whole answer.

They come apart when the software already exists and the semantic work is *about* it. A reconnaissance workspace owns a reconstructed model and the evidence behind it; the system under investigation is one of the things it reads:

```text
reconnaissance-workspace/        # owns the semantic work: the model and the evidence
  AGENTS.md
  semantic-core.pin.md
  model/                         # the reconstructed working model
  evidence/
  semantic-core/                 # the pinned release
  target-system/                 # the external system under investigation
```

This is not a third adoption mode. It is the same pinned arrangement with the ownership question answered honestly: fork versus pinned release is still the whole distinction, and the workspace is an ordinary maintained project whose subject happens to be somebody else's code.

The target is evidence, and it is strictly read-only. Agents read it: source, tests as text, schema and migration files, configuration, documentation. They write nothing into its tree (no pin, no model, no evidence records, no project guidance, no build output, no tool side effect) and change nothing it owns (no database it connects to, no service it calls, no branch, no commit, no setting). Running it, its tests or its migrations against anything it owns is a write, however read-only the intent; a test suite that touches the application's database is not observation, it is mutation. Where executing something is the only way to establish evidence, the person directing the work decides that per case, it happens on a copy outside the target directory with a disposable database, and the OBSERVATION record names that environment. Guidance cannot enforce this, so use the guards that can: a read-only checkout or filesystem permission on the target directory, and a read-only database login where a connection is unavoidable. A reconstruction is the workspace's proposition about a system, not a fact the system now carries; putting it there would also make the next `git pull` of the target a merge against our own hypotheses.

This is the same separation the reconnaissance skill already asks for on a different axis. It keeps the durable model apart from any one change analysis; this keeps the workspace's model apart from the system it describes.

#### One crossing, recorded as a case and not as a mode

The line above is binary, and it should stay binary by default: a repository either owns the semantic work or receives nothing. One workspace met a request the binary has no place for, and it is recorded here so the next one does not resolve it by drift. The people who work in the observed repository wanted to see, beside the code they have open, what the reconstruction had found decided, unresolved and in conflict, without having to know that a reconstruction exists somewhere else; otherwise every session re-derives the same ground.

What the person directing the work decided, explicitly and in writing, was that **questions and pointers may cross, and nothing else**: one open-questions file, and a short section in each area's existing agent guide pointing at it. The model stayed in the workspace and stayed the source. No proposition, standing, page, difference or specification crossed. The crossed text says of itself that it is derived from a reconstruction held elsewhere, that it decides nothing, and that where it and the model disagree it is the model that gets corrected. The decision is dated and has an author, in the workspace's own working agreement and in the crossed section.

This is not a third mode, and it should not become one on one witness. The reason the binary exists is that the first specification written into an observed system becomes the first fact that system owns about itself, and from then on the model is a copy of it; a question cannot do that, because a question decides nothing. Guidance *derived from the model* (what this directory's code is settled to mean) is the case that would, and it has not crossed; `corpus/open-questions.md`, Q44, holds it open. The failure to watch for, in any workspace that makes this crossing, is accretion: statements appearing in the crossed guidance that should have been model corrections. The workspace that made it will report whether the crossing stayed narrow over weeks, and until a second project wants the same thing this paragraph is the whole of the guidance.

### Getting the pin into the tree

Copy the exact contents of a released tag into `semantic-core/`. That is the baseline, it is what to do when in doubt, and it is the only form that is portable everywhere: it survives cloning, archiving, copying to a machine with no network, and being read by an agent that knows nothing but how to open files.

A linking mechanism — a worktree, an export, whatever the environment provides transparently and reliably — is an equivalent representation of the same exact pin, and is a fine choice where it holds. It is not a different dependency model, and it earns nothing extra: the property that matters is that an agent in the consuming repository can traverse directly between the project's model and `semantic-core/`, with no installation, no registry, no separately fetched documentation, and no second checkout assumed to be present.

Not submodules, because git can express this. A submodule buys the same directory at the cost of a second thing to clone, initialise, and get wrong, and the whole point of the arrangement is that the tree already explains itself.

### Where the pin is recorded

In the containing repository, beside the directory, as `semantic-core.pin.md`:

```markdown
# Pinned semantic-core

| | |
| --- | --- |
| upstream | <repository URL> |
| release tag | <tag> |
| commit | <resolved SHA> |
| tree hash | <sha256 of the tree, from `node semantic-core/tools/check-pin.mjs --print`> |
| imported | <date> |
| how | copied from the tag's tree / linked |
| by | <who, or which agent, and on whose direction> |
```

The tag is the human-facing compatibility coordinate; the SHA is what makes the pin reproducible when a tag is moved, deleted or ambiguous. Record both. A project that records only one of them has recorded an intention rather than a fact.

It sits outside the pinned directory to buy one invariant, which is worth more than the convenience of having it inside:

> `semantic-core/` is the tree of the released tag. Exactly. No exceptions.

That invariant pays for itself four times. Verification is a claim anyone can check with no caveat to remember, rather than "identical except one file". Replacement is deletion and re-export, with nothing to rescue and restore. A linked or read-only pin can hold the record at all, which it could not if the record had to live inside. And the exception, once made, is the crack the project's second file goes through: the first exception is always reasonable.

**The guards are the arrangement, not advice.** Guidance did not stop an agent,
mid-investigation, from writing probe scripts into a pinned tree. A maintained
project applies filesystem protection and records a byte fingerprint checked by
`node semantic-core/tools/check-pin.mjs`. That check detects drift from the record;
it does not independently prove that either the record or directory matches the
named upstream commit. Establish that correspondence at import time as below.

Filesystem protection must cover directory entries as well as file contents.
Windows `attrib +R` on files can refuse an overwrite while still allowing a new
file in the directory; a directory's read-only attribute is not a write-denying
ACL. Similarly, read-only file modes alone do not protect a writable parent
directory. Use permissions appropriate to the actual agent account or a read-only
mount/checkout, and account for replacement through the parent directory. An
account that can change the protection can undo it: this is an operational guard,
not a security boundary against that account.

Git does not preserve Windows read-only attributes or directory ACLs. Each fresh
clone/worktree therefore needs the project's guard bootstrap, not just its pin
record. Rehearse the permission recipe on a disposable directory and check that
overwriting, adding and removing/replacing files are refused; verify the installed
permissions under the actual writing account. Record any weaker protection
honestly and retain the independent hash check. Lift protection only for a
deliberate replacement and restore it afterwards; do not make an ordinary
permission failure a reason to remove it.

Pin metadata is project-owned; the tree below it is upstream's. The two facts are in two places because they have two owners.

### Export bytes from the commit, then check local integrity

The pin fingerprint covers relative file paths and their exact stored bytes,
including line endings. Do not normalize text before hashing. Intentional CRLF
and binary data are just as much part of a commit as LF text.

A real adoption exposed a converted snapshot whose newly recorded hash passed
`check-pin`. Even `git archive` can apply line-ending conversion under local Git
settings; archive attributes can omit files or substitute their contents.
Disabling `core.autocrlf` alone is not a general proof of byte identity.
The existing `--print` command prints the directory it sees, including an
incorrectly exported one.

Use the reviewed upstream tool against a local clone with the selected objects.
It requires Git 2.36 or later for the NUL-delimited
[`worktree list --porcelain -z`](https://git-scm.com/docs/git-worktree/2.36.0.html)
format (introduced in the [2.36 release notes](https://github.com/git/git/blob/master/Documentation/RelNotes/2.36.0.adoc)):

```sh
node upstream/tools/export-pin.mjs --repo upstream --ref <tag-or-full-commit> --out semantic-core.next
node upstream/tools/export-pin.mjs --repo upstream --ref <full-commit> --verify semantic-core.next
```

`--out` requires a nonexistent destination outside the current source checkout,
every registered worktree and the source's private/shared Git directories, with
an existing parent. The current checkout is checked separately because Git's
listing can omit it for separate Git directories, `core.worktree` and submodules.
`--repo` may also name a bare or non-bare Git directory. The tool asks whether
it is inside a worktree before requesting that checkout, and reads any configured
main checkout separately. It also checks Git common directories through `.git`
links in all destination ancestors, including beyond a nested repository. This
catches a separate-Git-dir main checkout omitted from the source's
listing when exporting from a linked worktree. Other projects' checkouts remain
valid destinations. A main checkout whose Git link has been removed or replaced
cannot be recovered from a separate Git directory that stores no path back to it;
keep that link intact, and do not treat this guard as a filesystem sandbox.
A missing registered worktree causes refusal; repair or prune that registration
deliberately before retrying. The exporter never changes worktree registrations.
This checks path resolution, not registration identity: an existing unrelated
directory or file at a registered path is not certified as the original worktree.
It reads a resolved commit's complete file list and raw blobs
using [git ls-tree](https://git-scm.com/docs/git-ls-tree) and
[git cat-file](https://git-scm.com/docs/git-cat-file), without checkout filters,
archive substitutions or replacement objects. It checks each blob's object ID,
writes with exclusive creation, and verifies the result before printing JSON:
`commit`, Git `tree` ID, file count, `treeHash` and `verifiedAgainstCommit`.
The SHA-256 `treeHash` is the pin-record fingerprint; the Git tree ID is a
different identifier. No record is written into the exported tree.

Prefer a full commit ID or a fully qualified ref such as `refs/tags/v1.0`.
Short names follow Git's ref-resolution rules: a tag and branch with the same
name can resolve to the tag without the tool displaying Git's ambiguity warning.
Check the returned commit against the intended coordinate and use that full ID
for subsequent verification.

`--verify` independently compares an existing directory's paths and bytes with
that commit. It refuses missing, changed and unexpected files, even if a local
pin record was rewritten to agree with them. After installing the snapshot,
repeat this check at its final location, record the returned fingerprint, and
run the pin's ordinary `check-pin`. The latter stays dependency-free and does
not require Git during routine project checks.

For a linked pin, `--verify` refuses the link itself. Verify its resolved target
directory instead, and separately check that the project's link points there.
Run `check-pin --record <project-pin-record>` against that target, so the record
is the owning project's record rather than a path inferred beside the target.

Limits are deliberate: this tool reads local Git objects and does not fetch,
authenticate a publisher, verify tag signatures, choose a release, replace an
existing directory, delete files or install permissions. It buffers Git output
with a 256 MiB limit per command and refuses larger exports. Source entries must
be regular files with portable UTF-8 paths: links, submodules, Windows-reserved
names and case/Unicode-colliding paths are refused before creating the destination.
Boundary paths use native realpath resolution, including Windows 8.3 short names.
Windows UNC and device-prefixed paths are refused rather than equated to local
drive paths. Other aliases not resolved by native realpath or Git discovery
(including platform-specific mount/drive mappings) are not certified equivalent;
use ordinary local paths. The guard does not lock paths against concurrent changes.
Deliberate refusals are labelled `export-pin: Refusal:`; unexpected failures retain
their error name and optional OS code. Both exit nonzero and neither certifies an
export; only success prints the JSON verification result.
Permissions, ownership, timestamps, NTFS alternate data streams and hard-link
identity are not part of byte verification. Verification ignores `.git`,
`node_modules` and `site` components at any depth, as `check-pin` does; tracked
entries using those names are refused. These excluded directories can contain
importable or executable code: a successful check is not an attestation of the
execution environment. Empty
directories are not Git content. A failed write may leave a partial new directory;
inspect it and use a fresh destination, rather than asking the tool to overwrite it.
Run with no concurrent writers; verification does not lock the filesystem.
The destination guard covers the selected repository, not repositories lending
it objects through alternates (for example `clone --shared` or `--reference`).
It does not traverse those providers' locations; choose a destination outside
them as well. A submodule used as the source protects its own checkout and Git
directories, not the enclosing superproject's entire checkout.
The [verification record](pin-export-verification.md) gives the tested environment,
real export reproduction, adversarial fixtures and mutation results.

### The authority boundary

The project and the pin are one working unit for an agent — it reads across the boundary constantly — and the boundary is about who may write, not about what may be read:

| | where | who owns it |
| --- | --- | --- |
| read semantic-core material (corpus, precedents, skills, records) | inside the pin | upstream |
| run semantic-core machinery (`tools/`, `npm run …`) | inside the pin | upstream |
| read and write the project's model, scenarios, opinions | containing repository | the project |
| read and write the project's evidence, findings, open questions | containing repository | the project |
| the pin record | containing repository | the project |

So: everything inside `semantic-core/` is read and run, never written. Everything the project means is written in the containing repository. A project concept that appears inside `semantic-core/` has silently forked, and turns the next update from a replacement into a merge.

The snapshot carries its own machinery, and running the upstream checks inside it (`npm run check`, `npm run mutate`) is how a project demonstrates the pin is intact and not quietly edited. The project's own tests run against its own model, from the project root.

Agent instructions carry the same seam: a project's `AGENTS.md` states what the project means and where its material lives, then routes into the pin for the method. "Agent skills and the pin" below says exactly how, and why nothing is copied.

### Importing from the pin

The boundary is only useful while it stays visible in the project's own code and prose, and the two things that blur it are both convenience:

- **Import the pin's surfaces where they are used, directly.** The import path is the provenance; a reader should be able to tell which side of the line a name comes from without leaving the line. Do not build a local module that re-exports upstream beside the project's own — especially not one named after an upstream directory. It leaves the pin untouched and makes every later import ambiguous, which is the more expensive half of a fork.
- **Name project concepts so they read as the project's.** A concept the project invented, extended or narrowed should not be reachable under a name that suggests the core supplied it. This is the same rule this repository applies to itself when it refuses to let a domain concept enter the core because an application uses it.

Where the project deliberately differs from the pin — keeping something upstream removed, narrowing something upstream allows, ordering something upstream left partial — record the difference and its reason in the project, as the project's own distinction. Do not present it as the upstream type plus a patch: that reads as upstream being incomplete, when what actually happened is that two models made different choices for stated reasons. This repository does the same in the other direction, recording in each precedent where it deliberately differs from the corpora it extracted from.

### Updating the pin

An update is an engineering change, not a background sync:

1. select a newer released tag, export it into a new staging directory with `tools/export-pin.mjs`, and retain the resolved commit and verified fingerprint;
2. lift the read-only guard on `semantic-core/`; the guard is the arrangement, and an upgrade is the one moment it is meant to be off;
3. replace `semantic-core/` with the verified staged tree, whole; run the export tool's `--verify` against the same full commit at the installed path;
4. update `semantic-core.pin.md` with the new tag, SHA and date, and record the independently verified `treeHash`; run `node semantic-core/tools/check-pin.mjs` to confirm local integrity rather than minting a new fingerprint from unchecked bytes;
5. restore the guard;
6. read the semantic delta: what changed in `src/kernel/`, `src/library/`, `corpus/precedents/`, `corpus/open-questions.md` and `.agents/skills/`, and which of those the project actually relies on;
7. run the project's own tests and whatever executable evidence it keeps;
8. accept the new pin deliberately, recording what the delta changed for this project.

Step 3 is a replacement and not a merge, which is the return on everything above: there is nothing in the old directory that anybody needs to keep.

A semantic delta is not a diff of line counts. A precedent that acquired a known limitation, an authority class that became a partial order, a refusal that was weakened: each of those can be silent in the type system and loud in the model.

#### What the project derives from the pin, and in what order it is redone

The steps above are complete for a project whose own material is a model and some code. A project that has followed the reconnaissance skill's documentation workflow also holds things derived from the pin: rendered pages and portals, authored drafts, and a folder published to a wiki. After the tree is replaced these stand in a dependency order, and getting it wrong publishes stale artefacts silently. In order, after step 5:

1. **Regenerate every rendered document** (pages, sketches, portals, proposal checks). The renderers may have changed, and every rendered document ends with a line naming the model digest and the tree hash it was rendered from, so `node semantic-core/tools/recon.mjs check-artefacts <model> --in <folder>` lists exactly which files a new snapshot or a changed model has made stale. Regenerate; never edit.
2. **Re-check every authored draft** with `check-draft`. A rule may have been added or tightened, and an authored artefact can begin failing a check that did not exist when it was written. That is the check finding something, not the upgrade breaking something; rewrite the draft from the model.
3. **Republish** the folder, only now, and only now say that the documentation is current.

A workspace that upgraded five times in one session derived this order by reasoning each time; it is written here so nobody has to again.

## Agent skills and the pin

The skills belong to the release. A project that pins v0.3.0 and reads v0.4.0's method has pinned nothing that matters.

### What this repository actually relies on

Nothing here registers a skill with any agent tool. There is no `.claude/`, no plugin manifest, no tool configuration, and no setup script. `AGENTS.md` names a path in its first paragraph and the agent reads the file. The skills carry `name` and `description` frontmatter, so a tool that scans a conventional directory *can* surface them, but no tool is asked to: `.agents/skills/` is not a location Claude Code, Codex or OpenCode all scan, and discovery conventions differ between them and change.

That is a property, not an oversight. Routing by path is the one mechanism every capable coding agent supports, because it is just reading a file. It also survives being moved one directory down, which convention scanning does not.

### Fork mode: nothing to do

The fork *is* semantic-core. Its `AGENTS.md` is at the root, the skills are where that file says they are, and every path inside them resolves. An experiment performs no bootstrap, installs nothing, and materialises nothing. If a fork wants its agent tool to surface the skills natively, that is the fork's business and no ceremony is owed.

### Pinned mode: one sentence in the project's `AGENTS.md`

The pin stays directly usable where it sits. The project's own `AGENTS.md` says where the project's material lives and routes into the pin for the method:

```markdown
This project's semantic model is in `model/`, its evidence in `evidence/`, and its open
questions and precedents in `model/questions/` and `model/precedents/`. They are ours.

The method is in the pinned release below us. Read `semantic-core/AGENTS.md` first; for a
semantic-modeling task load `semantic-core/.agents/skills/semantic-modeling/SKILL.md` and
follow its routing. Paths those files name are inside `semantic-core/` and are read, not
written; anything they tell you to record belongs in this project's locations above.
```

That is the whole integration, and both halves matter: the routing tells an agent where the method is, and the first paragraph tells it where its own output goes. One copy of the guidance, inside the pin, versioned with it.

A project that wants its `AGENTS.md` to carry a whole operating method beyond those two paragraphs (plans and session logs, a decision register, a backlog with falsifiable status, an observations log, dated reviews, a wiki manifest) has an optional skill for it in the pin, `.agents/skills/repository-method/`. Its skeleton keeps the two paragraphs above as the first section, and everything it produces is written above the pin.

### The path rule

Every path in the pin's `AGENTS.md`, skills and templates is written relative to the semantic-core root, and there are about sixty of them: `corpus/precedents/…`, `corpus/INDEX.md`, `src/kernel`, `docs/inspection-site.md`, `node tools/recon.mjs …`, `npm run corpus`. In a maintained project they resolve under `semantic-core/`, and machinery runs from inside that directory with project paths passed as arguments — `node tools/recon.mjs validate ../model/working-model.json` rather than a copy of the tool, or a copy of the model.

Reading a path is not the hard part. Deciding who owns what it points at is, and the rule is the boundary above: a path that names semantic-core material resolves inside the pin and is read; a path that names something the skill is telling you to *record* resolves in the containing project and is written. Two cases are worth naming because a skill says them in upstream's own terms:

- **The pin's `corpus/` is upstream evidence, and the project does not write to it.** A skill that says to record an open question in `corpus/open-questions.md` or a new precedent in `corpus/precedents/` means *the project's* open questions and precedents, wherever the project's `AGENTS.md` says those live. Upstream's corpus records what the source corpora witnessed; a project's finding did not happen there. `npm run corpus` inside the pin validates upstream's corpus only, and a project that keeps its own precedents owns whatever validates them.
- **The pin's `docs/language-policy.md` is semantic-core's policy, not the project's.** The project records its own, in the containing repository, exactly as `templates/language-policy.md` already says.

The relative path from the pin up to the project's model is not something to encode anywhere. Projects organise themselves differently, `../model` is an example and not a convention, and the project's `AGENTS.md` is the one place that answers it.

### When a tool only surfaces skills from its own directory

Some agent tools will only offer a skill they found by scanning their conventional location. Where that matters, the project writes a stub there — its own file, in the containing repository, containing no method:

```markdown
---
name: semantic-modeling
description: <copied from the pinned skill>
---

The method is in the pinned snapshot at `semantic-core/.agents/skills/semantic-modeling/`.
Read its `SKILL.md` and follow its routing. Every path it names is relative to `semantic-core/`.
```

A stub is a pointer, so it cannot drift into a second opinion. The most it can go stale by is a description line, and the guidance it points at is whatever the pin contains. Which directory it goes in is the tool's question and the project's decision, which is exactly why this repository does not generate it: a generator would have to guess the tool, the prefix, and whether the name collides with a skill the project already owns.

### How alignment is guaranteed

Structurally, by there being one copy. The method lives in the snapshot and moves when the snapshot moves; a pointer resolves to whatever is pinned today. There is no second copy that could be v0.4.0's while the pin says v0.3.0, so nothing has to be checked, synchronised or enforced.

A copy would lose exactly this, and would also break on arrival: a skill copied to a project's `.agents/skills/` still says `corpus/precedents/…`, which no longer exists at that path. Rewriting those paths on the way out is a generator producing files of ambiguous authority in the project's diffs, to solve a problem that one sentence in `AGENTS.md` does not have.

### At a tag upgrade

Refreshing the agent integration is a step in "Updating the pin", not a separate ritual: after replacing the snapshot, re-read the skills' delta alongside the semantic delta. A changed `core.md` principle, a new example, a precedent that gained a known limitation, a template that changed what it records — these change how agents will build the project's model, and they are as much a part of the upgrade as a changed type. If the project keeps stubs, check that the descriptions still match. Nothing else moves.

## Graduating a fork into a maintained project

There is no migration tooling and there should not be. A capable coding agent, given the fork and this document, is expected to:

1. identify what in the fork is project-specific;
2. create or use the independent project repository;
3. restore `semantic-core/` to the exact tree of an appropriate released tag, and record the pin beside it;
4. move the project's concepts, opinions, model, evidence, implementation and tests up into the containing repository, where the project owns them;
5. preserve the executable evidence that emerged from the experiment, which is usually the most valuable thing the fork produced;
6. verify that the result still satisfies the invariants and tests the project intends to keep.

Step 4 is where the work is, and it is the same question the corpus asks about every concept: is this general, or is it ours? A fork that changed the kernel has to decide whether the change was a discovery about meaning, which belongs upstream as a finding, or a decision about this domain, which belongs in the project.

The lifecycle:

```text
fork
  -> explore
  -> discover what survives
  -> project becomes worth maintaining
  -> establish independent repository
  -> pin semantic-core release
  -> evolve deliberately
```

## First time this was exercised, 2026-09-13

Reported, not run here. The maintained-project workflow was first put through a real transition by another vendor's coding agent: a fresh repository containing a pinned semantic-core release and a path to prior experimental work (the Situation Room corpus). The agent was asked to initialise the project, to use the pin to decide how the project should be structured and how agents should work in it, to author the project-level agent guidance and README, to inspect the prior material and produce a concrete import plan — explicitly not to perform the import yet, and not to modify the pin. It then completed the import and restored the project's executable test and inspection surfaces.

What this is evidence of: that the arrangement is followable from the pin alone, by a capable agent, with a different vendor and a smaller model than the one this repository is usually built with. The ownership boundary was derived by the agent from the pinned material rather than supplied, the project's own guidance was authored rather than copied, and the pin was consumed without being modified. That supports the provider-neutrality claim in `README.md` concretely rather than by assertion.

What it is not evidence of: that the boundary holds under pressure. One project, one run, and the least independent project available — Situation Room is the corpus this repository was extracted from, so an agent importing it is working with material that already fits. Principle 7 applies to adoption exactly as it applies to abstractions.

### What the exercise found

The plan that came back was challenged on two points before import was approved, and both are the same failure wearing different clothes: a maintained project drifting back toward a fork **without editing the pin at all**.

- **A local `src/kernel/index.ts` re-exporting the pinned kernel and library alongside project extensions.** Not wrong on its face, but it is a shadow semantic-core: the pin stays pristine while every import site in the project stops saying which side of the boundary it is on, and an umbrella called `kernel` invites project concepts to be read as core ones. The question to answer before building one is why the project needs a local umbrella at all, rather than importing the pin's surfaces directly and giving project concepts names that say they belong to the project.
- **`INACCESSIBLE` reintroduced by extending the pin's absence vocabulary.** This repository removed it deliberately: it is a fact about a viewer, carried no viewer, and was wrong at rest for every other reader (`corpus/precedents/kinds-of-absence.md`, `src/library/knowledge.ts`, open question Q18). The precedent already records that Situation Room keeps its own and that the two differ on purpose. A downstream that re-adds it as an extension of the upstream type makes a reasoned disagreement look like a missing enum member. It should be kept as what it is: the project's own distinction, named and reasoned in the project, with the difference from upstream recorded — which is what the precedent says the difference is.

The general form is worth remembering, because nothing mechanical catches it. The pin's integrity is checkable; a project's re-description of upstream in its own names is not, and the first thing to erode is not the snapshot but the legibility of the line.

### The first unrelated reconnaissance bootstrap

The second exercise was reconnaissance against an unrelated system (`medusa/`), and it is what produced "Which repository owns the semantic work" above. The agent read the target repository as the maintained project and initialised the pin, model, evidence and project guidance inside it. After clarification it moved the maintained-project boundary out to the containing reconnaissance workspace and restored the target as an untouched system under investigation.

The first interpretation was a reasonable reading of an underspecified prompt, and it is recorded here as evidence about the guidance rather than about the agent. Every worked example in this document was an implementation project building its own software, where the repository holding the code and the repository owning the semantic work are the same one. Nothing said what to do when they are not, so the agent resolved the ambiguity the only way the examples suggested. The ownership rule was already stated correctly — *the repository containing the pin owns the model* — and was still not enough, because it does not by itself say which repository that should be. That is the part now written down.

Worth noting as the more interesting half: this was the first exercise against a system with no relationship to the corpora here, and the topology question surfaced before any modeling question did.

The same workspace then went on to a comparative trial: the same change request analysed with and without semantic-core, adjudicated by a third agent blind to which was which. It tied on points and the reviewer preferred the plan produced without semantic-core. `docs/reconnaissance-trial-medusa-2026-09-13.md` records what the method improved, what it did not, and the error it should have caught.

## What a release tag is

A tag on this repository, and the coordinate a maintained project pins. It is a claim that the semantics at that point were reconciled and the machinery passed, not a claim that they are settled; promotion is reversible here and a later release may make the core smaller.

A tag is not a package. This repository publishes nothing to a registry, declares itself `private`, and has no runtime dependencies. A consumer copies the tag's tree into a directory; that is the whole distribution mechanism, and it is enough.

## Reading the rest of this repository in either mode

`AGENTS.md`, "What a fork should earn before inheriting", and `corpus/negative-space.md`, "Assumptions the corpora share", say *fork* where they mean any project that adopts these concepts. Both lists apply in both modes. Pinning a release makes the boundary clean; it does not make an inherited assumption safer, and a project that pinned a tag still has to decide whether its domain has a first person, what confers standing in it, and what time looks like there.

## What must not happen

- A project editing the pin, in place, to make something fit. That is a fork, and should be admitted as one.
- The project's model inside `semantic-core/`. `situation-room/semantic-core/model/` is the arrangement inverted: the model would be owned by the thing it is supposed to stand on, and would be destroyed by the next upgrade.
- The project's model in a repository of its own that references semantic-core remotely. The working unit is one repository an agent can traverse: evidence, model, implementation, tests, and the pinned method below them.
- Any project-authored file inside `semantic-core/`, the pin record included. The exception is the crack the second one goes through.
- Anything written into, or executed against, a system under investigation: a pin, a model, evidence records, project guidance, build output, a test run against its database, a migration, a commit. The target is evidence and is read-only; it does not become the maintained project by being the thing being studied, and it does not become a test bed by being convenient.
- A local umbrella that re-exports the pin's surfaces beside the project's own. The pin stays pristine and the boundary stops being visible at every import site, which is the same loss by a quieter route.
- A pin that names a tag and not the commit, or a commit and not the tag.
- A project holding its own copy of the skills, the corpus or `AGENTS.md`. A copy is a second opinion with no pin behind it, and the paths inside it no longer resolve.
- A project writing its findings into the pin's `corpus/`.
- An update accepted because the tests still pass. Tests that pass over a changed meaning are the failure mode this whole repository is built against.
- Submodules, package registries, synchronisation services, generators, or a migration framework. Each buys ceremony with the only property this arrangement has: that the tree itself says which semantic-core the project is standing on, and which files are whose.
