const STEPS = ["Cart", "Delivery", "Payment", "Order tracking"] as const;

/** The four steps of an order, with the current one marked. Display only. */
export function CheckoutSteps({ current }: { current: 1 | 2 | 3 | 4 }) {
  return (
    <ol aria-label="Checkout steps" className="flex items-start">
      {STEPS.map((label, index) => {
        const number = index + 1;
        const state = number < current ? "done" : number === current ? "active" : "todo";
        return (
          <li
            key={label}
            aria-current={state === "active" ? "step" : undefined}
            className="flex flex-1 flex-col items-center gap-1 text-center"
          >
            <div className="flex w-full items-center">
              <span className={`h-0.5 flex-1 ${index === 0 ? "bg-transparent" : number <= current ? "bg-accent" : "bg-line"}`} />
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                  state === "done"
                    ? "bg-accent text-on-accent"
                    : state === "active"
                      ? "bg-sky text-on-sky ring-4 ring-sky/25"
                      : "bg-surface-muted text-ink-muted"
                }`}
              >
                {state === "done" ? "✓" : number}
              </span>
              <span
                className={`h-0.5 flex-1 ${index === STEPS.length - 1 ? "bg-transparent" : number < current ? "bg-accent" : "bg-line"}`}
              />
            </div>
            <span className={`text-xs ${state === "todo" ? "text-ink-muted" : "font-medium text-ink"}`}>
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
