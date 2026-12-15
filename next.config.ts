import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
];

const config: NextConfig = {
  reactStrictMode: true,

  async rewrites() {
    return [
      {
        // Serve the independent public CybaKong experience at its own domain root.
        // Keep the Pi app's root routing separate and unchanged.
        source: "/",
        has: [
          {
            type: "host",
            value: "cybakong\\.verifybeforeyoutrust\\.com",
          },
        ],
        destination: "/cybakong",
      },
      {
        // Serve the CybaKong landing page at the Pi subdomain root.
        // This is an internal rewrite: the browser keeps the clean "/" URL.
        source: "/",
        has: [
          {
            type: "host",
            value: "pi\\.verifybeforeyoutrust\\.com",
          },
        ],
        destination: "/pi",
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/missions",
        destination: "/adventure",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        // Keep clickjacking protection on every host except the dedicated
        // CyberTrust Pi app domain. Pi Browser's embedded app surface needs
        // to be tested without this response header.
        source: "/(.*)",
        missing: [
          {
            type: "host",
            value: "verify-before-you-trust-pi.vercel.app",
          },
          {
            type: "host",
            value: "pi\\.verifybeforeyoutrust\\.com",
          },
        ],
        headers: [{ key: "X-Frame-Options", value: "DENY" }],
      },
    ];
  },
};

export default config;
