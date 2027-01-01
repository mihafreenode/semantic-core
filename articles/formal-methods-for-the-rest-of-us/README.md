# Formal methods for the rest of us: what I’d ask my coding agent much earlier

**Third article draft · software assurance series · unpublished · 2026-12-31**

[Research integration · 2027-01-01](RESEARCH-REVIEW-2027-01-01.md) · [Third-draft review](DRAFT-REVIEW-03.md) · [Third-draft changes and checks](DRAFT-03.md) · [Second-draft review](DRAFT-REVIEW-02.md) · [Second-draft changes and checks](DRAFT-02.md) · [First-draft review](DRAFT-REVIEW-01.md) · [Article outline](OUTLINE.md) · [B1–B8 review](REVIEW.md) · [Original draft](evidence/original/All-ten-bugs.md) · [Sources](SOURCES.md) · [Experiments and corrections](EXPERIMENTS.md) · [Claims register](CLAIMS.md) · [Research backlog](BACKLOG.md) · [B1 generator assumptions](evidence/b1/README.md) · [B2 independent derivation](evidence/b2/README.md) · [B3 necessary and sufficient conditions](evidence/b3/README.md) · [B4 proof sensitivity](evidence/b4/README.md) · [B5 shipment summaries](evidence/b5/README.md) · [B6 order trace](evidence/b6/README.md) · [B7 specification questions](evidence/b7/README.md) · [B8 economics pilot](evidence/b8/README.md)

The working question is when an engineer should ask an agent to find a counterexample. Before agreeing to a delivery, can we show which truck takes each order? Before agreeing to the API, could two shipments look identical to our code and require opposite answers?

Two trucks each have ten spaces. Orders of five, six and six fit within twenty spaces in total. No two can share a truck. This one case separates passing a capacity screen from being able to promise a loading under the [toy rules](two-trucks/RULE.md).

[Design for incrementality](../design-for-incrementality/README.md) asked what a system must remember to handle the next retry. Two histories can have the same total and react differently to the same retry. Here the loss can happen before the first call, when the caller summarises a shipment. Both investigations start by asking which differences the decision needs.

## Read the third draft locally

From this directory with Node 24, run

    node draft/build.mjs
    node draft/check.mjs

Open the resulting `draft.html` in a browser. The builder also renders `incrementality.html` for the link to the previous article. Both previews are local and ignored by Git. The draft embeds the fonts, styles, demonstrations and initial figures. Links to the supporting research use the surrounding checkout. No site build, public article registration or network access is required.

The [eight editable sections](draft/sections/) follow the reviewed outline. [Figure code](draft/figures.mjs) supplies both the static views and the browser controls. The [builder](draft/build.mjs) reuses the previous article’s local stylesheet and licensed fonts. It derives the closing comparison from [B8 scores](evidence/b8/observations/scores.txt) and the [ten choices of retained inputs](evidence/draft-review-02/inputs.txt). Edit the inputs and rebuild. The [original attachment](evidence/original/All-ten-bugs.md) stays unchanged.

For the optional browser checks, make Playwright available to Node and set CHROMIUM to the local Chrome executable if needed. Run

    node draft/check.mjs --browser

The third draft was checked offline with Node 24.19.0, Playwright 1.62.1 and local Chrome on Windows. The checks cover links, loading arithmetic, recorded counts, demo interactions at 320, 390 and 1,000 pixels, selected values under print media, keyboard activation, forced colours and an initial view with JavaScript disabled. They do not establish accessibility conformance or print pagination. For the separate research replay see [EXPERIMENTS.md](EXPERIMENTS.md).

The second-draft review informed the third draft. Human editorial review remains pending. The public article index and Pages build do not include it.

## Additional research

[Reaching the wrong answer twice as efficiently](evidence/search-order/README.md) asks whether scoring every examined candidate correctly guarantees the best candidate ever gets a turn. Includes a runnable card game and proposed exercises. Research only.
