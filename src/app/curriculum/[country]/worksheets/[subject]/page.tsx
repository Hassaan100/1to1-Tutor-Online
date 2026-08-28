import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  countries,
  curriculumSubjects,
  getCountryCurriculum,
  getCurriculumSubject,
  slugifyCurriculumLevel,
} from "@/components/curriculum/countries";

export function generateStaticParams() {
  return countries.flatMap((country) =>
    curriculumSubjects.map((subject) => ({
      country: country.code,
      subject: subject.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; subject: string }>;
}): Promise<Metadata> {
  const { country: countryCode, subject: subjectSlug } = await params;
  const country = getCountryCurriculum(countryCode);
  const subject = getCurriculumSubject(subjectSlug);

  if (!country || !subject) {
    return {
      title: "Worksheets | 1to1 Online Tutor",
    };
  }

  return {
    title: `${subject.title} Worksheets in ${country.name} | 1to1 Online Tutor`,
    description: `Browse ${subject.title.toLowerCase()} worksheets by ${country.systemLabel.toLowerCase()} for ${country.name}.`,
  };
}

export default async function SubjectWorksheetsPage({
  params,
}: {
  params: Promise<{ country: string; subject: string }>;
}) {
  const { country: countryCode, subject: subjectSlug } = await params;
  const country = getCountryCurriculum(countryCode);
  const subject = getCurriculumSubject(subjectSlug);

  if (!country || !subject) {
    notFound();
  }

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
          <span>{subject.title} worksheets</span>
        </div>

        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--clr-theme-primary)]">
            {country.name}
          </p>
          <h1 className="mt-3 text-3xl! font-bold text-slate-900! sm:text-5xl!">
            {subject.title} Worksheets
          </h1>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            Choose a {country.systemLabel.toLowerCase()} below to see all{" "}
            {subject.title.toLowerCase()} content for that level. This page only
            shows {subject.title.toLowerCase()} worksheets for {country.name}.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/curriculum/${country.code}`}
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-[var(--clr-theme-primary)] hover:text-[var(--clr-theme-primary)] sm:text-base"
            >
              Back to subjects
            </Link>
            <Link
              href={`/pricing?country=${country.code}&subject=${subject.slug}&resource=learning-plan`}
              className="rounded-full bg-[var(--clr-theme-primary)] px-5 py-3 text-sm font-bold text-white transition hover:opacity-90 sm:text-base"
            >
              View Learning Plans
            </Link>
          </div>
        </section>

        <section className="mt-5 rounded-3xl bg-white p-6 shadow-sm sm:mt-6 sm:p-10">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {country.levels.map((level) => (
              <Link
                key={level}
                href={`/curriculum/${country.code}/worksheets/${subject.slug}/${slugifyCurriculumLevel(level)}`}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-[var(--clr-theme-primary)] hover:bg-white"
              >
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--clr-theme-primary)]">
                  {country.systemLabel}
                </p>
                <h2 className="mt-3 text-xl! font-bold text-slate-900!">{level}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Open all {subject.title.toLowerCase()} worksheet topics for{" "}
                  {level}.
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
