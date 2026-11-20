import { Resend } from "resend";
import { rateLimit } from "@/lib/security";
import {
  SUPPORTED_QUERY_COUNTRIES,
  SupportedCountryCode,
  SupportedSubject,
  QUERY_SUBJECTS,
  getSubjectGradeOptions,
} from "@/config/queryCountryConfig";

export const runtime = "nodejs";

const resend = new Resend(process.env.RESEND_API_KEY);

const ADMIN_EMAIL = "info@1to1tutoronline.com";
const FROM_EMAIL = "1to1 TutorOnline <info@1to1tutoronline.com>";

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    // 5 requests per IP every 10 minutes
    const limited = rateLimit(request, "submit-query", 5, 10 * 60 * 1000);
    if (limited) return limited;

    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured.");
      return Response.json(
        {
          success: false,
          message: "Email service is temporarily unavailable. Please try again later.",
        },
        { status: 500 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body) {
      return Response.json(
        { success: false, message: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const studentName =
      typeof body.studentName === "string" ? body.studentName.trim() : "";
    const countryCode =
      typeof body.country === "string"
        ? (body.country.trim().toUpperCase() as SupportedCountryCode)
        : ("" as SupportedCountryCode);
    const subject =
      typeof body.subject === "string"
        ? (body.subject.trim() as SupportedSubject)
        : ("" as SupportedSubject);
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const yearGrade =
      typeof body.yearGrade === "string" ? body.yearGrade.trim() : "";
    const teacherName =
      typeof body.teacherName === "string" ? body.teacherName.trim() : "";
    const sessionDate =
      typeof body.sessionDate === "string" ? body.sessionDate.trim() : "";
    const sessionTime =
      typeof body.sessionTime === "string" ? body.sessionTime.trim() : "";
    const concern =
      typeof body.concern === "string" ? body.concern.trim() : "";

    // =========================================
    // VALIDATION
    // =========================================
    if (!studentName) {
      return Response.json(
        { success: false, message: "Student Name is required.", field: "studentName" },
        { status: 400 }
      );
    }

    if (!countryCode || !SUPPORTED_QUERY_COUNTRIES[countryCode]) {
      return Response.json(
        {
          success: false,
          message: "Please select a valid supported country.",
          field: "country",
        },
        { status: 400 }
      );
    }

    const countryConfig = SUPPORTED_QUERY_COUNTRIES[countryCode];

    if (!subject || !QUERY_SUBJECTS.includes(subject)) {
      return Response.json(
        {
          success: false,
          message: "Please select a valid subject.",
          field: "subject",
        },
        { status: 400 }
      );
    }

    if (!email) {
      return Response.json(
        { success: false, message: "Email is required.", field: "email" },
        { status: 400 }
      );
    }
    if (!validateEmail(email)) {
      return Response.json(
        {
          success: false,
          message: "Please enter a valid email address.",
          field: "email",
        },
        { status: 400 }
      );
    }

    const validGradeOptions = getSubjectGradeOptions(countryCode, subject);

    if (!yearGrade) {
      return Response.json(
        {
          success: false,
          message: `Please select your ${countryConfig.label}.`,
          field: "yearGrade",
        },
        { status: 400 }
      );
    }
    if (!validGradeOptions.includes(yearGrade)) {
      return Response.json(
        {
          success: false,
          message: `Invalid ${countryConfig.label} selected for ${subject} in ${countryConfig.name}.`,
          field: "yearGrade",
        },
        { status: 400 }
      );
    }

    if (!teacherName) {
      return Response.json(
        {
          success: false,
          message: "Teacher Name is required.",
          field: "teacherName",
        },
        { status: 400 }
      );
    }

    if (!sessionDate) {
      return Response.json(
        {
          success: false,
          message: "Session Date is required.",
          field: "sessionDate",
        },
        { status: 400 }
      );
    }

    if (!sessionTime) {
      return Response.json(
        {
          success: false,
          message: "Session Time is required.",
          field: "sessionTime",
        },
        { status: 400 }
      );
    }

    if (!concern) {
      return Response.json(
        {
          success: false,
          message: "Your Concern is required.",
          field: "concern",
        },
        { status: 400 }
      );
    }

    // =========================================
    // SANITIZATION
    // =========================================
    const safeStudentName = escapeHtml(studentName);
    const safeCountryName = escapeHtml(countryConfig.name);
    const safeSubject = escapeHtml(subject);
    const countryLabel = countryConfig.label; // e.g. "Grade", "Year", "Class / Year"
    const safeYearGrade = escapeHtml(yearGrade);
    const safeEmail = escapeHtml(email);
    const safeTeacherName = escapeHtml(teacherName);
    const safeSessionDate = escapeHtml(sessionDate);
    const safeSessionTime = escapeHtml(sessionTime);
    const safeConcern = escapeHtml(concern).replace(/\n/g, "<br/>");
    const submittedAt = new Date().toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "short",
      timeZone: "UTC",
    });

    // =========================================
    // ADMIN EMAIL TEMPLATE
    // =========================================
    const adminEmailHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Student Session Query</title>
</head>
<body style="margin:0;padding:0;background:#f4f7fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#172033;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f7fb;padding:36px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:620px;background:#ffffff;border:1px solid #e4e9f0;border-radius:16px;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,0.04);">
          <!-- Header -->
          <tr>
            <td style="background:#012454;padding:32px 36px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td>
                    <span style="display:inline-block;background:#07B79A;color:#ffffff;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:4px 10px;border-radius:20px;margin-bottom:12px;">
                      Session Query
                    </span>
                    <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;line-height:1.3;">
                      New Student Session Query
                    </h1>
                    <p style="margin:6px 0 0;color:#ccd9ea;font-size:14px;">
                      Submitted via 1to1 TutorOnline Contact Us Query Dialog
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Content Body -->
          <tr>
            <td style="padding:32px 36px;">
              <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#334155;">
                A new session query has been submitted. Here are all the details provided:
              </p>

              <!-- Details Table -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;margin-bottom:24px;">
                <tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
                  <td style="padding:12px 16px;font-weight:600;font-size:13px;color:#64748b;width:150px;">Student Name</td>
                  <td style="padding:12px 16px;font-size:14px;font-weight:600;color:#0f172a;">${safeStudentName}</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:12px 16px;font-weight:600;font-size:13px;color:#64748b;">Country</td>
                  <td style="padding:12px 16px;font-size:14px;font-weight:600;color:#0f172a;">${safeCountryName} (${countryConfig.code})</td>
                </tr>
                <tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
                  <td style="padding:12px 16px;font-weight:600;font-size:13px;color:#64748b;">Subject</td>
                  <td style="padding:12px 16px;font-size:14px;font-weight:600;color:#07B79A;">${safeSubject}</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:12px 16px;font-weight:600;font-size:13px;color:#64748b;">Your Email</td>
                  <td style="padding:12px 16px;font-size:14px;color:#0f172a;">
                    <a href="mailto:${safeEmail}" style="color:#07B79A;text-decoration:none;font-weight:500;">${safeEmail}</a>
                  </td>
                </tr>
                <tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
                  <td style="padding:12px 16px;font-weight:600;font-size:13px;color:#64748b;">${escapeHtml(countryLabel)}</td>
                  <td style="padding:12px 16px;font-size:14px;font-weight:600;color:#012454;">${safeYearGrade}</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:12px 16px;font-weight:600;font-size:13px;color:#64748b;">Teacher Name</td>
                  <td style="padding:12px 16px;font-size:14px;color:#0f172a;">${safeTeacherName}</td>
                </tr>
                <tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
                  <td style="padding:12px 16px;font-weight:600;font-size:13px;color:#64748b;">Session Date</td>
                  <td style="padding:12px 16px;font-size:14px;color:#0f172a;">${safeSessionDate}</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:12px 16px;font-weight:600;font-size:13px;color:#64748b;">Session Time</td>
                  <td style="padding:12px 16px;font-size:14px;color:#0f172a;">${safeSessionTime}</td>
                </tr>
                <tr style="background:#f8fafc;">
                  <td style="padding:12px 16px;font-weight:600;font-size:13px;color:#64748b;">Submitted At</td>
                  <td style="padding:12px 16px;font-size:13px;color:#64748b;">${submittedAt} (UTC)</td>
                </tr>
              </table>

              <!-- Concern Block -->
              <div style="margin-bottom:28px;">
                <h3 style="margin:0 0 10px;font-size:14px;font-weight:700;color:#012454;letter-spacing:0.3px;text-transform:uppercase;">
                  Concern / Message
                </h3>
                <div style="background:#f8fafc;border-left:4px solid #07B79A;border-radius:4px;padding:16px 20px;font-size:14px;line-height:1.6;color:#334155;">
                  ${safeConcern}
                </div>
              </div>

              <!-- Reply Action -->
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="border-radius:8px;background:#012454;">
                    <a href="mailto:${safeEmail}?subject=Re:%20Query%20regarding%20${encodeURIComponent(safeSubject)}%20session%20with%20${encodeURIComponent(safeTeacherName)}" target="_blank" style="display:inline-block;padding:12px 24px;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;border-radius:8px;">
                      Reply to ${safeStudentName}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f8fafc;padding:20px 36px;border-top:1px solid #e2e8f0;text-align:center;">
              <p style="margin:0;font-size:12px;color:#94a3b8;">
                This email was sent automatically from <strong>1to1 TutorOnline</strong> inquiry system.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

    // =========================================
    // SEND ADMIN EMAIL VIA RESEND
    // =========================================
    const { data: adminData, error: adminError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [ADMIN_EMAIL],
      replyTo: email,
      subject: `New Query Submission: ${safeStudentName} — ${safeCountryName} | ${safeSubject} (${escapeHtml(countryLabel)}: ${safeYearGrade})`,
      html: adminEmailHtml,
    });

    if (adminError) {
      console.error("Resend Admin Query Email Error:", adminError);
      return Response.json(
        {
          success: false,
          message: "Failed to deliver query email. Please try again later.",
          error: adminError.message,
        },
        { status: 500 }
      );
    }

    // =========================================
    // USER CONFIRMATION EMAIL (NON-BLOCKING)
    // =========================================
    try {
      const userConfirmationHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Query Received - 1to1 TutorOnline</title>
</head>
<body style="margin:0;padding:0;background:#f4f7fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#172033;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f7fb;padding:36px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border:1px solid #e4e9f0;border-radius:16px;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,0.04);">
          <tr>
            <td style="background:#012454;padding:32px 36px;">
              <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;">
                1to1 TutorOnline
              </h1>
              <p style="margin:6px 0 0;color:#07B79A;font-size:14px;font-weight:600;">
                Query Received Successfully
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:32px 36px;">
              <p style="margin:0 0 16px;font-size:15px;color:#1e293b;line-height:1.6;">
                Dear <strong>${safeStudentName}</strong>,
              </p>
              <p style="margin:0 0 16px;font-size:15px;color:#475569;line-height:1.6;">
                Thank you for submitting your query regarding your <strong>${safeSubject}</strong> session with <strong>${safeTeacherName}</strong>. We have received your submission and our academic coordination team will review it and get back to you shortly.
              </p>

              <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px 20px;margin:22px 0;">
                <h4 style="margin:0 0 12px;font-size:13px;text-transform:uppercase;color:#012454;letter-spacing:0.5px;">Summary of Your Query</h4>
                <p style="margin:4px 0;font-size:14px;color:#334155;"><strong>Country:</strong> ${safeCountryName}</p>
                <p style="margin:4px 0;font-size:14px;color:#334155;"><strong>Subject:</strong> ${safeSubject}</p>
                <p style="margin:4px 0;font-size:14px;color:#334155;"><strong>${escapeHtml(countryLabel)}:</strong> ${safeYearGrade}</p>
                <p style="margin:4px 0;font-size:14px;color:#334155;"><strong>Teacher Name:</strong> ${safeTeacherName}</p>
                <p style="margin:4px 0;font-size:14px;color:#334155;"><strong>Session Date:</strong> ${safeSessionDate}</p>
                <p style="margin:4px 0;font-size:14px;color:#334155;"><strong>Session Time:</strong> ${safeSessionTime}</p>
                <div style="margin-top:10px;padding-top:10px;border-top:1px dashed #cbd5e1;font-size:13px;color:#475569;">
                  <strong>Concern:</strong><br/>
                  <em>${safeConcern}</em>
                </div>
              </div>

              <p style="margin:0 0 24px;font-size:14px;color:#475569;line-height:1.6;">
                If you have additional information to provide or require urgent assistance, please contact us at <a href="mailto:info@1to1tutoronline.com" style="color:#07B79A;text-decoration:none;font-weight:500;">info@1to1tutoronline.com</a>.
              </p>
              <p style="margin:0;font-size:14px;color:#1e293b;font-weight:600;">
                Warm regards,<br/>
                <span style="font-weight:400;color:#64748b;">The 1to1 TutorOnline Academic Team</span>
              </p>
            </td>
          </tr>
          <tr>
            <td style="background:#f8fafc;padding:18px 36px;border-top:1px solid #e2e8f0;text-align:center;">
              <p style="margin:0;font-size:12px;color:#94a3b8;">
                &copy; ${new Date().getFullYear()} 1to1 TutorOnline. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

      await resend.emails.send({
        from: FROM_EMAIL,
        to: [email],
        subject: `We have received your query for ${safeSubject} — 1to1 TutorOnline`,
        html: userConfirmationHtml,
      });
    } catch (userEmailErr) {
      console.warn("User query confirmation email skipped or failed:", userEmailErr);
    }

    return Response.json({
      success: true,
      message: "Your query has been submitted successfully! We will get back to you soon.",
      data: adminData,
    });
  } catch (error) {
    console.error("Submit Query API Unhandled Error:", error);
    return Response.json(
      {
        success: false,
        message: "An unexpected error occurred. Please try again later.",
      },
      { status: 500 }
    );
  }
}
