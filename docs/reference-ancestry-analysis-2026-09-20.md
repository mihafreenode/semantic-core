# What reference ancestry tells us: independence, propagation, delegation, disagreement, convergence

Date: 2026-09-20. An analysis record over the catalog as it stands (166 entries), computed from `related_sources`, supersession fields, the terminology sections' attributions, pack citations and issuers, read beside the collision page and the corpus's own witness accounting. Nothing was changed. Counts are reproducible from the frontmatter and are lower bounds where they rest on phrases in prose.

## 1. Two graphs, two questions

The catalog holds two reference structures that answer different questions and disagree about who matters.

**The neighbourhood graph**, `related_sources`: 772 edges, 267 of them to sources not held (35 percent), 81 reciprocal pairs, one giant component of 125 entries (75 percent), twelve small ones, four singletons. Its hubs are family anchors, not vocabularies: the CENELEC referencing rule (19 in-edges), ISA 200 (17), IEC 61557-1 (14), ISA 500 (14), IEC 60364-6 (13), ISO 31000:2018 (11). ISO 9000, the most-attributed vocabulary in the corpus, is not among the fifteen most-cited neighbours. This graph says what a reader of one entry should read next; it says nothing about where a definition came from.

**The attribution graph**, in the terminology sections: nine entries' terminology names ISO 9000 as the source of definitions, eight name ISO 31000, five the GUM, four the IEV, four the harmonised structure, three the VIM, two ISO/IEC 17000, two Guide 73, one ISO 13372. Seven entries quote a source's own `[SOURCE: ...]` tag. This graph is small, entirely prose, and is the one that speaks to independence.

Supersession, the third structure, is nearly empty: 44 entries are not current and five carry a `supersedes` value, one of them pointing at a held entry. Edition lineage lives in the version model's `versions` lists and in terminology bullets recalling change lists, not in links.

## 2. Independence: one voice repeated is not agreement

Three mechanisms in the corpus make sources agree without being independent, and ancestry exposes each.

**Shared upstream.** The nonconformity collision lists six sources; four carry the harmonised wording "non-fulfilment of a requirement" by attribution or template, and the independent content is what the other two add: ISO/IEC 17021-1's major and minor severity, ISO 55000's reach to a physical failure. Six senses read as one lineage plus two departures. The control collision lists ten; ISO/IEC 27002 takes its definition from ISO 31000, so the "risk instrument" sense has one voice fewer than it appears. The collision page marks shared upstream in seven bullets out of 259, three of them under nonconformity; for the other 28 terms a reader cannot tell repetition from agreement without opening the entries.

**Shared issuer.** 48 percent of internal `related_sources` edges stay within one issuer. The IAASB cluster is closed: 18 entries, 78 internal edges, none outward. Agreement among the ISAs about evidence, materiality or independence is one board's drafting, and the collision page lists ISA entries as separate senses under several terms. The IEC electrical clusters are nearly as closed (98 internal against 30 outward), which is what a series citing its own part 1 and a shared referencing rule looks like.

**Shared template.** The harmonised structure makes every management-system standard's core definitions cognate before any committee has spoken; four terminology sections say so. Agreement among ISO 9001, ISO 45001, ISO/IEC 27001 and ISO 55000 on what a nonconformity or a requirement is measures the template, not four judgements.

The corpus already applies this discipline to itself, which is why the point is a reuse and not a novelty: the precedent validator counts witness families and designed scenarios and reports that 47 percent of citations come from designed scenarios; ledger-lab counts as an independent corpus because it hand-copied and re-justified every concept rather than importing a package, and the source record says the drift between the copies is the evidence; the reconnaissance method warns that a test generated from the documentation it tests reads as two kinds of evidence and the machinery cannot see through it. Ancestry discounting is an established rule here for scenarios and for evidence. It has not yet been applied to catalog sources.

## 3. Propagation and delegation

Propagation is visible only in the attribution graph. A vocabulary standard's definition travels by three routes the corpus witnesses: attribution unchanged (ISO 14224 from the IEV), attribution with a declared modification (ISO 55000 from ISO 9000, itemised), and delegation, where a standard defines nothing and points at a vocabulary (ISO 9001 to ISO 9000; ISO/IEC 27001:2013 to 27000; four of ISO 13381-1's nine definitions to ISO 13372 by clause). Delegation is the strongest form of dependence and the least visible: the delegating standard has no terminology of its own to compare, so any agreement between it and its vocabulary is definitional, and any agreement between two delegating standards is agreement between their two vocabularies.

Chains exist and are not recorded as chains: ISO/IEC 27001 to 27000 to ISO 31000 and Guide 73; ISO 13381-1 to ISO 13372, which itself rests on the IEV. A reader following `related_sources` reaches the neighbours; a reader following attributions reaches the ancestors; nothing joins them.

## 4. Disagreement: divergence within a lineage against difference between traditions

Ancestry splits disagreement into two kinds with different weight.

**Divergence** is disagreement between a source and the upstream it attributes to, and it is a committee's decision or a committee's slip: ISO/IEC 17021-1 adding severity to a definition that had none; ISO 55000 letting nonconformity reach the machine; ISO 31000 keeping the definition of risk word for word across editions and changing what the notes say an effect can be; ISO 13381-1 altering a word in a definition attributed to ISO 13372 without marking it. These are the most informative disagreements in the corpus, because the shared upstream fixes what is being compared.

**Difference** is disagreement between traditions with no shared ancestry: failure as an event (IEV) against failure as an unsatisfactory condition relative to a user (Nowlan and Heap); finding as an observation (reliability) against finding as a conclusion (safety, audit, adjudication); end of life at the extinction of obligations against end at a physical condition. Here there is nothing to reconcile and the collision page's refusal to rank is correct; the difference is a difference in the question asked.

The collision page mixes the two kinds under one heading. Where it marks lineage, the reader can tell them apart; where it does not, a divergence within one family reads as one more tradition.

## 5. The strength of apparent convergence

Discounting by ancestry, the corpus's convergences sort into three strengths.

- **Strong**: agreement across traditions with no shared issuer, upstream or template. Rare, and the collision page's structure makes it findable: a term with several senses that agree in substance from unrelated issuers. None of the 31 terms is a clean case; the nearest are the record-against-judgement distinction, which the pack analysis found in fourteen word pairs, and the failure-as-event reading shared by the IEV and by ISO 13372 and ISO 14224, which inherit it and so do not count.
- **Weak**: agreement within one issuer, one template or one lineage. Most of what looks like convergence in the management-system, auditing and electrical clusters.
- **Undetermined**: agreement among the packs. Pack citations are almost disjoint, five of 91 pack pairs share a cited source and six packs cite none, so pack convergence is not explained by shared sources; the library analysis attributes it to shared authorship instead, and nothing in the catalog can confirm or discount that.

## 6. What the corpus cannot say yet, and the cheapest remedy

`related_sources` cannot say whether an edge is ancestry, neighbourhood or contrast, so a citation count measures attention, not dependence. Attributions are prose, so the independent-voice count for a term is a reading exercise. Supersession is five links. These are the typed, dated relations the assurance wave recorded nine times, and the terminology assessment placed definition-level lineage as a granularity of that model; this analysis adds the reason the model matters beyond bookkeeping: without it, corroboration by catalog sources is uncountable.

Two things cost nothing and can start now. When a collision bullet records a sense that is inherited, say so and name the upstream, as the nonconformity section already does; a reader can then count independent senses per term by eye. When a knowledge evidence record in an inquiry cites an entry whose definition is attributed to another held entry, record the upstream in the bearing's note, the way the reconnaissance method asks for a test's shared origin with its documentation; the count will still be two, and the reader will know why not to trust it.

What waits for a witness: a derived independent-voice count per collision term; an inquiry corroboration rule that counts distinct lineages rather than distinct records; a typed edge vocabulary shared with the document-relation model. The first real audit inquiry whose knowledge half cites two entries from one lineage is the case that would justify the second.
