import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/security";
import { connectDB } from "@/lib/mongodb";
import Curriculum from "@/models/Curriculum";
import { allSeedCurriculum } from "@/data/curriculumSeedData";
import { invalidateCurriculumCache } from "@/lib/curriculumCache";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function POST(request: NextRequest) {
  try {
    const denied = requireAdmin(request);
    if (denied) return denied;

    await connectDB();

    const seededItems = [];
    for (const item of allSeedCurriculum) {
      const doc = await Curriculum.findOneAndUpdate(
        { countryCode: item.countryCode, subjectSlug: item.subjectSlug },
        { $set: item },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      seededItems.push(`${doc.countryName} - ${doc.subjectName}`);
    }

    invalidateCurriculumCache();

    return NextResponse.json({
      success: true,
      message: "Curriculum seeded successfully!",
      count: seededItems.length,
      seeded: seededItems,
    });
  } catch (error) {
    console.error("Seed API error:", error);
    return NextResponse.json(
      {
        error: "Failed to seed curriculum data",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
