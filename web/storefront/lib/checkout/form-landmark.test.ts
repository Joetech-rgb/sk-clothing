import { describe, expect, it } from "vitest";
import { EMPTY_FORM, joinAddress, toValues } from "./form";
import type { CheckoutForm } from "./form";

describe("joinAddress", () => {
  it("adds the landmark in brackets", () => {
    expect(joinAddress(" 12 Palm St ", " Near A&C Mall ")).toBe("12 Palm St (Near A&C Mall)");
  });

  it("leaves the address alone with no landmark", () => {
    expect(joinAddress("12 Palm St", "   ")).toBe("12 Palm St");
  });

  it("never goes past the 300 characters the server accepts", () => {
    expect(joinAddress("a".repeat(250), "b".repeat(100))).toHaveLength(300);
  });
});

describe("toValues with a landmark", () => {
  const doorstep: CheckoutForm = {
    ...EMPTY_FORM,
    name: "Ama",
    phone: "0240000000",
    email: "a@b.co",
    method: "doorstep",
    address: "12 Palm St",
    landmark: "Opp. Chicken Republic",
    latitude: 5.6,
    longitude: -0.18,
  };

  it("sends the address and landmark together", () => {
    expect(toValues(doorstep, false)).toMatchObject({
      address: "12 Palm St (Opp. Chicken Republic)",
    });
  });

  it("ignores a landmark for pickup", () => {
    const values = toValues({ ...doorstep, method: "pickup" }, false);
    expect(values).not.toHaveProperty("address");
  });
});
