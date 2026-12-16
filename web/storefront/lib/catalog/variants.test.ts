import type { VariantOption } from "@sk/ui";
import { describe, expect, it } from "vitest";
import { choicesFor, optionStates, resolveChoice, swatchColor } from "./variants";

const v = (id: number, size: string, colour: string, inStock = true): VariantOption => ({
  id,
  size,
  colour,
  inStock,
});

const variants = [v(1, "M", "Red"), v(2, "M", "Blue", false), v(3, "L", "Red"), v(4, "L", "Blue")];

describe("choicesFor", () => {
  it("lists each size and colour once, in order", () => {
    expect(choicesFor(variants)).toEqual({ sizes: ["M", "L"], colours: ["Red", "Blue"] });
  });

  it("leaves out empty values", () => {
    expect(choicesFor([v(1, "", "Red"), v(2, "", "Blue")])).toEqual({
      sizes: [],
      colours: ["Red", "Blue"],
    });
  });
});

describe("optionStates", () => {
  it("allows a size when some option in stock has it", () => {
    expect(optionStates(variants, "size", null)).toEqual([
      { value: "M", available: true },
      { value: "L", available: true },
    ]);
  });

  it("takes the other chosen part into account", () => {
    const sizes = optionStates(variants, "size", "Blue");
    expect(sizes).toEqual([
      { value: "M", available: false },
      { value: "L", available: true },
    ]);
  });

  it("marks a colour that is sold out in the chosen size", () => {
    const colours = optionStates(variants, "colour", "M");
    expect(colours).toEqual([
      { value: "Red", available: true },
      { value: "Blue", available: false },
    ]);
  });
});

describe("resolveChoice", () => {
  const choices = choicesFor(variants);

  it("finds the option for a size and colour", () => {
    expect(resolveChoice(variants, choices, "L", "Blue")?.id).toBe(4);
  });

  it("waits until both are chosen", () => {
    expect(resolveChoice(variants, choices, "L", null)).toBeUndefined();
    expect(resolveChoice(variants, choices, null, "Red")).toBeUndefined();
  });

  it("needs no choice for a part the product does not have", () => {
    const onlyColours = [v(1, "", "Red"), v(2, "", "Blue")];
    expect(resolveChoice(onlyColours, choicesFor(onlyColours), null, "Blue")?.id).toBe(2);
  });

  it("returns nothing when no option matches", () => {
    const partial = [v(1, "M", "Red")];
    expect(resolveChoice(partial, choicesFor(partial), "M", "Blue")).toBeUndefined();
  });
});

describe("swatchColor", () => {
  it("knows common colour names, ignoring case and spaces", () => {
    expect(swatchColor(" Navy Blue ")).toBe("#0f1e54");
    expect(swatchColor("BLACK")).toBe("#111111");
  });

  it("returns nothing for a name it does not know", () => {
    expect(swatchColor("Champagne gold shimmer")).toBeUndefined();
  });
});
