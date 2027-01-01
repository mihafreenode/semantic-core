# Discovering requirements by comparing implementations

Optional when another independently developed system tackles the same task and a missed concern could change a decision. Start with one operation. Stop after a useful question or when the differences have no bearing on the task.

> What did somebody else think was important enough to implement, constrain, test or deliberately exclude that we never thought to ask about?

**Read both ways.** Pick a comparable use and note what each side promises. Look at boundary tests, defaults, limits, design decisions, rejected proposals and maintainer feedback. What does each protect that the other's requirements or model leave unmentioned? A test shows a case someone considered. A maintainer can explain a choice. Silence in the material you read leaves the question open.

**Find the smallest consequence.** Name the affected person, starting state, action and observable difference. Change one condition to make the difference disappear. If useful, compare the same history on authorised isolated copies under the [read-only rule](../SKILL.md). Record versions, settings, sources and what you observed separately from predictions. Match the workload when comparing costs. Look beyond final answers to delays, retained resources and effects on other people.

**Check independence for this question.** Different teams can share a specification, library, fixture or assumption. Which cases would both miss? Try an example derived from the user's task. Agreement alone cannot settle it, and a reference implementation can be mistaken.

**Decide what the difference supports.** A violation of an applicable promise is evidence of a defect. A justified local need without support suggests a missing capability. Two permitted choices may reflect a legitimate trade-off. Drop differences irrelevant to the local task. If the need or rule is unclear, record the scenario as an open question. Name who can settle it and what their answer changes.

Keep observations about each system with their own sources. An implementation can justify asking a question. Before adopting its answer, find independent grounds in a governing rule, demonstrated local need or responsible owner's decision.

## Example · Who gets the room?

Two booking systems hold a room for ten minutes. One tests that editing a booking restarts the clock. The other deliberately limits the total hold so someone else gets a turn.

A visitor starts a hold at minute zero and edits at minute nine. At minute eleven a second visitor asks for the room. One system still holds it and the other offers it. Without the edit both offer it. Our model says only “ten minutes”.

Ask the booking owner what protects someone still filling in the form and what bounds the next visitor's wait after repeated edits. Either priority could be defensible. Copying the timeout value would miss both questions.
