import type { components } from "@sk/api-client";
import { describe, expect, it } from "vitest";
import { stockNote, toVariantOptions } from "./view-models";

type Schemas = components["schemas"];

describe("stockNote", () => {
  it("warns only when exactly one is left", () => {
    expect(stockNote(1)).toBe("Only 1 left");
  });

  it.each([0, 2, 3, 50, -1])("says nothing for %i", (available) => {
    expect(stockNote(available)).toBeNull();
  });
});

describe("toVariantOptions notes", () => {
  const variant = (id: number, available: number, inStock: boolean): Schemas["Variant"] => ({
    id,
    sku: `S${id}`,
    size: "M",
    colour: "Red",
    available,
    in_stock: inStock,
    tiers: [],
  });
  const product = (variants: Schemas["Variant"][]): Schemas["ProductDetail"] => ({
    id: 1,
    name: "Tee",
    slug: "tee",
    description: "",
    category: { id: 1, name: "Tops", slug: "tops" },
    images: [],
    price_from: null,
    quantity_rules: [],
    variants,
  });

  it("adds the note for the last item only", () => {
    const options = toVariantOptions(product([variant(1, 1, true), variant(2, 5, true)]));
    expect(options[0]?.note).toBe("Only 1 left");
    expect(options[1]).not.toHaveProperty("note");
  });

  it("adds no note to a sold-out option, which already says so", () => {
    const options = toVariantOptions(product([variant(1, 0, false)]));
    expect(options[0]).not.toHaveProperty("note");
  });
});
