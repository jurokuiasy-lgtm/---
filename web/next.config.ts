import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // the pictures of the first screen are not asked for again on every visit
  headers: async () => [{ source: "/hero/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] }],
};

export default nextConfig;
