import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import CurriculumResource from "@/models/CurriculumResource";
import { isObjectId, rateLimit } from "@/lib/security";

const MAX_REVIEWS_PER_RESOURCE = 500;

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    // 5 reviews per IP every 10 minutes
    const limited = rateLimit(request, "review", 5, 10 * 60 * 1000);
    if (limited) return limited;

    const { id } = await params;
    if (!isObjectId(id)) return NextResponse.json({ error: "Resource not found" }, { status: 404 });

    const body = (await request.json()) as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const comment = typeof body.comment === "string" ? body.comment.trim() : "";
    const rating = Number(body.rating);
    if (!name || !comment || !Number.isInteger(rating) || rating < 1 || rating > 5) return NextResponse.json({ error: "Name, comment and a rating from 1 to 5 are required" }, { status: 400 });
    if (name.length > 80 || comment.length > 500) return NextResponse.json({ error: "Name must be under 80 characters and comment under 500" }, { status: 400 });

    await connectDB();
    const existing = await CurriculumResource.findById(id).select("kind reviews").lean();
    if (!existing) return NextResponse.json({ error: "Resource not found" }, { status: 404 });
    if (existing.kind === "video") return NextResponse.json({ error: "Videos do not accept reviews" }, { status: 400 });
    if ((existing.reviews?.length ?? 0) >= MAX_REVIEWS_PER_RESOURCE) return NextResponse.json({ error: "This resource is not accepting more reviews" }, { status: 400 });

    const resource = await CurriculumResource.findByIdAndUpdate(id, { $push: { reviews: { name, comment, rating } } }, { new: true, runValidators: true }).lean();
    if (!resource) return NextResponse.json({ error: "Resource not found" }, { status: 404 });
    return NextResponse.json(resource);
  } catch (error) {
    console.error("Curriculum review POST failed", error);
    return NextResponse.json({ error: "Review could not be saved" }, { status: 500 });
  }
}
