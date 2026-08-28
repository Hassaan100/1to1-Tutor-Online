"use client";

import { useState } from "react";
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
    <section className="mt-5 rounded-3xl bg-white p-6 shadow-sm sm:mt-6 sm:p-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--clr-theme-primary)]">
            Curriculum explorer
          </p>
          <h2 className="mt-3 text-2xl! font-bold text-slate-900! sm:text-3xl!">
            Browse subjects, worksheets, and learning plans
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            Pick a subject first, then switch between worksheets and learning
            plans. The levels below automatically follow the {country.name}{" "}
            system.
          </p>
        </div>
        <div className="rounded-2xl bg-[var(--clr-theme-primary-3)]/10 px-4 py-3 text-sm font-medium text-slate-700">
          {country.name}: {country.systemLabel} system
        </div>
      </div>

      <div
        className="mt-8 flex flex-wrap gap-3"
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
              onClick={() => {
                setActiveSubjectSlug(subject.slug);
              }}
              className={`rounded-full border px-5 py-3 text-sm font-bold transition sm:text-base ${
                isActive
                  ? "border-[var(--clr-theme-primary)] bg-[var(--clr-theme-primary)] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[var(--clr-theme-primary)] hover:text-[var(--clr-theme-primary)]"
              }`}
            >
              {subject.title}
            </button>
          );
        })}
      </div>

      {activeSubject ? (
        <div className="mt-8 rounded-[2rem] border border-slate-100 bg-slate-50 p-5 sm:p-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-2xl! font-bold text-slate-900!">
                {activeSubject.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                {activeSubject.description}
              </p>
            </div>
            <div className="rounded-2xl bg-white px-4 py-3 text-sm font-medium text-slate-700">
              Selected subject: {activeSubject.title}
            </div>
          </div>

          <div
            className="mt-7 inline-flex flex-wrap gap-3"
            role="tablist"
            aria-label="Subject resource types"
          >
            <Link
              href={`/curriculum/${country.code}/worksheets/${activeSubject.slug}`}
              className="rounded-full bg-[var(--clr-theme-primary)] px-5 py-3 text-sm font-bold text-white transition hover:opacity-90 sm:text-base"
            >
              Worksheets
            </Link>
            <Link
              href={`/pricing?country=${country.code}&subject=${activeSubject.slug}&resource=learning-plan`}
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-[var(--clr-theme-primary)] hover:text-[var(--clr-theme-primary)] sm:text-base"
            >
              Learning Plans
            </Link>
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-[1.25fr_.9fr]">
            <div className="rounded-2xl bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
              <h4 className="text-xl! font-bold text-slate-900!">
                {activeSubject.title} worksheets by{" "}
                {country.systemLabel.toLowerCase()}
              </h4>
              <p className="mt-2 text-slate-600">
                Open the worksheet page to browse all{" "}
                {country.systemLabel.toLowerCase()} levels for{" "}
                {activeSubject.title} in {country.name}. Each level will show
                content related only to this subject.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {country.levels.slice(0, 6).map((level) => (
                  <span
                    key={`${activeSubject.slug}-${level}`}
                    className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
                  >
                    {level}
                  </span>
                ))}
              </div>
              <Link
                href={`/curriculum/${country.code}/worksheets/${activeSubject.slug}`}
                className="theme-btn mt-6 inline-flex rounded-full px-6 py-3 font-bold text-white"
              >
                Open {activeSubject.title} Worksheets
              </Link>
            </div>

            <aside className="rounded-2xl bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--clr-theme-primary)]">
                {activeSubject.title} worksheet topics
              </p>
              <ul className="mt-4 space-y-3 text-slate-700">
                {activeSubject.worksheetTopics.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--clr-theme-primary)] text-xs font-bold text-white">
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      ) : (
        <div className="mt-8 rounded-[2rem] border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
          <h3 className="text-xl! font-bold text-slate-900!">
            Choose a subject to continue
          </h3>
          <p className="mt-3 text-slate-600">
            After selecting a subject, two new tabs will appear here: Worksheets
            and Learning Plans.
          </p>
        </div>
      )}
    </section>
  );
}
