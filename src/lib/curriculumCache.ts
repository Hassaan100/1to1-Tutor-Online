import { revalidatePath } from "next/cache";

interface CacheEntry {
  data: any;
  timestamp: number;
}

// In Node.js environment, globalThis ensures a true singleton across dev HMR / hot reloads
const globalForCache = globalThis as unknown as {
  curriculumMemoryCache?: Map<string, CacheEntry>;
};

export const curriculumMemoryCache =
  globalForCache.curriculumMemoryCache ?? new Map<string, CacheEntry>();

if (process.env.NODE_ENV !== "production") {
  globalForCache.curriculumMemoryCache = curriculumMemoryCache;
}

const CACHE_TTL_MS = 1000 * 5; // 5 seconds micro-cache for burst protection; keeps live updates fresh

export function getCached(key: string, bypass = false) {
  if (bypass) return null;
  const entry = curriculumMemoryCache.get(key.toLowerCase().trim());
  if (entry && Date.now() - entry.timestamp < CACHE_TTL_MS) {
    return entry.data;
  }
  return null;
}

export function setCache(key: string, data: any) {
  curriculumMemoryCache.set(key.toLowerCase().trim(), {
    data,
    timestamp: Date.now(),
  });
}

function resolveCountryCode(code?: string): string {
  if (!code) return "";
  const clean = code.toLowerCase().trim();
  const aliasMap: Record<string, string> = {
    usa: "us",
    uk: "gb",
    ksa: "sa",
    uae: "ae",
  };
  return aliasMap[clean] || clean;
}

export function invalidateCurriculumCache(country?: string, subject?: string) {
  const rawCountry = country?.toLowerCase().trim();
  const rawSubject = subject?.toLowerCase().trim();
  const resolvedCountry = resolveCountryCode(rawCountry);

  if (rawCountry && rawSubject) {
    // Delete all combinations of aliases
    curriculumMemoryCache.delete(`${rawCountry}:${rawSubject}`);
    if (resolvedCountry && resolvedCountry !== rawCountry) {
      curriculumMemoryCache.delete(`${resolvedCountry}:${rawSubject}`);
    }
    // Also delete general country subject list cache
    curriculumMemoryCache.delete(`country:${rawCountry}`);
    if (resolvedCountry && resolvedCountry !== rawCountry) {
      curriculumMemoryCache.delete(`country:${resolvedCountry}`);
    }
  } else if (rawCountry) {
    for (const key of curriculumMemoryCache.keys()) {
      if (
        key.startsWith(`${rawCountry}:`) ||
        (resolvedCountry && key.startsWith(`${resolvedCountry}:`)) ||
        key === `country:${rawCountry}` ||
        (resolvedCountry && key === `country:${resolvedCountry}`)
      ) {
        curriculumMemoryCache.delete(key);
      }
    }
  } else {
    curriculumMemoryCache.clear();
  }

  // Next.js page revalidation
  try {
    if (rawCountry && rawSubject) {
      revalidatePath(`/curriculum/${rawCountry}/${rawSubject}`);
      if (resolvedCountry && resolvedCountry !== rawCountry) {
        revalidatePath(`/curriculum/${resolvedCountry}/${rawSubject}`);
      }
    }
    if (rawCountry) {
      revalidatePath(`/curriculum/${rawCountry}`);
      if (resolvedCountry && resolvedCountry !== rawCountry) {
        revalidatePath(`/curriculum/${resolvedCountry}`);
      }
    }
    revalidatePath("/curriculum");
  } catch (err) {
    // revalidatePath might throw if called outside request context, ignore safely
  }
}

