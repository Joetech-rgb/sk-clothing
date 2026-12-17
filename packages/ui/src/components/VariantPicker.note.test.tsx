import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VariantPicker } from "./VariantPicker";

describe("VariantPicker notes", () => {
  it("shows a note beside an option in stock", () => {
    render(
      <VariantPicker
        variants={[{ id: 1, size: "M", colour: "Red", inStock: true, note: "Only 1 left" }]}
        selectedId={null}
        onSelect={() => {}}
      />,
    );
    expect(screen.getByText("Only 1 left")).toBeTruthy();
  });

  it("does not show a note on a sold-out option", () => {
    render(
      <VariantPicker
        variants={[{ id: 1, size: "M", colour: "Red", inStock: false, note: "Only 1 left" }]}
        selectedId={null}
        onSelect={() => {}}
      />,
    );
    expect(screen.queryByText("Only 1 left")).toBeNull();
  });
});
