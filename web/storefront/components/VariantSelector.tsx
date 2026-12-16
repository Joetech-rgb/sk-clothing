"use client";

import { useState } from "react";
import type { VariantOption } from "@sk/ui";
import { choicesFor, optionStates, resolveChoice, swatchColor } from "../lib/catalog/variants";

interface Props {
  variants: readonly VariantOption[];
  selectedId: number | null;
  onSelect: (id: number | null) => void;
}

const pill =
  "flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-line px-4 text-base " +
  "peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent " +
  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent " +
  "peer-disabled:cursor-not-allowed peer-disabled:opacity-40 peer-disabled:line-through";

const swatch =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line " +
  "peer-checked:ring-2 peer-checked:ring-accent peer-checked:ring-offset-2 " +
  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent " +
  "peer-disabled:cursor-not-allowed peer-disabled:opacity-40";

/** Size pills and colour swatches, like the design. Picks the matching option for ProductPurchase. */
export function VariantSelector({ variants, selectedId, onSelect }: Props) {
  const choices = choicesFor(variants);
  const initial = variants.find((v) => v.id === selectedId);
  const [size, setSize] = useState<string | null>(
    initial?.size ?? (choices.sizes.length === 1 ? (choices.sizes[0] ?? null) : null),
  );
  const [colour, setColour] = useState<string | null>(
    initial?.colour ?? (choices.colours.length === 1 ? (choices.colours[0] ?? null) : null),
  );

  function choose(nextSize: string | null, nextColour: string | null) {
    setSize(nextSize);
    setColour(nextColour);
    const found = resolveChoice(variants, choices, nextSize, nextColour);
    onSelect(found && found.inStock ? found.id : null);
  }

  return (
    <div className="flex flex-col gap-4">
      {choices.sizes.length > 0 && (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1 text-sm font-medium">Size</legend>
          <div className="flex flex-wrap gap-2">
            {optionStates(variants, "size", colour).map(({ value, available }) => (
              <label key={value} className="relative">
                <input
                  type="radio"
                  name="size"
                  value={value}
                  checked={size === value}
                  disabled={!available}
                  onChange={() => choose(value, colour)}
                  className="peer sr-only"
                />
                <span className={pill}>{value}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {choices.colours.length > 0 && (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1 text-sm font-medium">Colour{colour ? `: ${colour}` : ""}</legend>
          <div className="flex flex-wrap gap-2">
            {optionStates(variants, "colour", size).map(({ value, available }) => {
              const hex = swatchColor(value);
              return (
                <label key={value} className="relative" title={value}>
                  <input
                    type="radio"
                    name="colour"
                    value={value}
                    checked={colour === value}
                    disabled={!available}
                    onChange={() => choose(size, value)}
                    className="peer sr-only"
                  />
                  {hex ? (
                    <span className={swatch}>
                      <span
                        aria-hidden="true"
                        className="h-8 w-8 rounded-full border border-black/10"
                        style={{ backgroundColor: hex }}
                      />
                      <span className="sr-only">{value}</span>
                    </span>
                  ) : (
                    <span className={pill}>{value}</span>
                  )}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}
    </div>
  );
}
