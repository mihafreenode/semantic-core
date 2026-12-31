# Formal methods for the rest of us: what I’d ask my coding agent much earlier

**Preliminary research · software assurance series · provisional title · 2026-12-31**

[Article outline](OUTLINE.md) · [B1–B8 review](REVIEW.md) · [Original draft](evidence/original/All-ten-bugs.md) · [Sources](SOURCES.md) · [Experiments and corrections](EXPERIMENTS.md) · [Claims register](CLAIMS.md) · [Research backlog](BACKLOG.md) · [B1 generator assumptions](evidence/b1/README.md) · [B2 independent derivation](evidence/b2/README.md) · [B3 necessary and sufficient conditions](evidence/b3/README.md) · [B4 proof sensitivity](evidence/b4/README.md) · [B5 shipment summaries](evidence/b5/README.md) · [B6 order trace](evidence/b6/README.md) · [B7 specification questions](evidence/b7/README.md) · [B8 economics pilot](evidence/b8/README.md)

The working question is when an engineer should ask an agent to find a counterexample. Before agreeing to a delivery, can we show which truck takes each order? Before agreeing to the API, could two shipments look identical to our code and require opposite answers?

Two trucks each have ten spaces. Orders of five, six and six fit within twenty spaces in total. No two can share a truck. This one case separates passing a capacity screen from being able to promise a loading under the [toy rules](two-trucks/RULE.md).

[Design for incrementality](../design-for-incrementality/README.md) asked what a system must remember to handle the next retry. Two histories can have the same total and react differently to the same retry. Here the loss can happen before the first call, when the caller summarises a shipment. Both investigations start by asking which differences the decision needs.

For a hands-on review, predict the two answers above, then [run the checks](EXPERIMENTS.md) and try to explain why seven green examples still leave a bug. For eventual writing, keep the question, a small example and the engineering decision together. Introduce the method once the reader has a reason to use it.

This folder preserves research only. No article build, release review, illustration, index entry or publication is prepared. The supplied prose remains frozen. Keep new trials and proposed corrections separate.
