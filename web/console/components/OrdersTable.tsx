import type { OrderRow } from "../lib/dashboard";

const PILL: Record<string, string> = {
  Delivered: "bg-green-100 text-green-800",
  "Out for delivery": "bg-sky/20 text-ink",
  Processing: "bg-amber-100 text-amber-800",
};

export function OrdersTable({ rows }: { rows: readonly OrderRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[32rem] text-left text-sm">
        <caption className="sr-only">Recent orders</caption>
        <thead className="text-ink-muted">
          <tr>
            <th className="py-2 pr-3 font-medium">Order</th>
            <th className="py-2 pr-3 font-medium">Customer</th>
            <th className="py-2 pr-3 font-medium">Payment</th>
            <th className="py-2 pr-3 font-medium">Amount</th>
            <th className="py-2 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-line">
              <td className="py-3 pr-3 tabular-nums">{row.id}</td>
              <td className="py-3 pr-3">{row.customer}</td>
              <td className="py-3 pr-3">
                <span className="rounded-full bg-surface-muted px-2 py-1">{row.payment}</span>
              </td>
              <td className="py-3 pr-3 tabular-nums">{row.amount}</td>
              <td className="py-3">
                <span className={`rounded-full px-2 py-1 ${PILL[row.status] ?? "bg-surface-muted"}`}>
                  {row.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
