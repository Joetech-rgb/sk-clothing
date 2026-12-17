import type { MetadataRoute } from "next";

/**
 * Staging and every site not explicitly switched on stay out of search engines. Only the live
 * site, with ALLOW_INDEXING=true, is open to them. Private pages are always kept out.
 */
export default function robots(): MetadataRoute.Robots {
  const open = process.env.NODE_ENV === "production" && process.env.ALLOW_INDEXING === "true";
  if (!open) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/cart", "/checkout", "/orders", "/payment", "/login", "/offline"],
    },
  };
}
