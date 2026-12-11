import { LEGAL_DRAFT } from "../lib/legal/business";
import type { LegalDocument } from "../lib/legal/content";

/** A plain legal page. While LEGAL_DRAFT is true it says so at the top. */
export function LegalPage({ policy }: { policy: LegalDocument }) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      {LEGAL_DRAFT ? (
        <p role="note" className="mb-6 rounded bg-[#F4F7FA] p-3 text-sm">
          This page is a draft waiting for review by the business owner and a lawyer.
        </p>
      ) : null}
      <h1 className="text-2xl font-semibold">{policy.title}</h1>
      <p className="mt-2 text-sm text-slate-600">{policy.summary}</p>
      {policy.sections.map((section) => (
        <section key={section.heading} className="mt-6">
          <h2 className="text-lg font-semibold">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-2">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </main>
  );
}
