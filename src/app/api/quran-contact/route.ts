import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { countryCode, number } = body;

    if (!countryCode || !number) {
      return Response.json(
        {
          success: false,
          message: "Phone number is required.",
        },
        { status: 400 }
      );
    }

    const fullPhone = `${countryCode}${number}`;

    const { data, error } = await resend.emails.send({
      from: "Quran Website <onboarding@resend.dev>",
      to: ["hassaanmehboob789@gmail.com"],
      subject: "New Free Quran Lesson Request",
      html: `
        <h2>New Free Quran Lesson Request</h2>

        <p><strong>Country Code:</strong> ${countryCode}</p>

        <p><strong>Phone Number:</strong> ${number}</p>

        <p><strong>Full Phone:</strong> ${fullPhone}</p>
      `,
    });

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