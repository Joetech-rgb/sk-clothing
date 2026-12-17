import { afterEach, describe, expect, it, vi } from "vitest";
import robots from "./robots";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("robots", () => {
  it("keeps everything out of search engines by default", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("ALLOW_INDEXING", "");
    expect(robots().rules).toEqual({ userAgent: "*", disallow: "/" });
  });

  it("keeps a development site out even if indexing is switched on", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("ALLOW_INDEXING", "true");
    expect(robots().rules).toEqual({ userAgent: "*", disallow: "/" });
  });

  it("opens the live site but keeps private pages out", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("ALLOW_INDEXING", "true");
    const rules = robots().rules as { allow: string; disallow: string[] };
    expect(rules.allow).toBe("/");
    for (const path of ["/cart", "/checkout", "/orders", "/payment", "/login", "/api/"]) {
      expect(rules.disallow).toContain(path);
    }
  });
});
