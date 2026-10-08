import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Curriculum from "@/models/Curriculum";
import { allSeedCurriculum } from "@/data/curriculumSeedData";

// Helper to ensure initial seeding for demo curriculums if DB is empty
async function ensureInitialSeed() {
  try {
    for (const item of allSeedCurriculum) {
      const exists = await Curriculum.findOne({
        countryCode: item.countryCode,
        subjectSlug: item.subjectSlug,
      });
      if (!exists) {
        await Curriculum.findOneAndUpdate(
          { countryCode: item.countryCode, subjectSlug: item.subjectSlug },
          { $set: item },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        );
      }
    }
  } catch (err) {
    console.error("Auto-seed error:", err);
  }
}

/**
 * GET /api/curriculum?country=gb&subject=mathematics
 * Returns the curriculum data if available, or available: false ("Coming Soon")
 */
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    await ensureInitialSeed();

    const { searchParams } = new URL(request.url);
    const country = searchParams.get("country")?.trim().toLowerCase();
    const subject = searchParams.get("subject")?.trim().toLowerCase();

    // If no params, list all available curriculum documents
    if (!country && !subject) {
      const all = await Curriculum.find({}, { levels: 0 }).lean();
      return NextResponse.json({ success: true, count: all.length, data: all });
    }

    // If only country provided, get all subjects for that country
    if (country && !subject) {
      const countryCurriculums = await Curriculum.find({ countryCode: country }).lean();
      return NextResponse.json({
        success: true,
        available: countryCurriculums.length > 0,
        countryCode: country,
        count: countryCurriculums.length,
        data: countryCurriculums,
      });
    }

    if (!country || !subject) {
      return NextResponse.json(
        { error: "Both 'country' and 'subject' query parameters are required." },
        { status: 400 }
      );
    }

    let curriculum = await Curriculum.findOne({
      countryCode: country,
      subjectSlug: subject,
    }).lean();

    if (!curriculum || !curriculum.levels || curriculum.levels.length === 0) {
      const seedItem = allSeedCurriculum.find(
        (s) =>
          s.countryCode.toLowerCase() === country &&
          s.subjectSlug.toLowerCase() === subject
      );

      if (seedItem) {
        curriculum = await Curriculum.findOneAndUpdate(
          { countryCode: country, subjectSlug: subject },
          { $set: seedItem },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        ).lean();

        return NextResponse.json({
          available: true,
          data: curriculum,
        });
      }

      return NextResponse.json({
        available: false,
        countryCode: country,
        subjectSlug: subject,
        message: "Coming Soon",
      });
    }

    return NextResponse.json({
      available: true,
      data: curriculum,
    });
  } catch (error) {
    console.error("Curriculum GET error:", error);
    const { searchParams } = new URL(request.url);
    const country = searchParams.get("country")?.trim().toLowerCase();
    const subject = searchParams.get("subject")?.trim().toLowerCase();

    if (country && subject) {
      const seedItem = allSeedCurriculum.find(
        (s) =>
          s.countryCode.toLowerCase() === country &&
          s.subjectSlug.toLowerCase() === subject
      );
      if (seedItem) {
        return NextResponse.json({
          available: true,
          data: seedItem,
        });
      }
    }

    return NextResponse.json(
      { error: "Failed to retrieve curriculum data." },
      { status: 500 }
    );
  }
}

/**
 * POST /api/curriculum
 * Used via Postman or admin to add/update curriculum data for any country & subject.
 * Automatically enables instant reflection on the frontend without code changes.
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
