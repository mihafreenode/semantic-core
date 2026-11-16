# The forward slice: design record

Date: 2026-09-17. Subject: the first executable forward direction, `src/scenario/` with its worked example `examples/equipment-rental/`, and the two things done beside it: three literature entries in the catalog that ground the method's lineage, and one sentence in the philosophy. Written after the slice ran end to end.

## 1. Why now

The repository's founding idea is a loop: write a scenario as a narrative, make it executable, inspect what the model knows at each moment, tell the story, draw a screen that has to earn every label from the execution, find the gap, improve the model. Until this date the executable half ran only in reverse, over systems that already existed, and the agent guide listed a scenario runner among the things deliberately not here. The reverse direction now has a page, a sketch, a portal, a proposal check and a draft check; the forward direction had prose. The article that states the idea in full also supplies a witness for it that is public, neutral and unrelated to the corpus, which removed the last reason to wait.

## 2. What was built

**Machinery, `src/scenario/`.** A world with one clock (the kernel's), deterministic identifiers, an append-only event log through the library's envelope, and the domain's own state; a scenario as told steps at instants; a run as moments, each with the events appended, a deep snapshot, and every declared view's answer. A screen declares labels; a run resolves each at a moment to RESOLVED, NOT_YET, MISSING or WITHHELD, never collapsed. A gap register across runs keeps a fixture gap (another story answers it) apart from a modelling gap (no story does) and ranks by how many independent stories hit it; the gap's kind is authored on the screen. Three perspectives, story, screen and register, as documents delivered by `src/presentation`, which gained a value block (a value with the authority it licenses) and an availability block. Refusals: time backwards, an event recorded at any moment but the world's, a duplicate record, an empty story, a duplicate or unknown-kind label. Views are asked over the snapshot, never the live state.

**The domain, `examples/equipment-rental/`, outside `src/`.** Six business events, acts a step performs, a FORECAST projector that explains a forty-five-minute delay, views for what the desk asks, two stories about one Monday morning, and one screen. It makes four kernel and library rules run: a report is not a confirmation and neither is inferred from the other; a photograph is evidence that a photograph exists; a value resting on a forecast cannot claim to be a derived fact (R1, refused by the library); a decision records who, what, from which options, seeing what, and the reason, and a screen that claims those labels finds them missing in the story that records no decision.

**Records.** The corpus gains the source `equipment-rental` with both scenarios in one family and both marked designed, and three precedents gain it as a witness with a limitation saying exactly how weak that witness is. The catalog gains three literature entries for the method's lineage, each `partial` because two texts were paywalled and one dissertation was read to its abstract, with the founding article named as the secondary route. The agent guide no longer lists a scenario runner among the things not here.

## 3. Decisions worth recording

**The domain is ordinary TypeScript and lives outside `src/`.** The article's stance is that ordinary code is sufficient formalism, and the repository's rule is that no domain vocabulary enters `src/`. Both are honoured by making the machinery generic (it runs a domain, records what it appends, snapshots what it holds and asks its views) and the domain an example the machinery never imports. The architecture test holds the line in both directions.

**One clock, one record clock.** The library refuses an event recorded before it occurred; the world adds that an event is recorded at the world's clock and nowhere else. The kernel's single-clock assumption is thereby made explicit in the forward direction, and Q17 remains open.

**A view answers or does not; the machinery classifies.** A domain never says NOT_YET or MISSING; it returns a value or nothing, and the resolver decides from the rest of the run which absence this is. WITHHELD comes from the screen's declaration for a viewer, never from the domain, because the model does not enforce it and must not appear to.

**The loop found something the author did not plan.** The gap register lists five gaps, and four were designed: the customer's telephone (modelling) and the three decision labels (fixture). The fifth was not: in the story with the replacement decided, the expected delay is missing again at the end, because the delay view rests on a recorded return of the reservation's equipment and nothing has been recorded about the replacement mixer. The screen had not said what kind of gap that would be, so the register shows it unclassified. It is left as found: the honest reading is that the model cannot yet say when a replacement is ready, and a third story would have to decide whether that is a missing domain fact or a missing projection.

**The witness is registered as weak on purpose.** One family, one author, designed to exercise the concepts it exercises. The derived counts show it; the precedents' limitations say it; the source's own page says what would be the strong evidence (a shape the domain could not say) and that none was found in two stories.

**The catalog entries are secondary readings and say so.** Two of the three works were unreachable beyond publisher metadata. The entries record what was retrieved, from where, on what date, and what failed, name the founding article as the route, and are marked `partial`. Nothing from them was promoted anywhere.

## 4. Deliberately not built

A generic domain shape (concepts, rules, states as data); the domain is code. A gap-kind inference; kinds are authored. A viewer model beyond a name on a label. Time travel beyond the snapshot per moment. An HTML story with a timeline; the story is Markdown and the screen is HTML, each where it reads best. A second domain. Any change to the kernel or the library; both were used as they are and neither refused anything the stories needed, which is a finding about two stories.

## 5. Validation

`npm run check` passes (28 files, 326 tests; corpus, catalog, the reconnaissance example and the forward example current). `npm run mutate:scenario` 6 mutations, 0 survived, 0 no-ops: NOT_YET collapsed into MISSING, WITHHELD dropped, a fixture gap filed as modelling, an event recorded off the world's clock, a moment keeping a live reference instead of a snapshot, a missing label rendered as a value. `npm run mutate:recon` 48 mutations, 0 survived, after the stylesheet change. The corpus now reports three source corpora and 47 percent of citations from designed scenarios, up from 45; that rise is this witness, and it is the honest number. The desk page was opened in a browser with a clean console.

## 6. Deferred to the next story

- Whether a third, unrelated story in this domain (a cancellation, a dispute over the damage, a refund) forces a shape the kernel lacks: the claim class (Q15) is the likely candidate, since an employee's report is recorded today as an authoritative fact that a report was made.
- Whether the story document wants a timeline the Markdown cannot show.
- Whether a screen resolved at every moment should be delivered as one HTML page with the moments side by side, which is a deliverer's decision.
- Whether the reconnaissance proposal check and the forward label resolver share enough to be one module. They resolve labels against different things (a reconstructed model and a run) and were kept apart until a third resolver shows the shape.
