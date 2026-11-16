# Reading screens: what an existing user interface tells the model, and what it cannot

Load when UI source (pages, components, templates, layouts), screenshots, or the screens of a running system are among the evidence, or when a sketch of an area's screens is wanted from the reconstructed model. The output is the same `WorkingModelInput` as `discovering-semantics.md`, with the UI's artefacts anchored under their own layer, plus the rendered sketch (`node tools/recon.mjs wireframe`). Screenshots and stakeholder annotations follow `reading-stakeholder-material.md`; this example is about what a screen itself can bear witness to.

## A screen is evidence of three different things

A screen never enters the model as a proposition. It is a VIEW concept, and its artefacts are evidence that bears on propositions of three kinds:

| the screen | what to record | evidence |
| --- | --- | --- |
| shows something | `View READS Entity`, `View READS State`, `View READS Record` | the component or template that renders it, `ui/Component/...`, IMPLEMENTATION |
| offers a command | an ACTION concept and `View READS Action` (the page renders "shown by") | the button, menu entry or handler, `ui/Component/...`, IMPLEMENTATION |
| guards a command | a bearing at the `ui` layer on the *one* permission rule, `Action REQUIRES Authority`, or on `State FORBIDS Action` | the authorisation wrapper or disabled condition, `ui/Component/...`, IMPLEMENTATION |

The third row is where reading screens goes wrong. A disabled button is not a rule; it is the user-interface layer's opinion about a rule, and the server and the database have their own. State the permission once and let each layer bear on it under its own anchor system (`method.md`, "Evidence is what was read, run or seen"). The product page's enforcement-layer matrix then shows which layers agree, which disagree and which are silent. One descriptive statement per layer ("the UI hides Approve for clerks") hides the disagreement in plain sight.

## What to look for on a screen

Read a screen for meaning, not for widgets. In roughly the order a user would meet them:

- **Purpose and user.** Who reaches this screen and to do what. The route, the menu entry that leads here and the authorisation wrapper on the page are the evidence; the answer is the VIEW's description and, where a role guards the page, a `View REQUIRES Authority`-shaped statement about the view.
- **Information hierarchy.** Which entity the screen is about, which are its parts, which are context. A primary record with a list beneath it is usually `Entity HAS Part` with the cardinality the schema states; the screen is IMPLEMENTATION evidence for the read, the foreign key is SCHEMA evidence for the shape.
- **Navigation.** Where links and route parameters lead. A route parameter names what the screen is about and is evidence for a `READS`; a link to another screen is a statement about the two views, since the model has no relation between screens and should not acquire one until a scenario needs it.
- **Actions and their consequences.** Buttons, menu commands, confirmations. Each is an ACTION; what the handler does is where `TRIGGERS`, `RECORDS_IN` and `REQUIRES` come from, and the handler is `app` evidence when it runs on a server and `ui` evidence when it runs in the client.
- **Selection, filtering and search.** What a list can be filtered or sorted by tells you which states and attributes matter to the people using it: reads, and sometimes STATE concepts the domain names.
- **Forms, defaults and validation.** A validation message is a RULE statement about the entity, with the client-side validator bearing on it at `ui` and the server-side validator, if any, at `app`. A default is a statement too. A message's wording goes in the excerpt.
- **Dialogs and confirmations.** A confirmation before an action is a statement that the action is consequential, about the ACTION. It is not a concept.
- **States: loading, empty, error, disabled, read-only.** Only a state the domain names (Draft, Approved, Overdue) becomes a STATE concept. A spinner, an empty-list message or a read-only rendering is presentation unless a scenario's sentence becomes unsayable without it; record what makes a screen read-only as a `FORBIDS` or `REQUIRES` candidate instead.
- **Permission differences.** Anything rendered or hidden by role: the evidence for the enforcement-layer matrix's `ui` column.
- **Custom or opaque widgets.** Record what the widget appears to do as an UNSUPPORTED statement, or as a SUSPECTED one when only its name says so, and an open question with who can settle it. Never invent behaviour.

Stop when another agent, given the model and the sketch, could say what each screen shows, offers and guards, and where the evidence for each ends. Do not document a widget's geometry, its component tree or its styling; none of that is meaning.

## The reverse mapping

What a widget is for, not what it is:

| you see | record | never |
| --- | --- | --- |
| a list or grid of X | `View READS X`; a column is a `HAS` only when the schema also shows it | an entity per column |
| a toolbar, menu or row of buttons | one ACTION each, `View READS Action` | a concept for the toolbar |
| a button hidden or disabled under a condition | the condition as a candidate `State FORBIDS Action` or `Action REQUIRES Authority`, INFERRED from the component | a rule with the component as its only witness |
| a form with validation | RULE statements about the entity; the client validator at `ui` and the server validator at `app` bear on the same proposition | a statement per layer |
| a confirmation dialog | a statement that the action is consequential | a concept |
| a tab, wizard step, drawer or panel | presentation; a separate VIEW only when it reads different meaning | a view per tab |
| a badge, colour or icon carrying state | a STATE only where the domain names it; record the label's text, never its colour | a state named after a colour |
| a route parameter | evidence for what the screen reads | evidence for what the entity means |
| a widget you cannot read | an UNSUPPORTED statement and an open question | fabricated behaviour |

Do not translate the framework. A component hierarchy is not a concept hierarchy, a grid does not imply an entity, a page does not imply an area, and a client-side check does not imply a rule. The sketch a later agent renders from the model must be understandable by someone who never saw the original stack, and so must the model.

## Three kinds of screen evidence, and what each licenses

| evidence | kind and method | anchor | standing it gives |
| --- | --- | --- | --- |
| the component or template source | IMPLEMENTATION, EXTRACTED | `ui/Component/<name>` | INFERRED: the code appears to do this |
| a screenshot somebody supplied | OBSERVATION, EXTRACTED | `ui/Screenshot/<stable-name>` | DEMONSTRATED for what is literally visible, on one system at one moment |
| a screen you observed in a browser | OBSERVATION, OBSERVED | `ui/Screen/<route-or-name>` | DEMONSTRATED for what you saw, on the environment the excerpt names |

A screenshot or an observation demonstrates the rendered state, not the rule behind it. "The Approve button is greyed out" is DEMONSTRATED by the screenshot; "clerks may not approve" is a different proposition whose evidence is the component condition, the server policy and a test. Say in the excerpt which environment, which account or role, which viewport and when: a test-environment quirk observed at one width will otherwise read as production behaviour.

Browser observation is subject to the third overriding rule. The system under observation is read-only, and starting it is a write against whatever it owns. Observe screens only on a copy with a disposable database, on the decision of the person directing the work, taken per case, and name that environment in the OBSERVATION record. Screenshots people supply are the default way to know what a screen shows; when you cannot have either, the component source is what you have, and INFERRED is the honest standing.

## Rendering the area as a sketch

```bash
node tools/recon.mjs wireframe <page.json> <model.json> [findings.json ...]
```

The same page file as `document` (a title and root concepts). One self-contained HTML page: one low-fidelity screen per VIEW in the area, what it shows as labelled fields, what it offers as buttons that jump to their consequences, what each action requires and when it is forbidden, what was observed on a running system, every label with its standing in brackets, and every absence in a dashed box in words. Read the gaps as reading tasks or questions:

| the sketch says | do |
| --- | --- |
| "Nothing recorded: no relationship says what this screen reads" | read the component and record its reads, or record that it was not read |
| "Authority not recorded" on an action | read the policy or the wrapper; if nothing guards it, record an UNSUPPORTED statement saying so |
| "No screen in this area shows X" | decide whether X is a system action or whether the screen that offers it is unread; do not guess, list it |
| "No observation of this screen" | ask for a screenshot, or record that none exists |

The sketch and the page are two perspectives on one model and are handed over together: `node tools/recon.mjs portal <page.json> <model.json> [findings ...]` publishes both as one self-contained page for the area, with one evidence index. Where the sketch is wrong, the model is wrong: fix the model and regenerate; never edit the HTML. Where a stakeholder wants a screen to be different, that is a request and goes to a change analysis, never into the model as a fact (`reading-stakeholder-material.md`). Exploring alternative organisations of a screen is forward work and follows `.agents/skills/semantic-modeling/examples/wireframe-perspective.md`.

## Browser tooling

Two things benefit from a scripted browser: opening a generated sketch at a desktop and a narrow viewport to check that nothing is clipped, nothing overflows sideways, every gap is visible and the console is clean; and, only where the person directing the work has authorised running a copy, observing the system's screens as OBSERVATION evidence with bounded waits.

Look for what the workspace already has before proposing anything: a Playwright configuration file, a Playwright package in a manifest or a test project, or a Playwright skill among the workspace's own skills. If one is there, use it for both purposes and record viewports, states inspected and any defect in the workspace's validation note; screenshots are diagnostics, never golden images. If none is there, say once in the completion report that adding Playwright to the workspace would let sketches be opened and screens observed mechanically, and leave the decision to the person directing the work. Never add it to the pinned semantic-core tree, which carries no browser dependency on purpose: the sketch is a projection of meaning, and its structure, gaps, self-containment and reproducibility are what semantic-core tests.

## Technology notes

The tables above are technology-neutral by design. Where a stack's constructs map onto them in a way worth writing down once, a note in `technologies/` does that and nothing more: it names constructs and points at the row each belongs to. Load one only when that stack is in front of you. A note never adds a concept kind, a relation, an evidence kind or a layer; if a stack seems to need one, that is a finding for the skill, not a line in the note.
