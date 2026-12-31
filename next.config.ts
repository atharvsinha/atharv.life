import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // The NDA client build is a project now, without its own page.
  async redirects() {
    return [{ source: "/work/nda-client", destination: "/#experience", permanent: false }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
