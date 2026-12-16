/**
 * What the public investors page shows. The real content stays EMPTY until the client supplies
 * real, approved figures: the page then shows only the contact buttons. The SAMPLE content below
 * holds the placeholder numbers from the design mockups. It is shown only on a development build,
 * with ?sample=1 and a visible banner, and never on a live site.
 */
export interface InvestorContent {
  metrics: { label: string; value: string; note?: string }[];
  quarters: { label: string; display: string; value: number }[];
  milestones: string[];
}

export const INVESTOR_CONTENT: InvestorContent = { metrics: [], quarters: [], milestones: [] };

export const SAMPLE_CONTENT: InvestorContent = {
  metrics: [
    { label: "Annualized GMV", value: "GH₵ 1.8M", note: "+145% YoY" },
    { label: "Active customers", value: "18,500+" },
    { label: "Gross margin", value: "62%" },
  ],
  quarters: [
    { label: "Q1", display: "GH₵ 300K", value: 300 },
    { label: "Q2", display: "GH₵ 420K", value: 420 },
    { label: "Q3", display: "GH₵ 560K", value: 560 },
    { label: "Q4", display: "GH₵ 520K", value: 520 },
  ],
  milestones: [
    "Flagship Accra Experience Center",
    "Regional expansion",
    "Mobile app launch and scale",
    "Logistics and inventory optimisation",
  ],
};
