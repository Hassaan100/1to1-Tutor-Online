import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  countries,
  curriculumSubjects,
  getCountryCurriculum,
  getCurriculumLevelBySlug,
  getCurriculumSubject,
  slugifyCurriculumLevel,
} from "@/components/curriculum/countries";

function buildLevelActivities(subjectTitle: string, level: string, topics: string[]) {
  return topics.map((topic, index) => ({
    title: `${level} ${subjectTitle}: ${topic}`,
    description:
      index % 2 === 0
        ? `Targeted practice for ${topic.toLowerCase()} designed for ${level.toLowerCase()} learners.`
        : `Step-by-step ${subjectTitle.toLowerCase()} support in ${topic.toLowerCase()} matched to ${level.toLowerCase()} expectations.`,
  }));
}

export function generateStaticParams() {
  return countries.flatMap((country) =>
    curriculumSubjects.flatMap((subject) =>
      country.levels.map((level) => ({
        country: country.code,
        subject: subject.slug,
        level: slugifyCurriculumLevel(level),
      })),
    ),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; subject: string; level: string }>;
}): Promise<Metadata> {
  const {
    country: countryCode,
    subject: subjectSlug,
    level: levelSlug,
  } = await params;
  const country = getCountryCurriculum(countryCode);
  const subject = getCurriculumSubject(subjectSlug);
  const level = country ? getCurriculumLevelBySlug(country, levelSlug) : null;

  if (!country || !subject || !level) {
    return {
      title: "Worksheet Details | 1to1 Online Tutor",
    };
  }

  return {
    title: `${level} ${subject.title} Worksheets | ${country.name}`,
    description: `Explore ${subject.title.toLowerCase()} worksheet topics for ${level} in ${country.name}.`,
  };
}

export default async function WorksheetLevelDetailPage({
  params,
}: {
  params: Promise<{ country: string; subject: string; level: string }>;
}) {
  const {
    country: countryCode,
    subject: subjectSlug,
    level: levelSlug,
  } = await params;
  const country = getCountryCurriculum(countryCode);
  const subject = getCurriculumSubject(subjectSlug);
  const level = country ? getCurriculumLevelBySlug(country, levelSlug) : null;

  if (!country || !subject || !level) {
    notFound();
  }

  const activities = buildLevelActivities(
    subject.title,
    level,
    subject.worksheetTopics,
  );

  return (
    <main className="min-h-screen bg-[#f6f9fe] px-3 py-10 sm:px-6 lg:px-8 lg:py-15">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-500">
          <Link href="/curriculum" className="text-[var(--clr-theme-primary)]">
            Curriculum
          </Link>
          <span>/</span>
          <Link
            href={`/curriculum/${country.code}`}
            className="text-[var(--clr-theme-primary)]"
          >
            {country.name}
          </Link>
          <span>/</span>
          <Link
            href={`/curriculum/${country.code}/worksheets/${subject.slug}`}
            className="text-[var(--clr-theme-primary)]"
          >
            {subject.title} worksheets
          </Link>
          <span>/</span>
          <span>{level}</span>
        </div>

        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--clr-theme-primary)]">
            {country.name} {country.systemLabel}
          </p>
          <h1 className="mt-3 text-3xl! font-bold text-slate-900! sm:text-5xl!">
            {level} {subject.title} Worksheets
          </h1>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            Here are the {subject.title.toLowerCase()} worksheet areas for{" "}
            {level}. Everything on this page is focused on the selected country,
            subject, and class level.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/curriculum/${country.code}/worksheets/${subject.slug}`}
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-[var(--clr-theme-primary)] hover:text-[var(--clr-theme-primary)] sm:text-base"
            >
              Back to all {country.systemLabel.toLowerCase()} levels
            </Link>
            <Link
              href={`/pricing?country=${country.code}&subject=${subject.slug}&level=${levelSlug}&resource=learning-plan`}
              className="rounded-full bg-[var(--clr-theme-primary)] px-5 py-3 text-sm font-bold text-white transition hover:opacity-90 sm:text-base"
            >
              Get a Learning Plan
            </Link>
          </div>
        </section>

        <section className="mt-5 grid gap-6 lg:grid-cols-[1.35fr_.8fr]">
          <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-10">
            <h2 className="text-2xl! font-bold text-slate-900!">
              {level} {subject.title} topics
            </h2>
            <div className="mt-6 space-y-4">
              {activities.map((activity) => (
                <article
                  key={activity.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <h3 className="text-lg! font-bold text-slate-900!">
                    {activity.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {activity.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <aside className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--clr-theme-primary)]">
              Related {subject.title.toLowerCase()} skills
            </p>
            <ul className="mt-5 space-y-3 text-slate-700">
              {subject.worksheetTopics.map((topic) => (
                <li key={topic} className="flex items-start gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--clr-theme-primary)] text-xs font-bold text-white">
                    +
                  </span>
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </aside>
        </section>
      </div>
    </main>
  );
}
