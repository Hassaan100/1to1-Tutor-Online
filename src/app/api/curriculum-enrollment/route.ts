import { Resend } from "resend";
import { connectDB } from "@/lib/mongodb";
import CurriculumEnrollment from "@/models/CurriculumEnrollment";

export const runtime = "nodejs";

const resend = new Resend(process.env.RESEND_API_KEY);

const ADMIN_EMAIL = "info@1to1tutoronline.com";

const FROM_EMAIL =
  "1TO1 Tutor Online <info@1to1tutoronline.com>";

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  try {
    if (!process.env.RESEND_API_KEY) {
      return Response.json(
        {
          success: false,
          message: "Email service is not configured.",
        },
        {
          status: 500,
        },
      );
    }

    const body = await request.json();

    const {
      country,
      subject,
      level,
      category,
      topic,
      breakdown,
      studentName,
      email,
      phone,
      parentOrStudent,
      notes,
    } = body;

    // -----------------------------
    // VALIDATION
    // -----------------------------

    if (
      !country ||
      !subject ||
      !level ||
      !studentName ||
      !email
    ) {
      return Response.json(
        {
          success: false,
          message: "Please complete all required fields (Name, Email, Country, Subject, Grade).",
        },
        {
          status: 400,
        },
      );
    }

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return Response.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        {
          status: 400,
        },
      );
    }

    // -----------------------------
    // MONGODB
    // -----------------------------

    await connectDB();

    const enrollment =
      await CurriculumEnrollment.create({
        country,
        subject,
        level,
        category: category || "General Curriculum",
        topic: topic || "Full Subject Assessment & Trial",
        breakdown: breakdown || notes || "Complimentary 1-to-1 Trial & Assessment",
        studentName,
        email: email.toLowerCase(),
        phone: phone || "",
        parentOrStudent: parentOrStudent || "Student",
        notes: notes || "",
      });

    // -----------------------------
    // ADMIN EMAIL
    // -----------------------------

    const adminEmailHtml = `
      <!DOCTYPE html>

      <html>
        <body
          style="
            margin:0;
            padding:0;
            background:#f5f7fb;
            font-family:Arial,Helvetica,sans-serif;
            color:#1f2937;
          "
        >

          <div
            style="
              width:100%;
              padding:40px 15px;
              box-sizing:border-box;
            "
          >

            <div
              style="
                max-width:700px;
                margin:0 auto;
                background:#ffffff;
                border-radius:16px;
                overflow:hidden;
                border:1px solid #e5e7eb;
              "
            >

              <!-- HEADER -->

              <div
                style="
                  background:#012454;
                  padding:32px;
                "
              >

                <div
                  style="
                    font-size:11px;
                    font-weight:700;
                    letter-spacing:2px;
                    text-transform:uppercase;
                    color:#dbeafe;
                    margin-bottom:8px;
                  "
                >
                  1TO1 TUTOR ONLINE
                </div>

                <h1
                  style="
                    margin:0;
                    color:#ffffff;
                    font-size:26px;
                    line-height:35px;
                  "
                >
                  New Curriculum Enrollment
                </h1>

                <p
                  style="
                    margin:8px 0 0;
                    color:#dbeafe;
                    font-size:14px;
                    line-height:22px;
                  "
                >
                  A new student enrollment request has
                  been submitted through your website.
                </p>

              </div>

              <!-- STUDENT -->

              <div
                style="
                  padding:25px 32px;
                  border-bottom:1px solid #eef0f4;
                "
              >

                <div
                  style="
                    font-size:20px;
                    line-height:28px;
                    font-weight:700;
                    color:#111827;
                  "
                >
                  ${escapeHtml(studentName)}
                </div>

                <div
                  style="
                    margin-top:4px;
                    font-size:13px;
                    color:#6b7280;
                  "
                >
                  Student Enrollment Request
                </div>

              </div>

              <!-- DETAILS -->

              <div
                style="
                  padding:28px 32px;
                "
              >

                <h2
                  style="
                    margin:0 0 20px;
                    font-size:18px;
                    color:#111827;
                  "
                >
                  Enrollment Details
                </h2>

                <div
                  style="
                    padding:14px 16px;
                    background:#f8fafc;
                    border:1px solid #e5e7eb;
                    border-radius:10px;
                    margin-bottom:10px;
                  "
                >
                  <strong>Student Name</strong>
                  <div style="margin-top:5px;">
                    ${escapeHtml(studentName)} (${escapeHtml(parentOrStudent || "Student")})
                  </div>
                </div>

                <div
                  style="
                    padding:14px 16px;
                    background:#f8fafc;
                    border:1px solid #e5e7eb;
                    border-radius:10px;
                    margin-bottom:10px;
                  "
                >
                  <strong>Email & Phone</strong>
                  <div style="margin-top:5px;">
                    ${escapeHtml(email)} ${phone ? `· ${escapeHtml(phone)}` : ""}
                  </div>
                </div>

                <div
                  style="
                    padding:14px 16px;
                    background:#f8fafc;
                    border:1px solid #e5e7eb;
                    border-radius:10px;
                    margin-bottom:10px;
                  "
                >
                  <strong>Country</strong>
                  <div style="margin-top:5px;">
                    ${escapeHtml(country)}
                  </div>
                </div>

                <div
                  style="
                    padding:14px 16px;
                    background:#f8fafc;
                    border:1px solid #e5e7eb;
                    border-radius:10px;
                    margin-bottom:10px;
                  "
                >
                  <strong>Subject & Level</strong>
                  <div style="margin-top:5px;">
                    ${escapeHtml(subject)} — ${escapeHtml(level)}
                  </div>
                </div>

                ${category ? `
                <div
                  style="
                    padding:14px 16px;
                    background:#f8fafc;
                    border:1px solid #e5e7eb;
                    border-radius:10px;
                    margin-bottom:10px;
                  "
                >
                  <strong>Category / Domain</strong>
                  <div style="margin-top:5px;">
                    ${escapeHtml(category)}
                  </div>
                </div>` : ""}

                ${topic ? `
                <div
                  style="
                    padding:14px 16px;
                    background:#f8fafc;
                    border:1px solid #e5e7eb;
                    border-radius:10px;
                    margin-bottom:10px;
                  "
                >
                  <strong>Topic / topic</strong>
                  <div style="margin-top:5px;">
                    ${escapeHtml(topic)}
                  </div>
                </div>` : ""}

                ${notes ? `
                <div
                  style="
                    padding:14px 16px;
                    background:#f8fafc;
                    border:1px solid #e5e7eb;
                    border-radius:10px;
                    margin-bottom:10px;
                  "
                >
                  <strong>Learning Goals & Notes</strong>
                  <div style="margin-top:5px;">
                    ${escapeHtml(notes)}
                  </div>
                </div>` : ""}

              </div>

              <!-- FOOTER -->

              <div
                style="
                  padding:18px 32px;
                  background:#f8fafc;
                  border-top:1px solid #eef2f7;
                  text-align:center;
                "
              >
                <p
                  style="
                    margin:0;
                    font-size:11px;
                    color:#9ca3af;
                  "
                >
                  This enrollment was submitted through
                  the 1TO1 Tutor Online website.
                </p>
              </div>

            </div>

          </div>

        </body>
      </html>
    `;

    // -----------------------------
    // SEND ADMIN EMAIL
    // -----------------------------

    const adminResult =
      await resend.emails.send({
        from: FROM_EMAIL,
        to: ADMIN_EMAIL,
        subject:
          `New Curriculum Enrollment — ${studentName}`,
        html: adminEmailHtml,
      });

    if (adminResult.error) {
      console.error(
        "RESEND ADMIN ERROR:",
        adminResult.error,
      );

      return Response.json(
        {
          success: false,
          message:
            "Enrollment was saved, but email could not be sent.",
        },
        {
          status: 500,
        },
      );
    }

    // -----------------------------
    // SUCCESS
    // -----------------------------

    return Response.json(
      {
        success: true,
        message:
          "Enrollment submitted successfully.",
        enrollmentId: enrollment._id,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error(
      "CURRICULUM ENROLLMENT ERROR:",
      error,
    );

    return Response.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      },
      {
        status: 500,
      },
    );
  }
}