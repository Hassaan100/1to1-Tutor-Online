import { connectDB } from "@/lib/mongodb";
import TutorApplication from "@/models/TutorApplication";

export const runtime = "nodejs";

/* =========================================================
   GET /api/become-a-tutor/check-email?email=...
   
   Checks whether an email already exists in the
   TutorApplication collection. Returns { exists: true/false }.
========================================================= */

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email")?.trim().toLowerCase();

    if (!email) {
      return Response.json(
        { exists: false, message: "No email provided." },
        { status: 400 }
      );
    }

    // Basic format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return Response.json(
        { exists: false, message: "Invalid email format." },
        { status: 400 }
      );
    }

    await connectDB();

    const existing = await TutorApplication.findOne({
      email: email,
    });

    return Response.json({
      exists: !!existing,
    });
  } catch (error) {
    console.error("check-email error:", error);
    return Response.json(
      { exists: false, message: "Server error." },
      { status: 500 }
    );
  }
}
