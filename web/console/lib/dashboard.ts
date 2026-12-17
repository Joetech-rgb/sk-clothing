/**
 * The dashboard's data. There is no reporting endpoint yet, so the real loader returns nothing and
 * the screen shows empty states. SAMPLE_DASHBOARD holds the placeholder figures from the design
 * mockup; it is shown only on a development build with ?sample=1, under a visible banner.
 */
export interface Kpi {
  label: string;
  value: string;
  note?: string;
}
export interface RevenuePoint {
  label: string;
  current: number;
  previous: number;
}
export interface Bar {
  label: string;
  value: number;
}
export interface OrderRow {
  id: string;
  customer: string;
  payment: string;
  amount: string;
  status: string;
}
export interface DashboardData {
  kpis: Kpi[];
  revenue: RevenuePoint[];
  topProducts: Bar[];
  recentOrders: OrderRow[];
}

export const EMPTY_DASHBOARD: DashboardData = {
  kpis: [],
  revenue: [],
  topProducts: [],
  recentOrders: [],
};

export const SAMPLE_DASHBOARD: DashboardData = {
  kpis: [
    { label: "Total revenue", value: "GH₵ 148,500", note: "+24%" },
    { label: "Active orders", value: "64" },
    { label: "Total customers", value: "1,420" },
    { label: "Pending deliveries", value: "12" },
  ],
  revenue: [
    { label: "Mon", current: 40, previous: 30 },
    { label: "Tue", current: 55, previous: 42 },
    { label: "Wed", current: 48, previous: 50 },
    { label: "Thu", current: 70, previous: 52 },
    { label: "Fri", current: 90, previous: 60 },
    { label: "Sat", current: 110, previous: 80 },
  ],
  topProducts: [
    { label: "Heels", value: 120 },
    { label: "Maxi dress", value: 96 },
    { label: "Shirt", value: 74 },
    { label: "Perfume", value: 61 },
    { label: "Accessories", value: 38 },
  ],
  recentOrders: [
    { id: "SK-1001", customer: "Sample customer A", payment: "MoMo", amount: "GH₵ 250", status: "Out for delivery" },
    { id: "SK-1002", customer: "Sample customer B", payment: "Card", amount: "GH₵ 380", status: "Delivered" },
    { id: "SK-1003", customer: "Sample customer C", payment: "Cash", amount: "GH₵ 320", status: "Processing" },
  ],
};

/** No reporting endpoint exists yet, so there is nothing to load. */
export async function loadDashboard(): Promise<DashboardData> {
  return EMPTY_DASHBOARD;
}

/** The largest value in a list, never below 1, so a chart never divides by zero. */
export function maxOf(values: readonly number[]): number {
  return Math.max(1, ...values);
}

/** SVG polyline points for a series, scaled into a width by height box with a small margin. */
export function linePoints(
  values: readonly number[],
  max: number,
  width: number,
  height: number,
  margin = 8,
): string {
  if (values.length === 0) return "";
  const step = values.length === 1 ? 0 : (width - margin * 2) / (values.length - 1);
  return values
    .map((value, index) => {
      const x = margin + index * step;
      const y = height - margin - (Math.max(0, value) / max) * (height - margin * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

/** A bar's width as a whole percentage of the largest bar. */
export function barPercent(value: number, max: number): number {
  return Math.round((Math.max(0, value) / max) * 100);
}
