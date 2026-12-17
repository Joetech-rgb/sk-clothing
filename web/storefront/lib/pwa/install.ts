const DAY_MS = 24 * 60 * 60 * 1000;

export const INSTALL_DISMISSED_KEY = "sk.installDismissed.v1";
export const DISMISS_DAYS = 7;

/** Whether to offer the install banner, given when the customer last said "not now". */
export function shouldOfferInstall(
  nowMs: number,
  dismissedAtMs: number | null,
  days: number = DISMISS_DAYS,
): boolean {
  if (dismissedAtMs === null || !Number.isFinite(dismissedAtMs)) return true;
  return nowMs - dismissedAtMs >= days * DAY_MS;
}

/** Reads the stored time. Anything unexpected counts as "never dismissed". */
export function readDismissedAt(raw: string | null): number | null {
  if (raw === null) return null;
  const value = Number(raw);
  return Number.isFinite(value) && value > 0 ? value : null;
}
