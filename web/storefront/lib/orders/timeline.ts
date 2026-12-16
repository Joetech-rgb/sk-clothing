export type StepState = "done" | "active" | "pending";

export interface TimelineStep {
  key: string;
  label: string;
  state: StepState;
}

const STEPS = [
  { key: "confirmed", label: "Order confirmed" },
  { key: "packed", label: "Packed" },
  { key: "out", label: "Out for delivery" },
  { key: "delivered", label: "Delivered" },
] as const;

// Which step each order status belongs to. A status not listed here gets no timeline: the
// customer then just sees the status in words, and nothing is guessed.
const STAGE: Record<string, number> = {
  placed: 0,
  pending: 0,
  confirmed: 0,
  cod_pending: 0,
  awaiting_quote: 0,
  packed: 1,
  dispatched: 2,
  out_for_delivery: 2,
  shipped: 2,
  delivered: 3,
};

/** The progress steps for an order status, or null when the status is not one we can place. */
export function timelineFor(fulfilmentStatus: string): TimelineStep[] | null {
  const stage = STAGE[fulfilmentStatus.trim().toLowerCase()];
  if (stage === undefined) return null;
  return STEPS.map((step, index) => ({
    ...step,
    state: index < stage || stage === 3 ? "done" : index === stage ? "active" : "pending",
  }));
}
