# Draw the bigger picture

Screens show a system one page at a time. Some questions cannot be answered from any single page: how the parts fit together, which states a thing passes through and what may be done in each, why an option is or is not offered. A few small diagrams answer those questions, for a newcomer and for an expert at once.

Read `method.md` first. This workflow adds diagrams to an atlas that already has screens and scenes.

## Start with three kinds, and add a fourth only when a question forces it

| kind | the one question it answers | boxes | connections |
| --- | --- | --- | --- |
| overview | What are the major parts, who uses them, what passes between them? | people, what the product does, what it keeps, outside systems, in bands read top to bottom | what passes, named as the user would name it |
| lifecycle | Which states can this thing be in, and what may be done in each? | states, in the user's words; a state nothing leaves is drawn as final | the action as the user knows it, who may do it, under what condition |
| decision | Why does this outcome occur? | yes-or-no questions in plain words; outcomes marked possible or not possible, each saying what the person can do next | the answers |

Do not produce every kind for every thing. A diagram exists because someone asks its question. Write the question down before the first box; a diagram without a stated question cannot be checked for answering it, and the validator refuses it.

Candidates for a lifecycle: a thing whose state decides what a user may do, and which appears on more than one screen. Candidates for a decision diagram: a control that is sometimes missing or disabled, a refusal a user meets, a question that recurs in feedback ("why can I not …"). One overview per product area is usually enough.

## A diagram is data, never a drawing

`data/curated/diagrams.json` holds boxes, connections, sources and what is not known (`contract.md`). The viewer lays it out. Nobody positions a box by hand, so two diagrams cannot drift apart in style, and a diagram can be checked, compared with another, and compared with the screens.

One visual language, fixed in the viewer: a shape and a colour mean the same thing in every diagram, and the legend under each diagram shows only the kinds it uses. Borrow freely from established notations for what readers already recognise (a rounded state, a pointed question, an arrow for what follows), and do not chase notation purity: nobody outside the profession reads a guard in brackets.

## Rules of writing

- **Plain words.** The label a user would say. The code's own name for a state belongs in the box's summary, for the expert who needs to find it. No class, table, service or field names on the canvas.
- **Small.** At most a dozen boxes. A larger subject is two diagrams: the overview box carries `detail`, the id of the diagram that looks closer. A label that does not fit three short lines is too long to be a label; shorten it and put the rest in the summary.
- **One name for one thing.** A state named in a decision diagram carries `ref` to that state in its lifecycle and uses the same name. The validator reports a reference that uses another name.
- **Every box and connection names its source**, or is marked `uncertain` with one sentence saying what is not established or which sources disagree. Where sources disagree, draw the disagreement as uncertain. Do not pick a side; put the question in the diagram's `unknown` list with who could answer.
- **Do not reproduce the code.** A diagram that has one box per class or one arrow per call is the code again, harder to read. The test is whether a person who has never seen the sources understands the subject faster from the diagram than from them.
- **Link outward.** A box lists the scenes that show it. From a scene the atlas links back to every diagram it appears in. A reader moves from the overview into a lifecycle, from a state to the screens that show it, from a screen to why a control is absent.

## What a reader test found that no script did

Recorded from the first real use; write these in from the start.

- **A connection in a lifecycle is a change of state of that one thing.** An action that creates a second thing and leaves this one as it is must not be drawn as an arrow back to an earlier state. Readers take the arrow literally. Say it in the state's summary.
- **Do not string several things into one lifecycle.** A run, the result it produced and the publication of that result are three things with three lifecycles, even when one screen shows them together. The diagram that mixed them was the one the reader could not answer questions from.
- **Two lifecycles may see one moment under two names** (a document "handed over" and its review "open"). Keep both names, say so in both summaries, and connect them with `ref`.
- **A refusal is labelled with the finding**, the reason it is not possible. The remedy goes in the summary. A refusal labelled with an action reads as an instruction.
- **The label must not mislead on its own.** The canvas shows labels; summaries appear on request. Ask the reader which answers they would have got wrong from labels alone, and fix those labels.
- **A summary must not claim more than the boxes show.** "Nothing leaves but X" above a diagram that draws two other things leaving is a contradiction the reader finds at once.
- **Uncertainty has to be the same everywhere.** A point marked not established in one diagram and stated flatly in another is a contradiction. When marking something uncertain, search the other diagrams for the same point.
- **A state shown on several screens offers an action on one of them.** Compare permitted actions with drawn controls across all the scenes of a state. Per scene, the comparison is mostly noise. Give a connection a `control` with the exact wording drawn when its plain-language label differs, and set `actor` to a person from the overview only for what a person does.

Putting the pieces together also surfaces things no single source says: a state the documents call final that the code recomputes on every read, a step the documents give to a role whose permissions do not include it, a state defined and never set. Record each as uncertain with both sources, and report them to the owner as findings in their own right. In that first run they were worth more than the pictures.

## Who writes and who checks

Three roles, kept apart, as in `workflows/review.md`:

1. **An author** derives the diagrams from the project's sources in their order of authority, and reports what only became visible when the pieces were put together, and what was left out to stay small.
2. **Scripts** check what can be measured (below).
3. **A reader who has not seen the sources** is given each diagram's data and its question, and answers the question in their own words from the diagram alone, lists what they could not tell, and names anything that looks wrong or contradictory between diagrams. Then a **verifier** compares that answer and a sample of boxes and connections against the cited sources. A diagram whose reader gives a wrong answer is misleading, however correct each box is.

## What is checked mechanically

`validate.mjs`:

- every box has a known kind, a label that fits, and a source or an uncertainty; every connection ends at boxes; every scene and source path exists; `detail` and `ref` resolve
- a lifecycle state drawn as final has nothing leaving it; a state with nothing leaving it is final or a transition is missing
- a question has at least two answers; an outcome leads nowhere
- a scene is listed under one state of a lifecycle, not two
- size limits
- **staleness**: `build/stamp.mjs` records a digest of every source a diagram cites. When a cited source changes, the check names the diagrams that may be affected. Stamp after comparing the diagram with the changed source, never to silence the check.

The viewer measures the drawn result and prints what it finds under the diagram: labels that do not fit, connection labels that overlap each other, sit on a box or run outside the picture, too many connections crossing or going around the outside, disconnected boxes, boxes with no source.

`facts.mjs` uses lifecycles as evidence about screens: for a scene listed under a state it reports an action drawn on the screen that the lifecycle does not permit from that state, and a permitted action that no rendering of the scene offers. The comparison is by name, so a control worded differently from the diagram is reported too; that is a naming difference to settle in one place or the other. These are facts for a reviewer, with the same standing as any other measurement.

## Later verification

The data is a small labelled graph with sources. That is enough to export a lifecycle to a model checker or a decision diagram to a table when a question justifies the effort, and nothing here chooses a formal language or a solver. Do not add fields for a formalism nobody is using yet.

## Limits to state every time

- A diagram is an authored reading of the sources. Its boxes can each be right and the whole still mislead; only a reader's answer tests that.
- Staleness detection is by file. A changed file may not affect the diagram, and a behaviour can change in a file the diagram never cited.
- The lifecycle-against-screen comparison matches names on drawings. It cannot see whether the running application enforces the transition.
