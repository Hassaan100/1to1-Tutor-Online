import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Explicitly set the Turbopack root to this project directory so that
  // Sass @forward partial imports resolve correctly even when a parent
  // directory also contains a package-lock.json.
  turbopack: {
    root: __dirname,
  },


  // Enable React Strict Mode for better development experience
  reactStrictMode: true,

  // Preserve canonical trailing slashes for country URLs
  trailingSlash: true,

  images: {

    // Supported formats - Next.js will serve WebP/AVIF when possible
    formats: ["image/webp", "image/avif"],
    // Optional: Configure supported file types
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "flagcdn.com",
      },
    ],
  },

  // Next.js 15 specific caching configurations
  experimental: {
    // Next.js 15 specific optimizations
    staleTimes: {
      dynamic: 30, // 30 seconds for dynamic pages
      static: 180, // 3 minutes for static pages
    },
  },

  // Optional: Caching headers for better performance
  async headers() {
    return [
      {
        // Cache static assets (including images)
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Security headers for every page and API response
        source: "/(.*)",
        headers: [
          // Stop other sites from embedding this site in an iframe (clickjacking)
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Stop browsers from guessing file types
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Do not leak full URLs to other sites
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Site does not use camera / mic / location
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          // Always use HTTPS once visited (ignored on http://localhost)
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
