import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PriceDisplay } from "./PriceDisplay";

describe("PriceDisplay", () => {
  it("shows integer pesewas as cedis", () => {
    render(<PriceDisplay pesewas={1234} />);
    expect(screen.getByText("GH₵ 12.34")).toBeTruthy();
  });

  it("shows zero as GH₵ 0.00", () => {
    render(<PriceDisplay pesewas={0} />);
    expect(screen.getByText("GH₵ 0.00")).toBeTruthy();
  });

  it("shows an optional label from the server", () => {
    render(<PriceDisplay pesewas={5000} label="Wholesale" />);
    expect(screen.getByText("Wholesale")).toBeTruthy();
    expect(screen.getByText("GH₵ 50.00")).toBeTruthy();
  });
});
