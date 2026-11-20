import { NextResponse } from "next/server";
import {
  requireAdmin,
  isAllowedResourceUrl,
  isHttpsUrl,
} from "@/lib/security";
import { connectDB } from "@/lib/mongodb";
import curriculumCountryContent from "@/data/curriculum-country-content.json";

/**
 * Only real country / subject / level combinations from the site's own
 * curriculum data are accepted. This stops anyone from creating junk
 * database records by calling this API with made-up values.
 */
function isKnownCurriculum(country: string, subject: string, level: string) {
  const c = curriculumCountryContent.countries.find(
    (item) => item.code === country.toLowerCase(),
  );
  if (!c) return false;
  if (!curriculumCountryContent.subjects.some((s) => s.slug === subject.toLowerCase())) {
    return false;
  }
  return c.levels.includes(level);
}
import CurriculumResource, {
  type ResourceKind,
} from "@/models/CurriculumResource";

const starterVideos = [
  ["What is Geography?", "https://www.youtube.com/watch?v=9f6sK4hJ8kI"],
  ["A Brief History of the World", "https://www.youtube.com/watch?v=ytWz0qVvBZ0"],
  ["How Communities Work", "https://www.youtube.com/watch?v=2N9RCQjPqh4"],
  [
    "Understanding Culture and Society",
    "https://www.youtube.com/watch?v=5bH0n5JmK5M",
  ],
  [
    "Study topics for Social Studies",
    "https://www.youtube.com/watch?v=Vx8Z6Q7Qn4A",
  ],
] as const;

const starterPapers = [
  [
    "Year 8 Social Studies Mock Paper 2024",
    "https://www.rd.usda.gov/sites/default/files/pdf-sample_0.pdf",
  ],
  [
    "Year 8 Social Studies Revision Paper",
    "https://www.rd.usda.gov/sites/default/files/pdf-sample_0.pdf",
  ],
] as const;

const starterBooks = [
  [
    "Social Studies Essentials",
    "https://drive.google.com/file/d/1YBJ4Jd0iU7YX4yItTHPvDxVaAIhmw1gO/preview",
    "https://drive.google.com/file/d/1YBJ4Jd0iU7YX4yItTHPvDxVaAIhmw1gO/preview",
  ],
  [
    "World Geography Study Guide",
    "https://drive.google.com/file/d/1YBJ4Jd0iU7YX4yItTHPvDxVaAIhmw1gO/preview",
    "https://placehold.co/600x800/08b89f/ffffff?text=World%20Geography",
  ],
] as const;

function queryValue(value: string | null) {
  return value?.trim() || "";
}

function fallbackResources(
  country: string,
  subject: string,
  level: string,
) {
  const filter = { country, subject, level };

  return [
    ...starterPapers.map(([title, url], index) => ({
      _id: `fallback-paper-${index}`,
      ...filter,
      title,
      url,
      kind: "pdf",
      description: "Practice paper added for revision.",
      reviews: [],
    })),

    ...starterBooks.map(([title, url, coverUrl], index) => ({
      _id: `fallback-book-${index}`,
      ...filter,
      title,
      url,
      coverUrl,
      kind: "book",
      description: "A printable PDF book for guided study.",
      reviews: [],
    })),

    ...starterVideos.map(([title, url], index) => ({
      _id: `fallback-video-${index}`,
      ...filter,
      title,
      url,
      kind: "video",
      description: "A helpful video lesson for this topic.",
      reviews: [],
    })),
  ];
}

export async function GET(request: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    const country = queryValue(searchParams.get("country"));
    const subject = queryValue(searchParams.get("subject"));
    const level = queryValue(searchParams.get("level"));

    if (!country || !subject || !level) {
      return NextResponse.json(
        {
          error: "country, subject and level are required",
        },
        { status: 400 },
      );
    }

    if (!isKnownCurriculum(country, subject, level)) {
      return NextResponse.json(
        { error: "Unknown country, subject or level" },
        { status: 400 },
      );
    }

    const filter = {
      country,
      subject,
      level,
    };

    /*
     * Add starter resources only when this curriculum
     * does not have any resources yet.
     */
    if ((await CurriculumResource.countDocuments(filter)) === 0) {
      await CurriculumResource.insertMany([
        ...starterPapers.map(([title, url]) => ({
          ...filter,
          title,
          url,
          kind: "pdf" as const,
          description: "Practice paper added for revision.",
        })),

        ...starterBooks.map(([title, url, coverUrl]) => ({
          ...filter,
          title,
          url,
          coverUrl,
          kind: "book" as const,
          description: "A printable PDF book for guided study.",
        })),

        ...starterVideos.map(([title, url]) => ({
          ...filter,
          title,
          url,
          kind: "video" as const,
          description: "A helpful video lesson for this topic.",
        })),
      ]);
    }

    /*
     * If resources already exist, make sure starter books
     * are available as well.
     */
    else if (
      (await CurriculumResource.countDocuments({
        ...filter,
        kind: "book",
      })) === 0
    ) {
      await CurriculumResource.insertMany(
        starterBooks.map(([title, url, coverUrl]) => ({
          ...filter,
          title,
          url,
          coverUrl,
          kind: "book" as const,
          description: "A printable PDF book for guided study.",
        })),
      );
    }

    const resources = await CurriculumResource.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(resources);
  } catch (error) {
    console.error("Curriculum resources GET failed", error);

    const { searchParams } = new URL(request.url);

    return NextResponse.json(
      fallbackResources(
        queryValue(searchParams.get("country")),
        queryValue(searchParams.get("subject")),
        queryValue(searchParams.get("level")),
      ),
    );
  }
}

export async function POST(request: Request) {
  try {
    const denied = requireAdmin(request);
    if (denied) return denied;

    await connectDB();

    const body = (await request.json()) as Record<string, unknown>;

    const kind =
      body.kind === "video"
        ? "video"
        : body.kind === "book"
          ? "book"
          : body.kind === "pdf"
            ? "pdf"
            : null;

    const title =
      typeof body.title === "string" ? body.title.trim() : "";

    const url =
      typeof body.url === "string" ? body.url.trim() : "";

    const country =
      typeof body.country === "string" ? body.country.trim() : "";

    const subject =
      typeof body.subject === "string" ? body.subject.trim() : "";

    const level =
      typeof body.level === "string" ? body.level.trim() : "";

    if (
      !kind ||
      !title ||
      !url ||
      !country ||
      !subject ||
      !level
    ) {
      return NextResponse.json(
        {
          error:
            "kind, title, url, country, subject and level are required",
        },
        { status: 400 },
      );
    }

    if (!isAllowedResourceUrl(url)) {
      return NextResponse.json(
        {
          error:
            "url must be an https link to Google Drive, YouTube, Cloudinary or the site's own domain",
        },
        { status: 400 },
      );
    }

    const coverUrl =
      typeof body.coverUrl === "string" ? body.coverUrl.trim() : "";

    if (coverUrl && !isHttpsUrl(coverUrl)) {
      return NextResponse.json(
        { error: "coverUrl must be an https link" },
        { status: 400 },
      );
    }

    if (!isKnownCurriculum(country, subject, level)) {
      return NextResponse.json(
        { error: "Unknown country, subject or level" },
        { status: 400 },
      );
    }

    const resource = await CurriculumResource.create({
      kind: kind as ResourceKind,
      title,
      url,
      country,
      subject,
      level,
      coverUrl,
      description:
        typeof body.description === "string"
          ? body.description.trim()
          : "",
    });

    return NextResponse.json(resource, { status: 201 });
  } catch (error) {
    console.error("Curriculum resource POST failed", error);

    return NextResponse.json(
      { error: "Resource could not be added" },
      { status: 500 },
    );
  }
}