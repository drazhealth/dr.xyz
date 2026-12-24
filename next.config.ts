import type { NextConfig } from "next";

/** Static export for Cloudflare Pages: `npm run build` writes the whole site to `out/`. "/" → "/ar" lives in public/_redirects. */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: false,
};

export default nextConfig;
