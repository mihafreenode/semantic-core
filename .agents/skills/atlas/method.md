# Atlas method

Each rule below is followed by the failure it prevents. A rule whose failure you cannot recognise in the project in front of you is a rule to apply lightly, not to drop silently: say in the project's atlas README which ones you set aside and why.

## Vocabulary

| word | meaning |
| --- | --- |
| **area** | a part of the application a person would name: a product, a module, administration. Areas group screens on the map. |
| **screen** | one surface a person can be on or have open: a page, a panel, a drawer, a dialog, a wizard, a card. It has a stable id. |
| **state** | a condition of a screen that changes what a person understands, may do, or should expect: empty, loading, ready for review, refused, changed by someone else, read-only. |
| **scene** | a screen in a state, with the data shown, what is selected and which details are open. The unit a reviewer looks at and comments on. |
| **rendering** | one way of drawing a scene: wireframe, designed mock, a capture of the running application. |
| **scenario** | a person's goal and the path of scenes that reaches it, in the person's words. |
| **step** | one scene on that path, with what the person does there, what they should then see, and why. |
| **link** | a way from one screen or scene to another, with its kind. |
| **purpose** | for a scene: who is there, what they want, what they decide, what they need to see for that decision, what they need only on request. |
| **decision** | an accepted statement about how a scene or a rendering is to be. |
| **comment**, **mark** | what a reviewer said about a scene, and whether they have reviewed it. |

Use the project's own words in the atlas's content. These are the words for the atlas's structure.

## What deserves to be a state, and what does not

A condition is a state when it changes the person's understanding of the situation, the actions available, or the result they should expect. The address can stay the same while all three change.

An opened menu, a hovered row or a focused field is not a state. Giving each its own scene multiplies the atlas until nobody reads it.

*Failure prevented:* an atlas of two hundred near-identical scenes, or one that draws only the happy state and hides the five in which a person gets stuck.

## Links have kinds

| kind | meaning |
| --- | --- |
| `navigate` | the person goes to look at something else; nothing in the business changes |
| `act` | the person does something with a consequence: confirms, submits, publishes, removes |
| `event` | something happens without the person: a calculation finishes, a colleague changes the record |
| `open` | a detail opens over or beside the current scene and can be closed again |

*Failure prevented:* a map on which opening a record, committing it and being told that it changed all look like the same arrow, so a reader cannot tell where the consequences are.

## The purpose rule

For every scene on a scenario's path, write down: who is here, what they want, what they decide here, what they must see to decide, what they want only when they look closer, and what is diagnostic. Then the hierarchy of the screen follows, and so does every later argument about what to remove.

Cleaning a screen is not removing identifiers or lowering the count of data. A person may need a dense table. An identifier they search by belongs where they search. A limit, a consequence or an uncertainty that bears on the decision stays visible, in their language; only its internal name goes. The test is whether the information supports the work.

Where the project already states a purpose (a manual that says why a screen shows what it shows, a use case with a goal), cite it and use its words. Where nobody has, the atlas shows the gap. Do not write a purpose from the screen's contents: that only describes what is already there and justifies all of it.

*Failure prevented:* screens that are correct in every datum and useless as a whole, because every field had a source in the model and none had a reason to be on the main surface.

## Three layers

| layer | holds | written by | on refresh |
| --- | --- | --- | --- |
| **derived** | screens, states, where each rendering is, sources found in the project's registries | the project's discovery script | recomputed and overwritten |
| **curated** | areas, scenes with purpose and view state, scenarios, links, decisions, aliases, placements | people and agents, deliberately | never written by a script |
| **review** | comments and marks | reviewers, through the viewer | never written by a script |

A refresh can change what the atlas knows. It cannot change what somebody decided or said. If a discovery script ever needs to write a curated or review file, the thing it wants to write belongs in the derived layer under another name.

*Failure prevented:* the second run of an agent "understanding the application" again and erasing three weeks of review.

## Identity

- A screen id and a scene id are assigned names. If the project already has ids for its screens, use those exactly; do not mint parallel ones.
- A scene's default id is its screen id and state key joined. Authored scenes that add view state get their own id.
- An id is not derived from a file path, a component name, a route or a position in a list. Those move.
- When an id has to change, add the old id to the alias table. Comments, marks, steps, links and decisions follow the alias.
- A review mark remembers a fingerprint of what was reviewed: the content of the scene and of its drawings, not its name. When the content changes, the mark is shown as stale and the reviewer looks again. A rename is not a change, and neither is the way a checkout stores line endings: a digest that changes with the machine it was computed on makes every mark stale for a reviewer on another one.
- Anything left pointing at an identity that no longer exists is an error the check reports, and is kept. The check must not register a broken scene "so that the rest still works": tolerating the break hides every step, comment and mark that depends on it.

*Failure prevented:* a renamed component silently detaching the comments made on its screen; or a review mark that still says "reviewed" over a drawing that has since changed.

## One scene, several renderings

- The viewer hands every rendering the same scene. What differs is the drawing.
- Selection is recorded by a key a person can read (the visible name of the row), not by position or by an element's internal id, so the same selection can be shown in a rendering built differently.
- Opened details are other scenes, attached to the current one by `open` links. They stay open across a switch of rendering.
- A comment on an element is anchored by the element's visible label, for the same reason.
- Side by side, both renderings get the same logical width and are scaled to fit. Otherwise a desktop drawing is compared with a layout that collapsed only because it was given half the window.
- A page that draws a scene usually carries chrome of its own: a navigation rail, a state switcher, notes, captions. The atlas frames the scene only. Say per page family what to hide; and when the scene is cut out of a larger page, flatten the layout on the path to it, or it stays squeezed into the column the page had given it.
- One rendering can be served by more than one page family (a catalogue of states and a narrative manual may both hold wireframes). Chrome handling belongs to the page family, not to the rendering.
- A scene with no drawing in some rendering shows that, with the recorded reason. This is the list of what remains to be drawn.
- A capture of the running application is a rendering only when something says which scene, state and viewport it shows. A folder of images without that index is not material yet; say so and ask for the index, do not match pictures to scenes by their file names.
- Where the journeys people actually walk pass through screens that only one family draws, the switch is empty exactly where it matters most. Report that first; it is a finding about the project's material, not a defect to paper over.

*Failure prevented:* a "toggle" that is two unrelated galleries; a comparison that is unfair because the widths differ; a placeholder mock that looks like a decision.

## An atlas the project already has

If the project already calls something an atlas, a catalogue or a gallery of its screens, read what that thing is before naming yours.

- Find its definition and its authority: what it is the reference for, what outranks it, which of its files are generated.
- Adopt its identities and its vocabulary for screens and states.
- Layer on it. Add what it lacks (scenarios, links, purpose, review) in a separate place with a name that cannot be confused with it.
- Do not edit, move or regenerate its files, and do not restate its content: point at it.
- If your atlas and it disagree, it wins and yours is corrected.

*Failure prevented:* two things called the atlas, each partly true, and work that was accepted against one of them quietly diverging from the other.

## Scenarios

- Organise by what a person is trying to do, in their words, never by the domain model or the route table.
- Begin with a few end-to-end paths that a real person walks, then the exceptions that change the path: refused, failed, stale, changed by someone else, not permitted.
- A narrative the project already wrote (a manual chapter with a situation, what is seen, why, the action and the result; a guided demo; a journey test) is a scenario waiting to be linked. Seed from it, cite it, and say that the seed was mechanical.
- Wording you wrote yourself is a draft, marked as one, with its origin, until the owner reviews it.
- A step that cannot name a scene exposes a missing screen or state. Record the gap on the step; do not route around it.

*Failure prevented:* an atlas that is a tidy index of screens and still cannot answer how anyone gets anything done.

## The map

Show areas, screens and their condition at a glance: which renderings exist, how much is reviewed, where the discussion is. Do not draw every link at once; beyond a dozen it is a tangle. Draw the chosen scenario's path, and a screen's own links while it has the pointer or the focus. Long lists of sources fold by kind.

*Failure prevented:* a graph that is impressive for one screenshot and unreadable every day after.

## Sources

Link each screen and state to what the project already holds about it: the running screen's source, the decision records, the use cases, the tests that accept it, findings. Take these from the project's machine-readable registries where they exist, and from prose only when nothing better does. A mapping the project already maintains (state to accepting test, screen to component) is linked, never re-derived by guessing.

A placement you inferred from names is a guess. Record it as one and let the atlas show it.

*Failure prevented:* a confident web of links of which a fifth are wrong and nobody can tell which.

## The viewer

- No build step and no dependency for ordinary use. If the project forbids third-party assets at run time, so does the atlas.
- It is opened through a small local server that serves the project's files on one origin, reloads the page when a watched file changes, and saves the review file. It listens on the local machine only, serves only known text and image types, and refuses anything that looks like configuration or a secret.
- The reload is a full one, so an edit to the viewer itself shows too. Where the reader is lives in the address; what they selected and opened lives in the session; a half-written comment holds the reload back.
- The review file is written beside itself and renamed, and a save from a page that loaded an older revision is refused. A stale tab must not erase newer comments, and a failed write must not leave a truncated file.

## Checks

The check separates errors from gaps. An error is something the viewer would show wrongly or a reviewer would lose. A gap is honest incompleteness: no purpose stated, no rendering, a screen no scenario reaches. Gaps are printed as the work list and do not fail the check unless asked to.

Before trusting the check, break something on purpose (rename a state in the source, delete a rendering) and confirm it is reported with every dependent that it strands.

## Review: facts, findings, verdicts

Three things are said about a scene in review, by three kinds of speaker, and they are never merged.

| | said by | is | lives in |
| --- | --- | --- | --- |
| **fact** | a script, from a browser | a measurement: true of the drawing | `data/derived/` |
| **finding** | a reviewing agent | a claim, with a quotation of what is visible and the statement of intent it rests on | `data/findings/` |
| **verdict** | a person | agree, not a problem, intended, needs a decision | `data/review/` |

What each can settle:

| verified by measurement | needs judgment |
| --- | --- |
| overflow, clipping, alignment at each supported width | information hierarchy |
| which controls exist and are enabled in which state | whether a control belongs there at all |
| that a journey can be completed | whether the journey is the one the person wants |
| difference from an approved reference | whether the reference was right |
| a sentence that an agreed correction removed is still gone | whether a sentence is clear, or true of the domain |

- A passing measurement is never reported as good design. Say "no measured fault", and say which rendering was measured.
- A finding is a proposal until a person answers it. It is not written into the curated layer and it changes no drawing.
- A person decides each thing once. Findings that one answer settles are grouped into a question (`data/findings/queue.json`), and the answer to the question is the verdict of each of them; a finding answered on its own keeps its own verdict.
- A finding says what it was checked against: a static drawing, code read, or the running application. Only the last says anything about how the product behaves, and the atlas can show the findings that have not reached it yet.
- A finding quotes what is visible and names the statement of intent or lifecycle it rests on. Without the first it is an opinion; without the second it is taste.
- A reviewer reads the decisions recorded on a scene before challenging it, and lists them. The check refuses a finding that skips one.
- The critic is not the designer and not the builder, and is asked to challenge the mock as well as the build.
- Intent comes first. A critic that is not told what a scene is for criticises its appearance and its wording and stays silent about what is missing.
- A product question is escalated with its options. It is never settled by an assumption so that the loop can continue.

*Failure prevented:* a green run read as a usable screen; an agent's taste applied as if someone had agreed to it; a reviewer confirming that the build matches a mock that was itself the problem.

### Design intent is recorded when it is challenged

Writing down why every element exists is documentation nobody maintains. Record intent at two moments only: when a scene's purpose is stated, and when a finding is answered "intended". The second becomes a decision on the scene, in the person's words, and every later review must list it as considered.

A reviewer can then tell five things apart:

| what is on the screen | how it is known |
| --- | --- |
| intentional | a decision on the scene says so |
| an approved exception | a decision of kind `exception`, with the rule it departs from |
| an unresolved decision | a decision with status `open` |
| a regression | an agreed correction's check fails again, or a reviewed scene's drawing changed |
| an accidental artefact | none of the above, and no source asks for it |

*Failure prevented:* an interaction implemented correctly, its reason forgotten, and a later agent "fixing" it; or the opposite, every oddity defended as probably intended.

### Feedback is asked whether it is a class

When a person points at one screen, ask before fixing it: a principle, a shared component, a recurring shape, a rule nobody decided, or a preference that belongs to this screen? Search for the class with a written signature, and write for every candidate what about its context could make it not a problem. Propose the list; a person agrees to the class. See `workflows/review.md`.

A project's history of interface corrections is evidence of the same kind: each correction is a remark someone once made. Read the implementation before and after, keep confirmed remarks apart from intent you inferred from a diff, and do not assume a change was an improvement because it was made. Kept with the implementation as it was before the correction, and with the correction sealed away, such cases test whether a review method finds what people found.

*Failure prevented:* the same remark made twelve times on twelve screens; and its mirror, one person's preference on one screen applied everywhere.

## What the atlas does not claim

- That the running application matches a mock. Link the tests that say so; where there are none, say so.
- That a role shown in a scenario has those rights in production.
- That a drafted purpose or step is the product's intent.
- That a screen is "clean". It can show that agreed details are folded away and agreed information is visible; taste is not a check.
