# The generated inspection site

A plan, with the small part that already exists. The future semantic-core site makes semantic evidence browsable by humans and agents. Derived information is generated from the executable model; authored interpretation is visibly distinguishable; where they disagree, the executable model wins.

## What exists now

Run `npm run site` to build the disposable `site/` directory and check its relative links. Open `site/index.html` for *Notes on software assurance*. The [welcome page](../tools/welcome.mjs) lists the articles in registry order. Its Corpus link leads to `site/overview.html`. The Home and Overview tabs work from both the corpus and the catalog, including when served under a GitHub Pages project path.

The corpus explorer is generated from `corpus/` and includes

- an overview with derived counts by classification and evidence (single-witness, single-family, single-corpus, unclear, unwitnessed scenarios, citations from designed scenarios), a witness-family table, and a table of every precedent;
- a page per precedent with a **derived panel** (witness count, corpora, witness families, designed witnesses, concentration by corpus and by family, related precedents) computed from frontmatter and a clearly marked **authored** body;
- a scenarios page per source corpus with each scenario's family, whether it was designed to exercise the kernel, and the precedents it witnesses;
- the vocabulary, negative-space and open-questions documents.

The approach is extracted from Situation Room's Atlas share pack and keeps its three rules: self-contained (one inlined stylesheet, no CDN, no fonts, no script that computes meaning), low fidelity on purpose (a polished surface invites acceptance instead of argument), and every distinction carried by a label or a sentence rather than by colour alone. Each explorer page’s footer states that authored means deliberately asserted, that the project is AI-generated and human-directed, and that the executable corpus wins disagreements.

## The catalog pages

`npm run site` also renders the standards catalog, from `catalog/`, into `site/catalog/`. A source page
answers seven questions in the order a person asks them: what is this, when might I care, which pack uses
it and why that source, what questions does it raise, what evidence might I need, who should answer the
difficult questions, and which exact source and version did this come from. The derived panel carries the
facts about the document; every section that is our reading says so in its own heading.

Two further pages: the router, which shows twelve worked project descriptions and the four-part answer
each produces, and the collisions page, which records the terms that established disciplines use for
different questions and resolves none of them.

The same three rules hold, with one addition specific to this material: the page must never let our
reading of a source look like the source.

## Authored articles

The [article registry](../articles/index.mjs) supplies the homepage listings, the explorer’s article tabs and the individual pages. The builder writes the returned HTML and copies the named illustration unchanged to `site/images/`. No directory copy or discovery step brings drafts, review notes or proof data along. Only `site/` is suitable for the Pages artifact.

Articles are a separate editorial surface. The restrictions on computing corpus meaning in a browser remain in force. An article can run a self-contained experiment on synthetic data and offer the example code for download. It cannot change a standing or supply evidence to a corpus page. The first example is [Design for incrementality](../articles/design-for-incrementality/REVIEW.md).

For another article, add one directory, a deterministic renderer returning an HTML string, and local `*.test.mjs` checks. Append one entry to the registry with `href` (`articles/<slug>/index.html`), `label` (series topic), `title`, `introduction`, `illustration` and `render`. Give the illustration’s filename under the article’s `src/figures/`, its intrinsic width and height and descriptive alt text. The homepage numbers entries automatically. Use `../../index.html` to return to the homepage. Add any article-specific release checks to `article:release`. Keep reader assets local, provide a link back, and keep evidence beside the source. There is no shared article template. The build re-renders each page from scratch, as it does for the inspection pages. Each renderer owns one stable path, so a later build can cache pages independently if rebuilding them becomes expensive.

`npm run check` includes the Node article tests. Run `npm run article:release` before using a site artifact for publication. It runs those checks, generates the whole site and verifies the staged output, including the first article's [additional tools](../articles/design-for-incrementality/README.md). Neither command uploads anything.

## Publish from main

In the repository’s **Settings → Pages**, choose **GitHub Actions** as the source. After checking the intended main revision locally with `npm run article:release`, open **Actions → Publish GitHub Pages → Run workflow**, select **main** and run it. Follow the deployment URL on the completed run.

The [manual workflow](../.github/workflows/pages.yml) repeats the Node article tests and generates the site with its local link checks. It uploads only `site/`. The full solver, Lean and browser checks run locally. A push alone does not deploy anything.

## What the site should eventually show

| page | content | derived or authored |
| --- | --- | --- |
| semantic vocabulary | every concept in the kernel and library, its classification, witnesses, invariants | classification and prose authored; witness counts derived |
| scenarios | every executable scenario, what it exercises, how loud it was (evaluations run, silences), replayable moments | derived from running the scenarios |
| patterns | recurring arrangements (a precedent with shape `pattern`) with the scenarios that instantiate them | authored, with derived instantiation counts |
| witness counts and evidence concentration | per precedent, per corpus, per domain | derived |
| invariants | each stated invariant and the test or mutation that would catch its violation | authored statement, derived link to the test that names it |
| deliberate negative space | what was refused and what would force it, per precedent and cross-cutting | authored |
| capability fit | which perspectives a given model can honestly produce, in REQUIRED / ENHANCES terms, and which run with reduced context | derived, following Situation Room's `fitOf` |
| classification | the working category of every concept with its confidence and the two-context challenge | authored |
| known limitations | per precedent, and the repository-wide list (witness counts are frontmatter-derived, expectation code absent) | authored |
| generated perspectives | for each perspective kind, the artefact, what it preserves and drops, and the gap register it produced | derived, with authored gap classifications |

## Machinery to extract or build later

- **A witness manifest from each executable corpus.** Situation Room and ledger-lab would emit, from their running scenarios, which scenario exercises which precedent-shaped rule (the atlas resolver's `worldVocabulary` and each scenario's `requires` are the starting point). `tools/corpus.mjs` would then cross-check frontmatter against the manifest and fail on disagreement, making "the lab wins" mechanical rather than stated.
- **The label-declaring resolver.** Situation Room's `resolveLabel` with its four availabilities (resolved, not yet, missing, withheld) and the mechanical detection of modelling gaps versus fixture gaps. Generalise it over any perspective, not only wireframes.
- **The gap register.** Kinds, statuses, attribution to scenarios, ranking by independent scenarios; already recorded as vocabulary in `corpus/vocabulary.md`.
- **The completion test.** Deleting every generated artefact changes nothing in the executable model; assert it across a full build.
- **Time travel.** A perspective may sit at an earlier moment only when the scenario can be rebuilt there; otherwise it is ledger-only and says so.
- **A diagram projection.** Situation Room recorded but did not build three kinds (canonical semantic diagrams, scenario diagrams, reference persistence diagrams), all generated from the executable semantics, never drawn alongside them.

## What the site must never do

- Compute meaning in the page script.
- Fill a gap to make a page look finished.
- Paint a forecast like a plan, or carry any epistemic distinction by colour alone.
- Present a manually maintained count as derived.
- Become a source of truth. It is regenerated; the model is not.
