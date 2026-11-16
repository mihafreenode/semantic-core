# Proposing a control

Load when the change introduces a gate, approval, permission, threshold or any other rule that must hold before something may happen.

Two questions come before any work item is written, and they are separate questions: where the control sits, and whether it can be satisfied by the party it binds. A trial against an unrelated system got both wrong, and a later run got the second right and the first wrong anyway (`docs/reconnaissance-trial-medusa-2026-09-13.md`).

## 1. How many doors does the action have?

### Take the inventory before claiming the boundary

Three analyses of the same change placed a gate in one workflow's validation step and called it the chokepoint. A second admin route accepted an order id and invoked the fulfillment workflow directly, never passing through that validation. The third of those analyses is the instructive one: it reasoned about bypasses explicitly, proposed a mechanism against them, and stated in writing what its boundary did not cover — every habit this example asks for — and was still confidently wrong, because the boundary it bounded so carefully rested on an inventory it had never taken. It scoped the residual risk to internal programmatic calls while the uncovered door was a second HTTP route.

Thinking about entry points is what all three did. Writing down which ones were looked for, which were found, and what was read to find them is what none of them did. So the inventory is an artifact, not a habit:

```text
Capability: <the action being controlled>

Observed entry points
- <route / workflow / caller / subscriber / job / import / bulk path / UI action>
  evidence: <what was actually read>
  reaches: <underlying capability>
  proposed gate traversed: yes / no / unclear

Entry-point classes investigated
- <class>: <what was searched, and what it turned up>

Inventory status: proved complete / bounded but not proved complete / incomplete

Unresolved: <classes or paths not yet established>
```

Classes worth searching, in most systems with an HTTP surface: routes; direct callers of the underlying operation; other workflows or services that invoke it; subscribers and event handlers; scheduled and background jobs; imports and bulk paths; administrative and UI actions. This list is a prompt, not a taxonomy. It is what three runs against one system suggest is worth looking for, and the target system will have mechanisms it does not name — a message queue, a plugin surface, a database trigger, a support tool. Add the classes the evidence shows and say which you searched.

### The entitlement rule

**An analysis may call something the enforcement boundary only where the inventory supports the claim.**

Where completeness cannot be established, the conclusion is bounded to match: *"this gate covers the entry points observed so far, which are X, Y and Z"* — never *"this is the chokepoint"*. The bounded sentence is not a weaker version of the confident one. It is the true one, and it tells a reader what to do next, which the confident one does not.

An unenumerated path does not leave the analysis incomplete. It makes it confidently wrong, because the plan claims a boundary it does not have, and every estimate, test matrix and risk statement built on the claim inherits it.

### What the machinery cannot do for you

The frontier reports what the model has not reached. It cannot report a door nobody looked for, and nothing here can mechanically tell "only one entry point exists" from "only one entry point was read". That is exactly why the inventory is written down: the limitation is not solved, it is made visible. Where only one entry point is recorded, say which of those two sentences is true. They are different claims and the second is a thread.

## 2. Can the constrained party open the lock?

A complete inventory does not answer this, and a gate in the right place can still be no control. Ask, separately and with evidence: what writes this control's state, and who may call that writer?

In the first trial the analysis named the obligation, named the authority that could discharge it, and stored approval state in a field any administrator could write through the general order-update endpoint — bypassing the approval action, its actor record and any role rule added later. It passes every test the plan proposed while leaving the feature bypassable by exactly the population it was meant to constrain, and the estimate had been *reduced* on the strength of that storage choice.

Establish the writer and its callers from evidence, the same way as the inventory. And check that the mechanism you propose to restrict them with exists: a later run defended its boundary with a permission scope the target system had no concept of — no role field, no permission model, the scope name appearing nowhere in the source. A control resting on an invented primitive is not bounded, it is imaginary.

## What to record, and where

- **Observed entry points as propositions with evidence** — each route, handler or caller actually read — in the working model, not as a list in prose. A proposition can be contradicted by a later finding; a paragraph cannot.
- **Inventory completeness as an assumption** on the change analysis, attached to the work item that places the gate: *"the entry points recorded are the only ways to reach this capability"*, with `ifFalse` (another path exists and the control does not hold) and `settledBy` (a repository search of the named classes, a senior engineer, a test). Where a missed path would materially change the work, give it an adjustment so it composes into a scenario. The estimator brief renders assumptions with their dependents and prices the scenarios, so a bounded inventory reaches the reader of the deliverable instead of staying in the workspace.
- **What the gate does not cover**, explicitly, in the same words as the inventory status. A boundary stated without its gaps reads as complete.
- **Which quantity a threshold reads.** "Above €5,000" named one number in the request and several in the system: gross or net, stored or derived at read time, and moving with edits, returns and credits. Find out which, whether it can be filtered in a query at all, and what changes it after the fact.
- **Re-evaluation points.** Where the subject can change after the control passed — an edit, a return, a correction, a partial settlement — name the place re-approval would attach, or record that nothing does.
- **An open question when the authority does not exist yet.** "Who may approve" is a product decision only until the answer needs a role the system has no concept of; then it is modelling work, and the branch is priced or the estimate is wrong.
