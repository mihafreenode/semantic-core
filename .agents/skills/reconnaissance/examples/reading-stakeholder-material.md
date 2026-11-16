# Reading stakeholder material, and documenting an area for the people who own it

Load when the inputs include screenshots, annotated screenshots, informal notes, questions or requests from people who use or own the system, or when an area of the product is to be rendered as a page and later settled with them. The output is the same `WorkingModelInput` as `discovering-semantics.md`, plus zero or more change-analysis files, plus entries in the workspace's open-questions record, plus a page file (`title`, `roots`) for `node tools/recon.mjs document`.

## Triage every sentence before you record anything

Stakeholder material mixes five things that must not share a representation. Read the note sentence by sentence and put each where it goes:

| the sentence | what it is | where it goes |
| --- | --- | --- |
| "The role field shows *contact* and is greyed out" (or the screenshot showing it) | an observation of the running system | OBSERVATION evidence bearing SUPPORTS on a statement of what was visible |
| "Contacts belong to customers" | a claim about the present system or its domain | TESTIMONY evidence bearing on a proposition; the proposition stands CLAIMED until the repository bears it out |
| "Why is the selection disabled?" | a question | the open-questions record (`semantic-modeling/templates/open-question.md`), with who can settle it; usually also two or three competing propositions, each with its own evidence, none chosen |
| "An administrator must be able to add users of all levels" | a request: how somebody wants the system to behave | a change-analysis file: the request verbatim, a semantic delta (MODIFY the action, the authority, the screen); listed on the page under requested changes via `--request` |
| "Customer → users would be better as master-detail" | a design proposal about a screen | a proposal file, checked against the model with `node tools/recon.mjs propose`; never a proposition, never evidence for a relationship |

The failure this table exists to prevent: reading "must be able to add users of all levels" as documentation. Filed as DOCUMENTATION it licenses *asserts*, stands ASSERTED, is accepted for propagation, and the model now says the system does what the stakeholder wishes it did. Filed as TESTIMONY it stands CLAIMED and waits. Filed as a request it is a delta and never touches the current model at all. The third is usually right for a sentence with *must*, *should* or *would be better* in it; the second for a sentence in the present tense about how things are.

## A request is not a contradiction

"Administrators should be able to add any role" and "the selector is disabled" differ in modality, not in fact. Do not record the request as a CONTRADICTS bearing on a rule about the current system; that manufactures a dispute where there is a wish. A contradiction exists only when a stakeholder asserts something about the *present* ("admins can already do this in production") and the system shows otherwise; then the testimony bears CONTRADICTS and the disagreement is real.

## A design proposal is checked, not recorded

A proposed screen is the one kind of stakeholder sentence that has a perspective of its own. Write it as a proposal file: the screen's name, the proposer's words verbatim, the source, what the screen would show and offer (concept names as the proposer uses them), the structure its layout assumes (a master-detail of customers and users assumes a relationship between the two), and its presentation claims. Then

```bash
node tools/recon.mjs propose <proposal.json> <model.json> [findings ...] [--as markdown|html]
```

answers every label from the model: RESOLVED where accepted meaning is recorded, CANDIDATE where the model knows the concept and vouches for nothing yet, NAMED where it is a name and nothing else, MISSING where there is no such concept; for an offered action, who may perform it or a gap; for assumed structure, what is recorded between the two or a gap; presentation claims listed as presentation only. The proposal never enters the model. Each gap is a reading task (the area has not been read for this) or a product decision (the product does not have this), and the check says it cannot tell which; deciding is the owners' work, and a decision comes back as an `Acceptance`, a change analysis or a scenario, never as a proposition copied from the proposal.

## Screenshots

A capable agent can read the image; the model only needs the record to be honest about what an image is. Screenshots are also the honest way to get OBSERVATION evidence about a system you may not run: the system under observation is read-only, so what its screens show comes from screenshots people supply, not from starting it yourself.

- The screenshot is OBSERVATION evidence, provenance method EXTRACTED (the kernel's word for parsing an image), source the person or document that supplied it (`stakeholder/Document/notes-2026-09`), anchor a stable name for the image (`ui/Screenshot/users-add-new-record`), revision the application version if it is known and absent if not, `excerpt` what is literally visible: "Add new record dialog; Role reads 'contact' and is greyed; Customer is a dropdown; Update and Cancel". Say which environment and when if you can; a screenshot demonstrates one rendering on one system at one moment.
- The annotation on the same image ("why contact, and why is the choice disabled?", in whatever language the stakeholder writes) is a second evidence record with a different anchor (`stakeholder/Annotation/users-add-new-record`), kind TESTIMONY or, if it is a question, no evidence record at all and an open question instead. The anchor-uniqueness rule is satisfied because the two anchors differ.
- The screenshot bears on the statement of what was shown. It does not bear on the rule you infer from it. "The dialog fixes the role to contact" is DEMONSTRATED by the screenshot; "administrators may only add contacts" is a different proposition, and its evidence is the UI component condition that disables the field (IMPLEMENTATION, `ui/...`), the authorization policy (IMPLEMENTATION, `app/...`), a test, or nothing yet.

## Permissions are rules; layers bear on them

An application with a UI, a server and a database has at least three places that say who may do what, and they need not agree. State each permission once, as a rule: `AddUser REQUIRES AdministratorAuthority`, or "an administrator may add a user of any role". Then let every layer bear on that one proposition, SUPPORTS or CONTRADICTS, anchored under its own system role (`ui`, `app`, `db`, `tests`, `docs`). The page's enforcement-layer matrix then shows, per permission, which layers agree, which disagree and which are silent.

Do not write one descriptive statement per layer ("the UI restricts Add user to contact"; "the policy allows any role"). Each is true, each stands INFERRED, nothing disagrees, and the misalignment exists only in your head. Descriptive per-layer statements belong under Current UI behaviour for what the screen shows; the permission is a rule and the layers bear on it.

Why the selector is disabled is then not one question but three or four candidate propositions: a deliberate rule (look for documentation and tests), an authorization consequence (look for the policy the component consults), a UI condition (look for the component expression that disables it), a defect (nothing enforces it and nothing documents it). Record each with its own evidence and let standing sort them; record the open question with who can settle what the evidence cannot.

## Settling with the owners

The page is the agenda. Its Permissions matrix and Known discrepancies, grouped by who can decide each (`semantic-modeling/examples/authority-and-question-routing.md`), go to the people with standing. A decision comes back as:

- an `Acceptance` on the rule, provenance method CONFIRMED, the decider as source, the date and the reasoning in the note. The rule is now *settled*. Its diverging evidence stays, and the page shows the rule as settled with implementation diverging;
- a change-analysis file for each layer that must move to match the settled rule, so the second half of the method can size it;
- nothing deleted, no bearing edited. A settlement that rewrites history is indistinguishable from a model that was never wrong.

A `Resolution` is for something else: two genuinely different rules, both enforced somewhere, where nobody has yet decided which is intended. Then the decision is a refined proposition and a resolution naming it, and the conflict stays in the record.

Regenerate the page after settlement and post it as the authoritative version. Settled rules are marked; everything unsettled still carries its reconstructed standing rather than a borrowed authority.

## Keep confusable concepts apart

"User" and "Contact" may be one thing, two things, or a thing and a role. Record both concepts, a statement about the pair ("a contact is a user whose role is contact") with the schema or code that bears on it, and an open question if the evidence does not settle it. Do not merge them because the UI uses the words interchangeably; a merge destroys the evidence that they were ever distinguished (`core.md`, 7).

## Language

Stakeholder material arrives in whatever language the stakeholders write. Record excerpts verbatim in that language; name concepts in the canonical model language the workspace's language policy chose; render the page in the presentation language. A note in the stakeholders' language and a UI label in another are two pieces of evidence about one concept, and the policy says which word names it.
