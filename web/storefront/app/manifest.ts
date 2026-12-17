import type { MetadataRoute } from "next";

// Colours match the design tokens (navy and white). The icons are placeholders until the real
// logo files arrive: replace the files in public/icons and app/icon.png, app/apple-icon.png.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "S.K Clothing",
    short_name: "S.K",
    description: "S.K Clothing online store",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#0a2540",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
