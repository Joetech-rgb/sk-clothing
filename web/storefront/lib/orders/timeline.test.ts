import { describe, expect, it } from "vitest";
import { timelineFor } from "./timeline";

const states = (status: string) => timelineFor(status)?.map((s) => s.state);

describe("timelineFor", () => {
  it("starts with the order confirmed and active", () => {
    expect(states("placed")).toEqual(["active", "pending", "pending", "pending"]);
  });

  it("moves along as the order is packed and sent out", () => {
    expect(states("packed")).toEqual(["done", "active", "pending", "pending"]);
    expect(states("dispatched")).toEqual(["done", "done", "active", "pending"]);
  });

  it("shows everything done once delivered", () => {
    expect(states("delivered")).toEqual(["done", "done", "done", "done"]);
  });

  it("ignores case and spaces", () => {
    expect(states("  PACKED ")).toEqual(["done", "active", "pending", "pending"]);
  });

  it("gives no timeline for a status it cannot place", () => {
    expect(timelineFor("cancelled")).toBeNull();
    expect(timelineFor("something_new")).toBeNull();
  });

  it("names the four steps", () => {
    expect(timelineFor("placed")?.map((s) => s.label)).toEqual([
      "Order confirmed",
      "Packed",
      "Out for delivery",
      "Delivered",
    ]);
  });
});
