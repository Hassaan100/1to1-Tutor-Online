import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/security";
import { connectDB } from "@/lib/mongodb";
import Curriculum from "@/models/Curriculum";
import { allSeedCurriculum } from "@/data/curriculumSeedData";
import { invalidateCurriculumCache } from "@/lib/curriculumCache";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

export const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0, s-maxage=0",
  "CDN-Cache-Control": "no-store",
  "Surrogate-Control": "no-store",
  "Pragma": "no-cache",
  "Expires": "0",
};

async function saveCurriculumAndInvalidate(
  curriculum: any,
  cleanCountry: string,
  cleanSubject: string
) {
  await curriculum.save();
  invalidateCurriculumCache(cleanCountry, cleanSubject);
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

      // If it already starts with an alphabet prefix like "A. ", keep it as is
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

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ country: string; subject: string }> }
) {
  const { country, subject } = await params;
  const cleanCountry = country.trim().toLowerCase();
  const cleanSubject = subject.trim().toLowerCase();
  const isUkGeneralScience =
    (cleanCountry === "gb" || cleanCountry === "uk") &&
    cleanSubject === "general-science";

  try {
    await connectDB();

    let curriculum = await Curriculum.findOne({
      countryCode: cleanCountry,
      subjectSlug: cleanSubject,
    }).lean();

    if (!curriculum || !curriculum.levels || curriculum.levels.length === 0) {
      const seedItem = allSeedCurriculum.find(
        (s) =>
          s.countryCode.toLowerCase() === cleanCountry &&
          s.subjectSlug.toLowerCase() === cleanSubject
      );

      if (seedItem) {
        const seeded = await Curriculum.findOneAndUpdate(
          { countryCode: cleanCountry, subjectSlug: cleanSubject },
          { $set: seedItem },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        ).lean();

        const finalData = isUkGeneralScience
          ? formatUkGeneralScience(seeded)
          : seeded;

        return NextResponse.json(
          {
            available: true,
            data: finalData,
          },
          { headers: NO_CACHE_HEADERS }
        );
      }

      return NextResponse.json(
        {
          available: false,
          countryCode: country,
          subjectSlug: subject,
          message: "Coming Soon",
        },
        { headers: NO_CACHE_HEADERS }
      );
    }

    const finalData = isUkGeneralScience
      ? formatUkGeneralScience(curriculum)
      : curriculum;

    return NextResponse.json(
      {
        available: true,
        data: finalData,
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error) {
    console.error("Curriculum dynamic GET error:", error);
    const seedItem = allSeedCurriculum.find(
      (s) =>
        s.countryCode.toLowerCase() === cleanCountry &&
        s.subjectSlug.toLowerCase() === cleanSubject
    );

    if (seedItem) {
      const finalData = isUkGeneralScience
        ? formatUkGeneralScience(seedItem)
        : seedItem;

      return NextResponse.json(
        {
          available: true,
          data: finalData,
        },
        { headers: NO_CACHE_HEADERS }
      );
    }

    return NextResponse.json(
      { error: "Failed to retrieve curriculum." },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}

async function parseRequestBody(request: NextRequest): Promise<any> {
  const contentType = request.headers.get("content-type") || "";

  if (
    contentType.includes("multipart/form-data") ||
    contentType.includes("application/x-www-form-urlencoded")
  ) {
    const formData = await request.formData();
    const result: Record<string, any> = {};

    formData.forEach((val, key) => {
      const value = typeof val === "string" ? val.trim() : val;
      result[key] = value;
    });

    // If topics is sent as multiline text, JSON, or semicolon/pipe separated
    if (result.topics && typeof result.topics === "string") {
      try {
        result.topics = JSON.parse(result.topics);
      } catch {
        // Split ONLY by new lines or pipe | or double semicolon ;; so commas in sentences are preserved!
        const delimiter = result.topics.includes("\n")
          ? /\r?\n/
          : result.topics.includes("|")
            ? /\|/
            : result.topics.includes(";;")
              ? /;;/
              : null;

        if (delimiter) {
          result.topics = result.topics
            .split(delimiter)
            .map((t: string) => t.trim())
            .filter(Boolean)
            .map((name: string) => ({ name }));
        } else {
          // Single topic containing commas or normal text
          result.topics = [{ name: result.topics.trim() }];
        }
      }
    }

    if (result.categoryName && !result.category) {
      result.category = {
        categoryName: result.categoryName,
        topics: result.topics || (result.topic ? [{ name: result.topic }] : []),
      };
    }

    return result;
  }

  try {
    return await request.json();
  } catch {
    return {};
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ country: string; subject: string }> }
) {
  try {
    const denied = requireAdmin(request);
    if (denied) return denied;

    await connectDB();
    const { country, subject } = await params;
    const body = await parseRequestBody(request);

    const cleanCountry = country.trim().toLowerCase();
    const cleanSubject = subject.trim().toLowerCase();

    // 0. Agar koi action (rename/delete/update) specify kiya gaya hai
    if (
      body.action ||
      body.newCategoryName ||
      body.newTopicName ||
      body.newLevelLabel ||
      body.newSubjectName ||
      (body.levelLabel && !body.categoryName && !body.category)
    ) {
      // Delegate to action handler logic below
      return handleCurriculumAction(cleanCountry, cleanSubject, body);
    }

    // 1. Agar specific Grade (e.g. Grade 9 / 10) mein Topic ya Category add karni hai
    const incomingCatName = body.category?.categoryName || body.categoryName;
    if (incomingCatName && (body.levelNumber || body.levelSlug)) {
      const targetLevel = (body.levelNumber || body.levelSlug).toString().trim().toLowerCase();

      const curriculum = await Curriculum.findOne({
        countryCode: cleanCountry,
        subjectSlug: cleanSubject,
      });

      if (!curriculum) {
        return NextResponse.json(
          { error: `Curriculum not found for ${country} - ${subject}.` },
          { status: 404 }
        );
      }

      const levelIndex = curriculum.levels.findIndex(
        (lvl) =>
          lvl.levelNumber.toLowerCase() === targetLevel ||
          lvl.levelSlug.toLowerCase() === targetLevel ||
          lvl.levelSlug.toLowerCase() === `grade-${targetLevel}` ||
          lvl.levelSlug.toLowerCase() === `year-${targetLevel}` ||
          (lvl.shortCode && lvl.shortCode.toLowerCase() === targetLevel)
      );

      const matchedLevel = curriculum.levels[levelIndex];
      if (!matchedLevel) {
        return NextResponse.json(
          {
            error: `Grade/Level '${targetLevel}' not found. Available levels: ${curriculum.levels
              .map((l) => l.levelNumber)
              .join(", ")}`,
          },
          { status: 404 }
        );
      }

      // Helper function to normalize category name for exact / flexible matching
      const normalizeCat = (name: string) =>
        name.trim().toLowerCase().replace(/^[a-z0-9]+[\.\:\-]\s*/, "");

      const getCatPrefix = (name: string): string | null => {
        const match = name.trim().match(/^([a-z0-9]+)[\.\:\-]\s*/i);
        return match && match[1] ? match[1].toUpperCase() : null;
      };

      const targetNorm = normalizeCat(incomingCatName);
      const incomingRaw = incomingCatName.trim().toLowerCase();
      const incomingPrefix = getCatPrefix(incomingCatName);

      // Check if category already exists in this level by: Exact Name, Normalized Name, OR Letter Prefix (e.g. 'E.' matches 'E.')
      const existingCat = matchedLevel.categories.find((cat) => {
        const cRaw = cat.categoryName.trim().toLowerCase();
        const cNorm = normalizeCat(cat.categoryName);
        const cPrefix = getCatPrefix(cat.categoryName);

        if (cRaw === incomingRaw) return true;
        if (cNorm === targetNorm) return true;
        if (incomingPrefix && cPrefix && incomingPrefix === cPrefix) return true;
        return false;
      });

      const incomingTopics =
        body.category?.topics || (body.topic ? [body.topic] : body.topics) || [];

      if (existingCat) {
        // MERGE into existing category!
        let addedCount = 0;
        for (const t of incomingTopics) {
          const tName = (typeof t === "string" ? t : t.name)?.trim();
          if (!tName) continue;

          const alreadyExists = existingCat.topics.some(
            (et) => et.name.trim().toLowerCase() === tName.toLowerCase()
          );

          if (!alreadyExists) {
            existingCat.topics.push(typeof t === "string" ? { name: tName } : t);
            addedCount++;
          }
        }

        // Deduplicate any accidental duplicate categories with same letter prefix
        const seenPrefixes = new Set<string>();
        const seenFullNames = new Set<string>();
        const uniqueCategories: typeof matchedLevel.categories = [];

        for (const cat of matchedLevel.categories) {
          const pref = getCatPrefix(cat.categoryName);
          const fName = cat.categoryName.trim().toLowerCase();

          if (pref && seenPrefixes.has(pref)) {
            // Merge topics into the primary category
            const primary = uniqueCategories.find((c) => getCatPrefix(c.categoryName) === pref);
            if (primary) {
              for (const top of cat.topics) {
                if (!primary.topics.some((pt) => pt.name.toLowerCase() === top.name.toLowerCase())) {
                  primary.topics.push(top);
                }
              }
            }
            continue;
          }

          if (seenFullNames.has(fName)) {
            continue;
          }

          if (pref) seenPrefixes.add(pref);
          seenFullNames.add(fName);
          uniqueCategories.push(cat);
        }
        matchedLevel.categories = uniqueCategories;

        await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);

        return NextResponse.json({
          success: true,
          message: `Added ${addedCount} topic(s) to existing category '${existingCat.categoryName}' in ${matchedLevel.levelLabel}!`,
          data: existingCat,
        });
      } else {
        // Nayi category create karke append karo
        const newCategory = {
          categoryName: incomingCatName.trim(),
          topics: incomingTopics.map((t: any) =>
            typeof t === "string" ? { name: t.trim() } : t
          ),
        };

        matchedLevel.categories.push(newCategory);
        await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);

        return NextResponse.json({
          success: true,
          message: `New category '${incomingCatName}' created in ${matchedLevel.levelLabel}!`,
          data: newCategory,
        });
      }
    }

    // 2. Agar koi poora naya Grade/Level add karna hai (e.g. Grade 8)
    if (body.newLevel) {
      const curriculum = await Curriculum.findOne({
        countryCode: cleanCountry,
        subjectSlug: cleanSubject,
      });

      if (!curriculum) {
        return NextResponse.json(
          { error: `Curriculum not found for ${country} - ${subject}.` },
          { status: 404 }
        );
      }

      curriculum.levels.push(body.newLevel);
      await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);

      return NextResponse.json({
        success: true,
        message: `New level '${body.newLevel.levelLabel}' added to ${country} - ${subject}!`,
        data: curriculum,
      });
    }

    // 3. Fallback: Full Document Upsert
    const updated = await Curriculum.findOneAndUpdate(
      { countryCode: cleanCountry, subjectSlug: cleanSubject },
      {
        $set: {
          ...body,
          countryCode: cleanCountry,
          subjectSlug: cleanSubject,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    invalidateCurriculumCache(cleanCountry, cleanSubject);

    return NextResponse.json({
      success: true,
      message: `Curriculum for ${country} - ${subject} updated successfully.`,
      data: updated,
    });
  } catch (error) {
    console.error("Curriculum dynamic POST error:", error);
    return NextResponse.json(
      { error: "Failed to process request." },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ country: string; subject: string }> }
) {
  try {
    const denied = requireAdmin(request);
    if (denied) return denied;

    await connectDB();
    const { country, subject } = await params;
    const body = await parseRequestBody(request);

    const cleanCountry = country.trim().toLowerCase();
    const cleanSubject = subject.trim().toLowerCase();

    // 1. Agar specific Grade / Level ko update karna hai
    if (body.levelNumber || body.levelSlug) {
      const targetLevel = (body.levelNumber || body.levelSlug).toString().trim().toLowerCase();

      const curriculum = await Curriculum.findOne({
        countryCode: cleanCountry,
        subjectSlug: cleanSubject,
      });

      if (!curriculum) {
        return NextResponse.json(
          { error: `Curriculum not found for ${country} - ${subject}.` },
          { status: 404 }
        );
      }

      const levelIndex = curriculum.levels.findIndex(
        (lvl) =>
          lvl.levelNumber.toLowerCase() === targetLevel ||
          lvl.levelSlug.toLowerCase() === targetLevel ||
          lvl.levelSlug.toLowerCase() === `grade-${targetLevel}` ||
          lvl.levelSlug.toLowerCase() === `year-${targetLevel}` ||
          (lvl.shortCode && lvl.shortCode.toLowerCase() === targetLevel)
      );

      const matchedLevel = curriculum.levels[levelIndex];
      if (!matchedLevel) {
        return NextResponse.json(
          {
            error: `Grade/Level '${targetLevel}' not found in ${country} - ${subject}. Available: ${curriculum.levels
              .map((l) => l.levelNumber)
              .join(", ")}`,
          },
          { status: 404 }
        );
      }

      // Update levelLabel / title if provided
      if (body.levelLabel || body.levelName || body.newLevelLabel) {
        matchedLevel.levelLabel = (body.levelLabel || body.levelName || body.newLevelLabel).trim();
      }
      if (body.description && !body.categoryName && !body.category) {
        matchedLevel.description = body.description.trim();
      }
      if (body.subjectName) {
        curriculum.subjectName = body.subjectName.trim();
      }

      // Case A: Agar poora categories array update karna hai
      if (Array.isArray(body.categories)) {
        matchedLevel.categories = body.categories;
        await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);
        return NextResponse.json({
          success: true,
          message: `Categories updated successfully for ${matchedLevel.levelLabel} in ${country} - ${subject}!`,
          data: matchedLevel,
        });
      }

      // Case B: Agar specific category aur uske topics ko replace / update karna hai
      const incomingCatName = body.category?.categoryName || body.categoryName;
      if (incomingCatName) {
        const normalizeCat = (name: string) =>
          name.trim().toLowerCase().replace(/^[a-z0-9]+[\.\:\-]\s*/, "");

        const getCatPrefix = (name: string): string | null => {
          const match = name.trim().match(/^([a-z0-9]+)[\.\:\-]\s*/i);
          return match && match[1] ? match[1].toUpperCase() : null;
        };

        const targetNorm = normalizeCat(incomingCatName);
        const incomingRaw = incomingCatName.trim().toLowerCase();
        const incomingPrefix = getCatPrefix(incomingCatName);

        // Match by: Exact Name OR Normalized Name OR Letter Prefix (e.g. 'E.' matches 'E.')
        const catIndex = matchedLevel.categories.findIndex((c) => {
          const cRaw = c.categoryName.trim().toLowerCase();
          const cNorm = normalizeCat(c.categoryName);
          const cPrefix = getCatPrefix(c.categoryName);

          if (cRaw === incomingRaw) return true;
          if (cNorm === targetNorm) return true;
          if (incomingPrefix && cPrefix && incomingPrefix === cPrefix) return true;
          return false;
        });

        const incomingTopics =
          body.category?.topics || body.topics || (body.topic ? [body.topic] : []);

        const formattedTopics = incomingTopics.map((t: any) =>
          typeof t === "string" ? { name: t.trim() } : t
        );

        let updatedCategoryObj: any = null;

        if (catIndex !== -1) {
          // Replace existing category's name and topics with exact new data
          const targetCategory = matchedLevel.categories[catIndex];
          if (targetCategory) {
            targetCategory.categoryName = incomingCatName.trim();
            if (incomingTopics.length > 0) {
              targetCategory.topics = formattedTopics;
            }
            updatedCategoryObj = targetCategory;
          }
        } else {
          // If category not found, add it
          const newCat = {
            categoryName: incomingCatName.trim(),
            topics: formattedTopics,
          };
          matchedLevel.categories.push(newCat);
          updatedCategoryObj = newCat;
        }

        // Clean up any duplicate categories with the same letter prefix
        const seenPrefixes = new Set<string>();
        const seenFullNames = new Set<string>();
        const cleanedCategories: typeof matchedLevel.categories = [];

        for (const cat of matchedLevel.categories) {
          const pref = getCatPrefix(cat.categoryName);
          const fName = cat.categoryName.trim().toLowerCase();

          if (pref && seenPrefixes.has(pref)) {
            continue;
          }
          if (seenFullNames.has(fName)) {
            continue;
          }

          if (pref) seenPrefixes.add(pref);
          seenFullNames.add(fName);
          cleanedCategories.push(cat);
        }
        matchedLevel.categories = cleanedCategories;

        await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);
        return NextResponse.json({
          success: true,
          message: `Category '${incomingCatName}' updated successfully in ${matchedLevel.levelLabel}!`,
          data: updatedCategoryObj || matchedLevel.categories[matchedLevel.categories.length - 1],
        });
      }

      // Case C: Sirf level info (levelLabel / shortCode / description) update hua ho
      await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);
      return NextResponse.json({
        success: true,
        message: `Level ${matchedLevel.levelNumber} updated to '${matchedLevel.levelLabel}' successfully!`,
        data: matchedLevel,
      });
    }

    // 2. Full Subject / Document Update (jaise subjectName change karna)
    const curriculum = await Curriculum.findOne({
      countryCode: cleanCountry,
      subjectSlug: cleanSubject,
    });

    if (curriculum) {
      if (body.subjectName || body.newSubjectName) {
        curriculum.subjectName = (body.subjectName || body.newSubjectName).trim();
      }
      if (body.countryName) curriculum.countryName = body.countryName.trim();
      if (body.systemLabel) curriculum.systemLabel = body.systemLabel.trim();
      if (body.description) curriculum.description = body.description.trim();
      if (Array.isArray(body.levels)) curriculum.levels = body.levels;

      await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);

      return NextResponse.json({
        success: true,
        message: `Curriculum for ${country} - ${subject} updated successfully.`,
        data: curriculum,
      });
    }

    // Fallback: Upsert
    const updated = await Curriculum.findOneAndUpdate(
      { countryCode: cleanCountry, subjectSlug: cleanSubject },
      {
        $set: {
          ...body,
          countryCode: cleanCountry,
          subjectSlug: cleanSubject,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    invalidateCurriculumCache(cleanCountry, cleanSubject);

    return NextResponse.json({
      success: true,
      message: `Curriculum for ${country} - ${subject} updated successfully.`,
      data: updated,
    });
  } catch (error) {
    console.error("Curriculum dynamic PUT error:", error);
    return NextResponse.json(
      { error: "Failed to update curriculum." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ country: string; subject: string }> }
) {
  try {
    const denied = requireAdmin(request);
    if (denied) return denied;

    await connectDB();
    const { country, subject } = await params;
    const body = await parseRequestBody(request);

    const cleanCountry = country.trim().toLowerCase();
    const cleanSubject = subject.trim().toLowerCase();

    return handleCurriculumAction(cleanCountry, cleanSubject, body);
  } catch (error) {
    console.error("Curriculum dynamic PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to process PATCH request." },
      { status: 500 }
    );
  }
}

async function handleCurriculumAction(
  cleanCountry: string,
  cleanSubject: string,
  body: any
) {
  const curriculum = await Curriculum.findOne({
    countryCode: cleanCountry,
    subjectSlug: cleanSubject,
  });

  if (!curriculum) {
    return NextResponse.json(
      { error: `Curriculum not found for ${cleanCountry} - ${cleanSubject}.` },
      { status: 404 }
    );
  }

  const {
    action,
    levelNumber,
    levelSlug,
    oldCategoryName,
    newCategoryName,
    categoryName,
    oldTopicName,
    newTopicName,
    topicName,
    newLevelLabel,
    levelLabel,
    newSubjectName,
    subjectName,
    shortCode,
    description,
  } = body;

  // 0. RENAME OVERALL SUBJECT
  if (
    action === "rename_subject" ||
    newSubjectName ||
    (subjectName && !levelNumber && !levelSlug)
  ) {
    const prevName = curriculum.subjectName;
    curriculum.subjectName = (newSubjectName || subjectName).trim();
    if (description) curriculum.description = description.trim();
    if (body.systemLabel) curriculum.systemLabel = body.systemLabel.trim();
    await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);

    return NextResponse.json({
      success: true,
      message: `Subject name successfully updated from '${prevName}' to '${curriculum.subjectName}'!`,
      data: curriculum,
    });
  }

  const targetLevel = (levelNumber || levelSlug || "").toString().trim().toLowerCase();
  const levelIndex = curriculum.levels.findIndex(
    (lvl) =>
      lvl.levelNumber.toLowerCase() === targetLevel ||
      lvl.levelSlug.toLowerCase() === targetLevel ||
      lvl.levelSlug.toLowerCase() === `grade-${targetLevel}` ||
      lvl.levelSlug.toLowerCase() === `year-${targetLevel}` ||
      (lvl.shortCode && lvl.shortCode.toLowerCase() === targetLevel)
  );

  const matchedLevel = curriculum.levels[levelIndex];
  if (!matchedLevel) {
    return NextResponse.json(
      {
        error: `Grade/Level '${targetLevel}' not found in ${cleanCountry} - ${cleanSubject}. Available levels: ${curriculum.levels
          .map((l) => l.levelNumber)
          .join(", ")}`,
      },
      { status: 404 }
    );
  }

  // 1. RENAME / UPDATE SPECIFIC LEVEL LABEL
  if (
    action === "rename_level" ||
    action === "update_level" ||
    newLevelLabel ||
    (levelLabel && !categoryName && !body.category)
  ) {
    const prevLabel = matchedLevel.levelLabel;
    if (newLevelLabel || levelLabel) {
      matchedLevel.levelLabel = (newLevelLabel || levelLabel).trim();
    }
    if (shortCode) {
      matchedLevel.shortCode = shortCode.trim();
    }
    if (description) {
      matchedLevel.description = description.trim();
    }
    await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);

    return NextResponse.json({
      success: true,
      message: `Level ${matchedLevel.levelNumber} title successfully changed from '${prevLabel}' to '${matchedLevel.levelLabel}'!`,
      data: matchedLevel,
    });
  }

  const normalizeCat = (name: string) =>
    name.trim().toLowerCase().replace(/^[a-z0-9]+[\.\:\-]\s*/, "");

  // 2. RENAME CATEGORY
  if (action === "rename_category" || (oldCategoryName && newCategoryName)) {
    const targetOld = (oldCategoryName || categoryName || "").trim().toLowerCase();
    const cat = matchedLevel.categories.find(
      (c) =>
        c.categoryName.trim().toLowerCase() === targetOld ||
        normalizeCat(c.categoryName) === normalizeCat(targetOld)
    );

    if (!cat) {
      return NextResponse.json(
        {
          error: `Category '${oldCategoryName || categoryName}' not found in ${matchedLevel.levelLabel}.`,
        },
        { status: 404 }
      );
    }

    const prevName = cat.categoryName;
    cat.categoryName = newCategoryName.trim();
    await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);

    return NextResponse.json({
      success: true,
      message: `Category successfully renamed from '${prevName}' to '${cat.categoryName}' in ${matchedLevel.levelLabel}!`,
      data: cat,
    });
  }

  // 2. RENAME TOPIC
  if (action === "rename_topic" || (oldTopicName && newTopicName)) {
    const targetCat = (categoryName || oldCategoryName || "").trim().toLowerCase();
    const cat = matchedLevel.categories.find(
      (c) =>
        c.categoryName.trim().toLowerCase() === targetCat ||
        normalizeCat(c.categoryName) === normalizeCat(targetCat)
    );

    if (!cat) {
      return NextResponse.json(
        {
          error: `Category '${categoryName || oldCategoryName}' not found in ${matchedLevel.levelLabel}.`,
        },
        { status: 404 }
      );
    }

    const targetOldTopic = (oldTopicName || topicName || "").trim().toLowerCase();
    const topic = cat.topics.find(
      (t) => t.name.trim().toLowerCase() === targetOldTopic
    );

    if (!topic) {
      return NextResponse.json(
        {
          error: `Topic '${oldTopicName || topicName}' not found in category '${cat.categoryName}'.`,
        },
        { status: 404 }
      );
    }

    const prevTopicName = topic.name;
    topic.name = newTopicName.trim();
    await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);

    return NextResponse.json({
      success: true,
      message: `Topic successfully renamed from '${prevTopicName}' to '${topic.name}' in category '${cat.categoryName}'!`,
      data: cat,
    });
  }

  // 3. DELETE TOPIC
  if (action === "delete_topic" && topicName) {
    const targetCat = (categoryName || "").trim().toLowerCase();
    const cat = matchedLevel.categories.find(
      (c) =>
        c.categoryName.trim().toLowerCase() === targetCat ||
        normalizeCat(c.categoryName) === normalizeCat(targetCat)
    );

    if (!cat) {
      return NextResponse.json(
        { error: `Category '${categoryName}' not found.` },
        { status: 404 }
      );
    }

    const targetT = topicName.trim().toLowerCase();
    const beforeLen = cat.topics.length;
    cat.topics = cat.topics.filter((t) => t.name.trim().toLowerCase() !== targetT);

    if (cat.topics.length === beforeLen) {
      return NextResponse.json(
        { error: `Topic '${topicName}' not found in category '${cat.categoryName}'.` },
        { status: 404 }
      );
    }

    await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);
    return NextResponse.json({
      success: true,
      message: `Topic '${topicName}' deleted from category '${cat.categoryName}'!`,
      data: cat,
    });
  }

  // 4. DELETE CATEGORY
  if (action === "delete_category" && (categoryName || oldCategoryName)) {
    const targetCat = (categoryName || oldCategoryName || "").trim().toLowerCase();
    const cleanPrefix = targetCat.replace(/[\.\:\-]/g, "").trim().toLowerCase();
    const beforeLen = matchedLevel.categories.length;

    matchedLevel.categories = matchedLevel.categories.filter((c) => {
      const cLower = c.categoryName.trim().toLowerCase();
      const cNorm = normalizeCat(c.categoryName);
      const cPref = (c.categoryName.trim().match(/^([a-z0-9]+)[\.\:\-]/i)?.[1] || "").toLowerCase();

      if (cLower === targetCat) return false;
      if (cNorm === targetCat || cNorm === normalizeCat(targetCat)) return false;
      if (cPref && cleanPrefix && cPref === cleanPrefix) return false;
      return true;
    });

    if (matchedLevel.categories.length === beforeLen) {
      return NextResponse.json(
        { error: `Category '${categoryName}' not found in ${matchedLevel.levelLabel}.` },
        { status: 404 }
      );
    }

    await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);
    return NextResponse.json({
      success: true,
      message: `Category '${categoryName}' deleted from ${matchedLevel.levelLabel}!`,
      data: matchedLevel,
    });
  }

  // 5. DELETE FULL LEVEL / YEAR (e.g. Year 13)
  if (action === "delete_level") {
    const prevLabel = matchedLevel.levelLabel;
    curriculum.levels.splice(levelIndex, 1);
    await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);

    return NextResponse.json({
      success: true,
      message: `Level '${prevLabel}' (Level ${matchedLevel.levelNumber}) deleted successfully from ${cleanCountry} - ${cleanSubject}!`,
      data: curriculum,
    });
  }

  return NextResponse.json(
    {
      error:
        "Invalid request. Provide 'action' ('rename_category', 'rename_topic', 'delete_topic', 'delete_category', 'delete_level') along with required parameters.",
    },
    { status: 400 }
  );
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ country: string; subject: string }> }
) {
  try {
    const denied = requireAdmin(request);
    if (denied) return denied;

    await connectDB();
    const { country, subject } = await params;
    const cleanCountry = country.trim().toLowerCase();
    const cleanSubject = subject.trim().toLowerCase();

    const body = await parseRequestBody(request);
    const searchParams = request.nextUrl.searchParams;
    const targetLevel = (
      body.levelNumber ||
      body.levelSlug ||
      body.level ||
      searchParams.get("level") ||
      searchParams.get("grade") ||
      searchParams.get("levelNumber") ||
      searchParams.get("levelSlug") ||
      ""
    )
      .toString()
      .trim()
      .toLowerCase();

    // Agar specific level/year delete karna hai (e.g. Year 13)
    if (targetLevel || body.action === "delete_level") {
      const curriculum = await Curriculum.findOne({
        countryCode: cleanCountry,
        subjectSlug: cleanSubject,
      });

      if (!curriculum) {
        return NextResponse.json(
          { error: `Curriculum not found for ${country} - ${subject}.` },
          { status: 404 }
        );
      }

      const levelIndex = curriculum.levels.findIndex(
        (lvl) =>
          lvl.levelNumber.toLowerCase() === targetLevel ||
          lvl.levelSlug.toLowerCase() === targetLevel ||
          lvl.levelSlug.toLowerCase() === `grade-${targetLevel}` ||
          lvl.levelSlug.toLowerCase() === `year-${targetLevel}` ||
          (lvl.shortCode && lvl.shortCode.toLowerCase() === targetLevel)
      );

      if (levelIndex === -1) {
        return NextResponse.json(
          {
            error: `Grade/Level '${targetLevel}' not found in ${cleanCountry} - ${cleanSubject}. Available levels: ${curriculum.levels
              .map((l) => l.levelNumber)
              .join(", ")}`,
          },
          { status: 404 }
        );
      }

      const targetLevelObj = curriculum.levels[levelIndex];
      const deletedLabel = targetLevelObj?.levelLabel || targetLevel;
      const deletedNumber = targetLevelObj?.levelNumber || targetLevel;
      curriculum.levels.splice(levelIndex, 1);
      await saveCurriculumAndInvalidate(curriculum, cleanCountry, cleanSubject);

      return NextResponse.json({
        success: true,
        message: `Level '${deletedLabel}' (Level ${deletedNumber}) deleted successfully from ${cleanCountry} - ${cleanSubject}!`,
        data: curriculum,
      });
    }

    const deleted = await Curriculum.findOneAndDelete({
      countryCode: cleanCountry,
      subjectSlug: cleanSubject,
    });

    if (!deleted) {
      return NextResponse.json(
        { error: "Curriculum not found." },
        { status: 404 }
      );
    }

    invalidateCurriculumCache(cleanCountry, cleanSubject);

    return NextResponse.json({
      success: true,
      message: `Curriculum for ${country} - ${subject} was deleted.`,
    });
  } catch (error) {
    console.error("Curriculum dynamic DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete curriculum." },
      { status: 500 }
    );
  }
}
