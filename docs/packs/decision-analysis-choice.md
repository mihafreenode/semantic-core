# Pack draft: Decision Analysis and Choice

Status: design draft, 2026-09-12. Not begun as code.
Nothing here changes semantic-core.
Sections A to F were drafted without consulting semantic-core;
section G was written afterwards.
Nothing in this document is CORE or EARNED_LIBRARY.

Discipline this pack speaks for: prescriptive decision analysis as practised by a decision analyst who structures a choice under uncertainty for an identified decision-maker (objectives, alternatives, probabilities, preferences, value of information). The pack adopts the expected-utility, decision-quality tradition of Howard, Raiffa and Keeney; the multi-criteria (MCDA) traditions, the European constructivist school, real-options finance and the descriptive behavioural research of Kahneman and Tversky are recorded in section I and not adopted.
The author of this pack is assumed never to have seen the other packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed universal truths.

1. **A decision is an irrevocable allocation of resources by an identified decision-maker.** Until somebody who holds the authority commits something that cannot be withdrawn without cost (money, time, a signature, a passed deadline), no decision has occurred. Intentions, recommendations, analyses, minutes and votes that bind nobody are records of other things. The pack refuses to record a decision without naming who committed what, and when.

2. **A decision and its outcome are two things, judged on two different dates.** A decision is judged by its quality at the moment of commitment: was the frame appropriate, were the alternatives creative, was the information meaningful and reliable, were the values and trade-offs clear, was the reasoning sound, was there commitment to act. An outcome is what the world did afterwards, and it contains luck. A good decision can have a bad outcome and a bad decision a good one; the pack never lets one grade the other.

3. **Uncertainty is a state of information of a named person on a named date, and it is represented as probability.** There is no probability of an event in itself, only somebody's probability given what they knew. A quantity is fit to carry a probability only if a clairvoyant who knows everything but judges nothing could report its value without asking a clarifying question. Vague quantities are refined until they pass that test or are dropped.

4. **Preferences belong to the decision-maker, not to the analyst, the model or the data.** Objectives are elicited before alternatives are evaluated, and fundamental objectives (what is wanted for its own sake) are distinguished from means objectives (wanted because they lead to something else). A weight or a trade-off nobody with authority has accepted is not a preference; it is an assumption awaiting an owner.

5. **The set of alternatives is an artefact with an author and a date, and it is never complete.** "Do nothing" and "wait" are alternatives with consequences, not the absence of a choice. The alternative that was never generated is the commonest cause of a poor decision, and no arithmetic over the generated set can detect it. The pack records the set, who generated it and when, so that a later addition is an addition and not a retroactive error.

6. **Information has value for a decision only if it could change that decision.** The value of any evidence-gathering is bounded above by the value of clairvoyance on the same quantity, is zero when every possible result leads to the same choice, and is zero when the result cannot arrive before commitment is forced. Scientific worth and decision worth are different quantities; the pack measures only the second.

7. **Irreversibility is a property of an alternative, and with arriving information it gives waiting a value.** Money already spent is in no alternative's consequences. An alternative that preserves a later choice is a different alternative from one that forecloses it, even when their expected consequences look alike today.

8. **The pack is prescriptive, not descriptive.** Real people anchor, frame, weigh losses more than gains and prefer certainty beyond what their own stated values justify. The pack does not model this; it records the frame in force at each decision so that a frame-dependent preference is visible rather than silently absorbed into "what the decision-maker wanted".

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
|---|---|---|
| **decision-maker** | the identified person or body holding authority to commit the resources in question, whose preferences and probabilities the analysis is built from | the analyst; the stakeholder; the sponsor of the analysis; whoever is loudest in the room |
| **decision** | an irrevocable allocation of resources by the decision-maker at a dated moment, choosing one alternative from a recorded set | a recommendation; a plan; a vote; an intention; a meeting minute; the outcome |
| **choice** | the alternative that was selected in a decision | the decision itself (choice plus commitment plus date plus decision-maker) |
| **recommendation** | the analyst's dated statement that, given the recorded decision basis, one alternative is preferred | a decision; an instruction; a prediction that the recommended alternative will turn out well |
| **commitment** | the act or the passing of a deadline that makes the allocation costly to reverse | agreement in principle; a signed analysis; approval "subject to" something |
| **outcome** | what the world did after the decision, observed at a later date, including luck | the decision; a measure of decision quality; the consequence as forecast |
| **decision quality** | the quality of the decision basis and reasoning at the moment of commitment, judged on six elements (frame, alternatives, information, values, reasoning, commitment) | a good outcome; a thorough report; unanimity |
| **frame** | the dated statement of what is being decided, what is taken as given, and what is out of scope, as held by the decision-maker | the objectives; the model; the problem as first described by the person who called the analyst |
| **reframe** | a new frame recorded on a new date that opens a new decision problem pointing back to the old one | a correction of the old decision; a change of mind within the same frame |
| **fundamental objective** | something the decision-maker wants for its own sake within this frame | a means objective; a constraint; a criterion; a target number |
| **means objective** | something wanted because it is believed to lead to a fundamental objective | a fundamental objective (the confusion produces criteria that measure the wrong thing) |
| **attribute** (measure) | the scale on which achievement of an objective is scored for each alternative; natural, constructed or proxy | the objective itself; the criterion label in a table; the data source |
| **proxy attribute** | an attribute that stands in for an objective because the objective cannot be observed in time | a natural attribute; evidence that the objective has been achieved |
| **criterion** | a named column in an evaluation, which is an objective paired with an attribute | an objective on its own; a requirement; a knock-out rule |
| **alternative** | a course of action the decision-maker could actually commit to, including doing nothing and waiting | a scenario; a wish; an option that nobody could authorise |
| **alternative set** | the dated, authored list of alternatives considered at a decision | the set of all possible actions; a set the arithmetic can complete |
| **default alternative** | what takes effect if the decision-maker commits to nothing before a deadline | the absence of a decision; the status quo as a neutral baseline |
| **consequence** | a forecast, per alternative and per state, of what would happen on each attribute | the outcome; the measurement after the fact |
| **uncertainty** (distinction) | a well-defined quantity or event whose value the decision-maker does not know | vagueness; ambiguity of wording; disagreement between people |
| **probability** | a numbered degree of belief held by a named person on a named date about a distinction that passes the clarity test | a frequency; a fact about the world; a consensus; a scenario weight nobody assigned |
| **clarity test** | the test that a clairvoyant, who knows all facts and holds no opinions, could state the value of a distinction without asking a question | a definition in a glossary; agreement on a word |
| **scenario** | a named, internally consistent description of one possible future used to describe consequences | a forecast; a probability; one of an exhaustive set unless declared so |
| **value of clairvoyance** | the most the decision-maker should pay to learn a distinction's value before committing; an upper bound on the value of any evidence about it | the cost of the study; the scientific interest of the quantity |
| **value of information** | the increase in the expected value of the decision from receiving a specified, possibly imperfect, report before committing | the informativeness of the report; its value for some other decision |
| **dominance** | one alternative is at least as good on every attribute and strictly better on one, given the attributes in the table | being better on the objectives; being preferred; being cheaper |
| **trade-off** | the rate at which the decision-maker is willing to give up achievement on one objective for achievement on another | an importance ranking of criteria; a weight the analyst assigned "from experience" |
| **preference** | an ordering of consequences or alternatives that a specific decision-maker has stated or accepted | a stakeholder's wish; the model's output; the majority in a room |
| **risk attitude** | how the decision-maker values a gamble relative to its expected consequence | a probability; pessimism about the forecast |
| **sensitivity** | whether and where the recommendation changes when an input moves within the range the decision-maker would accept | uncertainty in the outcome; a list of caveats |
| **irreversibility** | a property of an alternative: after commitment, returning to the prior position is impossible or costly | urgency; the size of the stake; the importance of the decision |
| **option value of waiting** | the value of an alternative that keeps a later decision open while information arrives, net of the cost of delay | indecision; the value of the information alone |
| **decision by default** | a decision recorded when a deadline passed and the holder of authority did not displace the default alternative | no decision; nobody's decision |
| **analyst** | the person who structures the frame, elicits objectives, probabilities and preferences, and states a recommendation | the decision-maker; an expert on the subject matter; the owner of the weights |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The gate at Podvelka

**Actors and things:** Jure Kranjc, duty engineer at a hydro reservoir; the national weather service's 06:00 forecast; the plant's operating rule book; a downstream hay meadow belonging to the Hribar family; the utility's supervisory board; the rainfall record at 18:00.

**Story:** At 06:00 on 14 May the forecast gives a 30 percent probability of more than 80 mm of rain in the catchment by evening. Under the rule book, Kranjc may pre-release water, losing about 40,000 in generation and flooding the Hribar meadow, or hold, in which case more than 80 mm would overtop the spillway with damage he estimates at two to four million. He releases at 06:40 and logs the forecast, the estimate and the rule he applied. Twelve millimetres fall. In June the board asks why 40,000 and a compensation claim were incurred "for nothing", and one member proposes a written reprimand. The operations director replies that at 06:40 the release had the higher expected value under any reasonable loss estimate, and that the same board would have dismissed him had he held and the dam overtopped.

**Semantic question:** Against which date is the decision judged, 06:40 or 18:00? Against 06:40 and the information recorded then. Was the outcome bad? Yes, relative to holding; the meadow flooded and revenue was lost. Was the decision bad? Only if the frame, alternatives, information, preferences or reasoning recorded at 06:40 were deficient, and none were. The pack keeps two records: a decision with its dated basis, and an outcome with its later date, linked but never merged.

**Tempting collapse:** *bad outcome → bad decision*; *the rain did not come → the probability was wrong*. The pack records that the probability was Kranjc's state of information at 06:00, that it was neither confirmed nor refuted by a single day, and that the decision's quality is a property of its basis.

### 2. The site that was never on the table

**Actors and things:** the municipal council of Šentjanž; two bids for a kindergarten site, the town-centre plot and the ring-road plot; a scoring table prepared by the municipal architect Maja Rozman; a parents' association led by Tarik Hadžić; the disused primary school building on Trg 4.

**Story:** For five months the council refines criteria (travel time, construction cost, noise, green space) and weights them in two workshops. The ring-road plot scores higher and the council votes for it on 3 March. At the public session Hadžić asks why renovating the old school on Trg 4 was not scored; it is central, owned by the municipality and empty. Nobody had proposed it. Rozman confirms that the scoring table was built from the two bids that arrived in response to the tender, and that the criteria and weights would be unchanged. The mayor says the decision stands because the procedure was correct. Two councillors say the decision was never about the best site, only about the better bid.

**Semantic question:** Was the council's choice the best alternative? It was the best of a two-member set authored by the tender office in October. Does a later alternative make the earlier arithmetic wrong? No; it makes the alternative set incomplete, which it always was. Is the 3 March decision now a bad decision? On the element "creative alternatives" it was weak from the start, and that weakness was visible on 3 March without knowing about Trg 4. The pack records the alternative set with author and date, and a new alternative as an addition that opens the question of a new decision.

**Tempting collapse:** *best of the generated set → best available*; *correct procedure → good decision*. The pack records the set's authorship and treats the missing alternative as a defect of that set, not as a fault in the scoring.

### 3. Whose weights

**Actors and things:** a regional hospital buying a magnetic-resonance scanner; the consultant Bettina Auer, engaged to run the evaluation; Dr Lovro Pavlin, head of radiology; Sanja Kos, finance director; the hospital director Andrej Čeh, who signs; the weighting sheet dated 12 November.

**Story:** Auer builds a table with four criteria and, in the interest of time, fills in the weights herself (image quality 40, cost 30, service 20, delivery 10) "from experience with comparable hospitals". Pavlin says image quality should dominate; Kos says the budget line is fixed and cost should be a knock-out rather than a weight. Čeh signs the recommendation on 20 November without a discussion of the weights. Eighteen months later the cheaper device is delivering images the radiologists call inadequate for paediatric work, and the ministry's audit asks whose preferences the 40:30:20:10 expressed. Auer says the weights were a professional judgement; Čeh says he relied on the consultant; Pavlin says he was never asked to trade image quality against money. Kos points out that a weight of 30 on cost implies a willingness to pay a specific amount for a step in image quality, and that nobody with budget authority ever stated that willingness.

**Semantic question:** Were the weights preferences? They were the analyst's assumption; no decision-maker accepted them. Was cost a criterion or a constraint? Kos treated it as a constraint; the sheet treated it as a criterion, and the two produce different rankings. Did Čeh decide? Yes: he committed the money on 20 November. Did he decide on the basis of his preferences? The record shows no preferences of his; it shows a signature on an analyst's assumption.

**Tempting collapse:** *analyst's weights → decision-maker's preferences*; *importance ranking → trade-off rate*; *signature → informed acceptance of the basis*. The pack records weights with an owner and a date, and records the owner as the analyst when that is who assigned them.

### 4. The soil report that could not arrive

**Actors and things:** the Sava Valley fruit cooperative; its manager Katarina Mlakar; a parcel offered for a new orchard; an accredited soil laboratory quoting 4,000 and six weeks for a contamination analysis; the planting window closing in five weeks; the cooperative's agronomist Bojan Šuštar; the report, arriving in week seven.

**Story:** Šuštar suspects historic heavy-metal contamination and wants the analysis before planting. Mlakar asks what the cooperative would do under each result. Šuštar says that at moderate contamination they would still plant, with a different rootstock, and at severe contamination they would not plant; he puts severe at one chance in ten. Mlakar asks what they would do without the report: plant with the tolerant rootstock, which costs 2,500 more. Then she asks whether the report can arrive before the planting window closes; it cannot. She plants with the tolerant rootstock. The report arrives in week seven and shows moderate contamination. Šuštar says the report proved him right. Mlakar says the report had no value for the planting decision, though it may have value for the decision about the neighbouring parcel next year.

**Semantic question:** Did the report have value for this decision? Zero, on two independent grounds: it could not arrive before commitment was forced, and even had it arrived, only the one-in-ten severe result would have changed the choice, and the value of that change, weighed by its probability, was below 4,000. Is it therefore worthless? No; it is worthless for this decision. Was Šuštar's suspicion vindicated? The report is consistent with it; the decision was not made on the report and is not judged by it.

**Tempting collapse:** *scientifically valuable → decision-relevant*; *report consistent with suspicion → decision should have waited*. The pack records value of information as a quantity relative to a named decision, a deadline and a set of alternatives.

### 5. Three rankings, no ranking

**Actors and things:** the three-member board of a research foundation, Helena Vidmar, Rok Petek and Dr Amina Farouk; three grant proposals, on batteries, on peatland restoration and on antibiotic resistance; one grant to award; the foundation's statute, which says the board "decides by majority" and says nothing about ranking; the deadline of 30 June.

**Story:** Each member ranks the three proposals honestly. Vidmar: batteries, peatland, antibiotics. Petek: peatland, antibiotics, batteries. Farouk: antibiotics, batteries, peatland. In pairwise votes batteries beats peatland two to one, peatland beats antibiotics two to one, and antibiotics beats batteries two to one. The chair proposes voting on the three at once; whichever is put first loses to the pairing order. The secretary asks the pack to record the board's preference so that the analyst can compute a recommendation. Farouk objects that the board has no preference, only three preferences and a statute that does not say how to combine them.

**Semantic question:** Does the board, as decision-maker, have a preference ordering? Not one that the pack can state: the three individual orderings are complete and consistent, and every majority aggregation of them is cyclic. Can the analyst recommend? Only against a stated preference, and there is none. Who is the decision-maker? The board, by statute; but a body without an aggregation rule is not yet a decision-maker in the sense the pack requires. The pack records PREFERENCE UNDETERMINED with the three individual orderings attached, and records what would close it: an aggregation rule adopted before the vote (a chair's casting vote, an agreed scoring rule, an agenda order accepted as binding), or a designation of one person as decision-maker, or a change of frame that admits two grants. If 30 June passes, the pack records a decision by default with the default alternative "no award" and the board as the holder of the authority that did not act. This is the pack's deliberately ambiguous fable.

**Tempting collapse:** *three consistent rankings → one board ranking*; *majority in each pair → majority overall*; *the agenda order → the board's preference*. The pack records the non-answer, not the order in which the chair happened to put the motions.

### 6. The deadline that decided

**Actors and things:** the faculty senate of a technical faculty; Dean Primož Lah; the programme in geodesy, whose admission for the next year must be notified to the ministry by 15 April; three senate meetings in February, March and April; the programme head Nina Ferk; the ministry's admissions list, printed on 16 April without geodesy.

**Story:** The senate discusses closing the programme in February (no motion), March (motion tabled and deferred for more data) and April (quorum not reached). Nobody notifies the ministry; the default is that a programme not notified is not offered. On 16 April the list appears and geodesy admits nobody. Ferk asks who decided to close her programme. Lah says nobody decided; the senate never voted. The rector says the dean held the authority to notify and did not. Ferk points out that the programme is now, in practice, closed, since a year without intake will lose its accreditation.

**Semantic question:** Was there a decision? Yes: on 15 April a resource was irrevocably allocated (one year of intake) under a default alternative. Who was the decision-maker? The holder of the authority to displace the default, which was the dean, whatever the senate's procedure. Was the decision one about closing the programme? The frame in force was "notify or not"; the closure is a consequence, forecastable on 15 April and forecast by Ferk. The pack records a decision by default, its decision-maker, its frame and the forecast consequence, and records that no deliberation preceded it, which is a defect of the element "commitment to action", not evidence that nothing happened.

**Tempting collapse:** *no vote → no decision*; *no decision-maker chose → nobody is the decision-maker*. The pack records the deadline, the default alternative and the holder of the authority who let it take effect.

### 7. The half-built pipeline

**Actors and things:** the regional water company Vodovod Koroška; a 24 km transfer pipeline, 60 percent built at a cost of 9 million; a revised demand forecast from the planning office of Anže Kovač; three alternatives, complete (6 million more), abandon and dismantle (1 million), mothball for up to three years (0.3 million a year); the board chaired by Vesna Golob; a pending decision by a neighbouring municipality on whether to join the scheme, expected within eighteen months.

**Story:** Kovač's forecast lowers expected demand by a third. Golob's board splits. One faction says 9 million is already in the ground and abandoning would "waste" it. Another says the project is dead and the sooner it is written off the better. Kovač's analyst, Jana Perko, notes that the 9 million appears in no alternative's future consequences, that completing is nearly irreversible (the pipe cannot be un-laid at a profit) and that dismantling is fully irreversible, while mothballing costs 0.9 million over three years and keeps both other alternatives available until the municipality's decision is known. She recommends mothballing, on the ground that the municipality's decision could change the choice and will arrive within the mothball period.

**Semantic question:** Is the money spent a reason to complete? It is in no alternative's consequences, so no. Is mothballing "not deciding"? It is a decision, with a cost, that preserves a later choice; it is irrevocable in the sense that the 0.9 million cannot be recovered. Where does its value come from? From the combination of irreversibility of the other two alternatives and information that will arrive in time. Had the municipality's decision been ten years away, waiting would have had little value.

**Tempting collapse:** *money spent → reason to continue*; *waiting → indecision*; *irreversible → urgent*. The pack records irreversibility per alternative and the option value of waiting as a consequence of a named, dated, expected piece of information.

### 8. The vessel and the closed port

**Actors and things:** the coastal shipping company Adria Line; its managing director Sašo Bregar; a second-hand vessel bought on 2 March to serve a route to the port of Ploče; the port authority's announcement on 18 June of an eighteen-month closure for dredging; the board minute of 2 March; the analyst Ines Turk.

**Story:** In March the vessel purchase was analysed against the frame "serve the Ploče route at current port capacity". In June the port announces closure. Bregar tells the board "we decided in March; the decision stands". A director asks whether the March decision was wrong. Turk says neither: the March frame took port availability as given, and nobody had information suggesting otherwise; the June announcement is not new information within the March frame but a change to what the frame took as given. She proposes a new decision problem, dated June, with alternatives that did not exist in March (redeploy, charter out, sell), and records it as pointing back to the March decision, which remains a good decision with, so far, a bad outcome.

**Semantic question:** Is the June announcement new information or a new frame? It changes something the March frame held fixed, so it opens a new frame. Does the new frame correct the March decision? No; it neither corrects nor confirms it. Is "the decision stands" a decision? Only if Bregar commits to continuing under the new frame, at which point it is a June decision with the March vessel as a given.

**Tempting collapse:** *new frame → old decision was wrong*; *"the decision stands" → no new decision*; *information arriving after commitment → information the decision should have used*. The pack records a reframe as a new decision problem pointing to the old, and leaves the old decision's basis untouched.

### 9. Three scenarios and one minister

**Actors and things:** the national transmission system operator; its planner Miha Rutar; a report with three demand scenarios, low, central and high, for a 400 kV line; the minister for infrastructure, Dr Petra Sever; the ministry's economist Tomaž Kuhar; the recommendation memo of 9 September; the minister's signature of 23 September.

**Story:** Rutar's report gives consequences for each scenario and no probabilities; he says that is the operator's policy. Sever asks which scenario will happen. Rutar says none of them exactly. Sever asks whether they are equally likely; Rutar says the report does not say. Kuhar, asked to advise, assigns 0.25, 0.50 and 0.25 as his own judgement, states so in his memo, and shows that the line is preferred under his probabilities but not under any assignment with less than 0.35 on the high scenario. Sever signs the approval on 23 September and writes in the margin that she is deciding on Kuhar's probabilities and her own risk attitude, and would decide the same at 0.20 on high.

**Semantic question:** Are the scenarios forecasts? No; they are descriptions of consequences under named futures, with no likelihood attached. Whose probabilities did the decision use? Kuhar's, dated 9 September, adopted by Sever on 23 September. Is Rutar's refusal to attach probabilities a probability of one third each? No; equal weighting is an assignment like any other and must be owned. Is Kuhar's memo the decision? No; it is a recommendation; the decision is the signature.

**Tempting collapse:** *scenario → forecast*; *unweighted scenarios → equally probable*; *the analyst's probabilities → the operator's official view*. The pack records probabilities with an owner and a date, records a recommendation as distinct from the decision, and records the sensitivity statement (the threshold at 0.35) as part of the basis.

### 10. Dominated on the wrong column

**Actors and things:** the electronics manufacturer Elmond; a purchasing team led by Gregor Zajc; three suppliers of a connector, Novak Components, a Czech firm and a Malaysian firm; three criteria, unit price, lead time and incoming-inspection defect rate; the quality engineer Dunja Horvat; eighteen months of field-return data.

**Story:** The Malaysian supplier is worse than the Czech firm on all three columns and is dropped in the first round as dominated. The Czech firm wins. Eighteen months later, Horvat's field-return analysis shows that connectors from the Czech firm fail in the field at twice the rate the Malaysian firm's did in a previous contract, although both passed incoming inspection equally. Zajc says the evaluation was correct: the Malaysian firm was dominated. Horvat says the objective was field reliability, the incoming defect rate was a proxy that did not track it, and the dominance was on the proxy, not on the objective. Zajc asks whether they should have known that in the first round; Horvat says the proxy's weakness was known to quality but nobody asked.

**Semantic question:** Was the Malaysian supplier dominated? On the attributes in the table, yes. On the fundamental objective, unknown at the time and apparently not. Is a proxy attribute a mistake? No; it is often the only measure available before commitment, but the table must say it is a proxy, so that dominance on it is read as dominance on a proxy. Was the decision poor? On the element "meaningful, reliable information" it was weaker than it needed to be, because a known limitation of the proxy was not brought into the basis.

**Tempting collapse:** *dominated on the measures → dominated on the objectives*; *passed inspection → reliable*; *proxy → objective*. The pack records for each criterion which objective it serves and whether its attribute is natural, constructed or proxy, and records dominance as a relation over a named attribute set.

## D. Three hero fables

- **1. The gate at Podvelka** carries the discipline's founding distinction, decision from outcome, with a dated basis on one side and a dated result on the other, and shows that a board's instinct to grade the decision by the rain is exactly what the pack must refuse.
- **4. The soil report that could not arrive** carries value of information as a quantity relative to a decision, a deadline and an alternative set, and separates it from scientific worth; it also shows a late piece of evidence that is consistent with a suspicion and still irrelevant to the decision.
- **5. Three rankings, no ranking** is the ambiguous hero: three coherent individual preferences and no board preference, which the discipline cannot supply without an aggregation rule or a designated decision-maker; it forces the pack to record a typed non-answer and a decision by default if the deadline passes.

Together they cover the three legs of the decision basis rather than one distinction three times: fable 1 is about the relation between the basis and what happened afterwards, fable 4 is about information and its value, fable 5 is about preferences and who owns them. Fable 1 has a single decision-maker and clear preferences; fable 4 has a clear decision-maker and a question about evidence; fable 5 has clear evidence and no decision-maker in the required sense. The fourth to add would be **2. The site that was never on the table**, because the alternative set as an authored, dated, incomplete artefact is the pack's second most consequential claim and none of the three heroes exercises it.

## E. Mutation ideas

Conceptual only; none is implemented.

**1. The gate at Podvelka**
- `outcome observed → decision quality re-graded`
- `event did not occur → probability was wrong`
- `probability at 06:00 → probability of the event`
- `rule book followed → decision made` (the rule permitted release; Kranjc still chose)
- `board's later loss estimate → the estimate in the basis`
- `compensation paid → consequence of the decision` without recording that it was a consequence of the chosen alternative under the state that occurred

**4. The soil report that could not arrive**
- `information has value → information has value for this decision`
- `report arrived → report was available to the decision`
- `report consistent with the suspicion → the suspicion was the basis`
- `value of information → cost of the study`
- `one result would change the choice → the study is worth buying` (without weighing by its probability)
- `decision made without the report → decision made in ignorance of the risk` (the tolerant rootstock was the response to the risk)

**5. Three rankings, no ranking**
- `three consistent orderings → one aggregate ordering`
- `pairwise majority → transitive majority`
- `agenda order → board preference`
- `PREFERENCE UNDETERMINED → tie` (a tie is a preference of indifference; this is no preference)
- `deadline passed with no award → no decision`
- `statute names the board → the board is a decision-maker in the required sense`

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general knowledge of decision analysis.

- How probabilities are elicited from a person (encoding protocols, calibration, reference gambles); the fables record owned probabilities and never show how they were obtained.
- How a risk attitude is represented (a utility curve, a risk tolerance parameter) or elicited; fable 9 names the minister's risk attitude and does not describe it.
- How a multi-attribute value function is assembled from single-attribute scales and weights, and what independence conditions justify it.
- How to combine probabilities from several experts who disagree; fable 9 has one owner per assignment and no combination.
- How to aggregate the preferences of several people into one; fable 5 records the absence of a rule and does not propose one.
- How time preference (discounting) enters consequences that arrive in different years; fable 7 sums money across three years without saying how.
- How to price the option value of waiting; fable 7 asserts its source and does not compute it.
- What to do about ambiguity, that is, a decision-maker's unwillingness to state a single probability; the pack's standpoint requires a number and the fables comply.
- How to run the decision dialogue between analyst and decision-maker (workshops, review gates, decision boards).
- When to stop analysing, that is, how to value the analysis itself against its cost and delay.
- Whether and how the analyst bears responsibility for a decision made on a recommendation; fable 3 raises the question at audit and does not answer it.
- How to handle a portfolio of interdependent decisions rather than one choice at a time.
- Which of the American value-function school, the outranking school or any other MCDA method should be used when objectives are many; the fables show tables and never choose a method.
- Whether preferences that change under reframing (loss framing, reference points) should be corrected by the analyst, respected, or merely recorded; the pack records the frame and stops.
- What legitimacy a recommendation has toward stakeholders who were not the decision-maker (the Hribar family, the parents of Šentjanž, the geodesy students); the fables show them affected and do not give them standing.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md`, `corpus/negative-space.md` and `docs/reconciliation-2026-09-12.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
|---|---|
| `decision-judged-at-the-time` judges a decision against what was visible at `decidedAt` and refuses a snapshot dated otherwise. The pack's decision basis is dated at commitment and never re-graded by what followed (fables 1, 8). The core's "outcome", however, means the recorded result of the act (GRANTED) while the pack's "outcome" means what the world did afterwards; the core's "seeing what" is a snapshot of identifiers, the pack's basis is a structured argument (frame, alternatives, probabilities, preferences, reasoning). | supports the judged-at-the-time rule; superficially similar but semantically different on "outcome" and on what a basis is |
| `decision-judged-at-the-time` records "the reason they gave" as prose that becomes a claim when it asserts anything about the world. The pack's basis contains owned probabilities and trade-offs (fables 3, 9) which are neither claims about the world nor facts; they are states of a person. | appears to pressure: the core's vocabulary has no cell for a stated preference or a personal probability |
| `option-set-is-a-question`: two or more options, do-nothing on the list, every consequence a SIMULATION, the set survives the decision unpruned. The pack's alternative set is authored, dated, includes do nothing and wait, and a later alternative is an addition (fables 2, 7). The same precedent refuses any recommendation, ranking or score; the pack's analyst produces a dated recommendation against owned preferences (fables 3, 9) and treats its absence as a defect of the element "sound reasoning". | supports the set and the do-nothing option; appears to contradict the no-recommendation stance |
| `record-time-vs-occurrence-time`, knowledge reading: reconstructing what was known filters on record time. The pack's probability is a state of information on a date and the June port closure is not information the March decision "should have used" (fables 1, 8). | appears to support |
| `authority-class-and-strength-order` refuses a seventh class "for estimates, costs, probabilities". Kuhar's 0.25/0.50/0.25 (fable 9) is not a FORECAST of an event and not a DERIVED_FACT; it is a named person's degree of belief on a date. The pack cannot place it in the six classes. R1 itself (a derivation never stronger than its weakest input) the pack accepts: a recommendation cannot outrank the probabilities and preferences it rests on. | supports R1; appears to pressure the "no class for probabilities" negative space and Q9 |
| `received-assessment-before-produced` requires a confidence to say what it is a confidence of, with producer and version; Q20 records `Link.confidence` as a bare 0..1. The pack's probability requires an owner, a date and a distinction that passes the clarity test (fable 9, vocabulary), which is the stricter shape and stricter still: the "of" must be clairvoyant-answerable. | supports the `{ value, of }` shape; appears to pressure the bare link confidence |
| `authority-bounded-by-source-domain`: authority is standing over a proposition, from owning or observing. The pack's "authority" is the mandate to commit resources (the dean who could notify, the director who signs, fable 6, fable 3), which is always conferred by statute, contract or role and says nothing about standing to assert. | superficially similar but semantically different: two senses of "authority" |
| Q16, conferred standing as a third source. Every decision-maker in the pack holds conferred authority to act; no fable has a party with conferred standing to assert another's state (no auditor, no court). | no evidence yet on Q16's sense; the pack witnesses conferred authority to act, which is a different question |
| `claim-vs-record-of-assertion`: the record that someone asserted is indisputable, the proposition is disputable. The pack separates the record that Kuhar recommended (fable 9) and that Auer assigned weights (fable 3) from whether the recommendation was sound. But a probability or a weight is not a proposition about the world that evidence bears on; it is revised by its owner, not disputed. | supports the relation for recommendations; appears to pressure it for probabilities and preferences, which are neither claim nor fact |
| `evidence-is-a-relation`: an artefact supports or contradicts a proposition; standing is UNCORROBORATED, SUPPORTED or DISPUTED. The pack's "evidence" is a report whose worth is its power to change a named decision before a deadline (fable 4), a relation between a report and a decision, not between an artefact and a proposition; the week-seven soil report is consistent with Šuštar's suspicion and worthless to the decision. | superficially similar but semantically different: two senses of "evidence" |
| The assurance stance "one CONTRADICTS makes DISPUTED whatever the count of SUPPORTS". The pack's decision-maker updates a probability on each report and weighs them; disagreement is an input to a number, not a veto. | appears to contradict the stance (already recorded as a pack stance, not library) |
| `corrections-never-overwrite`, supersede half: a reframe is a new decision problem pointing back to the old, whose basis is untouched (fable 8); a late alternative is an addition, not a correction of the scoring (fable 2). The "only the author corrects" half: no fable has anyone correcting a report. | supports the supersede-never-overwrite half; no evidence yet on the author-only half |
| `several-facts-not-one-status`: a summary of independent facts is derived and never stored. Decision quality is six separately judged elements and never one grade (fables 1, 2, 10); "good decision" is not a stored word. But each element is a judgement, not a derivation, and `projection-explains-itself` says a projector never interprets; the core's own limitation notes that a domain whose derived values are judgements has no projector to run. | supports the refusal of a stored summary; appears to pressure "a projector never interprets" |
| `projection-explains-itself` notes that nothing structures which term of an explanation was decisive. The pack's sensitivity statement (the recommendation flips below 0.35 on the high scenario, fable 9) is exactly a structured statement of decisiveness and is part of the basis. | appears to support the explanation; appears to pressure toward a structured decisive term |
| `no-bare-predicates`: an attributed value carries who asserted it and what that licenses. The pack refuses a weight without an owner (fable 3) and a probability without an owner (fable 9), and records the analyst as owner when that is the truth. | appears to support, extended from values about the world to preferences |
| `kinds-of-absence`: MISSING, UNAVAILABLE, PURGED, NOT_YET_RECEIVED. The soil report is NOT_YET_RECEIVED from a named laboratory, and the fact that matters is that it cannot arrive before the deadline (fable 4); the board's preference in fable 5 is absent because no rule produces it, which is none of the four. | supports the distinction; appears to pressure with a time-bound absence and an absence-for-want-of-a-rule |
| `expectation-direction` (APPROVAL and DECISION kinds name who decides) and `accountability-register-and-nobody` (no default owner; NOBODY is a reportable answer). The pack refuses to let a passed deadline be nobody's decision: the default alternative took effect and the holder of the authority to displace it is the decision-maker (fables 5, 6). | supports "no default owner"; appears to pressure NOBODY as the answer for an undisplaced default |
| Q7, approvals as a specialisation of decisions. Čeh's signature (fable 3) is a decision because it committed money, whatever it was called; the pack has no view on persisted shape. | no evidence yet |
| Q12, first person. The pack has a first person, the decision-maker, whose probabilities and preferences the analysis is built from; the analyst is a second person and stakeholders are third. The core's first person is an organisation with a boundary between "ours" and "theirs". | superficially similar but semantically different: a personal first person, not an organisational one |
| Q17, time model. The pack needs instants of commitment, civil deadlines (15 April, 30 June, a planting window) and the expected arrival of information as a period with a probability ("within eighteen months", fable 7; "six weeks", fable 4). | appears to pressure: expected information arrival has no representation |
| `reference-resolution-and-causation`, CAUSED_BY needs a demonstrating method. The pack's consequences are forecasts conditional on an alternative (a causal model held by the decision-maker); the pack never records that an alternative caused an outcome, only that an outcome followed under a state (fable 1). | no evidence yet on CAUSED_BY; superficially similar on "consequence" |

## H. Extraction risks

Written from the standpoint of somebody worried that a future extractor will over-generalise from this pack.

- **Lineage.** The pack speaks for the Stanford and Harvard decision-analysis tradition (Howard, Raiffa, Keeney; the decision-quality formulation of Spetzler and colleagues). It silences the European constructivist school (Roy, Tsoukiàs), in which preferences are constructed with the client rather than elicited from a decision-maker who already has them, incomparability is a legitimate result and the analyst's recommendation carries its own legitimacy question. It silences descriptive research except as a warning. An extractor reading "preferences belong to the decision-maker" as settled would be reading one school.
- **Every fable was designed.** Each of the ten was written by an author who already held the distinction it illustrates; ten designed stories are one author's evidence. Naturally occurring evidence would be stronger: minutes of a real board disciplining an operator after a false alarm, a real tender file in which an unscored alternative surfaced at the public session, a real audit asking whose weights a procurement used, a real Condorcet cycle in a committee's recorded votes.
- **A single decision-maker is assumed even where the fables show bodies.** Fables 2, 5, 6 and 7 have councils, boards and senates, and the pack handles them either by finding the individual who held the authority (fable 6) or by declaring the body not yet a decision-maker (fable 5). Organisations that decide collectively by design would find that move evasive.
- **Probability as personal degree of belief is a standpoint, not a finding.** Frequentist, evidential and imprecise-probability traditions would refuse Kuhar's 0.25/0.50/0.25 as meaningful; Ellsberg's ambiguity is confined to negative space. The clarity test itself is one tradition's device.
- **Jurisdiction and institutions.** The fables are set in small central-European organisations with statutes, ministries and municipal councils. No regulator, court, insurer or market appears; nothing tests how a decision is recorded when a law prescribes the procedure or when a decision is contestable before a tribunal.
- **The first person is the decision-maker, and the analyst is written sympathetically.** Every analyst in the fables (Perko, Turk, Kuhar, Mlakar as her own analyst) is right and every board that grades by outcome is wrong. That is the profession describing itself. The analyst's own errors (a misframed problem, an elicitation that led the witness) have no fable.
- **Hidden technology assumptions.** The pack assumes a record in which a basis can be stored with a date, alternatives enumerated, probabilities numbered and a recommendation distinguished from a signature. Organisations that decide in conversation and record only the result would find most of the vocabulary unrecordable.
- **Vocabulary that looks universal because every fable uses it.** "Decision-maker", "alternative", "frame" and "basis" appear in all ten fables and would look like universals to an extractor. They are the tradition's terms; a lawyer's "decision" (a ruling), a physician's "decision" (a treatment choice made with a patient) and a legislature's "decision" (a vote with no single actor) share the word and not the concept.
- **Quantitative assumptions.** Fables 1, 4, 7 and 9 assume that consequences can be put in money or on a common scale and that expected value is a meaningful criterion; only fable 9 mentions a risk attitude, and none shows a non-monetary trade-off actually elicited. The pack's arithmetic is asserted, never displayed.
- **Hindsight in the fables' construction.** Several fables (1, 3, 8, 10) are told from after the outcome, and the author selected outcomes that make the pack's point (the rain did not come; the cheaper scanner was inadequate). A reader should notice that the pack's own claim, that outcomes do not grade decisions, is illustrated with outcomes chosen for effect.
- **Domains not represented.** Clinical decisions shared with a patient, decisions under adversarial uncertainty (an opponent who reacts), sequential decisions with learning over many periods, portfolio and budget allocation, automated or algorithmic decisions with no human commitment moment, and decisions where the alternative set is continuous rather than a short list.
- **Formulations that are the pack's own.** "A decision-maker without an aggregation rule is not yet a decision-maker", "decision by default with the holder of authority as decision-maker", "the alternative set is an authored, dated artefact", and the typed non-answer PREFERENCE UNDETERMINED are the pack's executable inventions and are not stated by any source consulted.

## I. References and provenance

Sources consulted for this draft, what they influenced, and where the pack goes beyond them.

**Sources consulted**

- Ronald A. Howard, "Information Value Theory", IEEE Transactions on Systems Science and Cybernetics, 1966; "The Foundations of Decision Analysis", 1968; "Decision Analysis: Practice and Promise", Management Science, 1988. Prior familiarity, confirmed in-session only through secondary pages (the Wikipedia articles on decision analysis, value of information and the clarity test, and search summaries). Influenced A.2, A.3, A.6, the clairvoyant, clarity test and value-of-clairvoyance rows, and fables 1, 4 and 9.
- Ronald A. Howard and Ali E. Abbas, Foundations of Decision Analysis, Pearson, 2015. Prior familiarity; not fetched. Influenced the definition of a decision as an irrevocable allocation of resources (A.1) and the decision versus outcome distinction (A.2, fable 1).
- Carl Spetzler, Hannah Winter and Jennifer Meyer, Decision Quality: Value Creation from Better Business Decisions, Wiley, 2016, and the Wikipedia article "Decision quality" (fetched in-session). Influenced the six elements and the weakest-link reading (A.2, the decision quality row, fables 2 and 10, the mutation lists).
- Howard Raiffa, Decision Analysis: Introductory Lectures on Choices under Uncertainty, Addison-Wesley, 1968. Prior familiarity; bibliographic pages only in-session. Influenced the decision tree framing behind fables 4 and 7 and the expected value of sample information behind A.6.
- Ralph L. Keeney and Howard Raiffa, Decisions with Multiple Objectives: Preferences and Value Tradeoffs, Wiley, 1976; Ralph L. Keeney, Value-Focused Thinking, Harvard University Press, 1992, and Keeney's 1996 European Journal of Operational Research article of the same title. Prior familiarity; search summaries in-session (publisher and article pages returned errors). Influenced A.4, A.5, the fundamental and means objective rows, the natural, constructed and proxy attribute rows, and fables 2 and 10.
- David E. Bell, Howard Raiffa and Amos Tversky (eds.), Decision Making: Descriptive, Normative and Prescriptive Interactions, Cambridge University Press, 1988; chapter 1 abstract fetched in-session. Influenced A.8 and the header's use of "prescriptive".
- Daniel Kahneman and Amos Tversky, "Prospect Theory: An Analysis of Decision under Risk", Econometrica, 1979; "Choices, Values, and Frames", American Psychologist, 1984. Prior familiarity; fetches failed in-session. Influenced A.8, the frame row and the negative-space bullet on reframing-dependent preferences.
- Valerie Belton and Theodor J. Stewart, Multiple Criteria Decision Analysis: An Integrated Approach, Kluwer, 2002; the Wikipedia article "Multiple-criteria decision analysis" (fetched in-session). Influenced the criterion, trade-off and dominance rows (weights as trade-off rates, not importance) and fable 3; recorded as a tradition not adopted.
- Bernard Roy, "The European school of MCDA: emergence, basic features and current works", Journal of Multi-Criteria Decision Analysis, 1996; Alexis Tsoukiàs, "From decision theory to decision aiding methodology", EJOR, 2008; Alberto Colorni and Alexis Tsoukiàs, "What is a decision problem?", arXiv 2023 (abstract fetched in-session; the rest search summaries and prior familiarity). Influenced the recommendation row and section H's lineage bullet; not adopted.
- Kenneth J. Arrow and Anthony C. Fisher, "Environmental Preservation, Uncertainty, and Irreversibility", Quarterly Journal of Economics, 1974; Avinash K. Dixit and Robert S. Pindyck, Investment under Uncertainty, Princeton, 1994; Paul Mensink and Till Requate, Resource and Energy Economics, 2005 (note on the non-equivalence of the two option values); the Wikipedia article "Real options valuation" (fetched in-session). Influenced A.7, the irreversibility and option-value rows and fable 7.
- Leonard J. Savage, The Foundations of Statistics, 1954, and Daniel Ellsberg, "Risk, Ambiguity, and the Savage Axioms", 1961. Prior familiarity; search summaries in-session. Influenced the probability row and the ambiguity bullet in F.
- Kenneth J. Arrow, Social Choice and Individual Values, 1951, and the Condorcet cycle. Prior familiarity. Influenced fable 5's structure; the pack notes that this is social-choice theory, not decision analysis, which is exactly why the discipline cannot close the fable.
- Robin Gregory, Lee Failing, Michael Harstone, Graham Long, Tim McDaniels and Dan Ohlson, Structured Decision Making, Wiley-Blackwell, 2012. Prior familiarity; publisher pages in-session. Influenced the consequence table behind fable 10 and the stakeholder bullet in F.
- ISO 31000:2018, Risk management, Guidelines. Prior familiarity; ISO preview page failed in-session, search summaries used. Influenced only the observation that "risk" as the effect of uncertainty on objectives presupposes stated objectives (A.4); its vocabulary was deliberately not imported.

**Terminology on which sources disagree**

- "Decision": Howard and Abbas require an irrevocable allocation of resources; the decision-quality literature and most organisations use the word for a recorded choice whether or not it has yet committed anything; Roy's school speaks of a decision process and avoids locating a moment.
- "Objective", "criterion", "attribute", "measure": Keeney distinguishes objectives from the attributes that measure them; MCDA texts often use "criterion" for the pair and sometimes for the attribute alone; "performance measure" in Gregory and colleagues is Keeney's attribute.
- "Weight": a trade-off rate between attribute ranges (MAVT, swing weighting) versus a statement of importance (common practice, and the analytic hierarchy process); the pack adopts the first and treats the second as a collapse.
- "Option value": the Arrow-Fisher quasi-option value (the value of information preserved by not foreclosing) and the Dixit-Pindyck value of waiting (which includes a postponement component independent of information) are not the same quantity; the pack's row uses the former reading and names the delay cost separately.
- "Uncertainty" and "risk": ISO 31000 defines risk as the effect of uncertainty on objectives; Knight and Ellsberg separate risk (known probabilities) from uncertainty (unknown); Howard's tradition rejects the Knightian split and represents everything as personal probability. The pack follows Howard and records the split as negative space.
- "Prescriptive": Bell, Raiffa and Tversky's third category; some MCDA authors call the same aspiration "constructive" and mean something stronger about where preferences come from.

**Important traditions not represented**

The European constructivist school of decision aiding (outranking methods, incomparability as a result, preference construction with the client); the analytic hierarchy process and its critics; naturalistic decision making (recognition-primed decisions by experts under time pressure, Klein), which would regard the decision basis as a post-hoc reconstruction; heuristics-and-biases and nudge research as prescriptive programmes in their own right; robust decision making and decision making under deep uncertainty (scenario-based methods that deliberately refuse probabilities, which fable 9 treats as an unowned assignment); game theory (opponents who react); reinforcement learning and sequential decision processes; and the legal and administrative-law understanding of a decision as a reviewable act with reasons.

**Deliberate choices made by this pack**

- Adopting the expected-utility, decision-quality tradition and stating it in the header, with MCDA and constructivism recorded rather than blended.
- Requiring irrevocable commitment for the word "decision" (Howard and Abbas), where much practice would accept a recorded choice.
- Treating scenarios without probabilities as unusable for a trade-off against cost (fable 9), where the deep-uncertainty tradition would disagree.
- Refusing to aggregate individual preferences without a stated rule (fable 5), where much organisational practice would take the agenda vote as the preference.
- Recording a passed deadline as a decision by default with an identified decision-maker (fable 6), where the sources are silent.
- Treating a proxy attribute as legitimate but labelled (fable 10), rather than refusing proxies.

**Executable interpretations rather than statements made by a source**

- The typed non-answer PREFERENCE UNDETERMINED with attached individual orderings and a list of what would close it (fable 5).
- "Decision by default": a recorded decision whose alternative is the default and whose decision-maker is the holder of the authority to displace it (fables 5, 6).
- The alternative set as an artefact with author and date, to which a later alternative is an addition (fable 2).
- Probability as a triple of owner, date and clarity-tested distinction, refusing a probability without an owner and refusing equal weights as a default (fable 9).
- Weights as owned trade-off rates, with the analyst recorded as owner when the analyst assigned them (fable 3).
- Value of information as a quantity relative to a named decision, a deadline and an alternative set, zero when the report cannot arrive in time (fable 4).
- A reframe as a new decision problem pointing back to the old one, with the old basis untouched (fable 8).
- Irreversibility as a per-alternative property and option value of waiting as a consequence of a named, dated, expected report (fable 7).
- The sensitivity threshold recorded as part of the decision basis (fable 9).
- Dominance recorded as a relation over a named attribute set, with each attribute labelled natural, constructed or proxy (fable 10).
