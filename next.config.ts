import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Third-party origins are allowed only on the page that needs them.
const buildCsp = (scriptSrc = "", extra: string[] = []) => [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${scriptSrc}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
  ...extra,
].join("; ");

const contentSecurityPolicy = buildCsp();

// /book embeds the Cal.com calendar: one script and one iframe origin pair.
const bookingCsp = buildCsp(" https://app.cal.com", [
  "frame-src https://app.cal.com https://cal.com",
]);

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // The last matching rule wins, so this replaces the policy above.
        source: "/book",
        headers: [{ key: "Content-Security-Policy", value: bookingCsp }],
      },
    ];
  },
};

export default nextConfig;
