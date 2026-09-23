import type { Metadata } from "next";
import Image from "next/image";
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
      title: "Worksheets | 1to1 Tutor Online",
    };
  }

  return {
    title: `${subject.title} Worksheets in ${country.name} | 1to1 Tutor Online`,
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
      <div className="mx-auto max-w-full">
        {/* =====================================================
            BREADCRUMB
        ====================================================== */}
        {/* <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-500">
          <Link
            href="/curriculum"
            className="transition-colors hover:text-[var(--clr-theme-primary)]"
          >
            Curriculum
          </Link>

          <span className="text-slate-300">/</span>

          <Link
            href={`/curriculum/${country.code}`}
            className="transition-colors hover:text-[var(--clr-theme-primary)]"
          >
            {country.name}
          </Link>

          <span className="text-slate-300">/</span>

          <span className="text-slate-500">{subject.title} worksheets</span>
        </div> */}

        {/* =====================================================
            HERO / HEADER
        ====================================================== */}
        <section className="mt-6 overflow-hidden rounded-[2rem] border border-slate-100 bg-white px-6 py-7 shadow-[0_10px_40px_rgba(15,23,42,0.04)] sm:px-10 sm:py-9">
          {/* Country */}
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--clr-theme-primary)]">
            {country.name}
          </p>

          {/* Title */}
          <h1 className="mt-3 text-3xl! font-bold leading-tight text-slate-900! sm:text-4xl! lg:text-5xl!">
            {subject.title} Worksheets
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-500 sm:text-lg">
            Choose a {country.systemLabel.toLowerCase()} below to see all{" "}
            {subject.title.toLowerCase()} content for that level. This page only
            shows {subject.title.toLowerCase()} worksheets for {country.name}.
          </p>

          {/* Buttons */}
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/curriculum/${country.code}`}
              className="theme-btn inline-flex rounded-full px-6 py-3 font-bold text-white"
            >
              <span className="mr-2">←</span>
              Back to subjects
            </Link>

            <Link
              href={`/pricing?country=${country.code}&subject=${subject.slug}&resource=learning-plan`}
              className="theme-btn inline-flex rounded-full px-6 py-3 font-bold text-white"
            >
              View Learning Plans
              <span className="ml-2">→</span>
            </Link>
          </div>
        </section>

        {/* =====================================================
            MAIN CONTENT
        ====================================================== */}
        <section className="mt-6 rounded-[2rem] border border-slate-100 bg-white p-5 shadow-[0_10px_40px_rgba(15,23,42,0.04)] sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[205px_minmax(0,1fr)]">
            {/* =================================================
                LEFT SIDEBAR
            ================================================== */}
            <aside className="lg:border-r lg:border-slate-100 lg:pr-7">
              <div className="lg:sticky lg:top-6">
                <div className="rounded-2xl bg-[var(--clr-theme-primary)]! p-4">
                  <p className="text-sm font-bold text-white">
                    {subject.title} Worksheets
                  </p>

                  <p className="mt-1 text-xs leading-5 text-white">
                    Choose your level
                  </p>

                  <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:gap-0">
                    {country.levels.map((level) => (
                      <Link
                        key={level}
                        href={`/curriculum/${country.code}/worksheets/${subject.slug}/${slugifyCurriculumLevel(level)}`}
                        className="
                          inline-flex
                          w-fit
                          border-b
                          border-transparent
                          py-2
                          text-sm
                          font-semibold
                          text-white
                          transition-all
                          hover:border-[var(--clr-theme-primary)]
                          hover:text-[var(--clr-theme-primary)]
                          lg:w-full
                        "
                      >
                        {level}
                      </Link>
                    ))}
                  </nav>
                </div>
              </div>
            </aside>

            {/* =================================================
                MAIN AREA
            ================================================== */}
            <div className="min-w-0">
              {/* Main Intro */}
              <div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
                  <Link
                    href={`/curriculum/${country.code}`}
                    className="underline underline-offset-4 transition-colors hover:text-[var(--clr-theme-primary)]"
                  >
                    {country.name}
                  </Link>

                  <span>›</span>

                  <span>{subject.title}</span>
                </div>

                <h2 className="mt-3 text-2xl! font-bold text-slate-900! sm:text-3xl!">
                  {subject.title} worksheets by{" "}
                  {country.systemLabel.toLowerCase()}
                </h2>

                <p className="mt-3 max-w-3xl leading-7 text-slate-500">
                  Explore {subject.title.toLowerCase()} worksheets for every{" "}
                  {country.systemLabel.toLowerCase()} level. Select a level
                  below to view the available worksheet topics and resources.
                </p>
              </div>

              {/* =================================================
                  LEVEL LINKS
              ================================================== */}
              <div className="mt-8">
                <h3 className="text-lg! font-bold text-slate-900!">
                  {subject.title} worksheets by level
                </h3>

                <div className="mt-4 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                  {country.levels.map((level) => (
                    <Link
                      key={level}
                      href={`/curriculum/${country.code}/worksheets/${subject.slug}/${slugifyCurriculumLevel(level)}`}
                      className="
                        group
                        inline-flex
                        w-fit
                        items-center
                        border-b
                        border-slate-300
                        pb-1
                        text-[15px]
                        font-semibold
                        text-slate-700
                        transition-all
                        hover:border-[var(--clr-theme-primary)]
                        hover:text-[var(--clr-theme-primary)]
                      "
                    >
                      {level}

                      <span className="ml-2 opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100">
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* =================================================
                  WORKSHEET IMAGE
              ================================================== */}
              <div className="mt-20">
                <div className="overflow-hidden rounded-2xl border border-slate-100 bg-[#fffaf7] p-4 sm:p-6">
                  <div className="grid items-center gap-6 md:grid-cols-[1fr_280px]">
                    {/* Text */}
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--clr-theme-primary)]">
                        Worksheet Practice
                      </p>

                      <h3 className="mt-2 text-xl! font-bold text-slate-900! sm:text-2xl!">
                        Practice, learn and improve
                      </h3>

                      <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
                        Browse worksheets designed to support learners at
                        different levels. Choose a level above to explore the
                        available {subject.title.toLowerCase()} resources.
                      </p>

                      <Link
                        href={`/curriculum/${country.code}/worksheets/${subject.slug}`}
                        className="theme-btn mt-5 inline-flex rounded-full px-5 py-3 font-bold text-white"
                      >
                        Explore Worksheets
                        <span className="ml-2">→</span>
                      </Link>
                    </div>

                    {/* Image */}
                    <div className="relative mx-auto aspect-[4/3] w-full max-w-[280px] overflow-hidden rounded-xl bg-white">
                      <Image
                        src="/assets/img/worksheet.png"
                        alt={`${subject.title} worksheet`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* =================================================
                  LEARNING PLAN
              ================================================== */}
              <div className="mt-8 border-t border-slate-100 pt-7">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--clr-theme-primary)]">
                  Learning Plan
                </p>

                <h3 className="mt-2 text-xl! font-bold text-slate-900!">
                  Want a structured learning plan?
                </h3>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                  Explore learning plans for {subject.title.toLowerCase()} and
                  help learners follow a clear step-by-step learning path.
                </p>

                <Link
                  href={`/pricing?country=${country.code}&subject=${subject.slug}&resource=learning-plan`}
                  className="theme-btn mt-5 inline-flex rounded-full px-6 py-3 font-bold text-white"
                >
                  View Learning Plans
                  <span className="ml-2">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
