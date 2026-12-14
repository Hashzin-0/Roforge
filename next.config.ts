import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Habilita a View Transitions API nativa para a navegação do App Router.
  experimental: {
    viewTransition: true,
  },
  async headers() {
    return [{
      source: "/api/v1/:path*",
      headers: [
        { key: "Access-Control-Allow-Origin", value: "*" },
        { key: "Access-Control-Allow-Methods", value: "GET, POST, OPTIONS" },
        { key: "Access-Control-Allow-Headers", value: "Content-Type, Accept" },
        { key: "Access-Control-Max-Age", value: "600" },
        { key: "X-Content-Type-Options", value: "nosniff" }
      ]
    }];
  }
};

export default nextConfig;
