import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildInquiry, groundingOf, inquiryDocument } from "../../src/inquiry/index.js";
import type { InquiryInput } from "../../src/inquiry/index.js";
import { deliverMarkdown } from "../../src/presentation/index.js";
const fixture = (): InquiryInput => JSON.parse(readFileSync(new URL('../../docs/inquiry/example/slovenian.json', import.meta.url), 'utf8'));

describe('answer assurance boundaries', () => {
  it.each([
    ['P-ZAPIS', 'Pregledani zapis vsebuje prilogo A. Vse priloge so trajno ohranjene.'],
    ['P-POJEM', 'Neodvisno je dokazano, da je priloga gradivo, povezano z zapisom.'],
    ['P-HRAMBA', 'Za trditev »Arhiv hrani vse priloge.« ni ugotovljeno, da drži. Arhiv zagotovo deluje pravilno.'],
    ['P-HRAMBA', 'Ni ugotovljeno, da trditev drži, vendar zagotovo drži.'],
    ['P-HRAMBA', 'Ni res, da trditev ni ugotovljena.'],
  ])('strict answers cannot add or strengthen the proposition %s', (proposition, text) => {
    expect(() => buildInquiry({ ...fixture(), answer: [{ proposition, text }] })).toThrow();
  });
  it('cannot present an inferred relationship as verified causation', () => {
    const input = fixture();
    const model = { ...input.model, propositions: [...input.model.propositions!, { id: 'P-CAUSE', kind: 'RELATIONSHIP' as const, from: 'Arhiv', relation: 'TRIGGERS' as const, to: 'Hramba' }], bearings: [...input.model.bearings!, { proposition: 'P-CAUSE', evidence: 'E-ISKANJE', stance: 'SUPPORTS' as const }] };
    const base = { ...input, model, scopes: { ...input.scopes, 'P-CAUSE': 'TARGET' as const }, answer: [] };
    expect(groundingOf(buildInquiry(base), 'P-CAUSE').standing.summary).toBe('INFERRED');
    expect(() => buildInquiry({ ...base, answer: [{ proposition: 'P-CAUSE', text: 'Dokazano je, da arhiv povzroča hrambo.' }] })).toThrow();
    const built = buildInquiry({ ...base, answer: [{ proposition: 'P-CAUSE', qualification: 'INFERRED_FROM_SEARCH' }] });
    expect(deliverMarkdown(inquiryDocument(built))).toContain('Izpeljano iz omejenega pregleda, ne neodvisno preverjeno.');
    expect(() => buildInquiry({ ...base, answer: [{ proposition: 'P-CAUSE', qualification: 'REPORTED' }] })).toThrow();
  });
  it.each(['P-HRAMBA', 'P-OHRANJENA', 'P-IZJAVA'])('acceptance does not erase qualification in strict mode: %s', proposition => {
    const input = fixture();
    const p = input.model.propositions!.find(p => p.id === proposition)!;
    const text = p.kind === 'STATEMENT' ? p.statement : '';
    const model = { ...input.model, acceptances: [{ proposition, provenance: { source: 'arhiv/Visitor/1', method: 'CONFIRMED' as const, capturedAt: '2026-11-30T09:01:00Z' } }] };
    expect(() => buildInquiry({ ...input, model, answer: [{ proposition, text }] })).toThrow();
  });
  it('keeps canonical wording separate from qualification in the answer and trace', () => {
    const output = deliverMarkdown(inquiryDocument(buildInquiry(fixture())));
    expect(output).toContain('Kanonična trditev: Arhiv hrani vse priloge.');
    expect(output).toContain('Opredelitev: Ni ugotovljeno, da trditev drži.');
    expect(output).not.toContain('Za trditev »Arhiv hrani vse priloge.«');
    expect(output).toContain('Z NASPROTNIMI DOKAZI');
    expect(output).not.toContain('OVRŽENO');
  });
  it('renders authored Markdown and HTML syntax literally, including an attempted hidden qualifier', () => {
    const input = fixture();
    const model = { ...input.model, propositions: input.model.propositions!.map(p => p.id === 'P-HRAMBA' ? { ...p, statement: 'Arhiv hrani priloge. <!--' } : p) };
    const output = deliverMarkdown(inquiryDocument(buildInquiry({ ...input, question: '# Naslov | <!--', model, answer: [{ proposition: 'P-HRAMBA', qualification: 'NOT_ESTABLISHED' }] })));
    expect(output).not.toContain('<!--');
    expect(output).toContain('&lt;!--');
    expect(output).toContain('Opredelitev: Ni ugotovljeno, da trditev drži.');
  });
});
