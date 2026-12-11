/**
 * The business details used on the legal pages. Fill in every value in square brackets, then set
 * LEGAL_DRAFT to false once the owner AND a lawyer have read the three pages. content.test.ts
 * fails if LEGAL_DRAFT is false while any [bracketed] placeholder is still on a page.
 */
export const BUSINESS = {
  tradingName: "S.K Clothing & Accessories",
  legalName: "[BUSINESS LEGAL NAME]",
  address: "[REGISTERED ADDRESS, ACCRA]",
  phone: "[CONTACT PHONE NUMBER]",
  email: "[CONTACT EMAIL ADDRESS]",
  dataProtectionRegistration: "[DATA PROTECTION COMMISSION REGISTRATION NUMBER]",
} as const;

export const LEGAL_DRAFT = true;
