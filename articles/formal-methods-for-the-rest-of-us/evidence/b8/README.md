# B8 · When would the extra review pay for itself?

**Synthetic pilot · 2026-12-31 UTC.** [Frozen protocol](design/PROTOCOL.md) · [Scores](observations/scores.txt) · [Cost illustrations](observations/economics.txt) · [Prospective human study](FIELD-STUDY.md)

The [subsequent review](../../REVIEW.md) found that replacing two baseline examples changes the extra detections from three to one for code review and from two to zero for design review. The original comparison below uses the frozen five examples. Only the separate review control compares judge expressions with the frozen prompts.

The only seed separating the two assisted detection totals concerned a truck with **seven spaces**. The design allowed an order to fill the truck. The code added an exception at seven. The five existing examples never asked about seven, and a reviewer seeing only the design had no reason to suspect it. The code reviewer supplied (1,1,7,7), which fits by putting the seven alone.

Conversely, an earlier question about release could expose task B before anyone built the wrong commitment rule. Even perfect implementation of that design would have made the wrong decision. These two examples explain why the price of an escaped error and the cost of changing a design later pull the comparison in different directions.

## What we observed

Each workflow includes the same five existing example inputs on each of eight tasks. A and B concern screening and release. C and H concern splitting. D and G introduce boundary errors only in code. E and F are clean. The [seed key](design/PROTOCOL.md) was frozen in dc4eafc before review. No human baseline was available. The first row is an executable example suite and cannot represent a human reviewer's reasoning.

| Workflow on the same batch | Confirmed agent reports | Already caught by examples | Unique faulty tasks found | Missed |
| --- | ---: | --- | ---: | --- |
| Examples alone | — | — | 3 of 6 | A B G |
| Examples plus code review | 6 | C D H | 6 of 6 | None |
| Specification review plus examples | 4 | C H | 5 of 6 | G |

The two agent arms added three and two detections respectively. The specification reviewers found all four errors visible in the drafts. They correctly passed D and G at that stage. Only D was subsequently caught by the five examples. Neither arm reported an error on the two clean controls. All ten concrete reports were confirmed. Zero observed false alarms on this tiny set cannot establish a low false-positive rate.

### How the findings were checked

Two fresh Codex subagents with conversation inheritance disabled received [message one](design/one.txt) and [message two](design/two.txt). No tools were used. Each saw the same eight IDs once, four prose proposals and four Python expressions. Task order reversed and the stage switched for every task. Each agent produced five reports and three passes. See [reply one](observations/one.txt) and [reply two](observations/two.txt). Neither saw the other reply or seed key. The stage was apparent from the input. Adjacent tasks may teach each other.

A third fresh agent received [seven distinct claims](observations/judge-input.txt) without reviewer or stage labels. It [accepted all seven](observations/judge.txt). The ID mapping in order is G, B, H, A, B, C, D. A, C and H had identical reports across stages. B had two different witnesses. The judge saw the final expression rather than the prose. This was separate same-family review. The [scorer](pilot.py) additionally checks the coordinator's encoding of each prose claim and the final expression against an executable oracle. Neither the translation nor usefulness in a real project has independent human validation.

The scorer exhausts 11⁴ × 2 = 29,282 inputs per task. The [original assignment oracle](../../two-trucks/reference.py) decides whole loads. Permission additionally requires release. For optional pallet splitting, every first-truck quantity from zero through the total is reachable. The oracle tries these totals. The baseline uses [five inputs](../../two-trucks/examples.py) with release true and recomputes expected answers for each target. The original expected labels would be wrong for some split tasks. Exhaustive scoring is research overhead outside the three workflows.

### What follows only under an ideal repair assumption

We simulate replacing every confirmed early design defect with its correct truth table before the first build. Remaining first-build defects require follow-up whether caught later or missed. No actual product change was made. An event below is one agent report or one task failing the subsequent example suite, counted separately even if their diagnoses overlap. A missed defect is an escape from these checks, not an observed production incident.

| Workflow | Early corrections | Faulty first-build artifacts | Wrong decision rows | Late catches | Escapes | Triage events |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Examples | 0 | 6 | 6,966 | 3 | 3 | 3 |
| Code review | 0 | 6 | 6,966 | 6 | 0 | 9 |
| Specification review | 4 | 2 | 1,036 | 1 | 1 | 5 |

The 5,930-row difference is a count of changed outputs on this grid. It measures neither engineering hours nor likely real requests. The two early findings overlapping the examples can still move a correction earlier. Counting them again as extra detections would inflate the benefit.

## A break-even calculation to reuse

Use **equivalent human minutes per eight-task batch**. Positive differences mean more cost than examples alone. Start with the same eventual late repair allowance for all six seeded defects across all arms. It cancels in the comparison. Change the following inputs to fit a particular team.

* H is incremental setup, review and waiting time plus model and compute fees converted to minutes. Divide reusable setup by the number of comparable batches. Count waiting only when it displaces other work. At a hypothetical 60 currency units per labour hour, six setup minutes, four review minutes and two units of fees give H = 12.
* T is additional follow-up per triage event. Include false alarms if observed. Exclude time already in H.
* D is the saving per successful early correction compared with the same correction after implementation, net of any early editing and retesting.
* L is the extra cost per missed task beyond the common late repair allowance, such as rediscovery and disruption. This illustration assigns equal penalties. Use task-specific values when one miss matters more.

From the counts above, code review relative to examples costs **H + 6T − 3L**. Specification review costs **H + 2T − 4D − 2L**. H may differ by arm. The [calculator](economics.py) derives coefficients from the scores. The following are invented scenarios, with identical H per assisted arm. No prices or paid review time were observed.

| H | T | D | L | Code review minus examples | Specification review minus examples |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 12 | 1 | 0 | 0 | +18 | +14 |
| 12 | 1 | 0 | 6 | 0 | +2 |
| 12 | 1 | 5 | 6 | 0 | −18 |
| 12 | 1 | 5 | 60 | −162 | −126 |
| 36 | 2 | 2 | 5 | +33 | +22 |

At H = 12 and T = 1, code review breaks even at six extra minutes per escape. With D = 0 early review needs seven. With D = 5 its calculated threshold is negative, so it already pays in this model at zero escape cost. Comparing the assisted arms directly at equal H, the extra loss from missing G must be weighed against four earlier fixes and four fewer triage events. At T = 1 and D = 5 the crossover is **24 minutes for G**. The data do not establish which side a real team occupies.

## Measurements and missing costs

The [raw timing log](observations/timing.csv) contains twelve rounds, rotating the three workflows through each position four times. After warm-up each reading averages 200 in-process checks of a full batch. On Windows with CPython 3.12.14 the measured microseconds per batch were:

| Local replay only | Minimum | Median | Maximum |
| --- | ---: | ---: | ---: |
| Examples | 103.848 | 115.529 | 127.817 |
| Plus stored code claims | 133.531 | 143.327 | 156.207 |
| Plus stored design claims | 122.790 | 132.756 | 156.103 |

These timings cover replay of fixed examples and validation of saved claims. They exclude Python startup, exhaustive adjudication, prompting, model generation, human review and corrections. They provide no estimate of interactive response time. The coordinator observed 13:23:37 UTC before dispatching the two calls, 13:23:56 after the first reply, 13:24:01 after both and 13:24:17 after judging. Those observation windows include coordination. Both reviewers handled both stages. Do not divide these intervals into per-arm costs.

There were two reviewer calls and one judge call. Human minutes, billable tokens, paid inference, energy, human triage and actual rework are **unknown**. This research session also incurred design and scoring effort outside the replay. No financial return, staffing comparison, real time saving or causal effect on rework is established. O2 remains a personal report and H1 remains open.

## Reproduce

From the article research directory with Python 3.10+ and assertions enabled, run:

    python -B evidence/b8/pilot.py
    python -B evidence/b8/economics.py
    python -B evidence/b8/pilot.py --time

The first two reproduce the scores and scenarios from stored inputs. The second summarises the original timing file. The third emits fresh CSV to stdout and leaves the original measurements intact. Live reviewers are stochastic. For another trial send only the frozen messages to fresh sessions, retain a new dated set of replies and re-adjudicate every distinct report. The checker validates this particular judge mapping and verdict set. A new mapping and expectations must be reviewed before scoring different replies.

This is one deliberately small, familiar family with a high seeded defect fraction, one observation per task and stage, no ordinary human review arm and no independent programming teams. The coordinator knew all previous findings. The code and design variants were authored together. Timing rotation controls position in local replay only. No population success rate or economic estimate follows. See the [field protocol](FIELD-STUDY.md) for what remains.
