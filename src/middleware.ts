import { NextResponse, type NextRequest } from "next/server";
import {
  COUNTRY_COOKIE_NAME,
  ISO_TO_COUNTRY_KEY,
  getCountrySlug,
  isBot,
} from "@/lib/country-routing";

const CODE_MAP: Record<string, string> = {
  usa: "us",
  us: "us",
  uk: "gb",
  gb: "gb",
  canada: "ca",
  ca: "ca",
  ireland: "ie",
  ie: "ie",
  uae: "ae",
  ae: "ae",
  ksa: "sa",
  sa: "sa",
  "saudi-arabia": "sa",
  australia: "au",
  au: "au",
  qatar: "qa",
  qa: "qa",
  "new-zealand": "nz",
  nz: "nz",
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Handle /curriculum and /curriculum/ redirection
  if (pathname === "/curriculum" || pathname === "/curriculum/") {
    const manualPref = request.cookies.get(COUNTRY_COOKIE_NAME)?.value;
    let countryCode = "gb";

    if (manualPref) {
      const cleanPref = manualPref.toLowerCase().trim();
      countryCode = CODE_MAP[cleanPref] || "gb";
    } else {
      const countryHeader =
        request.headers.get("x-vercel-ip-country") ||
        request.headers.get("cf-ipcountry") ||
        request.headers.get("cloudfront-viewer-country") ||
        request.headers.get("x-country-code");

      if (countryHeader) {
        const cleanHeader = countryHeader.toLowerCase().trim();
        const key = ISO_TO_COUNTRY_KEY[cleanHeader];
        if (key && CODE_MAP[key]) {
          countryCode = CODE_MAP[key];
        } else if (CODE_MAP[cleanHeader]) {
          countryCode = CODE_MAP[cleanHeader];
        }
      }
    }

    const url = request.nextUrl.clone();
    url.pathname = `/curriculum/${countryCode}/`;
    return NextResponse.redirect(url, 307);
  }

  // IMPORTANT: Only process the root path '/' for automatic IP redirection
  // Never redirect internal pages (/about, /contact, /pricing, /api, etc.)
  if (pathname !== "/") {
    return NextResponse.next();
  }

  // 2. Never redirect search engine crawlers (preserves SEO and indexing of all homepages)
  const userAgent = request.headers.get("user-agent") || "";
  if (isBot(userAgent)) {
    return NextResponse.next();
  }

  // 3. Manual preference priority: If visitor already has a saved preference cookie, respect it!
  const manualPref = request.cookies.get(COUNTRY_COOKIE_NAME)?.value;
  if (manualPref) {
    // Visitor has a saved preference; do not auto-redirect based on IP
    return NextResponse.next();
  }

  // 4. Inspect hosting environment headers for server-side country code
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

  return NextResponse.next();
}

export const config = {
  // Invoke middleware on root '/' and '/curriculum' paths
  matcher: ["/", "/curriculum", "/curriculum/"],
};
