# Article outline · Formal methods for the rest of us: what I’d ask my coding agent much earlier

**Editorial plan only · 2026-12-31 · provisional title.** Based on the [reviewed research](REVIEW.md) at 793c43e. The [supplied draft](evidence/original/All-ten-bugs.md) remains a source. The section headings, prompts and length allocations below are proposals. No article copy or publication decision.

## Editorial direction

**Reader.** A working engineer who uses a coding agent, can follow a short Python condition and has never asked a solver a question. Make the central argument checkable with pencil and paper. Keep running Python optional and Z3 one step further in.

**Through-line.** Start with tests that catch all ten deliberate edits while missing a defect in the original function. Follow the defect backwards. First ask for an actual loading, then challenge the assumptions behind the proof, then ask what the caller can know and what a yes authorises. End by turning the examples into acceptance questions an engineer can ask before agreeing to the function.

**Reader takeaway.** A repeatable way to investigate one decision. Ask for a counterexample, demand a witness for a yes, check what the search excluded, and take the unresolved choice to the person who owns it. Introduce each formal term after the reader has used the idea. Keep the agent’s contribution visible through concrete requests, outputs to inspect and places where the engineer must exercise judgement.

**Shape.** Aim for roughly 2,400 words across eight short sections. Spend most of the space on examples. Each section below gives a working question, a reader activity, an evidence boundary and a reason to move on. Follow the discovery sequence rather than the B numbers. Describe the sequence as editorial reconstruction. B7 was a retrospective experiment.

## Three shipments to keep in view

Two identical empty trucks, ten pallet spaces each, one trip apiece. Start with whole orders. Either truck can stay empty. In the later split variant, move only whole pallets. Treat release as an invented permission flag introduced in section 5.

| Orders | First use | Return to the case for | What the reader should be able to check |
| --- | --- | --- | --- |
| 5, 6, 6 | Opening puzzle | Necessity, splitting and the conflicting demands on one yes | Seventeen spaces suffice in total. Every pair needs at least eleven. With splitting, load 5 + 5 and 1 + 6. |
| 1, 1, 11 | Positional tests | Generator blind spot and the separate order-size policy | A whole eleven cannot fit. With unrestricted pallet splitting, load 1 + 1 + 8 and 3. |
| 5, 5, 6 | Positive loading witness | Exact boundary, then release withheld and granted | The two fives fill one truck. The physical plan stays the same when permission changes. |

These are the [B7 cases](evidence/b7/spec/cases.csv). The four- and five-order shipments in section 6 deliberately extend the problem. Keep the other numerical examples in the linked research unless they do a different job.

## Act I · How a convincing test suite misses the decision

### 1. What would we do with a yes? · 180 words

- **Opening move.** Put the operator’s question and the shipment 5,6,6 beside the candidate’s two checks. Ask the reader to predict the return value, sketch a loading and decide whether to call the customer. Allow a pause before giving the answer.
- **Reveal.** Every order fits individually and 17 ≤ 20. No pair fits. A yes might put the order on a planning list. An exact whole-order decision must say no. Leave the customer commitment unresolved.
- **Ask the agent.** “Find two things the caller could mean by yes. Give me one shipment where those meanings matter.”
- **Boundary and transition.** Identify the example as a deliberately flawed teaching exercise built with an agent. The [written rule](two-trucks/RULE.md) is clear about feasibility. The ambiguity concerns the use of the answer in the surrounding hypothetical application. How did this code earn so much confidence?
- **Support.** [P1 and D17](CLAIMS.md), [B7 obligations](evidence/b7/README.md).

### 2. Which mistakes would our tests notice? · 260 words

- **Show one edit.** In a disposable copy omit the third order from the maximum. Let the reader move the eleven from first to third position. Keep the total check unchanged. Explain why an oversized order can now pass.
- **Run the experiment in miniature.** Five examples catch eight of ten curated edits. Two added positions catch the remaining two. Restore the original code every time. For each edit require an input where the original was correct and the edit broke it.
- **Ask the agent.** “Change one check at a time. Show me a real regression for each change and tell me which existing test notices.” Name mutation testing here.
- **Second challenge.** Shuffle the three orders. The answer should stay the same. Name this a metamorphic property. A symmetric mistake survives every shuffle. Bring back 5,6,6 to expose that limitation.
- **Boundary and transition.** The same ten edits were reused. Ten out of ten describes this list. The original defect remains. What could supply an answer independently of the candidate?
- **Support.** D1–D3, [edits and examples](two-trucks/run.py), [observed outcomes](two-trucks/results.txt).

### 3. Can you show me the loading? · 350 words

- **Give the reader a small oracle.** Three orders, two truck choices per order, eight possible assignments including unused trucks. Search until a witness appears or all possibilities fail. Show the successful 5,5,6 plan beside the failed 5,6,6 attempt. Check a witness by subtracting quantities from each truck by order position.
- **Ask the agent.** “Work from the rule alone. Try every assignment on tiny inputs. Compare answers and shrink the first disagreement to something I can check by hand.” Explain differential testing after the comparison.
- **Put numbers in context.** The original function falsely accepts 200 of 10,000 ordered inputs with each size and capacity independently ranging from 1 to 10. At capacity ten, 5,6,6 has minimum disagreeing total. Avoid calling it the smallest case across all capacities.
- **Separate the two investigations.** The original assistant wrote both versions. Later a fresh session given only the rule and task instructions derived the sorted test. One of its nine tests caught the defect. If space permits, give its 4,4,4 at capacity six as a one-line alternative. Omit the second grid from the main text.
- **Derive the exact whole-order rule.** At least two orders share a truck. If the lightest pair cannot fit, no pair can. Otherwise place them together and the largest alone, provided it fits. Name necessity and sufficiency here. The construction earns the yes.
- **Transition.** We can now state exactly what we believe. What would make a proof of it fail?
- **Support.** D2, D3, D5, P1, [B2 freeze and comparison](evidence/b2/README.md), [replay qualification on early exit](EXPERIMENTS.md).

## Act II · What did we actually verify?

### 4. Can we break the proof? · 360 words

- **Keep the solver question small.** Ask whether any positive integers make the repair disagree with the eight assignments. Explain what unsatisfiable means for this question. The preceding hand argument should still carry the reasoning if the reader skips Z3.
- **Ask the agent.** “Remove the largest-order check. Predict which shipment should now fail. Can that shipment reach the test or proof?” Reuse 1,1,11. Distinguish the weakened repair from the earlier mutation of the original screen.
- **Reveal the hidden limit.** At capacity ten, the original grid stops at size ten. All 1,000 cases miss the absent check. Extending only the size bound to eleven exposes 135 false acceptances among 1,331 cases. The full original grid does include oversized orders at smaller capacities.
- **Repeat the logic in the solver.** Assuming individual fit makes the deleted check redundant. Remove the premise and the solver can distinguish the rules. If giving the exact recorded solver witness, use 1,1,4 at capacity three. The eleven-pallet case is its hand-checkable analogue.
- **One optional proof-control paragraph.** Change both sides to reject exact fits. Both can agree while rejecting the legal 5,5,6 loading. Label that illustration as derived. B4’s actual hand probe was 1,1,1 at capacity two. Keep the duplicate-query demonstration as a linked exercise if space is tight.
- **Boundary and transition.** The solver checks the mathematical encoding. The Python program, assumptions and intended action require their own checks. What if the dispatcher changes just one rule?
- **Support.** D4, D6, D10–D12, [B1 paired grids](evidence/b1/README.md), [B4 controls](evidence/b4/README.md), [SMT queries](two-trucks/proof.smt2).

### 5. What changes if we can split an order? · 370 words

- **Return to the opening.** Ask the reader to load 5,6,6 again. Show the split of one six into five and one. The original screen now happens to give the right answer on this shipment.
- **Challenge the apparent fix.** Revisit 1,1,11. If no separate size cap applies, it fits by splitting the eleven. The screen says no. Ask separately whether pallets may travel apart and whether the business accepts an order larger than one truck.
- **Explain the reversal.** Under whole orders, passing the screen is necessary and insufficient. Under unrestricted pallet splitting, a pass guarantees a loading, yet some loads fit even when the screen says no. Fill one truck in order, send the remainder to the other. The total decides feasibility. At most one order crosses the boundary and the planner chooses which. Adding a separate size cap makes the screen exact for that policy.
- **Introduce permission.** Hold the 5,5,6 plan fixed and toggle release. Physical feasibility cannot change. A proposed commitment requiring release must change. The four numeric inputs cannot determine that action.
- **Ask the agent.** “Write down each proposed meaning of yes. Which examples separate them? Which meanings always return the same bit?” Use the three shipments as a short conversation guide. Shortlisting and capped split feasibility agree numerically but authorise different actions. Ask the owner what follows.
- **Boundary and transition.** Keep the six-predicate matrix and minimality proof in the notes. Release and splitting are hypothetical variants. If the action is now clear, can the proposed input even support it?
- **Support.** D8–D9, D17–D19, P3, P6, [B3 construction](evidence/b3/README.md), [unanswered worksheet](evidence/b7/DISPATCHER.md).

## Act III · Ask before agreeing to the interface

### 6. Could the code possibly know? · 340 words

- **Reset the rule explicitly.** Return to whole orders, now allowing more than three. At capacity ten, offer only count, total and largest order. Withhold the underlying orders until the reader predicts whether four orders totalling twenty with a largest of eight fit.
- **Expose the collision.** 2,8,5,5 loads as 2 + 8 and 5 + 5. For 4,4,4,8 the eight must travel alone and twelve remain. The planner received the same fields.
- **Let the proposed fix succeed.** Add the smallest order. For exactly four this suffices. Either the largest travels alone or we can pair it with the smallest and test the remaining pair by subtraction. If explaining why, include the argument that two of the three larger orders must share. Link the full proof.
- **Let the fifth order undo the guarantee.** Both shipments have five orders, total nineteen, largest six, smallest one. Load 1,2,4,6,6 as 1 + 2 + 6 and 4 + 6. For 1,1,5,6,6 each six needs a separate truck and the five has nowhere to go.
- **Ask the agent.** “Construct two requests identical in every field we plan to send but requiring opposite decisions. Show a loading for one and why the other fails.”
- **Series connection, one short aside.** In [Design for incrementality](../design-for-incrementality/src/sections/02-two-histories.html), two balances of twelve can react differently to receipt R17 because only one history has already counted it. Here the missing difference matters on the first call. Explain the retry in place so the previous article is optional.
- **Boundary and transition.** A collision rules out an exact Boolean answer on those fields. A shortlist can still be useful. Even a complete list of quantities may be insufficient for the next action.
- **Support.** P2, P4, P5, D13, [exact assignments](evidence/b5/results.txt).

### 7. Which order did we just cancel? · 260 words

- **Switch to the explicitly synthetic booking trace.** Return to three orders. A and B have six pallets each, C has four. Load A with C and send B alone. Then cancel B.
- **Ask the reader to inspect the manifest.** Removing the first matching six removes A. Both versions leave sizes six and four. Both fit. Only one carries the live orders. Name the customer-facing consequence without claiming it happened in production.
- **Trace in the other direction.** A came from two pairs of pallets plus two individual pallets. If the conversion is skipped, A looks like four. The selected plan now puts A with B. The Boolean yes is correct for 6,6,4, but the chosen truck carries twelve. Keep this as a second run from the original booking, separate from cancellation.
- **Ask the agent.** “Follow this yes to the person acting on it. Trace each quantity and ID back to its source. Replay one correction or cancellation. Which consumer still acts on the old answer?”
- **Boundary and transition.** Source meanings and the first-plan selection are stipulated here. Ask who actually guarantees them on the reader’s project. How much more assurance did the extra review buy?
- **Support.** D14–D16, [B6 scenario and controls](evidence/b6/README.md).

### 8. Which questions would I move earlier? · 280 words

- **Short economics coda.** Revisit our own comparison. Eight synthetic tasks, six seeded defects. Five existing examples catch three. With stored design-review findings the combined checks catch five. With code-review findings they catch six. These are separate comparisons using the same baseline.
- **Give the review correction equal prominence.** Replace two of the five examples with the released 5,6,6 and held 5,5,6 cases. Recompute target answers for each task. The five now catch five defects. The design reports add zero new detections and the code reports add one. This was retrospective selection with knowledge of the seeds. It gives no estimate of monetary savings, human productivity or superiority of either stage.
- **Keep the reason for later checks.** The last defect was a capacity-seven exception introduced only in code. If cutting the pilot for length, remove all comparative numbers together and keep the question of what later checks must still catch.
- **Close at the original dispatcher decision.** Have the reader pick one upcoming Boolean decision and leave with three concrete requests. Before requirements settle, ask for a case that separates meanings. Before fixing the fields, ask for indistinguishable inputs. Before trusting a green check, ask for the mutation and witness that should turn it red. Return the choice of permitted action to its owner.
- **Support.** D20, D23, [B8 pilot](evidence/b8/README.md), [review R1–R3](REVIEW.md). H1 remains a question.

## Claim and cut list for the eventual writer

Use [the claims register](CLAIMS.md) for precise domains and [the review](REVIEW.md) for qualifications. Keep claim IDs in planning notes. Give readers the example, the reasoning and an optional route to reproduce it.

| Keep in the main narrative | Move to linked research | Leave out of the article |
| --- | --- | --- |
| One positional mutation, one symmetry check, one exhaustive grid | Full edit list, grid minima, B2 holdout and provenance | General mutation scores, warehouse failure rates or claims that a fresh agent is independent by construction |
| Pair argument, split construction, one broken proof | Full SMT-LIB, checker injections, equivalent removals and Z3 version details | Claims that the solver certified Python, production behaviour or the requirement itself |
| Four-order repair and five-order collision | Collision counts and general family with varying capacity | A universal minimal API or a claim that the family works at one fixed capacity for every count |
| Unit conversion and cancellation as synthetic examples | Complete B6 trace, rejected input cases and first-run correction | Private project details, the unverified routing anecdote O1 and invented stakeholder answers |
| Three dispatcher cases and the action behind a yes | Six-predicate matrix, P6 proof and unanswered worksheet | Claims that three questions elicit every requirement or establish permission |
| Original and revised B8 baselines together | Cost calculator, timing data, judge control D24 and prospective field study | ROI, billed costs, hours saved, causal rework claims, agent rankings and treating O2 or H1–H2 as demonstrated results |

**Editing priorities.** Protect the opening puzzle, the hand proof, the generator boundary, the fifth-order reversal and the closing requests. Cut optional probes and numerical detail first. Explain the AI-assisted origin once and distinguish the original demonstration, fresh session and later review where each matters. Do not invent first-person experiences. Before drafting, check that each prompt asks for something a reader can inspect and that every positive claim states what the evidence licenses.
