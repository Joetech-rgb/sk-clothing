import type { VariantOption } from "@sk/ui";

export interface VariantChoices {
  sizes: string[];
  colours: string[];
}

const unique = (values: string[]) => [...new Set(values.filter((v) => v !== ""))];

/** The distinct sizes and colours across a product's options, in the order the server gave them. */
export function choicesFor(variants: readonly VariantOption[]): VariantChoices {
  return {
    sizes: unique(variants.map((v) => v.size)),
    colours: unique(variants.map((v) => v.colour)),
  };
}

/**
 * Whether each value of one dimension can be chosen: some in-stock option has it, and (when the
 * other dimension is already chosen) matches that choice too.
 */
export function optionStates(
  variants: readonly VariantOption[],
  dimension: "size" | "colour",
  otherChoice: string | null,
): { value: string; available: boolean }[] {
  const other = dimension === "size" ? "colour" : "size";
  const values = unique(variants.map((v) => v[dimension]));
  return values.map((value) => ({
    value,
    available: variants.some(
      (v) => v[dimension] === value && v.inStock && (otherChoice === null || v[other] === otherChoice),
    ),
  }));
}

/**
 * The option for a size and colour choice. A product with no sizes (or no colours) needs no choice
 * for that part. Returns undefined until everything needed is chosen, or if no such option exists.
 */
export function resolveChoice(
  variants: readonly VariantOption[],
  choices: VariantChoices,
  size: string | null,
  colour: string | null,
): VariantOption | undefined {
  const wantedSize = choices.sizes.length === 0 ? "" : size;
  const wantedColour = choices.colours.length === 0 ? "" : colour;
  if (wantedSize === null || wantedColour === null) return undefined;
  return variants.find((v) => v.size === wantedSize && v.colour === wantedColour);
}

const SWATCHES: Record<string, string> = {
  black: "#111111",
  white: "#ffffff",
  red: "#d32f2f",
  blue: "#1e63d6",
  navy: "#0f1e54",
  "navy blue": "#0f1e54",
  green: "#2e8b57",
  yellow: "#f2c94c",
  pink: "#f06292",
  purple: "#7e57c2",
  orange: "#f2994a",
  brown: "#795548",
  grey: "#9e9e9e",
  gray: "#9e9e9e",
  beige: "#d9c7a3",
  cream: "#f5efe0",
  gold: "#c9a227",
  silver: "#c0c0c0",
  maroon: "#7b1e3a",
  burgundy: "#800020",
  teal: "#00897b",
};

/** A colour for a swatch, only when the name is a common one. Unknown names get a text pill instead. */
export function swatchColor(name: string): string | undefined {
  return SWATCHES[name.trim().toLowerCase()];
}
