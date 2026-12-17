import { BarList, RevenueChart } from "../components/Charts";
import { OrdersTable } from "../components/OrdersTable";
import { SAMPLE_DASHBOARD, loadDashboard } from "../lib/dashboard";

function Panel({
  title,
  empty,
  children,
}: {
  title: string;
  empty: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3 rounded-card border border-line bg-surface p-4">
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      {empty ? <p className="text-ink-muted">No data yet.</p> : children}
    </section>
  );
}

export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<{ sample?: string }>;
}) {
  // Sample figures exist only to review the design, and only outside a live build.
  const sample = process.env.NODE_ENV !== "production" && (await searchParams).sample === "1";
  const data = sample ? SAMPLE_DASHBOARD : await loadDashboard();

  return (
    <div className="flex flex-col gap-4">
      {sample && (
        <p role="alert" className="rounded-control bg-danger px-4 py-3 font-semibold text-white">
          SAMPLE DATA for design review only. These are not real figures.
        </p>
      )}
      <h1 className="font-display text-3xl font-semibold">Dashboard</h1>

      {data.kpis.length === 0 ? (
        <p className="rounded-card border border-line bg-surface p-4 text-ink-muted">
          Figures such as revenue, orders and customers appear here once the staff reports exist.
          Until then, use the admin site.
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {data.kpis.map((kpi) => (
            <li key={kpi.label} className="rounded-card border border-line bg-surface p-4">
              <p className="text-sm text-ink-muted">{kpi.label}</p>
              <p className="font-display text-2xl font-semibold text-ink">{kpi.value}</p>
              {kpi.note && <p className="text-sm text-ink-muted">{kpi.note}</p>}
            </li>
          ))}
        </ul>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Revenue growth" empty={data.revenue.length === 0}>
          <RevenueChart points={data.revenue} />
        </Panel>
        <Panel title="Top selling products" empty={data.topProducts.length === 0}>
          <BarList bars={data.topProducts} />
        </Panel>
      </div>

      <Panel title="Recent orders" empty={data.recentOrders.length === 0}>
        <OrdersTable rows={data.recentOrders} />
      </Panel>
    </div>
  );
}
