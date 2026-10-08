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

const subjectIcons: Record<string, React.ReactNode> = {
  biology: <FaDna className="text-emerald-500" />,
  chemistry: <FaFlask className="text-purple-500" />,
  english: <FaBookOpen className="text-amber-500" />,
  "general-science": <FaAtom className="text-cyan-500" />,
  mathematics: <FaCalculator className="text-blue-500" />,
  physics: <FaBolt className="text-orange-500" />,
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
    <main className="min-h-screen bg-[#f7f9fd]">
      {/* Hero Banner */}
      <section className="border-b border-[#e5ebf2] bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="container mx-auto max-w-7xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Link href="/" className="hover:text-[var(--clr-theme-secondary)]">Home</Link>
            <span>/</span>
            <Link href="/curriculum" className="hover:text-[var(--clr-theme-secondary)]">Curriculum</Link>
            <span>/</span>
            <span className="font-semibold text-[var(--clr-theme-primary)]">{country.name}</span>
          </nav>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
                <Image
                  src={country.flagImage}
                  alt={`${country.name} flag`}
                  width={80}
                  height={56}
                  className="h-full w-full object-cover"
                  unoptimized
                />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[var(--clr-theme-secondary)]">
                  National & International Curriculum
                </span>
                <h1 className="mt-1 font-['Oswald'] text-3xl font-bold tracking-tight text-[#012454] sm:text-4xl lg:text-5xl">
                  {country.name.toUpperCase()} CURRICULUM
                </h1>
                <p className="mt-2 max-w-2xl font-['Inter'] text-sm leading-relaxed text-slate-600 sm:text-base">
                  {country.curriculum}. Browse our 6 specialized subjects mapped to {country.name} {country.systemLabel.toLowerCase()} levels.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--clr-theme-primary)] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[var(--clr-theme-secondary)]"
            >
              <span>Book a Free Consultation</span>
              <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6 Subjects Section */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--clr-theme-secondary)]">
                Core Academic Subjects
              </span>
              <h2 className="mt-1 font-['Oswald'] text-2xl font-bold text-[#012454] sm:text-3xl">
                Choose a Subject to View Skills & Topics
              </h2>
            </div>
            <p className="text-xs text-slate-500 max-w-md">
              Each subject provides interactive {country.systemLabel}-wise syllabus topics, learning objectives, and custom lesson plans.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {curriculumSubjects.map((subj) => {
              const icon = subjectIcons[subj.slug] || <FaAtom className="text-teal-600" />;
              return (
                <Link
                  key={subj.slug}
                  href={`/curriculum/${country.code}/${subj.slug}`}
                  className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[var(--clr-theme-secondary)] hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6fbf6] text-2xl shadow-inner transition-transform duration-300 group-hover:scale-110">
                        {icon}
                      </div>
                      <span className="text-xs font-bold font-mono text-slate-400 bg-slate-100 px-2.5 py-1 rounded-md">
                        {subj.shortCode || "SUB"}
                      </span>
                    </div>

                    <h3 className="mt-5 font-['Oswald'] text-2xl font-bold tracking-wide text-[#012454] transition-colors group-hover:text-[var(--clr-theme-secondary)]">
                      {subj.title}
                    </h3>
                    <p className="mt-2 font-['Inter'] text-sm leading-relaxed text-slate-600">
                      {subj.description}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-xs font-bold text-[var(--clr-theme-secondary)]">
                      Explore {subj.title} Topics
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-[#012454] transition-all duration-300 group-hover:bg-[var(--clr-theme-secondary)] group-hover:text-white group-hover:translate-x-1">
                      <FaArrowRight className="text-xs" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Switch Country Footer */}
      <section className="border-t border-slate-200 bg-white py-12">
        <div className="container mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h3 className="font-['Oswald'] text-xl font-bold text-[#012454]">
            Looking for another country&apos;s curriculum?
          </h3>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {countries.map((c) => (
              <Link
                key={c.code}
                href={`/curriculum/${c.code}`}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold shadow-xs transition-all ${
                  c.code === country.code
                    ? "bg-[#012454] text-white ring-2 ring-[var(--clr-theme-secondary)]"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[var(--clr-theme-secondary)] hover:text-[var(--clr-theme-secondary)]"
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
