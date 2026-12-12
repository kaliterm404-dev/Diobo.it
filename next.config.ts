import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://va.vercel-scripts.com" },
];

const nextConfig: NextConfig = {
  async redirects() {
    // vecchie pagine "stili" (concept 3D rimossi): redirect permanente alla home
    return [
      { source: "/stili/:path*", destination: "/", permanent: true },
      // anteprima temporanea, non collegata da nessuna pagina: da togliere insieme a public/democinzia
      { source: "/democinzia", destination: "/democinzia/index.html", permanent: false },
    ];
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      { source: "/democinzia/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
