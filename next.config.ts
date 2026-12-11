import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/* =========================================================
   CONTENT SECURITY POLICY

   Tells the browser which outside sites this website may
   load scripts, styles, fonts, frames and data from.
   Anything not listed here is blocked.
   If you add a new outside service (analytics, chat widget,
   video host...), add its domain to the right line below.
========================================================= */
const GOOGLE_TRANSLATE = [
  "https://translate.google.com",
  "https://translate.googleapis.com",
  "https://translate-pa.googleapis.com",
  "https://www.gstatic.com",
];

const contentSecurityPolicy = [
  "default-src 'self'",
  // 'unsafe-inline' is needed by Next.js page scripts; 'unsafe-eval' only in dev
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${GOOGLE_TRANSLATE.join(" ")}`,
  `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com ${GOOGLE_TRANSLATE.join(" ")}`,
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https://res.cloudinary.com",
  `connect-src 'self' https://ipapi.co https://api.cloudinary.com ${GOOGLE_TRANSLATE.join(" ")}${isDev ? " ws: wss:" : ""}`,
  "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://drive.google.com https://docs.google.com https://res.cloudinary.com https://translate.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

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
          // Only allow scripts/styles/frames from trusted sites (see above)
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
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
