import { describe, expect, it } from "vitest";

import { LEGAL_DRAFT } from "./business";
import { LEGAL_DOCUMENTS, PRIVACY, REFUNDS, TERMS, placeholders, unfilledPlaceholders } from "./content";

describe("the legal pages", () => {
  it("has the three documents with distinct addresses", () => {
    expect(LEGAL_DOCUMENTS.map((d) => d.slug)).toEqual(["privacy", "terms", "refunds"]);
  });

  it("gives every document real sections with no empty text", () => {
    for (const doc of LEGAL_DOCUMENTS) {
      expect(doc.sections.length).toBeGreaterThanOrEqual(5);
      const headings = doc.sections.map((s) => s.heading);
      expect(new Set(headings).size).toBe(headings.length);
      for (const section of doc.sections) {
        expect(section.paragraphs.length).toBeGreaterThan(0);
        for (const paragraph of section.paragraphs) expect(paragraph.trim().length).toBeGreaterThan(10);
      }
    }
  });

  it("cannot go live with placeholders still on a page", () => {
    // Fill in every [bracketed] item in business.ts and content.ts, then set LEGAL_DRAFT to false.
    if (unfilledPlaceholders().length > 0) expect(LEGAL_DRAFT).toBe(true);
  });

  it("names the Ghanaian data protection law and the payment provider", () => {
    expect(JSON.stringify(PRIVACY)).toContain("Act 843");
    expect(JSON.stringify(PRIVACY)).toContain("Paystack");
  });

  it("matches how the shop behaves: the 15 minute hold and a full automatic refund", () => {
    expect(JSON.stringify(TERMS)).toContain("15 minutes");
    expect(JSON.stringify(REFUNDS)).toContain("refund the full amount");
  });

  it("finds placeholders", () => {
    expect(placeholders(TERMS).length).toBeGreaterThan(0);
  });
});
