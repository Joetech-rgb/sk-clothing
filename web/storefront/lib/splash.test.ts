import { describe, expect, it } from "vitest";
import { FADE_MS, SPLASH_MS, shouldShowSplash } from "./splash";

describe("shouldShowSplash", () => {
  it("plays on a fresh browser session", () => {
    expect(shouldShowSplash(null, false)).toBe(true);
  });

  it("does not play again in the same session", () => {
    expect(shouldShowSplash("1", false)).toBe(false);
  });

  it("does not play for people who prefer reduced motion", () => {
    expect(shouldShowSplash(null, true)).toBe(false);
  });
});

describe("splash timing", () => {
  it("holds for two seconds and fades in half a second", () => {
    expect(SPLASH_MS).toBe(2000);
    expect(FADE_MS).toBe(500);
  });
});
