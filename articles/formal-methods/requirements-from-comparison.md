# Which requirement did the other team notice?

Research notes for *Formal Methods for the Rest of Us*. AI-generated, human-directed. Public sources reviewed on 2027-01-01. No project experiments repeated.

## Proposed opening

Formal verification can establish extraordinary confidence in an answer. **Discovering which questions deserve answering remains a separate engineering discipline.**

The gap is how to spot a question that’s missing from the model in the first place.

Two teams promise to hold a room for ten minutes. One starts the clock when you claim the room. The other restarts it whenever you edit the form. You make a correction at minute nine. At minute eleven, somebody else wants the room.

Both teams could prove their timers implement their rules exactly. Which team has considered the person still typing? Which has considered the person waiting outside? If an edit always buys another ten minutes, how long might the second person wait?

Reading the other team’s tests can make an invisible choice visible. You can ask who needs protection, and when, before choosing a rule to prove.

> Before proving that your implementation satisfies its requirements, investigate which requirements you forgot to write down.

The [empty warehouse](empty-warehouse.md) offers the next turn in the story. What if both teams forgot the same question?

## Six cases and the limits of each

### 1. Browsers · Can writing the same value stop someone scrolling?

**Reported.** [WHATWG HTML issue 7386, both reproductions](https://github.com/whatwg/html/issues/7386) describes scrolling away from an anchor and assigning the current fragment back to itself. Firefox 94 scrolled back. Chrome 96 and Safari 15 stayed put. Reassigning the full address made all three scroll back. A page updating the fragment during scrolling could trap a Firefox user. The [HTML Standard, Location.hash setter, step 8 and following note](https://html.spec.whatwg.org/multipage/nav-history-apis.html#dom-location-hash) now calls for an early return on an unchanged fragment and explains the compatibility reason.

**Question to borrow.** Which side effects should a repeated request suppress? The full-address control matters. A blanket rule about identical addresses would overreach. This is a historical report and a check of the current rule, with no claim about current browser builds.

### 2. Databases · When are two missing values the same?

**Reported.** The [SQLite NULL handling account, opening paragraphs, comparison chart and test script](https://sqlite.org/nulls.html) says the authors found the standards unclear. Volunteers ran the same questions on several engines in 2002. SQLite changed duplicate elimination for `SELECT DISTINCT` and `UNION` to match peers while retaining different treatment for a `UNIQUE` column. Compatibility motivated the choice.

**Question to borrow.** Does a distinction used to admit records also govern what a reader sees in a summary? The authors chose a compatibility target from the results. They cannot establish that the standard had no answer or that every product needs that target.

### 3. Runtimes · Who closes the file?

**Documented.** [PyPy, differences related to garbage collection strategies](https://doc.pypy.org/cpython_differences.html#differences-related-to-garbage-collection-strategies) explains why code that happens to release a file promptly under CPython can leave buffered output unwritten or run out of open files under PyPy. The [Python data model, §3.1, object lifetime and external resources](https://docs.python.org/3/reference/datamodel.html#objects-values-and-types) permits delayed collection and recommends explicit release.

**Question to borrow.** By which operation must output be visible and the handle available for reuse? Both lifetime strategies can satisfy the language rules. The application still needs to decide when its work is complete. A useful comparison would observe peak open handles as well as final contents.

### 4. Compilers · Where did the proof stop?

**Reported.** [Yang et al., PLDI 2011, introduction and §3.1, “Testing CompCert”](https://www.cs.tufts.edu/comp/150FP/archive/john-regehr/finding-c-bugs.pdf) describe generating C programs intended to avoid undefined behaviour and dependence on unspecified choices, then comparing executable results across compilers. A signed comparison produced the wrong answer in CompCert 1.6 for PowerPC. The error was in the unverified front end. The authors report that the verified portion was subsequently extended to cover integer promotions and related conversions.

**Question to borrow.** Who establishes that the input to a proved transformation still means what the user wrote? Differential testing needs a comparable result for a wrong-answer claim. For elicitation, discovering that several results are allowed is itself useful.

### 5. Arithmetic · What if the reference is wrong?

**Documented.** [Berkeley TestFloat, introduction and release notes](https://www.jhauser.us/arithmetic/TestFloat.html) describes comparison against a separate software implementation and asks users to investigate discrepancies. [SoftFloat, Release 3d, August 2017](https://www.jhauser.us/arithmetic/SoftFloat.html) records repairs to square roots in three formats. The reference itself had produced incorrect results.

**Question to borrow.** Which version and operations earned our trust, and how could we check a disputed value independently? The release record credits an error report. It does not establish that TestFloat discovered the bug or that a particular implementation was falsely rejected.

### 6. Multiple versions · How independent are the mistakes?

**Measured.** [Knight and Leveson, experimental evaluation of multiversion programming, abstract and results](https://people.cs.rutgers.edu/~uli/cs673/papers/EvaluationMultiVersionProgramming86.pdf) describe 27 versions prepared separately from one specification and subjected to a million tests. Multiple versions failed together more often than independence predicted.

**Question to borrow.** What could all teams miss because they started with the same example, input distribution or description? The experiment challenges statistical independence. It does not assign every joint failure to one omitted requirement or estimate a rate for another project.

## What to call the practice

[IREB, Requirements Elicitation Handbook v2.1, §§2.4.1 and 3.1.4.2](https://cockpit.ireb.org/media/pages/downloads/cpre-requirements-elicitation-handbook/adc3d55045-1733311667/advanced_level_elicitation_handbook_en_v2.1.pdf#page=58) treats other systems as requirements sources and calls extraction from existing systems *system archaeology*. That is a useful home for the idea. Comparative reverse engineering reconstructs what each side does from available evidence. Differential analysis can start with two test suites or design decisions. Differential testing runs comparable cases. A shared suite such as [Web Platform Tests](https://web-platform-tests.org/) makes cross-implementation checks repeatable for the cases it includes. None of these requires adopting the other team's priorities.

This was a bounded reading of public reports, documentation and papers, selected for contrasting lessons. Only some describe a comparison that actually changed a requirement. The questions are editorial interpretations. No general improvement in requirements coverage was measured.

## Where the question fits here

[Reconnaissance](../../.agents/skills/reconnaissance/method.md) already distinguishes observations, scoped absences and open questions. [Semantic modeling](../../.agents/skills/semantic-modeling/core.md) asks for a scenario where the distinction matters. [Change assurance](../../.agents/skills/change-assurance/checks.md) compares a candidate with a prior version or reference and warns about shared mistakes. [Specification assurance](../../.agents/skills/specification-assurance/SKILL.md) examines authority and permitted variation for extracted concerns, with an explicit limit on omitted concerns.

The extra move comes before choosing an expected result. Read the other team's priorities in both directions, including deliberate exclusions, and look for the local question nobody recorded. That earns a [short optional example](../../.agents/skills/reconnaissance/examples/comparing-implementations.md) in reconnaissance. A decision to adopt a requirement still belongs with the people and rules that govern the work.
