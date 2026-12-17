import { barPercent, linePoints, maxOf } from "../lib/dashboard";
import type { Bar, RevenuePoint } from "../lib/dashboard";

const W = 320;
const H = 140;

/** Two lines, this period and the one before it. Drawn with plain SVG, so no chart library. */
export function RevenueChart({ points }: { points: readonly RevenuePoint[] }) {
  const max = maxOf(points.flatMap((p) => [p.current, p.previous]));
  return (
    <div className="flex flex-col gap-2">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Revenue this period compared with the previous period"
        className="h-40 w-full"
      >
        <polyline
          fill="none"
          strokeWidth="2"
          strokeDasharray="4 4"
          className="stroke-ink-muted"
          points={linePoints(points.map((p) => p.previous), max, W, H)}
        />
        <polyline
          fill="none"
          strokeWidth="3"
          className="stroke-sky"
          points={linePoints(points.map((p) => p.current), max, W, H)}
        />
      </svg>
      <div className="flex justify-between text-xs text-ink-muted">
        {points.map((p) => (
          <span key={p.label}>{p.label}</span>
        ))}
      </div>
      <p className="flex gap-4 text-xs text-ink-muted">
        <span>
          <span className="mr-1 inline-block h-0.5 w-4 bg-sky align-middle" />
          This period
        </span>
        <span>
          <span className="mr-1 inline-block h-0.5 w-4 bg-ink-muted align-middle" />
          Previous period
        </span>
      </p>
    </div>
  );
}

export function BarList({ bars }: { bars: readonly Bar[] }) {
  const max = maxOf(bars.map((b) => b.value));
  return (
    <ul className="flex flex-col gap-3">
      {bars.map((bar) => (
        <li key={bar.label} className="flex flex-col gap-1">
          <div className="flex justify-between text-sm">
            <span>{bar.label}</span>
            <span className="tabular-nums text-ink-muted">{bar.value}</span>
          </div>
          <div className="h-3 rounded-full bg-surface-muted">
            <div
              className="h-3 rounded-full bg-accent"
              style={{ width: `${barPercent(bar.value, max)}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
