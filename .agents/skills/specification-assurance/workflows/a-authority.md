# A. Authority reconnaissance

Goal: know which sources govern this implementation, at which edition, and which only say they do. Ten to thirty minutes; do not read clauses yet.

1. **Write the scope note first** as an asker-party TESTIMONY record (`implementer/Note/scope`): what you are building, which edition you target, which documents your organisation, contract or ticket says govern. If nobody has said, write that, and ask before going further: an assessment with no designation is refused, because authority is never inferred from a title.
2. **List every source you were given or can find**, one `sources` entry each, with:
   - `role`: what kind of artefact it is (NORMATIVE_TEXT, SCHEMA, SDK, REFERENCE_IMPLEMENTATION, EXAMPLE, TEST_SUITE, VENDOR_DOCUMENTATION, ISSUE_REPORT, DESIGN, DECISION_RECORD, APPLICATION_CODE, INTEGRATION_REQUIREMENT). The role is never a verdict on authority.
   - `edition` and `status` exactly as the source states them (a version, a date, a commit; stable, draft, proposed, accepted, superseded). Two editions of one specification are two source entries.
   - `anchorSystem`: the role its evidence anchors use; place it with the TARGET party.
   - `obtained: false` if you could not read it. It stays in the map and in the limits.
3. **Record what each source claims about itself**: `claims` with the passage (a README calling something "the reference implementation"; a design calling itself the authority). Anchor it in the claiming source. Read the claim for what it claims: a types file that is the "source of truth" for generating validators is not claiming authority over the specification, and is not recorded as if it were.
4. **Record designations and grants**, each with its evidence:
   - `designations`: what the asker's scope note designates (NORMATIVE, REFERENCE or INFORMATIVE).
   - `grants`: what a designated normative source says about another, in its own text ("the schema in appendix A is normative"; "X is a reference implementation of the concept"). A grant of REFERENCE status is not normative authority, and a grant in another edition grants nothing for the target edition.
   - `precedence`: where the asker's own records or a normative source state which prevails for a concern. **Look for these statements outside the specification too**: a repository's agent instructions, contribution guide, plan or decision index often says "decision records win for architecture, the plan owns sequencing", or freezes some designs above others. A source that ranks itself is refused.
5. **Search for the keyword convention and the example marking** in each normative text (for example a BCP 14 / RFC 2119 clause; "examples are non-normative"), and in the texts that govern it: a parent standard or an overview page may impose a convention on every extension. Record what you found, or a SEARCH with its enumeration when you found nothing: `keywordConvention`, `examples`. A convention imposed by another normative source is recorded as declared, on that source's passage.

Check: `assure.mjs validate` builds, and `render` gives an `authority.md` in which every source's held authority comes from a designation or a grant you can point at.
