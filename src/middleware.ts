import { NextResponse, type NextRequest } from "next/server";
import {
  COUNTRY_COOKIE_NAME,
  ISO_TO_COUNTRY_KEY,
  getCountrySlug,
  isBot,
} from "@/lib/country-routing";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // IMPORTANT: Only process the root path '/' for automatic IP redirection
  // Never redirect internal pages (/about, /contact, /pricing, /curriculum, /api, etc.)
  if (pathname !== "/") {
    return NextResponse.next();
  }

  // 1. Never redirect search engine crawlers (preserves SEO and indexing of all homepages)
  const userAgent = request.headers.get("user-agent") || "";
  if (isBot(userAgent)) {
    return NextResponse.next();
  }

  // 2. Manual preference priority: If visitor already has a saved preference cookie, respect it!
  const manualPref = request.cookies.get(COUNTRY_COOKIE_NAME)?.value;
  if (manualPref) {
    // Visitor has a saved preference; do not auto-redirect based on IP
    return NextResponse.next();
  }

  // 3. Inspect hosting environment headers for server-side country code
  // Vercel: 'x-vercel-ip-country'
  // Cloudflare: 'cf-ipcountry'
  // CloudFront / AWS: 'cloudfront-viewer-country'
  const countryHeader =
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    request.headers.get("cloudfront-viewer-country") ||
    request.headers.get("x-country-code");

  if (countryHeader) {
    const cleanCode = countryHeader.toLowerCase().trim();
    const countryKey = ISO_TO_COUNTRY_KEY[cleanCode];

    // If detected country is one of our supported countries and not UK ('/'), redirect
    if (countryKey && countryKey !== "uk") {
      const targetSlug = getCountrySlug(countryKey);
      const url = request.nextUrl.clone();
      url.pathname = targetSlug;

      const response = NextResponse.redirect(url, 307);
      // Set preference cookie so subsequent visits remember this preference
      response.cookies.set(COUNTRY_COOKIE_NAME, countryKey, {
        path: "/",
        maxAge: 31536000,
        sameSite: "lax",
      });
      return response;
    }
  }

  // If no server-side geo header is available (e.g. custom VPS, local dev),
  // Next.js passes through to root '/', where the client-side CountryAutoRedirect
  // in HomePage will perform the check using ipapi.co for first-time visitors.
  return NextResponse.next();
}

export const config = {
  // Only invoke middleware on root '/' to avoid any performance impact or internal page redirection
  matcher: ["/"],
};
