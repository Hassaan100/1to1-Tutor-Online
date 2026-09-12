import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import CurriculumResource from "@/models/CurriculumResource";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    const body = (await request.json()) as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const comment = typeof body.comment === "string" ? body.comment.trim() : "";
    const rating = Number(body.rating);
    if (!name || !comment || !Number.isInteger(rating) || rating < 1 || rating > 5) return NextResponse.json({ error: "Name, comment and a rating from 1 to 5 are required" }, { status: 400 });
    const existing = await CurriculumResource.findById(id).select("kind").lean();
    if (!existing) return NextResponse.json({ error: "Resource not found" }, { status: 404 });
    if (existing.kind === "video") return NextResponse.json({ error: "Videos do not accept reviews" }, { status: 400 });
    const resource = await CurriculumResource.findByIdAndUpdate(id, { $push: { reviews: { name, comment, rating } } }, { new: true }).lean();
    if (!resource) return NextResponse.json({ error: "Resource not found" }, { status: 404 });
    return NextResponse.json(resource);
  } catch (error) {
    console.error("Curriculum review POST failed", error);
    return NextResponse.json({ error: "Review could not be saved" }, { status: 500 });
  }
}
