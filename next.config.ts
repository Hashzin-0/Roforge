import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Arquivos lidos dinamicamente via process.cwd() não são detectados pelo tracer.
  // Incluir somente catálogos e índices pequenos; não empacotar os ZIPs e mídias dos Vaults.
  outputFileTracingIncludes: {
    // Small metadata files only: functions must not import Vault ZIP archives or media.
    "/*": [
      "./vaults/catalog.json",
      "./assets/catalog.json",
      "./assets/objaverse/*.json",
      "./assets/source-pages.json",
      "./assets/kim-library.json",
      "./assets/roblox/*.json",
      "./assets/open-models/*.json",
      "./vaults/vanta-v2-5/index.json",
      "./vaults/doom/index.json",
      "./skills/**/*",
      "./directives/**/*",
      "./docs/api/*.md",
      "./docs/api/*.yaml",
      "./docs/mcp-serverless.md",
    ],
    "/api/[...path]": [
      "./vaults/doom/archives/kenney-cc0/index.json",
      "./vaults/doom/archives/oga-human-sprites/index.json",
      "./vaults/doom/archives/quaternius-props/index.json",
      "./vaults/doom/archives/oga-audio/index.json",
      "./vaults/doom/archives/iconify-svg/index.json",
      "./vaults/doom/archives/cmu-motion/index.json",
      "./vaults/doom/archives/oga-ui-vfx/index.json",
      "./public/assets/files/skyrally/*.glb",
    ],
    "/api/mcp": ["./vaults/doom/content/01 UI e Interfaces/Dark Minimal FPS UI Style Recipe.md"],
  },
  // Habilita a View Transitions API nativa para a navegação do App Router.
  experimental: {
    viewTransition: true,
  },
  // Public OAuth discovery URLs are protocol-defined, not legacy redirects.
  async rewrites() {
    return [{ source: "/.well-known/:path*", destination: "/api/well-known/:path*" }];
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
