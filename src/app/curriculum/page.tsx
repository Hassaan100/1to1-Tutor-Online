import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  COUNTRY_COOKIE_NAME,
  countryHomepages,
  CountryKey,
} from "@/lib/country-routing";
import { getCountry } from "@/components/curriculum/countries";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function resolveCountryCode(pref?: string | null): string {
  if (!pref) return "gb";
  const clean = pref.toLowerCase().trim();

  // 1. Direct match with country homepage keys (e.g., 'usa', 'uk', 'ksa', 'uae', 'canada', 'ireland', 'australia', 'qatar', 'new-zealand')
  if (clean in countryHomepages) {
    const hp = countryHomepages[clean as CountryKey];
    if (hp?.countryCode) {
      return hp.countryCode.toLowerCase();
    }
  }

  // 2. Common aliases
  const aliasMap: Record<string, string> = {
    uk: "gb",
    ksa: "sa",
    "saudi-arabia": "sa",
    usa: "us",
    uae: "ae",
  };
  const resolved = aliasMap[clean] || clean;

  // 3. Match by standard country code (e.g. 'us', 'gb', 'sa', 'ae', 'ca', 'ie', 'au', 'qa', 'nz')
  const matched = getCountry(resolved);
  if (matched) {
    return matched.code.toLowerCase();
  }

  return "gb";
}

/**
 * Automatically redirects /curriculum visitors to the active/selected country's curriculum page.
 * Example:
 *  - Header selected "US" -> redirects to /curriculum/us/
 *  - Header selected "Saudi Arabia" -> redirects to /curriculum/sa/
 *  - Header selected "UAE" -> redirects to /curriculum/ae/
 *  - Header selected "Ireland" -> redirects to /curriculum/ie/
 */
export default async function CurriculumPage() {
  const cookieStore = await cookies();
  const savedPref = cookieStore.get(COUNTRY_COOKIE_NAME)?.value;

  let countryCode = resolveCountryCode(savedPref);

  // If no saved preference cookie exists, detect from server geo headers or default to UK ('gb')
  if (!savedPref) {
    const headerList = await headers();
    const geoHeader =
      headerList.get("x-vercel-ip-country") ||
      headerList.get("cf-ipcountry") ||
      headerList.get("cloudfront-viewer-country") ||
      headerList.get("x-country-code");

    if (geoHeader) {
      countryCode = resolveCountryCode(geoHeader);
    }
  }

  redirect(`/curriculum/${countryCode}/`);
}
