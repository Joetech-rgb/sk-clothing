import { describe, expect, it } from "vitest";
import { readDismissedAt, shouldOfferInstall } from "./install";

const DAY = 24 * 60 * 60 * 1000;

describe("shouldOfferInstall", () => {
  it("offers it when it was never dismissed", () => {
    expect(shouldOfferInstall(1_000_000, null)).toBe(true);
  });

  it("stays quiet for a week after 'not now'", () => {
    const now = 100 * DAY;
    expect(shouldOfferInstall(now, now - 3 * DAY)).toBe(false);
    expect(shouldOfferInstall(now, now - 6.9 * DAY)).toBe(false);
  });

  it("offers it again after a week", () => {
    const now = 100 * DAY;
    expect(shouldOfferInstall(now, now - 7 * DAY)).toBe(true);
    expect(shouldOfferInstall(now, now - 30 * DAY)).toBe(true);
  });

  it("treats a bad stored value as never dismissed", () => {
    expect(shouldOfferInstall(100 * DAY, Number.NaN)).toBe(true);
  });
});

describe("readDismissedAt", () => {
  it("reads a stored time", () => {
    expect(readDismissedAt("1700000000000")).toBe(1700000000000);
  });

  it.each([null, "", "abc", "-5", "0"])("returns null for %j", (raw) => {
    expect(readDismissedAt(raw)).toBeNull();
  });
});
