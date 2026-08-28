import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const ADMIN_EMAIL = "info@1to1tutoronline.com";
const FROM_EMAIL =
  "1to1 Online Tutor <info@1to1tutoronline.com>";

interface TutorApplicationBody {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  phoneCountryCode?: string;
  country: string;
  city: string;
  subjects: string;
  qualification: string;
  experienceYears: string;
  experienceDetails: string;
  introduction: string;
  availability: string;
  preferredTime: string;
}

// =========================================================
// ESCAPE HTML
// =========================================================

function escapeHtml(value: string) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// =========================================================
// FORMAT MULTILINE TEXT
// =========================================================

function formatMultiline(value: string) {
  return escapeHtml(value).replace(/\n/g, "<br />");
}

// =========================================================
// POST
// =========================================================

export async function POST(request: Request) {
  try {
    const body =
      (await request.json()) as TutorApplicationBody;

    const {
      firstName,
      lastName,
      email,
      phone,
      phoneCountryCode,
      country,
      city,
      subjects,
      qualification,
      experienceYears,
      experienceDetails,
      introduction,
      availability,
      preferredTime,
    } = body;

    // =======================================================
    // VALIDATION
    // =======================================================

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !country ||
      !city ||
      !subjects ||
      !qualification ||
      !experienceYears ||
      !experienceDetails ||
      !introduction ||
      !availability ||
      !preferredTime
    ) {
      return Response.json(
        {
          success: false,
          message:
            "Required information is missing.",
        },
        { status: 400 },
      );
    }

    // =======================================================
    // EMAIL VALIDATION
    // =======================================================

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return Response.json(
        {
          success: false,
          message:
            "Please provide a valid email address.",
        },
        { status: 400 },
      );
    }

    // =======================================================
    // PHONE COUNTRY CODE
    //
    // New form sends:
    // phoneCountryCode: "+971"
    //
    // If for any reason it is missing, we simply use
    // the phone number without a code.
    // =======================================================

    const finalPhone = phoneCountryCode
      ? `${phoneCountryCode} ${phone}`
      : phone;

    // =======================================================
    // SAFE VALUES
    // =======================================================

    const safe = {
      firstName: escapeHtml(firstName),
      lastName: escapeHtml(lastName),
      email: escapeHtml(email),

      phone: escapeHtml(finalPhone),

      phoneCountryCode: escapeHtml(
        phoneCountryCode || "",
      ),

      country: escapeHtml(country),
      city: escapeHtml(city),

      subjects: escapeHtml(subjects),
      qualification:
        escapeHtml(qualification),

      experienceYears:
        escapeHtml(experienceYears),

      experienceDetails:
        formatMultiline(
          experienceDetails,
        ),

      introduction:
        formatMultiline(introduction),

      availability:
        escapeHtml(availability),

      preferredTime:
        escapeHtml(preferredTime),
    };

    // =======================================================
    // ADMIN EMAIL
    // =======================================================

    const adminEmailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  />

  <title>New Tutor Application</title>
</head>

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
        max-width:680px;
        margin:0 auto;
        background:#ffffff;
        border-radius:16px;
        overflow:hidden;
        border:1px solid #e5e7eb;
        box-shadow:0 10px 30px rgba(15,23,42,0.06);
      "
    >

      <!-- =================================================
           HEADER
      ================================================== -->

      <div
        style="
          background:#155DFC;
          padding:30px 32px;
        "
      >

        <div
          style="
            font-size:12px;
            line-height:18px;
            font-weight:700;
            letter-spacing:2px;
            text-transform:uppercase;
            color:#dbeafe;
            margin-bottom:8px;
          "
        >
          1TO1 Online Tutor
        </div>

        <h1
          style="
            margin:0;
            color:#ffffff;
            font-size:25px;
            line-height:34px;
            font-weight:700;
          "
        >
          New Tutor Application
        </h1>

        <p
          style="
            margin:8px 0 0;
            color:#dbeafe;
            font-size:14px;
            line-height:22px;
          "
        >
          A new tutor application has been
          submitted through your website.
        </p>

      </div>

      <!-- =================================================
           APPLICANT SUMMARY
      ================================================== -->

      <div
        style="
          padding:25px 32px;
          border-bottom:1px solid #eef0f4;
        "
      >

        <table
          width="100%"
          cellpadding="0"
          cellspacing="0"
          style="border-collapse:collapse;"
        >

          <tr>

            <td
              width="58"
              valign="top"
            >

              <div
                style="
                  width:48px;
                  height:48px;
                  line-height:48px;
                  text-align:center;
                  border-radius:12px;
                  background:#eff6ff;
                  color:#155DFC;
                  font-size:18px;
                  font-weight:700;
                "
              >
                ${escapeHtml(
                  firstName.charAt(0).toUpperCase(),
                )}
              </div>

            </td>

            <td valign="middle">

              <div
                style="
                  font-size:18px;
                  line-height:26px;
                  font-weight:700;
                  color:#111827;
                "
              >
                ${safe.firstName}
                ${safe.lastName}
              </div>

              <div
                style="
                  margin-top:3px;
                  font-size:13px;
                  line-height:20px;
                  color:#6b7280;
                "
              >
                Tutor applicant
              </div>

            </td>

          </tr>

        </table>

      </div>

      <!-- =================================================
           PERSONAL INFORMATION
      ================================================== -->

      <div style="padding:28px 32px 10px;">

        <div
          style="
            margin-bottom:18px;
            font-size:17px;
            line-height:24px;
            font-weight:700;
            color:#111827;
          "
        >
          Personal Information
        </div>

        <!-- EMAIL -->

        <div
          style="
            padding:14px 16px;
            margin-bottom:10px;
            background:#f8fafc;
            border:1px solid #eef2f7;
            border-radius:10px;
          "
        >

          <div
            style="
              font-size:11px;
              line-height:16px;
              color:#6b7280;
              text-transform:uppercase;
              letter-spacing:.6px;
              margin-bottom:4px;
            "
          >
            Email Address
          </div>

          <div
            style="
              font-size:14px;
              line-height:21px;
              color:#111827;
              font-weight:600;
            "
          >
            ${safe.email}
          </div>

        </div>

        <!-- PHONE -->

        <div
          style="
            padding:14px 16px;
            margin-bottom:10px;
            background:#f8fafc;
            border:1px solid #eef2f7;
            border-radius:10px;
          "
        >

          <div
            style="
              font-size:11px;
              line-height:16px;
              color:#6b7280;
              text-transform:uppercase;
              letter-spacing:.6px;
              margin-bottom:4px;
            "
          >
            Phone / WhatsApp
          </div>

          <div
            style="
              font-size:15px;
              line-height:22px;
              color:#111827;
              font-weight:700;
            "
          >
            ${safe.phone}
          </div>

        </div>

        <!-- COUNTRY + CITY -->

        <table
          width="100%"
          cellpadding="0"
          cellspacing="0"
          style="
            border-collapse:collapse;
            margin-bottom:10px;
          "
        >

          <tr>

            <td
              width="50%"
              valign="top"
              style="padding-right:5px;"
            >

              <div
                style="
                  padding:14px 16px;
                  background:#f8fafc;
                  border:1px solid #eef2f7;
                  border-radius:10px;
                "
              >

                <div
                  style="
                    font-size:11px;
                    line-height:16px;
                    color:#6b7280;
                    text-transform:uppercase;
                    letter-spacing:.6px;
                    margin-bottom:4px;
                  "
                >
                  Country
                </div>

                <div
                  style="
                    font-size:14px;
                    line-height:21px;
                    color:#111827;
                    font-weight:600;
                  "
                >
                  ${safe.country}
                </div>

              </div>

            </td>

            <td
              width="50%"
              valign="top"
              style="padding-left:5px;"
            >

              <div
                style="
                  padding:14px 16px;
                  background:#f8fafc;
                  border:1px solid #eef2f7;
                  border-radius:10px;
                "
              >

                <div
                  style="
                    font-size:11px;
                    line-height:16px;
                    color:#6b7280;
                    text-transform:uppercase;
                    letter-spacing:.6px;
                    margin-bottom:4px;
                  "
                >
                  City
                </div>

                <div
                  style="
                    font-size:14px;
                    line-height:21px;
                    color:#111827;
                    font-weight:600;
                  "
                >
                  ${safe.city}
                </div>

              </div>

            </td>

          </tr>

        </table>

      </div>

      <!-- =================================================
           TEACHING PROFILE
      ================================================== -->

      <div style="padding:20px 32px 10px;">

        <div
          style="
            margin-bottom:18px;
            font-size:17px;
            line-height:24px;
            font-weight:700;
            color:#111827;
          "
        >
          Teaching Profile
        </div>

        <!-- SUBJECTS -->

        <div
          style="
            padding:14px 16px;
            margin-bottom:10px;
            background:#ffffff;
            border:1px solid #e5e7eb;
            border-radius:10px;
          "
        >

          <div
            style="
              font-size:11px;
              line-height:16px;
              color:#6b7280;
              text-transform:uppercase;
              letter-spacing:.6px;
              margin-bottom:4px;
            "
          >
            Subjects
          </div>

          <div
            style="
              font-size:14px;
              line-height:22px;
              color:#111827;
              font-weight:600;
            "
          >
            ${safe.subjects}
          </div>

        </div>

        <!-- QUALIFICATION -->

        <div
          style="
            padding:14px 16px;
            margin-bottom:10px;
            background:#ffffff;
            border:1px solid #e5e7eb;
            border-radius:10px;
          "
        >

          <div
            style="
              font-size:11px;
              line-height:16px;
              color:#6b7280;
              text-transform:uppercase;
              letter-spacing:.6px;
              margin-bottom:4px;
            "
          >
            Academic / Professional Qualification
          </div>

          <div
            style="
              font-size:14px;
              line-height:22px;
              color:#111827;
              font-weight:600;
            "
          >
            ${safe.qualification}
          </div>

        </div>

        <!-- EXPERIENCE -->

        <div
          style="
            padding:14px 16px;
            background:#ffffff;
            border:1px solid #e5e7eb;
            border-radius:10px;
          "
        >

          <div
            style="
              font-size:11px;
              line-height:16px;
              color:#6b7280;
              text-transform:uppercase;
              letter-spacing:.6px;
              margin-bottom:4px;
            "
          >
            Teaching Experience
          </div>

          <div
            style="
              font-size:14px;
              line-height:22px;
              color:#111827;
              font-weight:600;
            "
          >
            ${safe.experienceYears}
          </div>

        </div>

      </div>

      <!-- =================================================
           EXPERIENCE & INTRODUCTION
      ================================================== -->

      <div style="padding:20px 32px 10px;">

        <div
          style="
            margin-bottom:18px;
            font-size:17px;
            line-height:24px;
            font-weight:700;
            color:#111827;
          "
        >
          Experience &amp; Introduction
        </div>

        <!-- EXPERIENCE DETAILS -->

        <div
          style="
            padding:16px;
            margin-bottom:12px;
            background:#f8fafc;
            border:1px solid #eef2f7;
            border-radius:10px;
          "
        >

          <div
            style="
              margin-bottom:7px;
              font-size:12px;
              line-height:18px;
              font-weight:700;
              color:#374151;
            "
          >
            Experience Details
          </div>

          <div
            style="
              font-size:14px;
              line-height:23px;
              color:#4b5563;
            "
          >
            ${safe.experienceDetails}
          </div>

        </div>

        <!-- INTRODUCTION -->

        <div
          style="
            padding:16px;
            background:#f8fafc;
            border:1px solid #eef2f7;
            border-radius:10px;
          "
        >

          <div
            style="
              margin-bottom:7px;
              font-size:12px;
              line-height:18px;
              font-weight:700;
              color:#374151;
            "
          >
            Introduction
          </div>

          <div
            style="
              font-size:14px;
              line-height:23px;
              color:#4b5563;
            "
          >
            ${safe.introduction}
          </div>

        </div>

      </div>

      <!-- =================================================
           AVAILABILITY
      ================================================== -->

      <div style="padding:20px 32px 30px;">

        <div
          style="
            margin-bottom:18px;
            font-size:17px;
            line-height:24px;
            font-weight:700;
            color:#111827;
          "
        >
          Availability
        </div>

        <table
          width="100%"
          cellpadding="0"
          cellspacing="0"
          style="border-collapse:collapse;"
        >

          <tr>

            <td
              width="50%"
              valign="top"
              style="padding-right:5px;"
            >

              <div
                style="
                  padding:16px;
                  background:#eff6ff;
                  border:1px solid #dbeafe;
                  border-radius:10px;
                "
              >

                <div
                  style="
                    font-size:11px;
                    line-height:16px;
                    color:#2563eb;
                    text-transform:uppercase;
                    letter-spacing:.6px;
                    margin-bottom:5px;
                  "
                >
                  General Availability
                </div>

                <div
                  style="
                    font-size:14px;
                    line-height:22px;
                    color:#111827;
                    font-weight:700;
                  "
                >
                  ${safe.availability}
                </div>

              </div>

            </td>

            <td
              width="50%"
              valign="top"
              style="padding-left:5px;"
            >

              <div
                style="
                  padding:16px;
                  background:#eff6ff;
                  border:1px solid #dbeafe;
                  border-radius:10px;
                "
              >

                <div
                  style="
                    font-size:11px;
                    line-height:16px;
                    color:#2563eb;
                    text-transform:uppercase;
                    letter-spacing:.6px;
                    margin-bottom:5px;
                  "
                >
                  Preferred Teaching Time
                </div>

                <div
                  style="
                    font-size:14px;
                    line-height:22px;
                    color:#111827;
                    font-weight:700;
                  "
                >
                  ${safe.preferredTime}
                </div>

              </div>

            </td>

          </tr>

        </table>

      </div>

      <!-- =================================================
           FOOTER
      ================================================== -->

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
            line-height:18px;
            color:#9ca3af;
          "
        >
          This application was submitted through
          the 1TO1 Online Tutor website.
        </p>

      </div>

    </div>

  </div>

</body>
</html>
`;

    // =======================================================
    // TUTOR CONFIRMATION EMAIL
    // =======================================================

    const tutorEmailHtml = `
<!DOCTYPE html>
<html>

<head>

  <meta charset="UTF-8" />

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  />

  <title>Tutor Application Received</title>

</head>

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
        max-width:620px;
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
          background:#155DFC;
          padding:30px;
          text-align:center;
        "
      >

        <div
          style="
            color:#ffffff;
            font-size:21px;
            line-height:30px;
            font-weight:700;
          "
        >
          1TO1 Online Tutor
        </div>

        <div
          style="
            margin-top:7px;
            color:#dbeafe;
            font-size:13px;
            line-height:20px;
          "
        >
          Tutor Application
        </div>

      </div>

      <!-- CONTENT -->

      <div style="padding:32px;">

        <h2
          style="
            margin:0 0 14px;
            font-size:22px;
            line-height:30px;
            color:#111827;
          "
        >
          Hi ${safe.firstName},
        </h2>

        <p
          style="
            margin:0 0 16px;
            font-size:14px;
            line-height:24px;
            color:#4b5563;
          "
        >
          Thank you for applying to become a
          tutor at
          <strong>1TO1 Online Tutor</strong>.
          We have successfully received your
          application.
        </p>

        <p
          style="
            margin:0 0 24px;
            font-size:14px;
            line-height:24px;
            color:#4b5563;
          "
        >
          Our team will review your application
          and contact you shortly.
        </p>

        <!-- APPLICATION SUMMARY -->

        <div
          style="
            padding:20px;
            background:#f8fafc;
            border:1px solid #eef2f7;
            border-radius:12px;
          "
        >

          <div
            style="
              margin-bottom:15px;
              font-size:15px;
              line-height:22px;
              font-weight:700;
              color:#111827;
            "
          >
            Application Summary
          </div>

          <p
            style="
              margin:8px 0;
              font-size:13px;
              line-height:21px;
              color:#4b5563;
            "
          >
            <strong style="color:#111827;">
              Subjects:
            </strong>
            ${safe.subjects}
          </p>

          <p
            style="
              margin:8px 0;
              font-size:13px;
              line-height:21px;
              color:#4b5563;
            "
          >
            <strong style="color:#111827;">
              Qualification:
            </strong>
            ${safe.qualification}
          </p>

          <p
            style="
              margin:8px 0;
              font-size:13px;
              line-height:21px;
              color:#4b5563;
            "
          >
            <strong style="color:#111827;">
              Experience:
            </strong>
            ${safe.experienceYears}
          </p>

          <p
            style="
              margin:8px 0;
              font-size:13px;
              line-height:21px;
              color:#4b5563;
            "
          >
            <strong style="color:#111827;">
              Availability:
            </strong>
            ${safe.availability}
          </p>

          <p
            style="
              margin:8px 0 0;
              font-size:13px;
              line-height:21px;
              color:#4b5563;
            "
          >
            <strong style="color:#111827;">
              Preferred Time:
            </strong>
            ${safe.preferredTime}
          </p>

        </div>

        <!-- NEXT STEP -->

        <div
          style="
            margin-top:22px;
            padding:16px 18px;
            background:#eff6ff;
            border:1px solid #dbeafe;
            border-radius:10px;
          "
        >

          <p
            style="
              margin:0;
              font-size:13px;
              line-height:22px;
              color:#374151;
            "
          >
            If any of your details are incorrect,
            simply reply to this email and let us
            know.
          </p>

        </div>

        <p
          style="
            margin:28px 0 0;
            font-size:14px;
            line-height:23px;
            color:#4b5563;
          "
        >
          Best regards,<br />

          <strong style="color:#111827;">
            1TO1 Online Tutor Team
          </strong>
        </p>

      </div>

      <!-- FOOTER -->

      <div
        style="
          padding:18px 30px;
          background:#f8fafc;
          border-top:1px solid #eef2f7;
          text-align:center;
        "
      >

        <p
          style="
            margin:0;
            font-size:11px;
            line-height:18px;
            color:#9ca3af;
          "
        >
          Thank you for choosing
          1TO1 Online Tutor.
        </p>

      </div>

    </div>

  </div>

</body>

</html>
`;

    // =======================================================
    // SEND EMAILS
    // =======================================================

    const [adminResult, tutorResult] =
      await Promise.all([
        resend.emails.send({
          from: FROM_EMAIL,
          to: ADMIN_EMAIL,
          subject: `New Tutor Application — ${firstName} ${lastName}`,
          html: adminEmailHtml,
        }),

        resend.emails.send({
          from: FROM_EMAIL,
          to: email,
          subject:
            "We've received your tutor application",
          html: tutorEmailHtml,
        }),
      ]);

    // =======================================================
    // OPTIONAL RESEND ERROR CHECK
    // =======================================================

    if (adminResult.error) {
      console.error(
        "Admin email error:",
        adminResult.error,
      );

      return Response.json(
        {
          success: false,
          message:
            "Application received, but the admin email could not be sent.",
        },
        { status: 500 },
      );
    }

    if (tutorResult.error) {
      console.error(
        "Tutor email error:",
        tutorResult.error,
      );

      return Response.json(
        {
          success: false,
          message:
            "Application received, but the confirmation email could not be sent.",
        },
        { status: 500 },
      );
    }

    // =======================================================
    // SUCCESS
    // =======================================================

    return Response.json({
      success: true,
      message:
        "Thank you! We have received your tutor application.",
    });
  } catch (error) {
    console.error(
      "Become a Tutor submission error:",
      error,
    );

    return Response.json(
      {
        success: false,
        message:
          "Something went wrong. Please try again later.",
      },
      { status: 500 },
    );
  }
}