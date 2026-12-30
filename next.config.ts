import type { NextConfig } from "next";

const staticExport = process.env.HOSTGATOR_STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(staticExport
    ? {
        output: "export",
        trailingSlash: true,
        images: { unoptimized: true },
        // Hostgator limita procesos por usuario: el build corre en un solo proceso.
        experimental: { webpackBuildWorker: false, cpus: 1 },
      }
    : {}),
};

export default nextConfig;
