import { timingSafeEqual } from "crypto";

/* =========================================================
   ADMIN AUTH

   Routes that create, update or delete data must call
   requireAdmin() first. The caller must send the header:

     x-admin-key: <ADMIN_API_KEY from the server env>

   If ADMIN_API_KEY is not set, every write is refused
   (fail closed). The key is never sent to the browser.
========================================================= */

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function requireAdmin(request: Request): Response | null {
  const expected = process.env.ADMIN_API_KEY;

  if (!expected || expected.length < 32) {
    console.error(
      "ADMIN_API_KEY is missing or shorter than 32 characters. Write access is disabled.",
    );
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const provided = request.headers.get("x-admin-key") || "";

  if (!provided || !safeEqual(provided, expected)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  return null;
}

/* =========================================================
   RATE LIMIT (per IP, in memory)

   Stops bots from flooding forms and email quota.
   Note: memory is per server instance, so on serverless
   hosting this is a best-effort limit, not a hard one.
========================================================= */

type Bucket = { count: number; resetAt: number };

declare global {
  // eslint-disable-next-line no-var
  var _rateLimitStore: Map<string, Bucket> | undefined;
}

const store: Map<string, Bucket> =
  global._rateLimitStore ?? new Map<string, Bucket>();
global._rateLimitStore = store;

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  if (first) return first;
  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    "unknown"
  );
}

/**
 * Returns a 429 Response when the limit is exceeded, otherwise null.
 * @param name   bucket name, e.g. "contact"
 * @param limit  max requests per window
 * @param windowMs window length in milliseconds
 */
export function rateLimit(
  request: Request,
  name: string,
  limit: number,
  windowMs: number,
): Response | null {
  const now = Date.now();
  const key = `${name}:${getClientIp(request)}`;

  // Occasional cleanup so the map does not grow forever
  if (store.size > 5000) {
    for (const [k, v] of store) {
      if (v.resetAt <= now) store.delete(k);
    }
  }

  const bucket = store.get(key);

  if (!bucket || bucket.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }

  bucket.count += 1;

  if (bucket.count > limit) {
    const retryAfter = Math.ceil((bucket.resetAt - now) / 1000);
    return Response.json(
      {
        success: false,
        error: "Too many requests. Please try again later.",
        message: "Too many requests. Please try again later.",
      },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  return null;
}

/* =========================================================
   URL VALIDATION
========================================================= */

/** True only for absolute https:// URLs. */
export function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * True only for a video uploaded to OUR Cloudinary account, e.g.
 *   https://res.cloudinary.com/<cloud-name>/video/upload/v123/abc.mp4
 * Stops people from sending any random link as their "video".
 */
export function isOwnCloudinaryVideoUrl(value: string): boolean {
  const cloudName =
    process.env.CLOUDINARY_CLOUD_NAME ||
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  // Fail closed: without a configured cloud name, accept nothing
  if (!cloudName) {
    console.error("Cloudinary cloud name is not configured.");
    return false;
  }

  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      url.hostname === "res.cloudinary.com" &&
      url.pathname.startsWith(`/${cloudName}/video/upload/`)
    );
  } catch {
    return false;
  }
}

/** Hosts allowed for curriculum resources (PDFs, books, videos). */
const RESOURCE_HOSTS = [
  "drive.google.com",
  "docs.google.com",
  "youtube.com",
  "www.youtube.com",
  "youtu.be",
  "res.cloudinary.com",
  "1to1tutoronline.com",
  "www.1to1tutoronline.com",
  "1to1tutorsonline.com",
  "www.1to1tutorsonline.com",
];

export function isAllowedResourceUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && RESOURCE_HOSTS.includes(url.hostname);
  } catch {
    return false;
  }
}

/** True for a 24-character hex MongoDB ObjectId. */
export function isObjectId(value: string): boolean {
  return /^[a-f0-9]{24}$/i.test(value);
}
