import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  logging: { serverFunctions: false, incomingRequests: { ignore: [/\/auth\/callback/, /\/confirmation\//] } },
  images: { unoptimized: true },
  serverExternalPackages: ["rclone.js"],
  async headers() {
    const common = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    const pagePolicy = "base-uri 'self'; form-action 'self'; object-src 'none'; img-src 'self' https: http://127.0.0.1:* blob: data:";
    return [
      { source: "/:path*", headers: [...common,
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Content-Security-Policy", value: `${pagePolicy}; frame-ancestors 'none'` },
      ] },
      ...["/examples/:theme/store", "/trial/store", "/apps/:id"].map(source => ({
        source, headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: `${pagePolicy}; frame-ancestors 'self'` },
        ],
      })),
    ];
  },
};

export default config;
