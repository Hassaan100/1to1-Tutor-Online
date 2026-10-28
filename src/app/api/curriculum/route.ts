import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Curriculum from "@/models/Curriculum";
import { allSeedCurriculum } from "@/data/curriculumSeedData";

// Global in-memory cache to guarantee instantaneous responses (< 10ms)
// Key: "countryCode:subjectSlug"
interface CacheEntry {
  data: any;
  timestamp: number;
}
const memoryCache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes in-memory cache

function getCached(key: string) {
  const entry = memoryCache.get(key);
  if (entry && Date.now() - entry.timestamp < CACHE_TTL_MS) {
    return entry.data;
  }
  return null;
}

function setCache(key: string, data: any) {
  memoryCache.set(key, { data, timestamp: Date.now() });
}

export function invalidateCurriculumCache(country?: string, subject?: string) {
  if (country && subject) {
    memoryCache.delete(`${country.toLowerCase().trim()}:${subject.toLowerCase().trim()}`);
  } else if (country) {
    for (const key of memoryCache.keys()) {
      if (key.startsWith(`${country.toLowerCase().trim()}:`)) {
        memoryCache.delete(key);
      }
    }
  } else {
    memoryCache.clear();
  }
}

function formatUkGeneralScience(curriculumData: any) {
  if (!curriculumData || !Array.isArray(curriculumData.levels)) {
    return curriculumData;
  }

  const updatedLevels = curriculumData.levels.map((level: any) => {
    if (!Array.isArray(level?.categories)) return level;

    const updatedCategories = level.categories.map((cat: any, idx: number) => {
      const letter = String.fromCharCode(65 + idx); // A, B, C, ...
      const rawName = (cat.categoryName || "").trim();

      // If it already starts with an alphabet prefix like "A. " or "A -", keep it clean
      if (/^[A-Z]\.\s*/i.test(rawName)) {
        return cat;
      }

      return {
        ...cat,
        categoryName: `${letter}. ${rawName}`,
      };
    });

    return {
      ...level,
      categories: updatedCategories,
    };
  });

  return {
    ...curriculumData,
    levels: updatedLevels,
  };
}

/**
 * GET /api/curriculum?country=gb&subject=mathematics
 * Returns curriculum data in under 50ms (or 1ms with cache)
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const country = searchParams.get("country")?.trim().toLowerCase();
  const subject = searchParams.get("subject")?.trim().toLowerCase();

  // If no params, list all available curriculum headers
  if (!country && !subject) {
    try {
      await connectDB();
      const all = await Curriculum.find({}, { levels: 0 }).select("-__v").lean();
      return NextResponse.json(
        { success: true, count: all.length, data: all },
        { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } }
      );
    } catch {
      return NextResponse.json({ success: true, count: 0, data: [] });
    }
  }

  // If only country provided, get all subjects for that country
  if (country && !subject) {
    const cacheKey = `country:${country}`;
    const cached = getCached(cacheKey);
    if (cached) {
      return NextResponse.json(cached, {
        headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
      });
    }

    try {
      await connectDB();
      const countryCurriculums = await Curriculum.find({ countryCode: country })
        .select("-__v")
        .lean();

      const response = {
        success: true,
        available: countryCurriculums.length > 0,
        countryCode: country,
        count: countryCurriculums.length,
        data: countryCurriculums,
      };
      setCache(cacheKey, response);

      return NextResponse.json(response, {
        headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
      });
    } catch {
      // Fallback to static seed data
      const seedItems = allSeedCurriculum.filter(
        (s) => s.countryCode.toLowerCase() === country
      );
      return NextResponse.json({
        success: true,
        available: seedItems.length > 0,
        countryCode: country,
        count: seedItems.length,
        data: seedItems,
      });
    }
  }

  if (!country || !subject) {
    return NextResponse.json(
      { error: "Both 'country' and 'subject' query parameters are required." },
      { status: 400 }
    );
  }

  const cacheKey = `${country}:${subject}`;
  const cached = getCached(cacheKey);
  if (cached) {
    return NextResponse.json(cached, {
      headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" },
    });
  }

  // Query database with fast fallback to static seed data
  try {
    await connectDB();

    const curriculum = await Curriculum.findOne({
      countryCode: country,
      subjectSlug: subject,
    })
      .select("-__v")
      .lean();

    const isUkGeneralScience =
      (country === "gb" || country === "uk") && subject === "general-science";

    if (curriculum && curriculum.levels && curriculum.levels.length > 0) {
      const finalData = isUkGeneralScience
        ? formatUkGeneralScience(curriculum)
        : curriculum;
      const response = {
        available: true,
        data: finalData,
      };
      setCache(cacheKey, response);
      return NextResponse.json(response, {
        headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" },
      });
    }

    // Check pre-bundled seed data
    const seedItem = allSeedCurriculum.find(
      (s) =>
        s.countryCode.toLowerCase() === country &&
        s.subjectSlug.toLowerCase() === subject
    );

    if (seedItem && seedItem.levels && seedItem.levels.length > 0) {
      const finalData = isUkGeneralScience
        ? formatUkGeneralScience(seedItem)
        : seedItem;
      const response = {
        available: true,
        data: finalData,
      };
      setCache(cacheKey, response);

      // Async background upsert so DB is populated without blocking user response
      Curriculum.findOneAndUpdate(
        { countryCode: country, subjectSlug: subject },
        { $set: seedItem },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      ).catch(() => {});

      return NextResponse.json(response, {
        headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" },
      });
    }

    // Subject has no data -> return "Coming Soon" immediately (< 50ms)
    const emptyResponse = {
      available: false,
      countryCode: country,
      subjectSlug: subject,
      message: "Coming Soon",
    };
    setCache(cacheKey, emptyResponse);

    return NextResponse.json(emptyResponse, {
      headers: { "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600" },
    });
  } catch (error) {
    console.error("Curriculum GET error:", error);

    const isUkGeneralScience =
      (country === "gb" || country === "uk") && subject === "general-science";

    // Fallback directly to seed data on any DB connection issues
    const seedItem = allSeedCurriculum.find(
      (s) =>
        s.countryCode.toLowerCase() === country &&
        s.subjectSlug.toLowerCase() === subject
    );

    if (seedItem && seedItem.levels?.length > 0) {
      const finalData = isUkGeneralScience
        ? formatUkGeneralScience(seedItem)
        : seedItem;
      return NextResponse.json({
        available: true,
        data: finalData,
      });
    }

    return NextResponse.json({
      available: false,
      countryCode: country,
      subjectSlug: subject,
      message: "Coming Soon",
    });
  }
}

/**
 * POST /api/curriculum
 */
export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const {
      countryCode,
      countryName,
      subjectSlug,
      subjectName,
      systemLabel,
      description,
      levels,
    } = body;

    if (!countryCode || !countryName || !subjectSlug || !subjectName) {
      return NextResponse.json(
        {
          error:
            "Missing required fields: countryCode, countryName, subjectSlug, and subjectName are mandatory.",
        },
        { status: 400 }
      );
    }

    if (!Array.isArray(levels)) {
      return NextResponse.json(
        {
          error: "'levels' must be an array of grade/year level objects.",
        },
        { status: 400 }
      );
    }

    const cleanCountryCode = countryCode.trim().toLowerCase();
    const cleanSubjectSlug = subjectSlug.trim().toLowerCase();

    const updated = await Curriculum.findOneAndUpdate(
      {
        countryCode: cleanCountryCode,
        subjectSlug: cleanSubjectSlug,
      },
      {
        $set: {
          countryCode: cleanCountryCode,
          countryName: countryName.trim(),
          subjectSlug: cleanSubjectSlug,
          subjectName: subjectName.trim(),
          systemLabel: (systemLabel || "Grade").trim(),
          description: description?.trim() || "",
          levels,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    invalidateCurriculumCache(cleanCountryCode, cleanSubjectSlug);

    return NextResponse.json({
      success: true,
      message: `Curriculum for ${countryName} ${subjectName} saved successfully!`,
      data: updated,
    });
  } catch (error) {
    console.error("Curriculum POST error:", error);
    return NextResponse.json(
      {
        error: "Failed to save curriculum data.",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/curriculum?country=...&subject=...
 */
export async function DELETE(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const country = searchParams.get("country")?.trim().toLowerCase();
    const subject = searchParams.get("subject")?.trim().toLowerCase();

    if (!country || !subject) {
      return NextResponse.json(
        { error: "Both 'country' and 'subject' query parameters are required." },
        { status: 400 }
      );
    }

    const deleted = await Curriculum.findOneAndDelete({
      countryCode: country,
      subjectSlug: subject,
    });

    invalidateCurriculumCache(country, subject);

    if (!deleted) {
      return NextResponse.json(
        { error: "Curriculum not found to delete." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Curriculum for ${country} - ${subject} was deleted.`,
    });
  } catch (error) {
    console.error("Curriculum DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete curriculum." },
      { status: 500 }
    );
  }
}
