import type { NextConfig } from "next";

// Where the Django backend runs. Dev default only; set BACKEND_ORIGIN per environment.
const backendOrigin = process.env.BACKEND_ORIGIN ?? "http://localhost:8000";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The Docker build sets NEXT_OUTPUT=standalone. Off by default so local builds are unaffected.
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  transpilePackages: ["@sk/ui", "@sk/api-client"],
  // Django endpoints end in a slash. Do not let Next strip it with a redirect.
  skipTrailingSlashRedirect: true,
  // Same-origin API calls keep the session cookie and the Origin check simple.
  async rewrites() {
    return [
      { source: "/api/v1/:path*", destination: `${backendOrigin}/api/v1/:path*` },
    ];
  },
};

export default nextConfig;
