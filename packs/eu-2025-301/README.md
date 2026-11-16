# Regulation (EU) 2025/301, one provision: interpretation notes

Commission Delegated Regulation (EU) 2025/301 of 23 October 2024, English text of OJ L, 2025/301, 20.2.2025, read on EUR-Lex on 2026-09-25 (the title, Article 1 in part, Article 5, the entry-into-force clause); no catalog entry exists for it, and the pack's `source.catalogNote` says which entry records it. Edition string `OJ L 2025/301 2025-02-20`. It entered into force on the twentieth day after publication, read as 12 March 2025, 00:00 UTC.

This pack exists for one purpose: to bind the parameter DORA Article 19(4)(a) leaves open, through a SPECIFIES relation and nothing else. It has no expectation of its own.

## Article 5(1)(a), the time limit for the initial notification: SPECIFIES, CLEAN_WITH_QUALIFICATION

**The open parameter.** DORA Article 19(4): financial entities shall, "within the time limits to be laid down in accordance with Article 20, first paragraph, point (a), point (ii), submit" an initial notification; Article 20(a)(ii): regulatory technical standards "determine the time limits for the initial notification and for each report referred to in Article 19(4)". The DORA pack carries `initial-notification-time-limit` as an open parameter of 19(4)(a).

**The specifying provision.** Article 5(1): financial entities shall submit the initial notification and the reports "as referred to in Article 19(4), points (a), (b) and (c), of Regulation (EU) 2022/2554 within the following time limits: (a) for the initial report: as early as possible, but in any case, within four hours from the classification of the ICT-related incident as a major ICT-related incident and no later than 24 hours from the moment the financial entity has become aware of the ICT-related incident".

**That it genuinely specifies.** The Regulation is adopted under DORA Article 20 (its title says so and its Article 5 names Article 19(4)(a)); Article 5(1)(a) states the limit that Article 19(4)(a) refers to and nothing more. No parameter was invented: the DORA pack carried the parameter open before this pack existed.

**Reading.** A SPECIFIES relation: the DORA expectation, the parameter, the value in the source's words, the sourcing proposition (ASSERTED by the knowledge record), the source and edition, in force from 12 March 2025. The machinery reads the binding's standing into the requirement's term (R1: a demonstrated notification bound by an asserted limit reads ASSERTED), compares values literally and computes nothing from them; the window a case might supply under the bound limit is still computed outside (Q48).

**Exercises.** An open parameter bound by a second source; the parameter open before the standard's entry into force although DORA already applied; a contradicted, unsupported, duplicated and rival specification (in `tests/packs/relations.test.ts`); pack order independence.

**Qualifications.** The value is a sentence; a policy binding the same parameter to "24 hours" is a different value to the machinery, which compares literally (previous review 2.11), and two identical specifications still read as a conflict. No normalisation is performed or proposed. Between 17 January and 12 March 2025 the parameter is open in this record because it was open in law.

## Article 5(3), reasons for delay: recorded, not built

Article 5(3): entities unable to submit within the time limits shall inform the competent authority no later than those limits and explain the reasons. It is the nearest shape to GDPR Article 33(1), second sentence (Q59), and not the same need: its trigger is the entity's inability, known before the limit, and its deadline is that same limit; it does not read whether the first expectation's window was met. Held as a proposition; no expectation.
