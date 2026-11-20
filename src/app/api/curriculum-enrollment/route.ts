import { Resend } from "resend";
import { rateLimit } from "@/lib/security";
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
    // 5 requests per IP every 10 minutes
    const limited = rateLimit(request, "enrollment", 5, 10 * 60 * 1000);
    if (limited) return limited;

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
      pricingPlan,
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
        pricingPlan: pricingPlan || "Not specified / General Free Trial",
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
                  New Free Trial Booking
                </h1>

                <p
                  style="
                    margin:8px 0 0;
                    color:#dbeafe;
                    font-size:14px;
                    line-height:22px;
                  "
                >
                  A new free trial booking request has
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
                  Free Trial Booking Request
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
                  Free Trial Details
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

                <div
                  style="
                    padding:14px 16px;
                    background:#f8fafc;
                    border:1px solid #e5e7eb;
                    border-radius:10px;
                    margin-bottom:10px;
                  "
                >
                  <strong>Selected Pricing Plan / Package</strong>
                  <div style="margin-top:5px;color:#07B79A;font-weight:700;">
                    ${escapeHtml(pricingPlan || "Not specified / General Free Trial")}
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
                  This free trial request was submitted through
                  the 1TO1 Tutor Online website.
                </p>
              </div>

            </div>

          </div>

        </body>
      </html>
    `;

    // -----------------------------
    // DISPATCH NOTIFICATIONS (PARALLEL)
    // -----------------------------
    try {
      const emailTasks: Promise<any>[] = [
        resend.emails.send({
          from: FROM_EMAIL,
          to: ADMIN_EMAIL,
          subject: `New Free Trial Booking — ${studentName}`,
          html: adminEmailHtml,
        }),
      ];

      if (email && email.includes("@")) {
        const studentEmailHtml = `
      <!DOCTYPE html>
      <html>
        <body style="margin:0;padding:0;background:#f5f7fb;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
          <div style="width:100%;padding:36px 16px;box-sizing:border-box;">
            <div style="max-width:650px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5e7eb;box-shadow:0 8px 30px rgba(0,0,0,0.04);">
              <div style="background:#012454;padding:32px;">
                <div style="font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#07B79A;margin-bottom:8px;">
                  1TO1 TUTOR ONLINE
                </div>
                <h1 style="margin:0;color:#ffffff;font-size:24px;line-height:32px;">
                  Free Assessment & Trial Lesson Booked
                </h1>
                <p style="margin:8px 0 0;color:#dbeafe;font-size:14px;line-height:22px;">
                  Thank you for booking with us. We have received your request.
                </p>
              </div>

              <div style="padding:28px 32px;">
                <p style="margin:0 0 16px;font-size:16px;color:#111827;line-height:24px;">
                  Dear <strong>${escapeHtml(studentName)}</strong>,
                </p>
                <p style="margin:0 0 20px;font-size:14.5px;color:#4b5563;line-height:24px;">
                  Thank you for booking a complimentary one-to-one learning assessment and trial session with <strong>1TO1 Tutor Online</strong>. Our academic team is reviewing your requirements and our coordinator will reach out to you within 24 hours to schedule your session.
                </p>

                <h3 style="margin:24px 0 14px;font-size:16px;color:#012454;">
                  Your Booking Summary:
                </h3>

                <table width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;border-collapse:collapse;">
                  <tr style="border-bottom:1px solid #f1f5f9;">
                    <td style="padding:10px 0;color:#6b7280;width:40%;">Target Subject:</td>
                    <td style="padding:10px 0;font-weight:600;color:#111827;">${escapeHtml(subject)}</td>
                  </tr>
                  <tr style="border-bottom:1px solid #f1f5f9;">
                    <td style="padding:10px 0;color:#6b7280;">Grade / Level:</td>
                    <td style="padding:10px 0;font-weight:600;color:#111827;">${escapeHtml(level)}</td>
                  </tr>
                  <tr style="border-bottom:1px solid #f1f5f9;">
                    <td style="padding:10px 0;color:#6b7280;">Country:</td>
                    <td style="padding:10px 0;font-weight:600;color:#111827;">${escapeHtml(country)}</td>
                  </tr>
                  <tr style="border-bottom:1px solid #f1f5f9;">
                    <td style="padding:10px 0;color:#6b7280;">Selected Pricing Plan:</td>
                    <td style="padding:10px 0;font-weight:700;color:#07B79A;">${escapeHtml(pricingPlan || "Not specified / Free Trial")}</td>
                  </tr>
                  ${phone ? `
                  <tr style="border-bottom:1px solid #f1f5f9;">
                    <td style="padding:10px 0;color:#6b7280;">Contact Number:</td>
                    <td style="padding:10px 0;color:#111827;">${escapeHtml(phone)}</td>
                  </tr>` : ""}
                </table>

                <div style="margin-top:24px;padding:16px;background:#f0faf8;border-left:4px solid #07B79A;border-radius:4px;font-size:13.5px;color:#065f46;line-height:22px;">
                  <strong>What happens next?</strong><br />
                  One of our academic advisors will reach out via WhatsApp / Email to discuss your child's schedule and connect you with the most suitable expert tutor.
                </div>

                <p style="margin:24px 0 0;font-size:14px;color:#4b5563;line-height:22px;">
                  If you have any questions in the meantime, feel free to reply to this email or contact us at <a href="mailto:info@1to1tutoronline.com" style="color:#07B79A;text-decoration:none;font-weight:600;">info@1to1tutoronline.com</a>.
                </p>

                <p style="margin:20px 0 0;font-size:14px;color:#111827;font-weight:600;">
                  Warm regards,<br />
                  <span style="font-weight:400;color:#6b7280;">The 1TO1 Tutor Online Academic Team</span>
                </p>
              </div>

              <div style="padding:16px 32px;background:#f8fafc;border-top:1px solid #eef2f7;text-align:center;">
                <p style="margin:0;font-size:11.5px;color:#9ca3af;">
                  &copy; ${new Date().getFullYear()} 1TO1 Tutor Online. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </body>
      </html>
      `;

        emailTasks.push(
          resend.emails.send({
            from: FROM_EMAIL,
            to: email.trim().toLowerCase(),
            subject: `Your Free Assessment & Trial Booking Confirmation — 1TO1 Tutor Online`,
            html: studentEmailHtml,
          })
        );
      }

      await Promise.allSettled(emailTasks);
    } catch (mailError) {
      console.warn("Curriculum enrollment email dispatch issue:", mailError);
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
          "Something went wrong. Please try again.",
      },
      {
        status: 500,
      },
    );
  }
}