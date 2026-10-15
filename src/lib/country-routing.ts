import type { Metadata } from "next";
import countryHomepagesData from "@/data/country-homepages.json";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface HeroData {
  eyebrowBadge: string;
  eyebrowText: string;
  headingPart1: string;
  headingHighlight: string;
  headingPart2: string;
  description: string;
  primaryBtnText: string;
  primaryBtnUrl: string;
  secondaryBtnText: string;
  secondaryBtnUrl: string;
}

export interface CurriculumInfo {
  systemLabel: string;
  framework: string;
  levels: string;
}

export interface LearningPlansData {
  eyebrow: string;
  heading: string;
  description: string;
}

export interface SeoData {
  title: string;
  description: string;
  canonical: string;
}

export interface CountryHomepageData {
  key: string;
  countryCode: string;
  countryName: string;
  shortLabel: string;
  flag: string;
  flagImage: string;
  slug: string;
  currency: string;
  currencySymbol: string;
  phone: string;
  email: string;
  seo: SeoData;
  hero: HeroData;
  curriculumInfo?: CurriculumInfo;
  learningPlans?: LearningPlansData;
  faqs?: FaqItem[];
}

export type CountryKey =
  | "uk"
  | "usa"
  | "canada"
  | "ireland"
  | "uae"
  | "ksa"
  | "australia"
  | "qatar"
  | "new-zealand";

export const COUNTRY_COOKIE_NAME = "user-country";

export const countryHomepages = countryHomepagesData as Record<CountryKey, CountryHomepageData>;
export const defaultUkData = (countryHomepages as Record<string, CountryHomepageData>).uk!;

export const SUPPORTED_COUNTRY_KEYS: CountryKey[] = [
  "uk",
  "usa",
  "canada",
  "ireland",
  "uae",
  "ksa",
  "australia",
  "qatar",
  "new-zealand",
];

// ISO 3166-1 alpha-2 code to data key mapping
export const ISO_TO_COUNTRY_KEY: Record<string, CountryKey> = {
  gb: "uk",
  uk: "uk",
  us: "usa",
  usa: "usa",
  ca: "canada",
  ie: "ireland",
  ae: "uae",
  sa: "ksa",
  au: "australia",
  qa: "qatar",
  nz: "new-zealand",
};

// URL slug to data key mapping
export const SLUG_TO_COUNTRY_KEY: Record<string, CountryKey> = {
  "/": "uk",
  "/online-tutoring-united-states/": "usa",
  "/online-tutoring-united-states": "usa",
  "/online-tutoring-canada/": "canada",
  "/online-tutoring-canada": "canada",
  "/online-tutoring-ireland/": "ireland",
  "/online-tutoring-ireland": "ireland",
  "/online-tutoring-united-arab-emirates/": "uae",
  "/online-tutoring-united-arab-emirates": "uae",
  "/online-tutoring-saudi-arabia/": "ksa",
  "/online-tutoring-saudi-arabia": "ksa",
  "/online-tutoring-australia/": "australia",
  "/online-tutoring-australia": "australia",
  "/online-tutoring-qatar/": "qatar",
  "/online-tutoring-qatar": "qatar",
  "/online-tutoring-new-zealand/": "new-zealand",
  "/online-tutoring-new-zealand": "new-zealand",
};

export function getAllCountryHomepages(): CountryHomepageData[] {
  return SUPPORTED_COUNTRY_KEYS.map((key) => countryHomepages[key] || defaultUkData);
}

export function getCountryHomepageData(identifier?: string): CountryHomepageData {
  if (!identifier) return defaultUkData;

  const clean = identifier.toLowerCase().trim();

  // 1. Direct data key match (uk, usa, canada, etc.)
  if (clean in countryHomepages) {
    const val = countryHomepages[clean as CountryKey];
    if (val) return val;
  }

  // 2. Slug match (/online-tutoring-united-states/, etc.)
  if (SLUG_TO_COUNTRY_KEY[clean]) {
    const key = SLUG_TO_COUNTRY_KEY[clean]!;
    const val = countryHomepages[key];
    if (val) return val;
  }

  // 3. Normalized slug (with or without trailing slash)
  const withTrailingSlash = clean.endsWith("/") ? clean : `${clean}/`;
  if (SLUG_TO_COUNTRY_KEY[withTrailingSlash]) {
    const key = SLUG_TO_COUNTRY_KEY[withTrailingSlash]!;
    const val = countryHomepages[key];
    if (val) return val;
  }

  // 4. ISO code match (gb, us, ca, etc.)
  if (ISO_TO_COUNTRY_KEY[clean]) {
    const key = ISO_TO_COUNTRY_KEY[clean]!;
    const val = countryHomepages[key];
    if (val) return val;
  }

  return defaultUkData;
}

export function getCountryKeyFromPath(pathname: string): CountryKey | null {
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return SLUG_TO_COUNTRY_KEY[pathname] || SLUG_TO_COUNTRY_KEY[normalized] || null;
}

export function getCountrySlug(key: string): string {
  const data = getCountryHomepageData(key);
  return data.slug;
}

export function getCountryMetadata(key: string): Metadata {
  const country = getCountryHomepageData(key);
  const canonicalUrl = country.seo.canonical;

  return {
    title: country.seo.title,
    description: country.seo.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: country.seo.title,
      description: country.seo.description,
      url: canonicalUrl,
      siteName: "1to1 Tutor Online",
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: country.seo.title,
      description: country.seo.description,
    },
  };
}

const BOT_USER_AGENTS = [
  "googlebot",
  "bingbot",
  "slurp",
  "duckduckbot",
  "baiduspider",
  "yandexbot",
  "sogou",
  "exabot",
  "facebot",
  "facebookexternalhit",
  "ia_archiver",
  "twitterbot",
  "linkedinbot",
];

export function isBot(userAgent?: string | null): boolean {
  if (!userAgent) return false;
  const lower = userAgent.toLowerCase();
  return BOT_USER_AGENTS.some((bot) => lower.includes(bot));
}
