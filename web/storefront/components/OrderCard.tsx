import { Card } from "@sk/ui";
import type { OrderView } from "../lib/api/orders-temp";
import { humanize } from "../lib/orders/format";
import { awaitingQuote } from "../lib/orders/pay";
import { timelineFor } from "../lib/orders/timeline";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-ink-muted">{label}</dt>
      <dd className="text-right tabular-nums text-ink">{value}</dd>
    </div>
  );
}

/** Shows an order exactly as the server describes it: progress, statuses, lines and the server's prices. */
export function OrderCard({ order }: { order: OrderView }) {
  const showRefund = order.refundStatus !== "" && order.refundStatus !== "none";
  const steps = timelineFor(order.fulfilmentStatus);
  return (
    <Card className="flex flex-col gap-4">
      <div>
        <p className="text-sm text-ink-muted">Order reference</p>
        <p className="font-display text-2xl font-semibold tabular-nums text-ink">{order.reference}</p>
      </div>

      {steps && (
        <ol aria-label="Order progress" className="flex flex-col">
          {steps.map((step, index) => (
            <li
              key={step.key}
              aria-current={step.state === "active" ? "step" : undefined}
              className="flex gap-3"
            >
              <div className="flex flex-col items-center">
                <span
                  className={`mt-1 h-4 w-4 shrink-0 rounded-full ${
                    step.state === "done"
                      ? "bg-accent"
                      : step.state === "active"
                        ? "bg-sky ring-4 ring-sky/30"
                        : "bg-line"
                  }`}
                />
                {index < steps.length - 1 && (
                  <span className={`w-0.5 flex-1 ${step.state === "done" ? "bg-accent" : "bg-line"}`} />
                )}
              </div>
              <p
                className={`pb-4 ${
                  step.state === "pending" ? "text-ink-muted" : "font-medium text-ink"
                }`}
              >
                {step.label}
              </p>
            </li>
          ))}
        </ol>
      )}

      <dl className="flex flex-col gap-1 text-sm">
        <Row label="Payment" value={humanize(order.paymentStatus)} />
        {!steps && <Row label="Order" value={humanize(order.fulfilmentStatus)} />}
        {showRefund && <Row label="Refund" value={humanize(order.refundStatus)} />}
      </dl>

      {awaitingQuote(order) && (
        <p role="status" className="rounded-control border border-line bg-surface-muted p-3 text-ink">
          We are working out your delivery fee. We will let you know when your order is ready to
          pay.
        </p>
      )}

      {order.deliveryCode && (
        <div className="rounded-control border border-line bg-surface-muted p-3">
          <p className="text-sm text-ink-muted">Your delivery code</p>
          <p className="text-2xl font-semibold tabular-nums tracking-widest text-ink">
            {order.deliveryCode}
          </p>
          <p className="text-sm text-ink-muted">Give this code to the rider when your order arrives.</p>
        </div>
      )}

      {order.lines.length > 0 && (
        <ul className="flex flex-col gap-1 border-t border-line pt-3 text-sm">
          {order.lines.map((line, index) => (
            <li key={`${line.name}-${index}`} className="flex justify-between gap-3">
              <span className="text-ink">
                {line.name} × {line.quantity}
              </span>
              <span className="tabular-nums text-ink">{line.lineTotalDisplay}</span>
            </li>
          ))}
        </ul>
      )}

      <dl className="flex flex-col gap-1 border-t border-line pt-3 text-sm">
        <Row label="Subtotal" value={order.subtotalDisplay} />
        <Row label="Delivery" value={order.deliveryFeeDisplay ?? "To be confirmed"} />
        <Row label="Total" value={order.totalDisplay ?? "To be confirmed"} />
      </dl>
    </Card>
  );
}
