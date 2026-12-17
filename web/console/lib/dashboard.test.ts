import { describe, expect, it } from "vitest";
import {
  EMPTY_DASHBOARD,
  SAMPLE_DASHBOARD,
  barPercent,
  linePoints,
  loadDashboard,
  maxOf,
} from "./dashboard";

describe("loadDashboard", () => {
  it("returns nothing while no reporting endpoint exists", async () => {
    expect(await loadDashboard()).toEqual(EMPTY_DASHBOARD);
  });
});

describe("maxOf", () => {
  it("finds the largest value", () => {
    expect(maxOf([3, 9, 4])).toBe(9);
  });

  it("is never below 1", () => {
    expect(maxOf([])).toBe(1);
    expect(maxOf([0, 0])).toBe(1);
  });
});

describe("linePoints", () => {
  it("is empty without values", () => {
    expect(linePoints([], 10, 100, 50)).toBe("");
  });

  it("puts the first and last points at the margins and the top value near the top", () => {
    const points = linePoints([0, 10], 10, 100, 50, 10).split(" ");
    expect(points).toEqual(["10.0,40.0", "90.0,10.0"]);
  });

  it("places a single value without dividing by zero", () => {
    expect(linePoints([5], 10, 100, 50, 10)).toBe("10.0,25.0");
  });

  it("does not draw below the baseline for a negative value", () => {
    expect(linePoints([-5, 10], 10, 100, 50, 10).split(" ")[0]).toBe("10.0,40.0");
  });
});

describe("barPercent", () => {
  it("scales to the largest bar", () => {
    expect(barPercent(50, 100)).toBe(50);
    expect(barPercent(100, 100)).toBe(100);
  });

  it("never goes below zero", () => {
    expect(barPercent(-4, 100)).toBe(0);
  });
});

describe("SAMPLE_DASHBOARD", () => {
  it("is marked as sample content by the page, so it has no real customer names", () => {
    expect(SAMPLE_DASHBOARD.recentOrders.every((o) => o.customer.startsWith("Sample"))).toBe(true);
  });
});
