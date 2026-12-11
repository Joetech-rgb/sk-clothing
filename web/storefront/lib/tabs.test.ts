import { describe, expect, it } from "vitest";
import { TABS, activeTab } from "./tabs";

describe("activeTab", () => {
  it.each([
    ["/", "Home"],
    ["/products", "Shop"],
    ["/products/cotton-tee", "Shop"],
    ["/cart", "Bag"],
    ["/checkout", "Bag"],
    ["/orders", "Track"],
    ["/orders/confirmation", "Track"],
    ["/payment/return", "Track"],
  ])("puts %s under %s", (pathname, label) => {
    expect(activeTab(pathname)?.label).toBe(label);
  });

  it("puts other pages under no tab", () => {
    expect(activeTab("/login")).toBeUndefined();
    expect(activeTab("/offline")).toBeUndefined();
  });

  it("has four tabs with unique addresses", () => {
    expect(TABS).toHaveLength(4);
    expect(new Set(TABS.map((t) => t.href)).size).toBe(4);
  });

  it("matches only one tab for each page", () => {
    for (const path of ["/", "/products/x", "/cart", "/checkout", "/orders", "/payment/return"]) {
      expect(TABS.filter((t) => t.active(path))).toHaveLength(1);
    }
  });
});
