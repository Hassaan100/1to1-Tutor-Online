"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type {
  CountryCurriculum,
  CurriculumSubject,
} from "@/components/curriculum/countries";

interface CurriculumCountryExplorerProps {
  country: CountryCurriculum;
  subjects: CurriculumSubject[];
}

export default function CurriculumCountryExplorer({
  country,
  subjects,
}: CurriculumCountryExplorerProps) {
  const [activeSubjectSlug, setActiveSubjectSlug] = useState<string | null>(
    null,
  );

  const activeSubject =
    subjects.find((subject) => subject.slug === activeSubjectSlug) ?? null;

  return (
    <section className="mt-6 rounded-[2rem] border border-slate-100 bg-white p-5 shadow-[0_10px_40px_rgba(15,23,42,0.04)] sm:mt-8 sm:p-8 lg:p-10 ">
      {/* Header */}
      <div className="max-w-3xl">
        <h2 className="text-2xl! font-bold leading-tight text-slate-900! sm:text-3xl!">
          Browse subjects, worksheets, and learning plans
        </h2>

        <p className="mt-3 text-base leading-7 text-slate-500">
          Pick a subject first, then explore worksheets and learning plans
          designed around the {country.name} curriculum.
        </p>
      </div>

      {/* Subject Tabs */}
      <div
        className="mt-7 flex flex-wrap gap-3"
        role="tablist"
        aria-label="Subjects"
      >
        {subjects.map((subject) => {
          const isActive = subject.slug === activeSubjectSlug;

          return (
            <button
              key={subject.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveSubjectSlug(subject.slug)}
              className={`
                theme-btn
                inline-flex items-center
                rounded-full
                px-6 py-3
                font-bold
                hover:-translate-y-0.5
                 after:hidden!
                  before:hidden!
                sm:py-3.5
                ${isActive ? "text-white" : "bg-[var(--clr-theme-secondary)]!  "}
              `}
            >
              {subject.title}
              <span className="ml-2">→</span>
            </button>
          );
        })}
      </div>

      {/* Empty State */}
      {!activeSubject && (
        <div className="mt-8 rounded-[1.75rem] bg-[#FFFDFC] px-6 py-10 text-center sm:px-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FEEDE6] text-xl">
            📚
          </div>

          <h3 className="mt-4 text-xl! font-bold text-slate-900!">
            Choose a subject
          </h3>

          <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-500">
            Select a subject above to see its worksheets and learning plan.
          </p>
        </div>
      )}

      {/* Active Subject */}
      {activeSubject && (
        <div className="mt-8 rounded-[1.75rem] bg-[#FFFDFC] p-4 sm:p-6 lg:p-7">
          {/* Subject Intro */}
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--clr-theme-primary)]">
              {country.name} Curriculum
            </span>

            <h3 className="mt-2 text-2xl! font-bold text-slate-900! sm:text-3xl!">
              {activeSubject.title}
            </h3>

            <p className="mt-3 leading-7 text-slate-500">
              {activeSubject.description}
            </p>
          </div>

          {/* Main Cards */}
          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {/* Worksheet */}
            <div className="group overflow-hidden rounded-[1.5rem] border border-[#F7E9E3] bg-white shadow-[0_8px_25px_rgba(15,23,42,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(15,23,42,0.07)]">
              <div className="relative h-48 overflow-hidden bg-[#FFF1EB] sm:h-56">
                <Image
                  src="/assets/img/worksheet.png"
                  alt={`${activeSubject.title} worksheets`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5 sm:p-6">
                <h4 className="text-xl! font-bold text-slate-900!">
                  {activeSubject.title} Worksheets
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Practice key skills with worksheets created for the{" "}
                  {country.systemLabel} curriculum.
                </p>

                {/* Levels */}
                {/* <div className="mt-4 flex flex-wrap gap-2">
                  {country.levels.slice(0, 6).map((level) => (
                    <span
                      key={`${activeSubject.slug}-${level}`}
                      className="rounded-full bg-[#FEEDE6] px-3.5 py-1.5 text-xs font-semibold text-slate-600"
                    >
                      {level}
                    </span>
                  ))}
                </div> */}

                {/* Subject Button */}
                <Link
                  href={`/curriculum/${country.code}/${activeSubject.slug}`}
                  className="theme-btn mt-6 inline-flex rounded-full px-6 py-3 font-bold text-white"
                >
                  Explore {activeSubject.title}
                  <span className="ml-2">→</span>
                </Link>
              </div>
            </div>

            {/* Learning Plan */}
            <div className="group overflow-hidden rounded-[1.5rem] border border-[#F7E9E3] bg-white shadow-[0_8px_25px_rgba(15,23,42,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(15,23,42,0.07)]">
              <div className="relative h-48 overflow-hidden bg-[#FFF1EB] sm:h-56">
                <Image
                  src="/assets/img/learningplan.png"
                  alt={`${activeSubject.title} learning plan`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5 sm:p-6">
                <h4 className="text-xl! font-bold text-slate-900!">
                  {activeSubject.title} Learning Plan
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Follow a simple step-by-step learning plan to help learners
                  build their skills with confidence.
                </p>

                {/* Learning Plan Button */}
                <Link
                  href={`/pricing?country=${country.code}&subject=${activeSubject.slug}&resource=learning-plan`}
                  className="theme-btn mt-6 inline-flex rounded-full px-6 py-3 font-bold text-white"
                >
                  View Learning Plan
                  <span className="ml-2">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
