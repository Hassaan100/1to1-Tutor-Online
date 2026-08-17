import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      countryCode,
      number,
      country,
      subject,
      grade,
    } = body;

    // =========================================
    // VALIDATION
    // =========================================

    if (!name || !email || !countryCode || !number) {
      return Response.json(
        {
          success: false,
          message: "Required information is missing.",
        },
        { status: 400 }
      );
    }

    const fullPhone = `${countryCode}${number}`;

    // =========================================
    // ESCAPE HTML
    // =========================================

    const escapeHtml = (value: unknown) => {
      return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    };

    // =========================================
    // SAFE VALUES
    // =========================================

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCountryCode = escapeHtml(countryCode);
    const safeNumber = escapeHtml(number);
    const safeCountry = escapeHtml(
      country || "Not provided"
    );
    const safeSubject = escapeHtml(
      subject || "Not provided"
    );
    const safeGrade = escapeHtml(
      grade || "Not provided"
    );
    const safeFullPhone = escapeHtml(fullPhone);

    // =========================================
    // SEND EMAIL
    // =========================================

    const { data, error } = await resend.emails.send({
      from: "1to1 OnlineTutor <onboarding@resend.dev>",

      to: ["hassaanmehboob789@gmail.com"],

      subject: `New Free Quran Lesson Request — ${name}`,

      html: `
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  />

  <title>New Free Quran Lesson Request</title>
</head>

<body
  style="
    margin:0;
    padding:0;
    background:#f4f7fb;
    font-family:Arial,Helvetica,sans-serif;
    color:#172033;
  "
>

  <!-- =========================================
       OUTER WRAPPER
  ========================================== -->

  <table
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="
      background:#f4f7fb;
      padding:40px 15px;
    "
  >

    <tr>

      <td align="center">

        <!-- =====================================
             EMAIL CONTAINER
        ====================================== -->

        <table
          width="100%"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="
            max-width:620px;
            background:#ffffff;
            border:1px solid #e4e9f0;
            border-radius:18px;
            overflow:hidden;
          "
        >

          <!-- =====================================
               HEADER
          ====================================== -->

          <tr>

            <td
              style="
                background:#1769e8;
                padding:30px 34px;
              "
            >

              <div
                style="
                  color:#ffffff;
                  font-size:14px;
                  font-weight:700;
                  letter-spacing:0.4px;
                  margin-bottom:14px;
                "
              >
                1to1 OnlineTutor
              </div>

              <div
                style="
                  color:#ffffff;
                  font-size:25px;
                  line-height:34px;
                  font-weight:700;
                  margin-bottom:8px;
                "
              >
                New Free Quran Lesson Request
              </div>

              <div
                style="
                  color:#dbeafe;
                  font-size:14px;
                  line-height:22px;
                "
              >
                A new parent has requested a free
                one-to-one Quran lesson.
              </div>

            </td>

          </tr>


          <!-- =====================================
               INTRO
          ====================================== -->

          <tr>

            <td
              style="
                padding:28px 34px 10px 34px;
              "
            >

              <div
                style="
                  display:inline-block;
                  background:#eaf2ff;
                  color:#1769e8;
                  padding:7px 12px;
                  border-radius:30px;
                  font-size:12px;
                  font-weight:700;
                  margin-bottom:15px;
                "
              >
                FREE QURAN LESSON
              </div>

              <div
                style="
                  font-size:15px;
                  line-height:24px;
                  color:#667085;
                "
              >
                A new request has been submitted through
                the Quran learning popup on your website.
              </div>

            </td>

          </tr>


          <!-- =====================================
               STUDENT INFORMATION
          ====================================== -->

          <tr>

            <td
              style="
                padding:20px 34px 10px 34px;
              "
            >

              <div
                style="
                  font-size:17px;
                  font-weight:700;
                  color:#172033;
                  margin-bottom:18px;
                "
              >
                Student &amp; Request Information
              </div>


              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
              >

                <!-- Parent / Guardian -->

                <tr>

                  <td
                    width="42%"
                    style="
                      padding:8px 0;
                      color:#667085;
                      font-size:13px;
                    "
                  >
                    Parent / Guardian
                  </td>

                  <td
                    style="
                      padding:8px 0;
                      color:#172033;
                      font-size:14px;
                      font-weight:600;
                    "
                  >
                    ${safeName}
                  </td>

                </tr>


                <!-- Email -->

                <tr>

                  <td
                    style="
                      padding:8px 0;
                      color:#667085;
                      font-size:13px;
                    "
                  >
                    Email
                  </td>

                  <td
                    style="
                      padding:8px 0;
                      font-size:14px;
                    "
                  >

                    <a
                      href="mailto:${safeEmail}"
                      style="
                        color:#1769e8;
                        text-decoration:none;
                        font-weight:600;
                      "
                    >
                      ${safeEmail}
                    </a>

                  </td>

                </tr>


                <!-- Country -->

                <tr>

                  <td
                    style="
                      padding:8px 0;
                      color:#667085;
                      font-size:13px;
                    "
                  >
                    Country
                  </td>

                  <td
                    style="
                      padding:8px 0;
                      color:#172033;
                      font-size:14px;
                      font-weight:600;
                    "
                  >
                    ${safeCountry}
                  </td>

                </tr>


                <!-- Subject -->

                <tr>

                  <td
                    style="
                      padding:8px 0;
                      color:#667085;
                      font-size:13px;
                    "
                  >
                    Quran Subject
                  </td>

                  <td
                    style="
                      padding:8px 0;
                      color:#172033;
                      font-size:14px;
                      font-weight:600;
                    "
                  >
                    ${safeSubject}
                  </td>

                </tr>


                <!-- Grade -->

                <tr>

                  <td
                    style="
                      padding:8px 0;
                      color:#667085;
                      font-size:13px;
                    "
                  >
                    Student Grade
                  </td>

                  <td
                    style="
                      padding:8px 0;
                      color:#172033;
                      font-size:14px;
                      font-weight:600;
                    "
                  >
                    ${safeGrade}
                  </td>

                </tr>

              </table>

            </td>

          </tr>


          <!-- =====================================
               DIVIDER
          ====================================== -->

          <tr>

            <td
              style="
                padding:10px 34px;
              "
            >

              <div
                style="
                  height:1px;
                  background:#e5eaf0;
                  width:100%;
                "
              ></div>

            </td>

          </tr>


          <!-- =====================================
               CONTACT INFORMATION
          ====================================== -->

          <tr>

            <td
              style="
                padding:10px 34px 20px 34px;
              "
            >

              <div
                style="
                  font-size:17px;
                  font-weight:700;
                  color:#172033;
                  margin-bottom:18px;
                "
              >
                Contact Information
              </div>


              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
              >

                <!-- Country Code -->

                <tr>

                  <td
                    width="42%"
                    style="
                      padding:8px 0;
                      color:#667085;
                      font-size:13px;
                    "
                  >
                    Country Code
                  </td>

                  <td
                    style="
                      padding:8px 0;
                      color:#172033;
                      font-size:14px;
                      font-weight:600;
                    "
                  >
                    ${safeCountryCode}
                  </td>

                </tr>


                <!-- WhatsApp Number -->

                <tr>

                  <td
                    style="
                      padding:8px 0;
                      color:#667085;
                      font-size:13px;
                    "
                  >
                    WhatsApp Number
                  </td>

                  <td
                    style="
                      padding:8px 0;
                      color:#172033;
                      font-size:14px;
                      font-weight:600;
                    "
                  >
                    ${safeNumber}
                  </td>

                </tr>


                <!-- Full Phone -->

                <tr>

                  <td
                    style="
                      padding:8px 0;
                      color:#667085;
                      font-size:13px;
                    "
                  >
                    Full Phone
                  </td>

                  <td
                    style="
                      padding:8px 0;
                      color:#172033;
                      font-size:14px;
                      font-weight:700;
                    "
                  >

                    <a
                      href="tel:${safeFullPhone}"
                      style="
                        color:#1769e8;
                        text-decoration:none;
                      "
                    >
                      ${safeFullPhone}
                    </a>

                  </td>

                </tr>

              </table>

            </td>

          </tr>


          <!-- =====================================
               QUICK ACTION
          ====================================== -->

          <tr>

            <td
              style="
                padding:5px 34px 28px 34px;
              "
            >

              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  background:#f5f8fc;
                  border-radius:12px;
                "
              >

                <tr>

                  <td
                    style="
                      padding:18px 20px;
                    "
                  >

                    <div
                      style="
                        font-size:14px;
                        font-weight:700;
                        color:#172033;
                        margin-bottom:5px;
                      "
                    >
                      Ready to help the student learn
                    </div>

                    <div
                      style="
                        font-size:13px;
                        line-height:20px;
                        color:#667085;
                      "
                    >
                      One-to-one lessons, qualified teachers,
                      flexible timings and personal attention.
                    </div>

                  </td>

                </tr>

              </table>

            </td>

          </tr>


          <!-- =====================================
               FOOTER
          ====================================== -->

          <tr>

            <td
              style="
                background:#f8fafc;
                border-top:1px solid #e5eaf0;
                padding:22px 34px;
                text-align:center;
              "
            >

              <div
                style="
                  color:#172033;
                  font-size:14px;
                  font-weight:700;
                  margin-bottom:6px;
                "
              >
                1to1 OnlineTutor
              </div>

              <div
                style="
                  color:#98a2b3;
                  font-size:12px;
                  line-height:18px;
                "
              >
                Learn today. Grow tomorrow.
              </div>

              <div
                style="
                  margin-top:10px;
                  font-size:12px;
                "
              >

                <a
                  href="https://www.1to1tutoronline.com/"
                  style="
                    color:#1769e8;
                    text-decoration:none;
                    font-weight:600;
                  "
                >
                  Visit Website
                </a>

              </div>

            </td>

          </tr>

        </table>

      </td>

    </tr>

  </table>

</body>

</html>
      `,
    });

    // =========================================
    // RESEND ERROR
    // =========================================

    if (error) {
      console.error("Resend Error:", error);

      return Response.json(
        {
          success: false,
          message: "Failed to send email.",
          error: error.message,
        },
        { status: 500 }
      );
    }

    // =========================================
    // SUCCESS
    // =========================================

    console.log("Email sent:", data);

    return Response.json({
      success: true,
      message: "Request submitted successfully.",
      data,
    });

  } catch (error) {
    console.error("API Error:", error);

    return Response.json(
      {
        success: false,
        message: "Something went wrong.",
      },
      { status: 500 }
    );
  }
}