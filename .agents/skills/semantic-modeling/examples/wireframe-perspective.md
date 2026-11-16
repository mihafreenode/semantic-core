# The wireframe perspective

Load when a sketch of screens is to be generated or hand-built from a model, when alternative organisations of a screen are to be explored, or when a screen wants something the model cannot say. The rules in `choosing-a-perspective.md` and `perspective-exposes-a-gap.md` bind here; this example is what they come to for one kind of perspective.

## What a wireframe from a model is

A deliberately low-fidelity sketch of what a screen means: what it shows, which actions it offers, what each action requires, forbids, triggers and records, and which states matter, each with its epistemic standing beside it. It explains the screen to someone who has never seen the application. It is not a design, not a specification and not a screenshot, and it says so on the page.

What it preserves: the information a screen reads, the actions it offers, their conditions and consequences, the states that matter, observed behaviour where somebody observed it, and every gap where the model is silent.

What it drops, and states that it drops: layout, ordering, wording as it appears on the real screen, density, navigation between screens, loading and error presentation, colour, typography, and the component structure of any implementation.

## A perspective is not a format

"Wireframe" is a reading of the model for the people who use its screens. HTML is one way to deliver that reading; a wiki page, an issue comment, Markdown or a printable file are others. In the machinery the two are kept apart: a perspective builds a technology-neutral document (`src/presentation/document.ts`: sections, prose, callouts, gaps, fields, actions, clauses, rules, evidence, standings, links) and never writes a tag or decides a layout; a deliverer renders that document into one format and never reads the model. When you build a sketch by hand, keep the same discipline in your head: decide what the screen says before deciding how it looks, and keep the two in separate files where you can.

## Two sources, one contract

**Over a reconstructed working model, the renderer exists.** `node tools/recon.mjs wireframe <page.json> <model.json>` renders one screen per VIEW concept in an area from its READS relationships and the relationships of the actions it shows. Every label carries its standing in brackets and the evidence that says so; every absence is a dashed box in words. Read it with `.agents/skills/reconnaissance/examples/reading-screens.md`.

**Over a domain designed forward and written as code, the forward machinery runs it.** `src/scenario` runs a scenario against a domain (ordinary TypeScript under `examples/`, see `examples/equipment-rental/`), and a screen declared as labels is resolved at any moment of the run: RESOLVED with the authority the value licenses, NOT_YET when a later moment answers, MISSING when nothing in the run does, WITHHELD for a viewer the label is kept from. `node tools/scenario.mjs` renders the story, the screen and the gap register; the register keeps a fixture gap (another story answers it) apart from a modelling gap (no story does). A sketch of a system that has no code yet is still hand-built, one low-fidelity page per scenario moment, under the same rules by hand; say which of the two you are doing, since a hand-built sketch that looks generated invites trust it has not earned.

## Rules for any sketch

1. **Semantic HTML that means the same without its stylesheet.** One main region; headings in a coherent hierarchy; real labels and controls for forms; a table with a caption for tabular data; a list for a list. A reader with styles turned off must still see what the screen shows and offers.
2. **Self-contained.** One inlined stylesheet, no script that computes meaning, no external stylesheet, font, image or URL. It has to open from a zip.
3. **Every epistemic distinction by a word, never by colour alone.** Standing, confidence, settled, observed, proposed, sample: each is a label or a sentence. A colour may accompany a word; it may not replace one.
4. **Labels, not values.** The sketch declares what it wants to show and takes the answer from the model with its authority attached. Where the model cannot say, render the gap in words and classify it (`perspective-exposes-a-gap.md`). Never fill a gap to make a screen look finished, and never change the model so that it does.
5. **Sample data is marked as sample** and chosen only to make a state legible. No sample identifier, value or date is authoritative, and the page says so.
6. **Low fidelity on purpose.** A polished surface invites acceptance instead of argument. Boxes, labels, plain buttons.
7. **Disposable.** Deleting every sketch changes nothing in the model, and a test can say so.

## Exploring alternatives

Alternatives are cheap to make and easy to mistake for decisions. Keep the discipline:

- Complete or confirm the baseline first: the sketch of what the model says now, or what the system does now.
- State each alternative's mental model in one sentence before writing any HTML: *This design organises the screen around ___ because ___.* An alternative without a sentence is a rearrangement.
- Declare each alternative's labels before drawing it, and check them against the model. Over a reconstructed model, `node tools/recon.mjs propose` answers what the screen would show, offer and assume, and exposes every gap; over a forward model, do the same by hand. A screen that wants what the model cannot say has found a gap, not a layout (`perspective-exposes-a-gap.md`).
- Reject alternatives that differ only in styling, spacing, toolbar placement, card arrangement or density. Two alternatives organise the work differently or they are one.
- Compare on information architecture, not appearance: clarity of the primary task; how much context is preserved while working; efficiency for a frequent user against discoverability for a new one; visibility of important state and feedback; behaviour at realistic density; how the screen collapses at a narrow width; consistency with what the model says; feasibility.
- Keep alternatives beside the baseline, never in its place:

```text
<area>/
    wireframe.html               # the baseline, generated or hand-built
    alternatives/
        README.md                # Option | Organising idea | Best at | Main tradeoff
        <option>/
            README.md            # the sentence, what it preserves, what it proposes to change, consequences
            index.html
```

- An alternative that is accepted changes the **model**: a new VIEW, a READS, an ACTION the screen should offer, a scenario that motivated it. Then the baseline is regenerated. The alternative's HTML is discarded or kept as a record of the decision; it is never maintained, and a fix is never carried from one sketch to another.
- A proposed change to a screen that people already use is a request, not a fact about the system (`.agents/skills/reconnaissance/examples/reading-stakeholder-material.md`).

## The cheapest useful medium

A sketch answers: where information belongs, what should dominate and what should stay visible, whether the work is one workspace or several guided steps, how several concepts compare, how a screen should collapse when narrow.

The real application, or a running prototype, answers: whether a complex control is usable, whether realistic data density changes the design, whether selection, focus, scrolling and live updates behave, whether an interaction is viable at all.

Use the cheaper one that resolves the uncertainty in front of you. Do not modify an observed application to answer a question a disposable sketch can answer, and do not trust a sketch on a question only the running thing can settle.

## Browser review

Open every sketch at a desktop width and a narrow one (1366 by 768 and 390 by 844 are calibration points, not requirements). Check that nothing is clipped, the document does not scroll sideways, every control and every gap is reachable, the hierarchy reads without styles, and the console is clean. Use Playwright when the workspace already has it; otherwise a browser by hand, and say which in the review note. Screenshots are diagnostics or evidence, never golden images. One correction pass is usual; stop after two unless a clear defect remains.

## What a wireframe never is

A design. A specification. A source of truth. A reason to change the model so that a screen looks finished. A place to fix something that belongs in the model. A wireframe that makes a user say "I would never work like this" has done its job; the answer is a change to the model and a regenerated sketch.
