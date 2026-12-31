---
name: change-assurance
description: Use when finishing implementation before a PR, writing or revising a pull request title and description, implementation handoff or engineering review summary, or planning proportionate verification of a software change. Help a busy reviewer decide where to look first. Never grants approval.
---

# Change assurance

Write the PR a reviewer can act on before opening the diff. Give them a title and a paste-ready description. For a handoff, lead with the next person's decision. Respect the project's template and the requested language. Do not post or edit a live PR unless asked.

## Choose the starting point

**Finishing implementation or preparing a change for review?** Before drafting, take a short [pre-review investigation](investigation.md) pass on the actual candidate, even if the commits contain no verification work. Use the existing tests as a starting point. For a consequential change, try to falsify the assumption that most affects the reviewer. Bring the result into the PR.

**Writing from supplied material only?** Stay within that evidence. Do not silently run an investigation, claim someone else's run as yours or fill a gap with an imagined outcome. For a proposal, distinguish predictions from observations of an old system or prototype.

## Write for the first minute

**Title.** Name the observable change in the project's terms. Use a scope if it helps someone find the right reviewer. Avoid claiming a fix the evidence still disputes.

**Opening.** In the first sentence put the most important thing a reviewer should inspect or decide and why it matters. Be specific enough to act on without following a link. If the patch still fails, say so here. If it is routine, just say what changes. Never manufacture a concern to fill a heading.

**Give enough context to judge it.** Explain why the change is needed, the relevant before and after, and what must stay true. Lead the reader to the critical path, file or decision owner. Surface the assumption that most affects confidence and how it fared. A concrete failing sequence usually earns its space before a test count. Do not narrate the development session.

**Show what supports the claim.** Pair a meaningful result with its scope and a stable link, run ID, command or short replay. Say which revision failed and whether the same case passed after repair. Separate actual execution from inspection, supplied reports and proposed checks. State what remains unverified when it changes the decision. A test cannot settle a product choice. Name the responsible person or role if known.

Use ordinary prose or a few short bullets. Keep the primary concern visible above supporting detail. Cut routine green checks, generic risks and empty sections. A tiny change may need only a title and one sentence with the check. For larger changes link long evidence instead of pasting it. Keep confidential material within the owning project. Only cite paths, runs and decisions that exist.

## Read it once as the reviewer

Cover everything after the opening. Can you tell what changed and where to spend attention? Then read the evidence. Could someone mistake a past failure for a current one, a planned run for a result, or a passing model for proof about a live system? Fix that wording. Leave approval to the reviewer.

## Examples of scale

Synthetic examples. Adapt the shape to the evidence.

> **Keep the export filename when retrying a download**
>
> Review what happens when two tabs retry the same export. Both can now write the same filename and the second can replace the first.
>
> The patch reuses the original name so a retry is easy to find. In the two-tab replay both saves selected the same path. The single-tab check passed. The desktop owner needs to choose between prompting and keeping both copies.

> **Correct the unit on the duration chart**
>
> Changed the axis label from seconds to milliseconds. The rendered example now shows 250 ms for the unchanged value 250.

## Further guidance

Use [Choosing a check](checks.md) when a verification technique or its limits are unclear.

Reuse existing work. Follow specification-assurance for governing text, architecture for design trade-offs, reconnaissance for existing behaviour and impact, audit for supplied evidence against expectations and repository-method for durable decisions and reviews. Link the relevant result without starting unrelated workflows.
