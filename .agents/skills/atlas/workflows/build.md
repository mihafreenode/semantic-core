# Build a first atlas

Breadth first. The reviewer's problem is that they cannot see the whole; one perfect journey does not solve it. Get every screen onto a map with whatever drawing already exists, then connect real journeys, then deepen where review is happening.

## 1. Read the project before touching it

- Its agent guide and whatever it names as binding. Note where documents live, what is generated, what outranks a mock, which commands are the project's own, what must not be committed.
- Whether something there is already called an atlas, a catalogue or a gallery of screens. If so, `method.md`, "An atlas the project already has", applies before any naming.
- The state of the working tree. Changes that are not yours stay untouched and unstaged.

## 2. Take stock of what exists

Look for each of these and write down where it is, what identifies a screen in it, and whether it is generated:

- mock families: wireframes, designed mocks, prototypes, screens drawn inside manuals or brochures;
- registries: any machine-readable list of screens, states, use cases, findings;
- the running application: routable pages and where its navigation is defined;
- narratives: manuals, tutorials, guided demos, walkthroughs, journey tests;
- mappings the project maintains: screen to component, state to accepting test, screen to decision record;
- decision records and where screens are mentioned in them;
- captures of the running application, and whether anything says which scenario and viewport they show.

Prefer a registry to prose, and a generated registry to a hand-kept one. Count things; a number that surprises you is a finding.

If several families identify the same screens differently, choose the identity the project treats as primary and write a placement file (curated, authored once) that puts the others onto it. Mark placements you inferred as guesses.

## 3. Choose where the atlas lives and what it is called

Inside the project's documentation, next to the material it reads, under a name that cannot be confused with anything that exists. Copy `starter/` there, delete its `sample/` directory and empty its `data/`. Write `atlas.config.json`: `serveRoot` wide enough that every framed page and every linked source is under it.

## 4. Write the discovery script

`build/discover.mjs` is the project's own and is the only project-specific code the atlas needs. It:

- reads the registries and pages found in step 2, and never writes them;
- writes `data/derived/inventory.json` and nothing else;
- gives each state where its renderings are (`url`, and `hash` or `isolate`), a `digest` of the drawn slice, and the sources the project's own mappings supply;
- records why a rendering is missing where the project says why;
- fails loudly on a placement that points nowhere or a mapped drawing that is not found;
- writes through a temporary file and a rename;
- has a `--check` mode that fails when the committed inventory is stale;
- is deterministic: the same inputs give the same bytes, in any checkout of the same commit. Hash text with `build/digest.mjs`, never the raw bytes: a checkout that converts line endings must not see every drawing as changed. Run `--check` once in a checkout with the other line endings before trusting it.

Run it, then the check. Fix what the check reports before going on.

## 5. Open it and make the renderings honest

Start the server and look at one scene in both renderings, side by side.

- If the scene is cut from a larger page and looks squeezed or carries the page's navigation, set what to hide per rendering or per page family.
- If a designed page carries review chrome (a state switcher, notes, findings), hide it: the atlas provides those.
- Click a row in one rendering and confirm the same row is marked in the other. If the two renderings name rows differently, give rows a `data-key` in the mocks or adjust `selection`.
- Open a detail, switch rendering, and confirm it is still open.

At this point the reviewer can already browse and comment on everything that is drawn. Tell them.

## 6. Areas and links

- Name the areas and give each one sentence.
- Write the links a person would describe: the navigation the application has, the actions with consequences, the events that move them without their doing, the details that open. Take them from the project's navigation definition, workflow notes and journey tests. Give each its kind and the words of the action.

## 7. Scenarios

- Seed from narratives the project already has. A chapter that gives a situation, a drawn screen, why it shows what it shows, the action and the result is a scenario; link its figures as scenes and cite it.
- Then write a few end-to-end journeys a real person walks, following a journey test or a guided demo step by step, and the exceptions that change the path.
- Mark your own wording as draft, with its origin.
- Where a step has no scene, or a scene has one rendering only, record it on the step as a gap.

## 8. Purpose, where it is already written

For the scenes on scenario paths, fill `intent` from what the project states: a manual's explanation, a use case's goal, a decision record. Cite it. Leave the rest empty; the viewer shows the gap, and the count of scenes without a purpose is the measure of how far the cleaning of screens has come.

## 9. Decisions

Link accepted decisions that constrain a scene to it, with their record as source. Do not turn a comment into a decision yourself: a comment becomes a decision when its owner accepts it, and then it moves from the review file's concern into `decisions.json` with the date and the source.

## 10. Check, then break it

Run the check. Then rename a state in the source, or point a step at a scene that does not exist, and confirm the check reports it together with every step, link, comment and mark it strands. Undo.

## 11. Leave the project able to carry on

In the project, not in this skill:

- a README beside the atlas: what it is and is not, how it relates to what existed, the commands, the layers and who writes each, how to add a scenario, how to refresh;
- a line in the agent guide pointing at this skill;
- a report: what was built, counts, what was reused, the gaps (no rendering, no purpose, unreached screens, guessed placements, draft scenarios), and what was not verified.

## What goes back to the skill

Only a rule: the problem in general terms and how to handle it. If you cannot state it without a name, a path, an identifier or a fact of the project, it is a project note and stays there.
