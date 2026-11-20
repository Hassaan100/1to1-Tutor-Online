import { Resend } from "resend";
import { rateLimit } from "@/lib/security";
import { connectDB } from "@/lib/mongodb";
import ContactMessage from "@/models/ContactMessage";

export const runtime = "nodejs";

const resend = new Resend(process.env.RESEND_API_KEY);

const ADMIN_EMAIL = "info@1to1tutoronline.com";
const FROM_EMAIL = "1to1 TutorOnline <info@1to1tutoronline.com>";

const subjectMap: Record<string, string> = {
  english: "English",
  "general-science": "General Science",
  mathematics: "Mathematics",
  physics: "Physics",
  chemistry: "Chemistry",
  Biology: "Biology",
};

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
    const limited = rateLimit(request, "contact", 5, 10 * 60 * 1000);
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

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const countryCode = typeof body.countryCode === "string" ? body.countryCode.trim() : "";
    const rawNumber = typeof body.number === "string" ? body.number.trim() : "";
    const number = countryCode ? `${countryCode} ${rawNumber}` : rawNumber;
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const agreeToTerms = Boolean(body.agreeToTerms);

    // =========================================
    // VALIDATION
    // =========================================
    if (!name) {
      return Response.json(
        { success: false, message: "Name is required.", field: "name" },
        { status: 400 }
      );
    }
    if (name.length < 2) {
      return Response.json(
        {
          success: false,
          message: "Name must be at least 2 characters long.",
          field: "name",
        },
        { status: 400 }
      );
    }

    if (!email) {
      return Response.json(
        { success: false, message: "Email address is required.", field: "email" },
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

    if (!number) {
      return Response.json(
        { success: false, message: "Phone number is required.", field: "number" },
        { status: 400 }
      );
    }

    if (!subject) {
      return Response.json(
        { success: false, message: "Please select a subject.", field: "subject" },
        { status: 400 }
      );
    }

    if (!message) {
      return Response.json(
        { success: false, message: "Message is required.", field: "message" },
        { status: 400 }
      );
    }
    if (message.length < 10) {
      return Response.json(
        {
          success: false,
          message: "Message must be at least 10 characters long.",
          field: "message",
        },
        { status: 400 }
      );
    }

    if (!agreeToTerms) {
      return Response.json(
        {
          success: false,
          message: "Please agree to data storage and terms before submitting.",
          field: "agreeToTerms",
        },
        { status: 400 }
      );
    }

    // =========================================
    // SANITIZATION
    // =========================================
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeNumber = escapeHtml(number);
    const readableSubject = subjectMap[subject] || subject;
    const safeSubject = escapeHtml(readableSubject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");
    const submittedAt = new Date().toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "short",
      timeZone: "UTC",
    });

    // =========================================
    // SAVE TO DATABASE (NON-BLOCKING SAFE)
    // =========================================
    try {
      await connectDB();
      await ContactMessage.create({
        name,
        email: email.toLowerCase(),
        number,
        subject: readableSubject,
        message,
      });
    } catch (dbErr) {
      console.warn("MongoDB Contact save skipped or timed out:", dbErr);
    }

    // =========================================
    // ADMIN EMAIL TEMPLATE
    // =========================================
    const adminEmailHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Contact Message</title>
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
                      New Inquiry
                    </span>
                    <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;line-height:1.3;">
                      New Contact Us Message
                    </h1>
                    <p style="margin:6px 0 0;color:#ccd9ea;font-size:14px;">
                      Received from 1to1 TutorOnline Contact Form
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
                A new message has been submitted on your website. Here are the sender's details:
              </p>

              <!-- Sender Details Table -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;margin-bottom:24px;">
                <tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
                  <td style="padding:12px 16px;font-weight:600;font-size:13px;color:#64748b;width:130px;">Name</td>
                  <td style="padding:12px 16px;font-size:14px;font-weight:600;color:#0f172a;">${safeName}</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:12px 16px;font-weight:600;font-size:13px;color:#64748b;">Email</td>
                  <td style="padding:12px 16px;font-size:14px;color:#0f172a;">
                    <a href="mailto:${safeEmail}" style="color:#07B79A;text-decoration:none;font-weight:500;">${safeEmail}</a>
                  </td>
                </tr>
                <tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
                  <td style="padding:12px 16px;font-weight:600;font-size:13px;color:#64748b;">Phone</td>
                  <td style="padding:12px 16px;font-size:14px;color:#0f172a;">
                    <a href="tel:${safeNumber}" style="color:#012454;text-decoration:none;font-weight:500;">${safeNumber}</a>
                  </td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:12px 16px;font-weight:600;font-size:13px;color:#64748b;">Subject</td>
                  <td style="padding:12px 16px;font-size:14px;font-weight:600;color:#07B79A;">${safeSubject}</td>
                </tr>
                <tr style="background:#f8fafc;">
                  <td style="padding:12px 16px;font-weight:600;font-size:13px;color:#64748b;">Submitted At</td>
                  <td style="padding:12px 16px;font-size:13px;color:#64748b;">${submittedAt} (UTC)</td>
                </tr>
              </table>

              <!-- Message Block -->
              <div style="margin-bottom:28px;">
                <h3 style="margin:0 0 10px;font-size:14px;font-weight:700;color:#012454;letter-spacing:0.3px;text-transform:uppercase;">
                  Message Content
                </h3>
                <div style="background:#f8fafc;border-left:4px solid #07B79A;border-radius:4px;padding:16px 20px;font-size:14px;line-height:1.6;color:#334155;">
                  ${safeMessage}
                </div>
              </div>

              <!-- Quick Action -->
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="border-radius:8px;background:#012454;">
                    <a href="mailto:${safeEmail}?subject=Re:%20${encodeURIComponent(safeSubject)}" target="_blank" style="display:inline-block;padding:12px 24px;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;border-radius:8px;">
                      Reply to ${safeName}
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
                This email was sent automatically from <strong>1to1 TutorOnline</strong> contact system.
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
      subject: `New Contact Message: ${safeSubject} — ${safeName}`,
      html: adminEmailHtml,
    });

    if (adminError) {
      console.error("Resend Admin Email Error:", adminError);
      return Response.json(
        {
          success: false,
          message: "Failed to deliver message via email. Please try again or reach out directly.",
          error: adminError.message,
        },
        { status: 500 }
      );
    }

    // =========================================
    // APPLICANT AUTO-REPLY EMAIL (NON-BLOCKING)
    // =========================================
    try {
      const userConfirmationHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thank You for Contacting 1to1 TutorOnline</title>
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
                Thank You for Getting in Touch
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:32px 36px;">
              <p style="margin:0 0 16px;font-size:15px;color:#1e293b;line-height:1.6;">
                Dear <strong>${safeName}</strong>,
              </p>
              <p style="margin:0 0 16px;font-size:15px;color:#475569;line-height:1.6;">
                Thank you for contacting us regarding <strong>${safeSubject}</strong>. We have successfully received your message and our academic team will review it and reply as soon as possible.
              </p>
              <div style="background:#f8fafc;border-left:4px solid #07B79A;border-radius:4px;padding:14px 18px;margin:20px 0;font-size:13px;color:#475569;line-height:1.6;">
                <strong>Summary of your message:</strong><br/>
                <em>${safeMessage}</em>
              </div>
              <p style="margin:0 0 24px;font-size:14px;color:#475569;line-height:1.6;">
                If your inquiry is urgent, you can also reach us directly at <a href="mailto:info@1to1tutoronline.com" style="color:#07B79A;text-decoration:none;font-weight:500;">info@1to1tutoronline.com</a> or via phone at <a href="tel:+123548645850" style="color:#012454;text-decoration:none;font-weight:500;">+44 7538 023657</a>.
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

      const { error: userError } = await resend.emails.send({
        from: FROM_EMAIL,
        to: [email],
        replyTo: ADMIN_EMAIL,
        subject: `Thank you for contacting 1to1 TutorOnline — ${readableSubject}`,
        html: userConfirmationHtml,
      });

      if (userError) {
        console.error("Resend User Confirmation Email Error:", userError);
      }
    } catch (userEmailErr) {
      console.warn("User auto-reply email skipped or failed:", userEmailErr);
    }

    return Response.json({
      success: true,
      message: "Your message has been sent successfully! We will get back to you soon.",
      data: adminData,
    });
  } catch (error) {
    console.error("Contact API Unhandled Error:", error);
    return Response.json(
      {
        success: false,
        message: "An unexpected error occurred. Please try again later.",
      },
      { status: 500 }
    );
  }
}
