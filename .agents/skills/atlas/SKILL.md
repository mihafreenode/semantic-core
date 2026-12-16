---
name: atlas
description: Use when a project has screens scattered across mocks, wireframes, the running application, manuals, decision records and tests, and somebody needs to see the whole application at once, walk real user journeys through it, look at the same scene as a wireframe, as a designed mock or as the application's own code draws it from fixture data, and leave comments and review marks that survive the next refresh. Builds and maintains a self-contained, interactive atlas of user scenarios and screens inside the project that owns them, from that project's existing material.
---

# Atlas

An atlas is a reading and review layer over an application's screens. It answers three questions a pile of mocks, tests and decision records cannot: *what is there* (a map of areas, screens and the links between them), *how does a person get work done with it* (scenarios whose steps are scenes), and *is this scene right* (the same scene as wireframe or designed mock, with its explanation, its sources, comments and a review mark).

This skill is self-contained. Everything it needs is in this directory, and it is installed by copying this directory into the project. The atlas it produces belongs to that project: its data, its viewer and its checks live there and run there with nothing but Node, and nobody needs this skill's origin to open, edit or check the atlas.

## When this applies

- A project has many screens and many documents about them, and no one place to see them together.
- Review happens one screen at a time, through a slow build of the real application, and the reviewer wants to comment on many screens in one sitting.
- Generated screens keep growing developer detail, and somebody has to decide, screen by screen, what a person needs there.
- A wireframe set and a designed set exist for the same screens and nobody can flip between them.
- Somebody needs to see what the application itself draws for a scene, in a known state, beside the wireframe and the mock, without bringing up the whole system.
- An atlas built earlier has to be refreshed after the application or its documents changed, without losing what people said and decided.

It does not apply to deciding what the application means (the project's product and architecture records do that), to implementing screens, or to proving that the deployed application behaves as a mock shows. The atlas can draw a scene with the application's own code over fixture data and measure how that differs from a mock; that is evidence about the implementation in a prepared state, kept visibly apart from an end-to-end run. Proof of the running system stays with the project's own tests, and the atlas links to it.

## Install

1. Copy this directory to `.agents/skills/atlas/` in the project.
2. Add one line to the project's agent guide: for building, reviewing or changing the atlas, use `.agents/skills/atlas/SKILL.md`.
3. Read the project's own agent guide before anything else. Its rules outrank this skill wherever they speak: where documents live, which tools run, what may be committed, what ranks above a mock.

Updating the skill later is the same copy, reviewed as an ordinary diff. Updating the skill never rewrites an atlas; the next piece of atlas work simply follows the newer rules.

## Load order

1. `method.md`: the vocabulary, the three layers, identity, and the rules each with the failure it prevents. Always.
2. One workflow: `workflows/build.md` for a first atlas, `workflows/refresh.md` when one exists, `workflows/review.md` to review whether the screens make sense to their users and to turn a person's feedback into corrections that hold, `workflows/diagrams.md` to add a system overview, lifecycles and decision flows, `workflows/render.md` to draw scenes with the application's own code from fixture data and compare them with the mocks.
3. `contract.md` when you are about to write or read atlas data; `rendering/contract.md` when the data is a rendering provider's scenes file or evidence. One technology note under `rendering/` only when that technology is in front of you; `rendering/other-stacks.md` is research and not an adapter.
4. `starter/` when the project has no viewer yet: copy it, do not reference it. It runs as it is, on an invented two-screen sample (`sample/`, `data/`, `atlas.config.json`), so you can see the contract working before any project data exists; replace all three with the project's own.

## Eight rules that override everything else in this skill

**The atlas describes; it does not decide.** A scene, a link or a step written into the atlas is a reading of the project's material, below every accepted product, architecture and design record. Text an agent drafted says it is a draft and where it came from until an owner has reviewed it.

**Every scene says what a person has to understand and do there, or shows that nobody has said.** A datum on a screen needs a source; a place on the main surface needs a user reason. A scene without a stated purpose is displayed as a gap, never filled with a plausible sentence.

**One scene, many renderings.** A scene is a screen in a state, with its data, its selection and its open details. A wireframe and a designed mock are two drawings of that one scene. What is selected and what is open belongs to the scene, so it survives a switch of rendering.

**Three layers, three owners.** What was derived from the project can be recomputed and is overwritten by a refresh. What was curated is authored and a refresh never writes it. What reviewers said and marked is theirs and no script edits it. Keep them in separate files.

**Identity is assigned, never computed from where a thing happens to sit.** Scene and screen ids are stable names. When one must change, an alias carries every comment, mark, step and decision across. Nothing that points at a vanished identity is deleted; it is reported until somebody says where the scene went.

**Reuse before you draw.** The project's existing mocks, registries, manuals and tests are the material. Adopt the identities they already use. Never redraw what exists, never regenerate a file another process owns, and never invent a mock to fill a hole: a missing rendering is a fact the atlas shows, with the reason when one is recorded.

**Editing the atlas is fast.** Changing a scenario, a link, a purpose or a mock shows in the open atlas within seconds, with no build of the application in between. If a routine edit needs a build, the atlas has been coupled to the wrong thing.

**Nothing private leaves the project.** Inventories, scenarios, images, mappings, logs and reports stay in the project. What travels back to improve this skill is a general rule that names the problem and how to handle it, with no name, path, identifier, datum or renamed copy of the real case.

## What the atlas offers a person

- a map of areas and screens, with what is drawn, what is reviewed and what is being discussed;
- a list of scenarios; choosing one shows its path on the map;
- stepping through a scenario, each step a scene with what to do, what to expect and why;
- the same scene as wireframe, designed mock, or both at one logical width;
- where the project has a rendering provider, the same scene as the application's own code draws it from fixture data, with how it was made, from which state and build, and within what limits;
- selection and opened details kept across that switch;
- for each scene: its purpose, where it leads, accepted decisions, and links to the project's own sources;
- measured differences between renderings and between widths, per scene, with a filter for the screens that still have unexplained ones;
- agent findings awaiting a verdict, and the person's verdict on each;
- for screens the owner says should mirror each other: the counterpart of each scene, and what is undrawn or built differently on either side;
- a few diagrams of the bigger picture (overview, lifecycle, decision), each box leading to the screens that show it and the sources it rests on;
- comments on a scene, a rendering or an element, and review marks, stored in the project and kept across refreshes;
- an export of open comments as a work list for whoever implements them.

## Commands the starter provides

```bash
node <atlas>/build/serve.mjs        # open the atlas; comments and marks are saved through this server
node <atlas>/build/validate.mjs     # check the data contract; errors fail, gaps are the work list
node <atlas>/build/facts.mjs        # after opening viewer/probe.html: measurements worth a reviewer's look
node <atlas>/build/stamp.mjs        # after checking a diagram against its sources: record their state
```

A project that draws scenes with its own code adds a rendering provider in its test area; `workflows/render.md` says how it is discovered and built, and the atlas reads only its pages and manifest.

A project adds its own `build/discover.mjs`, which derives the inventory from that project's material; `workflows/build.md` says what it must and must not do.
