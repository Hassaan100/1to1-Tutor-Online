import { Resend } from "resend";
import dns from "dns/promises";
import { connectDB } from "@/lib/mongodb";
import TutorApplication from "@/models/TutorApplication";

export const runtime = "nodejs";

const resend = new Resend(process.env.RESEND_API_KEY);

const ADMIN_EMAIL = "info@1to1tutoronline.com";

const FROM_EMAIL =
  "1TO1 Tutor Online <info@1to1tutoronline.com>";

/* =========================================================
   HELPERS
========================================================= */

function getString(
  formData: FormData,
  key: string,
): string {
  const value = formData.get(key);

  if (typeof value !== "string") {
    return "";
  }

  return value.trim();
}

function getFile(
  formData: FormData,
  key: string,
): File | null {
  const value = formData.get(key);

  if (!(value instanceof File)) {
    return null;
  }

  if (value.size <= 0) {
    return null;
  }

  return value;
}

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatText(value: unknown): string {
  return escapeHtml(value).replace(
    /\r?\n/g,
    "<br />",
  );
}

async function fileToAttachment(
  file: File,
) {
  const buffer = Buffer.from(
    await file.arrayBuffer(),
  );

  return {
    filename: file.name,
    content: buffer.toString("base64"),
  };
}

/* =========================================================
   EMAIL DOMAIN VALIDATION
   
   Ye function check karta hai ke email ke baad wala hissa
   (domain, jaise "gmail.com") asal mai exist karta hai ya
   nahi. Isse "abc@fakeword123xyz.com" jaisi fake emails
   reject ho jayengi.

   NOTE: Ye sirf domain check karta hai, exact mailbox
   (jaise "abc") ka wajood confirm nahi karta.
========================================================= */

async function isRealEmailDomain(
  email: string,
): Promise<boolean> {
  const domain = email.split("@")[1]; // "abc@gmail.com" -> "gmail.com"

  if (!domain) {
    return false;
  }

  try {
    // First try MX records (most reliable for email)
    const mxRecords = await dns.resolveMx(domain);
    if (mxRecords.length > 0) {
      return true;
    }
  } catch {
    // MX lookup failed — try fallback checks
  }

  try {
    // Fallback: check A records (some domains receive email without MX)
    const aRecords = await dns.resolve4(domain);
    if (aRecords.length > 0) {
      return true;
    }
  } catch {
    // A record lookup also failed
  }

  try {
    // Final fallback: check AAAA records (IPv6)
    const aaaaRecords = await dns.resolve6(domain);
    if (aaaaRecords.length > 0) {
      return true;
    }
  } catch {
    // All DNS lookups failed — domain likely doesn't exist
  }

  return false;
}

/* =========================================================
   INFO BOX
========================================================= */

function infoBox(
  label: string,
  value: string,
): string {
  return `
    <div
      style="
        padding:14px 16px;
        background:#f8fafc;
        border:1px solid #e5e7eb;
        border-radius:10px;
        margin-bottom:10px;
      "
    >

      <div
        style="
          font-size:10px;
          line-height:16px;
          color:#6b7280;
          text-transform:uppercase;
          letter-spacing:.6px;
          margin-bottom:5px;
        "
      >
        ${label}
      </div>

      <div
        style="
          font-size:14px;
          line-height:21px;
          color:#111827;
          font-weight:600;
          word-break:break-word;
        "
      >
        ${value || "—"}
      </div>

    </div>
  `;
}

/* =========================================================
   TEXT BOX
========================================================= */

function textBox(
  label: string,
  value: string,
): string {
  return `
    <div
      style="
        padding:16px;
        background:#f8fafc;
        border:1px solid #e5e7eb;
        border-radius:10px;
        margin-bottom:12px;
      "
    >

      <div
        style="
          font-size:12px;
          line-height:18px;
          font-weight:700;
          color:#374151;
          margin-bottom:7px;
        "
      >
        ${label}
      </div>

      <div
        style="
          font-size:14px;
          line-height:23px;
          color:#4b5563;
          word-break:break-word;
        "
      >
        ${value || "—"}
      </div>

    </div>
  `;
}

/* =========================================================
   POST
========================================================= */

export async function POST(
  request: Request,
) {
  try {
    console.log(
      "================================",
    );

    console.log(
      "BECOME TUTOR REQUEST",
    );

    console.log(
      "================================",
    );

    /* =======================================================
       RESEND KEY
    ======================================================== */

    if (!process.env.RESEND_API_KEY) {
      console.error(
        "RESEND_API_KEY is missing.",
      );

      return Response.json(
        {
          success: false,
          message:
            "Email service is not configured.",
        },
        {
          status: 500,
        },
      );
    }

    /* =======================================================
       FORM DATA
    ======================================================== */

    const formData =
      await request.formData();

    /* =======================================================
       DEBUG — TEMPORARY
       Ye block sirf debugging ke liye hai. Issue solve hone
       ke baad ise hata dein.
    ======================================================== */

    console.log(
      "DEBUG: all formData keys ->",
      Array.from(formData.keys()),
    );

    console.log(
      "DEBUG: raw videoUrl value ->",
      formData.get("videoUrl"),
    );

    console.log(
      "DEBUG: typeof videoUrl value ->",
      typeof formData.get("videoUrl"),
    );

    /* =======================================================
       PERSONAL INFORMATION
    ======================================================== */

    const firstName =
      getString(
        formData,
        "firstName",
      );

    const lastName =
      getString(
        formData,
        "lastName",
      );

    const email =
      getString(
        formData,
        "email",
      );

    const phone =
      getString(
        formData,
        "phone",
      );

    const phoneCountryCode =
      getString(
        formData,
        "phoneCountryCode",
      );

    const country =
      getString(
        formData,
        "country",
      );

    const city =
      getString(
        formData,
        "city",
      );

    const gender =
      getString(
        formData,
        "gender",
      );

    const nationality =
      getString(
        formData,
        "nationality",
      );

    /* =======================================================
       TEACHING
    ======================================================== */

    const qualification =
      getString(
        formData,
        "qualification",
      );

    const experienceYears =
      getString(
        formData,
        "experienceYears",
      );

    /* =======================================================
       EXPERIENCE
    ======================================================== */

    const experienceDetails =
      getString(
        formData,
        "experienceDetails",
      );

    const introduction =
      getString(
        formData,
        "introduction",
      );

    const coverLetter =
      getString(
        formData,
        "coverLetter",
      );

    /* =======================================================
       AVAILABILITY
    ======================================================== */

    const availability =
      getString(
        formData,
        "availability",
      );

    const preferredTime =
      getString(
        formData,
        "preferredTime",
      );

    const teachingTimeZone =
      getString(
        formData,
        "teachingTimeZone",
      );

    /* =======================================================
       SUBJECTS
    ======================================================== */

    const subjectsRaw =
      getString(
        formData,
        "subjects",
      );

    let subjects: string[] = [];

    try {
      const parsed =
        JSON.parse(
          subjectsRaw,
        );

      if (
        Array.isArray(parsed)
      ) {
        subjects =
          parsed
            .map((subject) =>
              String(subject).trim(),
            )
            .filter(Boolean);
      }
    } catch {
      if (subjectsRaw) {
        subjects =
          subjectsRaw
            .split(",")
            .map((subject) =>
              subject.trim(),
            )
            .filter(Boolean);
      }
    }

    /* =======================================================
       FILES
    ======================================================== */

    const profileImage =
      getFile(
        formData,
        "profileImage",
      );

    const cvFile =
      getFile(
        formData,
        "cv",
      );

    /* =======================================================
       VIDEO URL
       
       IMPORTANT:
       Video file is NO LONGER sent to this API.
       Only Cloudinary URL is sent.
    ======================================================== */

    const videoUrl =
      getString(
        formData,
        "videoUrl",
      );

    console.log(
      "DEBUG: parsed videoUrl (after trim) ->",
      JSON.stringify(videoUrl),
    );

    /* =======================================================
       VALIDATION
    ======================================================== */

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !phoneCountryCode ||
      !country ||
      !city ||
      !gender ||
      !nationality ||
      subjects.length === 0 ||
      !qualification ||
      !experienceYears ||
      !experienceDetails ||
      !introduction ||
      !coverLetter ||
      !availability ||
      !preferredTime ||
      !teachingTimeZone
    ) {
      console.log(
        "DEBUG: failed at general required-fields check",
      );

      return Response.json(
        {
          success: false,
          message:
            "Please complete all required fields.",
        },
        {
          status: 400,
        },
      );
    }

    /* =======================================================
       EMAIL FORMAT VALIDATION
    ======================================================== */

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !emailPattern.test(email)
    ) {
      return Response.json(
        {
          success: false,
          message:
            "Please enter a valid email address.",
        },
        {
          status: 400,
        },
      );
    }

    /* =======================================================
       EMAIL DOMAIN VALIDATION (SOFT CHECK)

       Format sahi ho sakta hai lekin domain fake ho sakta
       hai (jaise "abc@notarealdomain123.com"). Ye check
       sirf warning log karta hai — submission block nahi
       karta, kyun ke DNS resolution har environment mein
       reliable nahi hota.
    ======================================================== */

    const isValidDomain =
      await isRealEmailDomain(email);

    if (!isValidDomain) {
      console.warn(
        "WARNING: email domain validation failed (DNS could not resolve domain). Allowing submission anyway. Email:",
        email,
      );
    }

    /* =======================================================
       FILE VALIDATION
    ======================================================== */

    if (!profileImage) {
      console.log(
        "DEBUG: failed at profileImage check",
      );

      return Response.json(
        {
          success: false,
          message:
            "Profile image is required.",
        },
        {
          status: 400,
        },
      );
    }

    if (!cvFile) {
      console.log(
        "DEBUG: failed at cvFile check",
      );

      return Response.json(
        {
          success: false,
          message:
            "CV / Resume is required.",
        },
        {
          status: 400,
        },
      );
    }

    if (!videoUrl) {
      console.log(
        "DEBUG: failed at videoUrl check — videoUrl was empty/missing in formData",
      );

      return Response.json(
        {
          success: false,
          message:
            "Please upload your video introduction.",
        },
        {
          status: 400,
        },
      );
    }

    /* =======================================================
       FILE SIZE
    ======================================================== */

    const MAX_IMAGE_SIZE =
      5 * 1024 * 1024;

    const MAX_CV_SIZE =
      10 * 1024 * 1024;

    if (
      profileImage.size >
      MAX_IMAGE_SIZE
    ) {
      return Response.json(
        {
          success: false,
          message:
            "Profile image must be less than 5MB.",
        },
        {
          status: 400,
        },
      );
    }

    if (
      cvFile.size >
      MAX_CV_SIZE
    ) {
      return Response.json(
        {
          success: false,
          message:
            "CV must be less than 10MB.",
        },
        {
          status: 400,
        },
      );
    }

    /* =======================================================
       PHONE
    ======================================================== */

    const finalPhone =
      `${phoneCountryCode} ${phone}`;

    /* =======================================================
       DUPLICATE CHECK (NEW — MongoDB)

       Database se connect karte hain aur check karte hain
       ke ye email ya phone number pehle se kisi application
       mai to nahi hai.
    ======================================================== */

    await connectDB();

    const existingApplication =
      await TutorApplication.findOne({
        $or: [
          { email: email.toLowerCase() },
          { phone: finalPhone },
        ],
      });

    if (existingApplication) {
      console.log(
        "DEBUG: duplicate application found",
      );

      let duplicateMessage =
        "An application with this email address already exists.";

      if (existingApplication.phone === finalPhone) {
        duplicateMessage =
          "An application with this phone number already exists.";
      }

      return Response.json(
        {
          success: false,
          message: duplicateMessage,
        },
        {
          status: 409,
        },
      );
    }

    /* =======================================================
       ESCAPED VALUES
    ======================================================== */

    const safe = {
      firstName:
        escapeHtml(firstName),

      lastName:
        escapeHtml(lastName),

      email:
        escapeHtml(email),

      phone:
        escapeHtml(finalPhone),

      country:
        escapeHtml(country),

      city:
        escapeHtml(city),

      gender:
        escapeHtml(gender),

      nationality:
        escapeHtml(nationality),

      subjects:
        subjects
          .map((subject) =>
            escapeHtml(subject),
          )
          .join(", "),

      qualification:
        escapeHtml(
          qualification,
        ),

      experienceYears:
        escapeHtml(
          experienceYears,
        ),

      experienceDetails:
        formatText(
          experienceDetails,
        ),

      introduction:
        formatText(
          introduction,
        ),

      coverLetter:
        formatText(
          coverLetter,
        ),

      availability:
        escapeHtml(
          availability,
        ),

      preferredTime:
        escapeHtml(
          preferredTime,
        ),

      teachingTimeZone:
        escapeHtml(
          teachingTimeZone,
        ),

      videoUrl:
        escapeHtml(
          videoUrl,
        ),
    };

    /* =======================================================
       ATTACHMENTS

       ONLY IMAGE + CV

       VIDEO = CLOUDINARY LINK
    ======================================================== */

    const attachments =
      await Promise.all([
        fileToAttachment(
          profileImage,
        ),

        fileToAttachment(
          cvFile,
        ),
      ]);

    /* =======================================================
       ADMIN EMAIL
    ======================================================== */

    const adminEmailHtml = `
<!DOCTYPE html>

<html>

<head>

<meta charset="UTF-8" />

<meta
  name="viewport"
  content="width=device-width, initial-scale=1.0"
/>

<title>
New Tutor Application
</title>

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
    line-height:18px;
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


<!-- APPLICANT -->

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

${safe.firstName}
${safe.lastName}

</div>


<div
  style="
    margin-top:4px;
    font-size:13px;
    color:#6b7280;
  "
>

Tutor Applicant

</div>

</div>


<!-- PERSONAL INFORMATION -->

<div
  style="
    padding:28px 32px 10px;
  "
>

<h2
  style="
    margin:0 0 18px;
    font-size:18px;
    color:#111827;
  "
>

Personal Information

</h2>


<table
  width="100%"
  cellpadding="0"
  cellspacing="0"
>

<tr>

<td
  width="50%"
  valign="top"
  style="padding-right:5px;"
>

${infoBox(
      "First Name",
      safe.firstName,
    )}

</td>


<td
  width="50%"
  valign="top"
  style="padding-left:5px;"
>

${infoBox(
      "Last Name",
      safe.lastName,
    )}

</td>

</tr>


<tr>

<td
  valign="top"
  style="padding-right:5px;"
>

${infoBox(
      "Email",
      safe.email,
    )}

</td>


<td
  valign="top"
  style="padding-left:5px;"
>

${infoBox(
      "Phone / WhatsApp",
      safe.phone,
    )}

</td>

</tr>


<tr>

<td
  valign="top"
  style="padding-right:5px;"
>

${infoBox(
      "Country",
      safe.country,
    )}

</td>


<td
  valign="top"
  style="padding-left:5px;"
>

${infoBox(
      "City",
      safe.city,
    )}

</td>

</tr>


<tr>

<td
  valign="top"
  style="padding-right:5px;"
>

${infoBox(
      "Gender",
      safe.gender,
    )}

</td>


<td
  valign="top"
  style="padding-left:5px;"
>

${infoBox(
      "Nationality",
      safe.nationality,
    )}

</td>

</tr>

</table>

</div>


<!-- TEACHING PROFILE -->

<div
  style="
    padding:24px 32px 10px;
  "
>

<h2
  style="
    margin:0 0 18px;
    font-size:18px;
    color:#111827;
  "
>

Teaching Profile

</h2>


${infoBox(
      "Subjects",
      safe.subjects,
    )}


${infoBox(
      "Qualification",
      safe.qualification,
    )}


${infoBox(
      "Teaching Experience",
      safe.experienceYears,
    )}

</div>


<!-- EXPERIENCE -->

<div
  style="
    padding:24px 32px 10px;
  "
>

<h2
  style="
    margin:0 0 18px;
    font-size:18px;
    color:#111827;
  "
>

Experience & Introduction

</h2>


${textBox(
      "Teaching Experience Details",
      safe.experienceDetails,
    )}


${textBox(
      "Short Introduction",
      safe.introduction,
    )}


${textBox(
      "Cover Letter",
      safe.coverLetter,
    )}

</div>


<!-- AVAILABILITY -->

<div
  style="
    padding:24px 32px 10px;
  "
>

<h2
  style="
    margin:0 0 18px;
    font-size:18px;
    color:#111827;
  "
>

Teaching Availability

</h2>


${infoBox(
      "General Availability",
      safe.availability,
    )}


${infoBox(
      "Preferred Teaching Time",
      safe.preferredTime,
    )}


${infoBox(
      "Teaching Time Zone",
      safe.teachingTimeZone,
    )}

</div>


<!-- FILES -->

<div
  style="
    padding:24px 32px 32px;
  "
>

<h2
  style="
    margin:0 0 18px;
    font-size:18px;
    color:#111827;
  "
>

Application Files

</h2>


<div
  style="
    padding:18px;
    background:#f8fafc;
    border:1px solid #e5e7eb;
    border-radius:12px;
  "
>


<div
  style="
    font-size:13px;
    line-height:24px;
    color:#4b5563;
    word-break:break-word;
  "
>

<strong>
Profile Image:
</strong>

${escapeHtml(
      profileImage.name,
    )}

<br />


<strong>
CV / Resume:
</strong>

${escapeHtml(
      cvFile.name,
    )}

<br />


<strong>
Video Introduction:
</strong>

Uploaded successfully

</div>


<div
  style="
    margin-top:16px;
  "
>

<a
  href="${safe.videoUrl}"
  target="_blank"
  rel="noopener noreferrer"
  style="
    display:inline-block;
    padding:12px 20px;
    background:#012454;
    color:#ffffff;
    text-decoration:none;
    border-radius:8px;
    font-size:13px;
    font-weight:700;
  "
>

Watch Video Introduction

</a>

</div>


</div>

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

This application was submitted through
the 1TO1 Tutor Online website.

</p>

</div>


</div>

</div>

</body>

</html>
`;

    /* =======================================================
       APPLICANT EMAIL
    ======================================================== */

    const applicantEmailHtml = `
<!DOCTYPE html>

<html>

<head>

<meta charset="UTF-8" />

<meta
  name="viewport"
  content="width=device-width, initial-scale=1.0"
/>

<title>
Application Received
</title>

</head>


<body
  style="
    margin:0;
    padding:0;
    background:#f5f7fb;
    font-family:Arial,Helvetica,sans-serif;
  "
>


<div
  style="
    padding:40px 15px;
  "
>


<div
  style="
    max-width:620px;
    margin:0 auto;
    background:#ffffff;
    border:1px solid #e5e7eb;
    border-radius:16px;
    overflow:hidden;
  "
>


<!-- HEADER -->

<div
  style="
    background:#012454;
    padding:32px;
    text-align:center;
  "
>

<div
  style="
    color:#ffffff;
    font-size:22px;
    font-weight:700;
  "
>

1TO1 Tutor Online

</div>


<div
  style="
    margin-top:7px;
    color:#dbeafe;
    font-size:13px;
  "
>

Tutor Application

</div>

</div>


<!-- CONTENT -->

<div
  style="
    padding:32px;
  "
>


<h2
  style="
    margin:0 0 15px;
    font-size:22px;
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

Thank you for applying to become a tutor
at <strong>1TO1 Tutor Online</strong>.

We have successfully received your
application.

</p>


<p
  style="
    margin:0 0 25px;
    font-size:14px;
    line-height:24px;
    color:#4b5563;
  "
>

Our team will review your application,
documents, and video introduction.

We will contact you regarding the next
steps.

</p>


<div
  style="
    padding:20px;
    background:#f8fafc;
    border:1px solid #e5e7eb;
    border-radius:12px;
  "
>


<div
  style="
    font-size:15px;
    font-weight:700;
    color:#111827;
    margin-bottom:15px;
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

<strong>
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

<strong>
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

<strong>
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

<strong>
Availability:
</strong>

${safe.availability}

</p>


<p
  style="
    margin:8px 0;
    font-size:13px;
    line-height:21px;
    color:#4b5563;
  "
>

<strong>
Preferred Time:
</strong>

${safe.preferredTime}

</p>


<p
  style="
    margin:8px 0 0;
    font-size:13px;
    line-height:21px;
    color:#4b5563;
  "
>

<strong>
Time Zone:
</strong>

${safe.teachingTimeZone}

</p>


</div>


<p
  style="
    margin:25px 0 0;
    font-size:14px;
    line-height:23px;
    color:#4b5563;
  "
>

Best regards,<br />

<strong>
1TO1 Tutor Online Team
</strong>

</p>


</div>


<!-- FOOTER -->

<div
  style="
    padding:18px;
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

Thank you for choosing
1TO1 Tutor Online.

</p>

</div>


</div>

</div>

</body>

</html>
`;

    /* =======================================================
       SEND ADMIN EMAIL
    ======================================================== */

    console.log(
      "Sending admin email...",
    );

    const adminResult =
      await resend.emails.send({
        from: FROM_EMAIL,

        to: ADMIN_EMAIL,

        subject:
          `New Tutor Application — ${firstName} ${lastName}`,

        html: adminEmailHtml,

        attachments,
      });

    if (adminResult.error) {
      console.error(
        "ADMIN RESEND ERROR:",
        adminResult.error,
      );

      return Response.json(
        {
          success: false,
          message:
            adminResult.error.message ||
            "Admin email could not be sent.",
        },
        {
          status: 500,
        },
      );
    }

    console.log(
      "Admin email sent:",
      adminResult.data,
    );

    /* =======================================================
       SEND APPLICANT EMAIL
    ======================================================== */

    const applicantResult =
      await resend.emails.send({
        from: FROM_EMAIL,

        to: email,

        subject:
          "We've received your tutor application",

        html: applicantEmailHtml,
      });

    if (applicantResult.error) {
      console.error(
        "APPLICANT RESEND ERROR:",
        applicantResult.error,
      );

      /*
       * Admin email was already sent.
       * Don't tell the user that the entire
       * application failed.
       *
       * Lekin phir bhi data ko save kar lete hain
       * taake application record ho jaye.
       */

      await TutorApplication.create({
        firstName,
        lastName,
        email: email.toLowerCase(),
        phone: finalPhone,
        country,
        city,
        gender,
        nationality,
        subjects,
        qualification,
        experienceYears,
        experienceDetails,
        introduction,
        coverLetter,
        availability,
        preferredTime,
        teachingTimeZone,
        videoUrl,
        profileImageName: profileImage.name,
        cvFileName: cvFile.name,
      });

      return Response.json(
        {
          success: true,

          message:
            "Application received successfully. Confirmation email could not be sent.",
        },
        {
          status: 200,
        },
      );
    }

    console.log(
      "Applicant email sent:",
      applicantResult.data,
    );

    /* =======================================================
       SAVE TO MONGODB (NEW)

       Dono emails successfully bhej di gayi hain, ab
       application ko database mai save kar dete hain.
    ======================================================== */

    await TutorApplication.create({
      firstName,
      lastName,
      email: email.toLowerCase(),
      phone: finalPhone,
      country,
      city,
      gender,
      nationality,
      subjects,
      qualification,
      experienceYears,
      experienceDetails,
      introduction,
      coverLetter,
      availability,
      preferredTime,
      teachingTimeZone,
      videoUrl,
      profileImageName: profileImage.name,
      cvFileName: cvFile.name,
    });

    console.log(
      "Application saved to MongoDB successfully.",
    );

    /* =======================================================
       SUCCESS
    ======================================================== */

    return Response.json(
      {
        success: true,

        message:
          "Thank you! We have received your tutor application.",
      },
      {
        status: 200,
      },
    );

  } catch (error) {
    console.error(
      "================================",
    );

    console.error(
      "BECOME TUTOR ERROR:",
      error,
    );

    console.error(
      "================================",
    );

    return Response.json(
      {
        success: false,

        message:
          error instanceof Error
            ? error.message
            : "Internal server error. Please try again later.",
      },
      {
        status: 500,
      },
    );
  }
}
