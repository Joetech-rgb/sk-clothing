import { describe, expect, it } from "vitest";
import { NAV, findNavItem, visibleNav } from "./nav";

describe("visibleNav", () => {
  it("shows nothing without any permission", () => {
    expect(visibleNav(new Set())).toEqual([]);
  });

  it("shows only the entries whose permission the person has", () => {
    const items = visibleNav(new Set(["orders.pack_order", "delivery.confirm_delivery"]));
    expect(items.map((i) => i.slug)).toEqual(["orders/pack", "delivery/confirm"]);
  });

  it("ignores permissions it does not know", () => {
    expect(visibleNav(new Set(["finance.see_everything"]))).toEqual([]);
  });

  it("shows every entry to someone with every permission", () => {
    const all = new Set(NAV.map((item) => item.permission));
    expect(visibleNav(all)).toHaveLength(NAV.length);
  });
});

describe("NAV", () => {
  it("has unique addresses and permissions", () => {
    expect(new Set(NAV.map((i) => i.slug)).size).toBe(NAV.length);
    expect(new Set(NAV.map((i) => i.permission)).size).toBe(NAV.length);
  });

  it("finds an entry by its address", () => {
    expect(findNavItem("orders/dispatch")?.label).toBe("Dispatch");
    expect(findNavItem("nope")).toBeUndefined();
  });
});
