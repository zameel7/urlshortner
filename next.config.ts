import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // The site moved to trimit.manyby.one.
        source: "/:path*",
        has: [{ type: "host", value: "trimit.zameel7.me" }],
        destination: "https://trimit.manyby.one/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Short-link redirect and share pages should never appear in search results.
        source: "/:prefix(s|l)/:slug*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
