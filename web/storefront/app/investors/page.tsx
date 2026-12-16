import type { Metadata } from "next";
import { INVESTOR_CONTENT, SAMPLE_CONTENT } from "../../content/investors";

export const metadata: Metadata = { title: "Investors" };

const button =
  "inline-flex min-h-12 items-center justify-center rounded-control px-5 text-base font-semibold";

export default async function InvestorsPage({
  searchParams,
}: {
  searchParams: Promise<{ sample?: string }>;
}) {
  // Sample figures exist only to review the design, and only outside a live build.
  const sample = process.env.NODE_ENV !== "production" && (await searchParams).sample === "1";
  const content = sample ? SAMPLE_CONTENT : INVESTOR_CONTENT;
  const email = process.env.NEXT_PUBLIC_INVESTOR_EMAIL ?? "";
  const maxQuarter = Math.max(1, ...content.quarters.map((q) => q.value));

  return (
    <div className="flex flex-col gap-10">
      {sample && (
        <p role="alert" className="rounded-control bg-danger px-4 py-3 font-semibold text-white">
          SAMPLE DATA for design review only. These are not real figures.
        </p>
      )}

      <section className="rounded-card bg-navy p-6 text-white md:p-12">
        <h1 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
          Invest in African luxury retail
        </h1>
        <p className="mt-3 max-w-2xl text-white/80">
          Talk to us about investing in S.K Clothing &amp; Accessories.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {email ? (
            <>
              <a
                href={`mailto:${email}?subject=${encodeURIComponent("Request pitch deck")}`}
                className={`${button} bg-sky text-on-sky hover:bg-sky-hover`}
              >
                Request Pitch Deck
              </a>
              <a
                href={`mailto:${email}?subject=${encodeURIComponent("Schedule investor call")}`}
                className={`${button} border-2 border-white text-white hover:bg-white/10`}
              >
                Schedule Investor Call
              </a>
            </>
          ) : (
            <p className="text-white/80">Investor contact details will be published here soon.</p>
          )}
        </div>
      </section>

      {content.metrics.length > 0 && (
        <section aria-labelledby="traction" className="flex flex-col gap-3">
          <h2 id="traction" className="font-display text-2xl font-semibold">
            Traction
          </h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {content.metrics.map((metric) => (
              <li key={metric.label} className="rounded-card border border-line bg-surface p-4">
                <p className="text-sm text-ink-muted">{metric.label}</p>
                <p className="font-display text-3xl font-semibold text-ink">{metric.value}</p>
                {metric.note && <p className="text-sm text-ink-muted">{metric.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {content.quarters.length > 0 && (
        <section aria-labelledby="forecast" className="flex flex-col gap-3">
          <h2 id="forecast" className="font-display text-2xl font-semibold">
            Quarterly revenue
          </h2>
          <ul className="flex h-56 items-end gap-4 rounded-card border border-line bg-surface p-4">
            {content.quarters.map((q) => (
              <li key={q.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <span className="text-xs tabular-nums text-ink-muted">{q.display}</span>
                <span
                  className="w-full rounded-t-control bg-sky"
                  style={{ height: `${Math.round((q.value / maxQuarter) * 70)}%` }}
                />
                <span className="text-sm font-medium">{q.label}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {content.milestones.length > 0 && (
        <section aria-labelledby="roadmap" className="flex flex-col gap-3">
          <h2 id="roadmap" className="font-display text-2xl font-semibold">
            Roadmap
          </h2>
          <ol className="flex flex-col gap-3">
            {content.milestones.map((milestone, index) => (
              <li key={milestone} className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-on-accent">
                  {index + 1}
                </span>
                {milestone}
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
