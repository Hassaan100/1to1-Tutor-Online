import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getCountry,
  countries,
  curriculumSubjects,
} from "@/components/curriculum/countries";
import {
  FaDna,
  FaFlask,
  FaBookOpen,
  FaAtom,
  FaCalculator,
  FaBolt,
  FaArrowRight,
  FaChevronRight,
} from "react-icons/fa";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country: code } = await params;
  const country = getCountry(code);
  return {
    title: country
      ? `${country.name} Curriculum | 1to1 Tutor Online`
      : "Curriculum | 1to1 Tutor Online",
    description: country
      ? `Explore ${country.name} curriculum tutoring across all subjects and grades.`
      : undefined,
  };
}

const subjectIcons: Record<string, { icon: React.ReactNode; bg: string }> = {
  biology: {
    icon: <FaDna className="text-emerald-600" />,
    bg: "bg-emerald-50 border-emerald-100",
  },
  chemistry: {
    icon: <FaFlask className="text-purple-600" />,
    bg: "bg-purple-50 border-purple-100",
  },
  english: {
    icon: <FaBookOpen className="text-amber-600" />,
    bg: "bg-amber-50 border-amber-100",
  },
  "general-science": {
    icon: <FaAtom className="text-teal-600" />,
    bg: "bg-teal-50 border-teal-100",
  },
  mathematics: {
    icon: <FaCalculator className="text-blue-600" />,
    bg: "bg-blue-50 border-blue-100",
  },
  physics: {
    icon: <FaBolt className="text-orange-600" />,
    bg: "bg-orange-50 border-orange-100",
  },
};

export default async function CountryCurriculumPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country: code } = await params;
  const country = getCountry(code);
  if (!country) notFound();

  return (
    <main className="min-h-screen bg-[#f8fafc]">
      {/* Hero Header Banner */}
      <section className="relative border-b border-slate-200/80 bg-white py-8 sm:py-10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-4"
          >
            <Link
              href="/"
              className="hover:text-[var(--clr-theme-secondary)] transition-colors"
            >
              Home
            </Link>
            <FaChevronRight className="text-[9px] text-slate-400" />
            <Link
              href="/curriculum"
              className="hover:text-[var(--clr-theme-secondary)] transition-colors"
            >
              Curriculum
            </Link>
            <FaChevronRight className="text-[9px] text-slate-400" />
            <span className="font-semibold text-[#10386D]">
              {country.name}
            </span>
          </nav>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="relative flex h-11 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 shadow-2xs">
                <Image
                  src={country.flagImage}
                  alt={`${country.name} flag`}
                  width={64}
                  height={44}
                  className="h-full w-full object-cover"
                  unoptimized
                />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#108E85]/10 px-3 py-0.5 mb-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#108E85]" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#108E85]">
                    National & International Curriculum
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#10386D]">
                  {country.name} Curriculum
                </h1>
                <p className="mt-1 max-w-2xl text-xs sm:text-sm leading-relaxed text-slate-600">
                  {country.curriculum}. Explore our 6 specialized subjects mapped to {country.name} {country.systemLabel.toLowerCase()} levels.
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#10386D] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#108E85] hover:shadow-md"
              >
                <span>Book a Free Consultation</span>
                <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Subjects Section */}
      <section className="py-10 sm:py-14">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#108E85]/10 px-3 py-0.5 mb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#108E85]" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#108E85]">
                  Core Academic Subjects
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#10386D]">
                Choose a Subject to View Skills & Topics
              </h2>
            </div>
            <p className="text-xs text-slate-500 max-w-md">
              Each subject provides interactive {country.systemLabel}-wise syllabus topics, learning objectives, and custom lesson plans.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 lg:gap-6">
            {curriculumSubjects.map((subj) => {
              const iconData = subjectIcons[subj.slug] || {
                icon: <FaAtom className="text-teal-600" />,
                bg: "bg-teal-50 border-teal-100",
              };
              return (
                <Link
                  key={subj.slug}
                  href={`/curriculum/${country.code}/${subj.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#108E85]/50 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border ${iconData.bg} text-lg sm:text-xl shadow-2xs transition-transform duration-300 group-hover:scale-105`}
                      >
                        {iconData.icon}
                      </div>
                      <span className="text-[11px] font-bold font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {subj.shortCode || "SUB"}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg sm:text-xl font-bold tracking-tight text-[#10386D] transition-colors group-hover:text-[#108E85]">
                      {subj.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                      {subj.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-3.5">
                    <span className="text-xs font-semibold text-[#108E85]">
                      Explore {subj.title} Topics
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-all duration-300 group-hover:bg-[#108E85] group-hover:text-white group-hover:translate-x-0.5">
                      <FaArrowRight className="text-[10px]" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Switch Country Footer Bar */}
      <section className="border-t border-slate-200/90 bg-white py-10">
        <div className="container mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h3 className="text-base sm:text-lg font-bold text-[#10386D]">
            Looking for another country&apos;s curriculum?
          </h3>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            {countries.map((c) => (
              <Link
                key={c.code}
                href={`/curriculum/${c.code}`}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  c.code === country.code
                    ? "bg-[#10386D] text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#108E85] hover:text-[#108E85]"
                }`}
              >
                <Image
                  src={c.flagImage}
                  alt={c.name}
                  width={18}
                  height={12}
                  className="h-3 w-4.5 object-cover rounded-2xs"
                  unoptimized
                />
                <span>{c.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
