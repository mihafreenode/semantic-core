# B. Requirement extraction

Goal: a register in which every clause points at its passage, says what it requires of whom, how strongly, when, and what it leaves open.

1. **Survey the whole target edition at heading level first**, then read in full the concerns you will implement. Name every part you do not extract in `notAssessed`; the preflight prints it, so nobody mistakes an unread section for a safe one. For each passage that states an obligation, a definition or a permission:
   - add a TARGET proposition in the source's voice ("Edition 2.0 says the host MUST send ... before ...");
   - add one DOCUMENTATION evidence record anchored at the passage (file and line, section, or URL fragment), with the edition as `revision` and a short exact excerpt;
   - add the SUPPORTS bearing;
   - add a `clauses` entry. Its id is the proposition id.
2. **Fill the clause honestly:**
   - `modality` as written: MUST, MUST_NOT, SHALL, SHALL_NOT, SHOULD, SHOULD_NOT, MAY. INDICATIVE is for a binding statement without a keyword, the way decision records, file formats and design specifications fix things ("tables use the depot grid", "the header is 16 bytes"); never write MUST for it. DESCRIPTIVE is for what describes and fixes nothing (an overview, a name). UNSTATED is for prose whose obligation you cannot read. SILENT is for "the text says nothing about X", and must rest on a SEARCH record.
   - `form`: PROSE, SCHEMA, EXAMPLE (any example, sample, tutorial step or screenshot in the source), DECISION, DESIGN, CODE or TEST.
   - `scope`: SINGLE_RUN, ACROSS_RUNS, EVENTUAL, STATIC or UNCLEAR.
   - `party`: who is bound.
   - `condition`: the "if" or "when" in the text.
   - `variation`: what the text leaves open.
   - `concern`: a stable key for the subject, the same across editions and sources.
   - `asserts`: when the passage states a fact about the world rather than a rule ("the archive screen is new", "the registered contract is v4"), record that fact as its own TARGET proposition and name it here. Evidence that the fact is false bears on that proposition, never on the clause: the clause, what the source says, stays true.
3. **One obligation per clause, and every alternative the text allows.** Split a sentence with two MUSTs; keep a condition with the obligation it conditions. Where the text allows a value in more than one place, or more than one shape, record each: a clause that names only one is listed in the register and steers the implementer away from the other.
4. **Record what to build, not only what is forbidden.** The preflight's register of clauses is made of your clauses. For a design handoff or a feature specification, record the surfaces, messages, fields and behaviours to build as clauses, not only the constraints decision records put on them.
5. **Do not convert examples into requirements.** Record an example as form EXAMPLE with the modality its text shows. The source's marking decides whether it counts.
6. **Read the other sources for the same concerns.** Record what an SDK, a reference or example host, a design or a test does or says as its own clause (form CODE, DESIGN or TEST), anchored in that source, with the `party` it exercises (a test of the SDK is not a test of your host). Record what a test or run *showed* separately, as TEST or OBSERVATION evidence. A test file you only read is IMPLEMENTATION: it shows what the test checks, not that it passed.
7. **Record silence where it matters**: when you looked for a rule and the text has none, add a SILENT clause on a SEARCH record (what you searched, how).

Check: `requirements.md` lists every clause with its anchor; nothing you would implement is missing; no example appears as a REQUIREMENT unless its source declares examples normative.
