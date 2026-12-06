import { describe, expect, it } from "vitest";
import { fetchStaffAccess, readAccess } from "./access";

const reply = (status: number, body: unknown = {}) =>
  (() => Promise.resolve(new Response(JSON.stringify(body), { status }))) as unknown as typeof fetch;

describe("readAccess", () => {
  it("reads a staff member's permission list", () => {
    const access = readAccess({ is_staff: true, permissions: ["orders.pack_order", 5, "x.y"] });
    expect(access.status).toBe("ready");
    if (access.status === "ready") {
      expect([...access.permissions].sort()).toEqual(["orders.pack_order", "x.y"]);
    }
  });

  it("says not staff for a customer", () => {
    expect(readAccess({ is_staff: false, permissions: [] })).toEqual({ status: "not_staff" });
  });

  it("is unavailable when the server sends no permission list yet", () => {
    expect(readAccess({ is_staff: true })).toEqual({ status: "unavailable" });
  });

  it.each([null, "x", [], 5])("is unavailable for %j", (data) => {
    expect(readAccess(data)).toEqual({ status: "unavailable" });
  });
});

describe("fetchStaffAccess", () => {
  it("is signed out on 401 and 403", async () => {
    expect(await fetchStaffAccess(reply(401))).toEqual({ status: "signed_out" });
    expect(await fetchStaffAccess(reply(403))).toEqual({ status: "signed_out" });
  });

  it("is unavailable on a server error", async () => {
    expect(await fetchStaffAccess(reply(500))).toEqual({ status: "unavailable" });
  });

  it("is unavailable when the server cannot be reached", async () => {
    const down = (() => Promise.reject(new TypeError("offline"))) as unknown as typeof fetch;
    expect(await fetchStaffAccess(down)).toEqual({ status: "unavailable" });
  });

  it("reads a good answer", async () => {
    const access = await fetchStaffAccess(reply(200, { is_staff: true, permissions: ["a.b"] }));
    expect(access.status).toBe("ready");
  });
});
