import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/templates/serene-vows/v1",
        destination: "/templates/serene-vows",
        permanent: true,
      },
    ];
  },
  experimental: {
    turbopackServerFastRefresh: false,
  },
};

export default nextConfig;
