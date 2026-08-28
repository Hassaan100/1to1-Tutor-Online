export async function GET() {
  return Response.json({
    success: true,
    message: "Become a Tutor endpoint is available.",
  });
}

export async function POST() {
  return Response.json(
    {
      success: false,
      message:
        "Tutor application form submission is not connected yet. Please use the contact page for now.",
    },
    { status: 501 },
  );
}
