import type { Metadata } from "next";
import Image from "next/image";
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

function buildLevelActivities(
  subjectTitle: string,
  level: string,
  topics: string[],
) {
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
      title: "Worksheet Details | 1to1 Tutor Online",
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

          <Link
            href={`/curriculum/${country.code}/worksheets/${subject.slug}`}
            className="transition-colors hover:text-[var(--clr-theme-primary)]"
          >
            {subject.title} worksheets
          </Link>

          <span className="text-slate-300">/</span>

          <span>{level}</span>
        </div> */}

        {/* =====================================================
            HERO
        ====================================================== */}
        <section className="mt-6 rounded-[2rem] border border-slate-100 bg-white px-6 py-7 shadow-[0_10px_40px_rgba(15,23,42,0.04)] sm:px-10 sm:py-9">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--clr-theme-primary)]">
            {country.name} {country.systemLabel}
          </p>

          <h1 className="mt-3 text-3xl! font-bold leading-tight text-slate-900! sm:text-4xl! lg:text-5xl!">
            {level} {subject.title} Worksheets
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-500 sm:text-lg">
            Here are the {subject.title.toLowerCase()} worksheet areas for{" "}
            {level}. Everything on this page is focused on the selected country,
            subject, and class level.
          </p>

          {/* Hero Buttons */}
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/curriculum/${country.code}/worksheets/${subject.slug}`}
              className="theme-btn inline-flex rounded-full px-6 py-3 font-bold text-white"
            >
              <span className="mr-2">←</span>
              Back to all levels
            </Link>

            <Link
              href={`/pricing?country=${country.code}&subject=${subject.slug}&level=${levelSlug}&resource=learning-plan`}
              className="theme-btn inline-flex rounded-full px-6 py-3 font-bold text-white"
            >
              Get a Learning Plan
              <span className="ml-2">→</span>
            </Link>
          </div>
        </section>

        {/* =====================================================
            MAIN CONTENT
        ====================================================== */}
        <section className="mt-6 rounded-[2rem] border border-slate-100 bg-white p-5 shadow-[0_10px_40px_rgba(15,23,42,0.04)] sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[310px_minmax(0,1fr)]">
            {/* =================================================
                SIDEBAR
            ================================================== */}
            <aside className="lg:border-r lg:border-slate-100 lg:pr-7">
              <div className="lg:sticky lg:top-6">
                <div className="overflow-hidden rounded-2xl bg-[#fff8f5]">
                  {/* Sidebar Header */}
                  <div className="bg-[var(--clr-theme-primary)] px-4 py-3">
                    <p className="text-sm font-bold text-white">
                      {subject.title} Worksheets
                    </p>
                  </div>

                  {/* Dynamic Levels */}
                  <nav className="p-2">
                    {country.levels.map((itemLevel) => {
                      const itemSlug = slugifyCurriculumLevel(itemLevel);

                      const isCurrent = itemSlug === levelSlug;

                      return (
                        <Link
                          key={itemLevel}
                          href={`/curriculum/${country.code}/worksheets/${subject.slug}/${itemSlug}`}
                          className={`
                            group
                            flex
                            w-full
                            items-center
                            justify-between
                            border-b
                            border-[#f2e6e0]
                            px-3
                            py-2.5
                            text-sm
                            font-semibold
                            transition-all
                            last:border-b-0
                            ${
                              isCurrent
                                ? "bg-[#FEEDE6] text-[var(--clr-theme-primary)]"
                                : "text-slate-600 hover:bg-[#FEEDE6] hover:text-[var(--clr-theme-primary)]"
                            }
                          `}
                        >
                          <span>{itemLevel}</span>

                          <span
                            className={`
                              transition-all
                              ${
                                isCurrent
                                  ? "translate-x-0 opacity-100"
                                  : "translate-x-[-4px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                              }
                            `}
                          >
                            →
                          </span>
                        </Link>
                      );
                    })}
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
                    href={`/curriculum/${country.code}/worksheets/${subject.slug}`}
                    className="underline underline-offset-4 transition-colors hover:text-[var(--clr-theme-primary)]"
                  >
                    {subject.title} Worksheets
                  </Link>

                  <span>›</span>

                  <span className="text-slate-500">{level}</span>
                </div>

                <h2 className="mt-3 text-2xl! font-bold text-slate-900! sm:text-3xl!">
                  {level} {subject.title} Topics
                </h2>

                <p className="mt-3 max-w-3xl leading-7 text-slate-500">
                  Explore the key {subject.title.toLowerCase()} areas covered at
                  the {level} level. Choose a topic below to explore the
                  available learning resources.
                </p>
              </div>

              {/* =================================================
                  TOPIC LINKS
              ================================================== */}
              <div className="mt-8">
                <h3 className="text-lg! font-bold text-slate-900!">
                  Choose a {level} topic
                </h3>

                <div className="mt-4 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                  {activities.map((activity) => (
                    <div key={activity.title} className="group">
                      <Link
                        href="#learning-plan"
                        className="
                          inline-flex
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
                        {activity.title}

                        <span className="ml-2 text-[var(--clr-theme-primary)] opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100">
                          →
                        </span>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* =================================================
                  LEARNING PLAN FEATURE
              ================================================== */}
              <div id="learning-plan" className="mt-40">
                <div className="grid items-center gap-7 overflow-hidden rounded-[1.5rem] border border-[#F5E8E2] bg-[#fffaf7] p-5 sm:p-7 md:grid-cols-[1fr_270px]">
                  {/* Content */}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--clr-theme-primary)]">
                      Learning Plan
                    </p>

                    <h3 className="mt-2 text-xl! font-bold text-slate-900! sm:text-2xl!">
                      Plan your {level} {subject.title} learning
                    </h3>

                    <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
                      Follow a structured learning plan designed to help
                      learners build their {subject.title.toLowerCase()} skills
                      step by step. Get a clear path for what to learn,
                      practise, and improve at the {level} level.
                    </p>

                    <Link
                      href={`/pricing?country=${country.code}&subject=${subject.slug}&level=${levelSlug}&resource=learning-plan`}
                      className="theme-btn mt-5 inline-flex rounded-full px-5 py-3 font-bold text-white"
                    >
                      View Learning Plan
                      <span className="ml-2">→</span>
                    </Link>
                  </div>

                  {/* Learning Plan Image */}
                  <div className="relative mx-auto aspect-[4/3] w-full max-w-[270px] overflow-hidden rounded-xl bg-white">
                    <Image
                      src="/assets/img/learningplan.png"
                      alt={`${level} ${subject.title} learning plan`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* =================================================
                  WHAT YOU WILL PRACTICE
              ================================================== */}
              {/* <div className="mt-10 border-t border-slate-100 pt-8">
                <h3 className="text-xl! font-bold text-slate-900!">
                  What you will practice
                </h3>

                <div className="mt-5 space-y-6">
                  {activities.map((activity, index) => (
                    <article
                      key={`detail-${activity.title}`}
                      className="border-b border-slate-100 pb-5 last:border-b-0"
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FEEDE6] text-sm font-bold text-[var(--clr-theme-primary)]">
                          {index + 1}
                        </span>

                        <div>
                          <h4 className="text-base! font-bold text-slate-900!">
                            {activity.title}
                          </h4>

                          <p className="mt-1 text-sm leading-6 text-slate-500">
                            {activity.description}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div> */}

              {/* =================================================
                  FINAL CTA
              ================================================== */}

              <div className="mt-10 border-t border-slate-100 pt-8">
                <div className="flex flex-col gap-2! items-start justify-between  rounded-[1.5rem] bg-[var(--clr-theme-primary)] px-4 py-4 sm:flex-row sm:items-center sm:px-7 sm:py-6">
                  {/* CTA Content */}
                  <div className="max-w-2xl">
                    <p className="text-xs! font-bold uppercase tracking-[0.16em] text-white">
                      1to1 TutorOnline
                    </p>

                    <h3 className="mt-1.5 text-xl! font-bold text-white! sm:text-2xl!">
                      Need extra help with {subject.title.toLowerCase()}?
                    </h3>
                  </div>

                  {/* CTA Button */}
                  <Link
                    href={`/contact?country=${country.code}`}
                    className=" theme-btn
        inline-flex
        shrink-0
        items-center
        rounded-full
        bg-white
        
        px-5
        py-3
        text-sm
        font-bold
        text-[var(--clr-theme-primary)]!
        before:hidden!
        after:hidden!
       
        transition-all
        duration-200
        hover:-translate-y-0.5
        hover:shadow-lg
        sm:px-6
      "
                  >
                    Book a consultation
                    <span className="ml-2">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
