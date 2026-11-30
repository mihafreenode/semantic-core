import { describe, expect, it } from "vitest";
import { buildInquiry, groundingOf, inquiryDocument, qualifiedClaimText } from "../../src/inquiry/index.js";
import type { InquiryInput } from "../../src/inquiry/index.js";
import { inquiryPhrase } from "../../src/inquiry/language.js";
import { deliverHtml, deliverMarkdown, texts } from "../../src/presentation/index.js";
import type { EvidenceKind } from "../../src/reconnaissance/model.js";

// Independent-review F1/F2: synthetic records, not an institutional claim.
function input(kinds: readonly EvidenceKind[], canonical = 'en', presentation = canonical): InquiryInput {
  return {
    language: { canonical, presentation }, question: 'What does the record establish?',
    parties: { TARGET: ['archive'] }, scopes: { P: 'TARGET' },
    model: {
      concepts: [{ id: 'Archive', name: 'Archive', kind: 'ENTITY' }, { id: 'Attachment', name: 'Attachment', kind: 'RECORD' }],
      propositions: [{ id: 'P', kind: 'STATEMENT', statement: 'The archive retains attachments.', about: ['Archive'] }],
      evidence: kinds.map((kind, i) => ({ id: `E${i}`, kind, anchor: `archive/Record/${i}`, provenance: { source: `archive/Record/${i}`, method: 'OBSERVED', capturedAt: '2026-11-30T10:00:00Z' }, ...(kind === 'SEARCH' ? { enumeration: { set: 'recorded archive references', by: 'REFERENCES' as const } } : {}) })),
      bearings: kinds.map((_, i) => ({ evidence: `E${i}`, proposition: 'P', stance: 'SUPPORTS' })),
    }, answer: [{ proposition: 'P' }],
  };
}

describe('F1: qualification must not invent a search', () => {
  it.each(['en', 'sl'])('preserves actual supporting licences in %s', language => {
    for (const kind of ['IMPLEMENTATION', 'SCHEMA', 'CONTRACT'] as const) for (const extra of [[], ['TESTIMONY'], ['SEARCH']] as const) {
      const source = input([kind, ...extra], language);
      const built = buildInquiry(source);
      expect(groundingOf(built, 'P').standing.summary).toBe('INFERRED');
      for (const answer of [source.answer, [{ proposition: 'P', qualification: 'INFERRED_FROM_EVIDENCE' as const }]]) {
        const document = inquiryDocument(buildInquiry({ ...source, answer }));
        for (const render of [deliverMarkdown, deliverHtml]) {
          const output = render(document);
          expect(output).toContain(language === 'en' ? 'Inferred from the recorded evidence, not independently verified.' : 'Izpeljano iz zabeleženih dokazov, ne neodvisno preverjeno.');
          expect(output).not.toMatch(/bounded search|omejenega pregleda/);
        }
      }
      expect(() => buildInquiry({ ...source, answer: [{ proposition: 'P', qualification: 'INFERRED_FROM_SEARCH' }] })).toThrow(/must be INFERRED_FROM_EVIDENCE/);
    }
  });
  it.each(['en', 'sl'])('keeps a bounded-search qualification when searched is the inferred basis in %s', language => {
    const source = input(['SEARCH', 'TESTIMONY'], language);
    const built = buildInquiry({ ...source, answer: [{ proposition: 'P', qualification: 'INFERRED_FROM_SEARCH' }] });
    expect(deliverMarkdown(inquiryDocument(built))).toContain(language === 'en' ? 'Inferred from a bounded search' : 'Izpeljano iz omejenega pregleda');
    expect(groundingOf(built, 'P').standing.supports.implements).toEqual([]);
  });
});

describe('F2: cardinality belongs to the canonical relationship', () => {
  it.each([['en','en'], ['en','sl'], ['sl','en'], ['sl','sl']])('preserves counts from %s in a %s presentation', (canonical, presentation) => {
    for (const count of ['1', '0..1', '0..*', '1..*', '2..5', '*']) {
      const base = input(['OBSERVATION'], canonical, presentation);
      const source: InquiryInput = { ...base, model: { ...base.model, propositions: [{ id: 'P', kind: 'RELATIONSHIP', from: 'Archive', relation: 'HAS', to: 'Attachment', cardinality: count }] } };
      const built = buildInquiry(source);
      const p = built.model.propositions.get('P')!;
      const wording = inquiryPhrase(built.model, p, canonical as 'en' | 'sl');
      expect(wording).toContain(canonical === 'en' ? `[target instances per source instance: ${count}]` : `[število ciljnih primerkov na izvorni primerek: ${count}]`);
      const document = inquiryDocument(built);
      for (const id of ['understanding', 'answer', 'trace']) {
        const section = document.sections.find(s => s.id === id)!;
        expect(texts({ ...document, front: [], sections: [section] }).join('\n')).toContain(wording);
      }
      expect(deliverHtml(document)).toContain(wording);
      const markdownWording = wording.replaceAll('[', '&#91;').replaceAll(']', '&#93;').replaceAll('*', '&#42;');
      expect(deliverMarkdown(document)).toContain(markdownWording);
      expect(() => buildInquiry({ ...source, answer: [{ proposition: 'P', text: wording }] })).not.toThrow();
      const countless = canonical === 'en' ? 'Archive has Attachment' : '»Archive« — ima — »Attachment«';
      expect(() => buildInquiry({ ...source, answer: [{ proposition: 'P', text: countless }] })).toThrow(/exact canonical/);
      const unsupported = { ...source, model: { ...source.model, evidence: [], bearings: [] }, answer: [{ proposition: 'P', qualification: 'NOT_ESTABLISHED' as const }] };
      const qualified = buildInquiry(unsupported);
      expect(qualified.answer[0]!.text).toBe(qualifiedClaimText(canonical as 'en' | 'sl', 'NOT_ESTABLISHED', wording));
      expect(deliverHtml(inquiryDocument(qualified))).toContain(wording);
    }
  });
  it('keeps the legacy cardinality wording and caller-authored count unchanged', () => {
    const { language: _language, ...source } = input(['OBSERVATION']);
    const model = { ...source.model, propositions: [{ id: 'P', kind: 'RELATIONSHIP' as const, from: 'Archive', relation: 'HAS' as const, to: 'Attachment', cardinality: '1' }] };
    const built = buildInquiry({ ...source, model, answer: [{ proposition: 'P', text: 'Archive has exactly 1 Attachment' }] });
    expect(inquiryPhrase(built.model, built.model.propositions.get('P')!)).toBe('Archive has Attachment');
    expect(deliverMarkdown(inquiryDocument(built))).toContain('Archive has exactly 1 Attachment');
  });
});
