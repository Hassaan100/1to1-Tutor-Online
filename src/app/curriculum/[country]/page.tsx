import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CurriculumCountryExplorer from "@/components/curriculum/CurriculumCountryExplorer";
import {
  countries,
  curriculumSubjects,
  getCountry,
  getCountryCurriculum,
} from "@/components/curriculum/countries";

export function generateStaticParams() {
  return countries.map(({ code }) => ({ country: code }));
}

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
      ? `Explore ${country.name} curriculum tutoring and one-to-one academic support.`
      : undefined,
  };
}

export default async function CountryCurriculumPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country: code } = await params;
  const country = getCountry(code);
  const countryCurriculum = getCountryCurriculum(code);
  if (!country) notFound();
  if (!countryCurriculum) notFound();
  return (
    <main className="min-h-screen bg-[#f6f9fe] ">
      <div className="mx-auto max-w-full">
        {/* <Link
          href="/curriculum"
          className="text-sm font-bold text-[var(--clr-theme-primary)]"
        >
          ← All countries
        </Link> */}
        <section className="relative mt-6 overflow-hidden  bg-[var(--clr-theme-primary)] p-6 text-white shadow-xl sm:mt-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
          <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center">
            <div className="flex h-28 w-32 shrink-0 items-center justify-center rounded-2xl bg-white p-4 shadow-sm">
              <img
                src={country.flagImage}
                alt={`${country.name} flag`}
                className="h-auto w-full rounded-lg shadow-sm"
              />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-white">
                Curriculum support in
              </p>
              <h1 className="mt-2 text-4xl! font-bold text-white! sm:text-5xl!">
                {country.name}
              </h1>
              <p className="mt-3 max-w-2xl text-lg text-white/80!">
                {country.curriculum}
              </p>
            </div>
          </div>
          {/* <div className="relative mt-10 grid grid-cols-2 gap-3 border-t border-white/15 pt-7 sm:grid-cols-4">
            <div>
              <p className="text-2xl font-bold! text-white">1:1</p>
              <p className="mt-1 text-sm text-white">Personal tuition</p>
            </div>
            <div>
              <p className="text-2xl font-bold! text-white">100%</p>
              <p className="mt-1 text-sm text-white">Flexible online</p>
            </div>
            <div>
              <p className="text-2xl font-bold! text-white">Expert</p>
              <p className="mt-1 text-sm text-white">Qualified tutors</p>
            </div>
            <div>
              <p className="text-2xl font-bold! text-white">Anytime</p>
              <p className="mt-1 text-sm text-white">Global support</p>
            </div>
          </div> */}
        </section>
        {/* <section className="mt-5 rounded-3xl bg-white p-6 shadow-sm sm:mt-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--clr-theme-primary)]">
                A better way to learn
              </p>
              <h2 className="mt-3 text-2xl! font-bold text-slate-900! sm:text-3xl!">
                Personalised learning for every student
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Our expert tutors provide flexible one-to-one lessons designed
                around your child’s school, goals, current level, and exam
                pathway. Every session is focused, engaging, and built to create
                real progress.
              </p>
              <Link
                href={`/contact?country=${country.code}`}
                className="theme-btn mt-7 inline-flex rounded-full px-6 py-3 font-bold text-white"
              >
                Book a consultation <span className="ml-2">→</span>
              </Link>
            </div>
            <div className="rounded-2xl bg-[var(--clr-theme-primary-3)]/10 p-6">
              <h2 className="text-xl! font-bold text-slate-900!">
                Available subjects
              </h2>
              <ul className="mt-4 space-y-3 text-slate-700">
                {country.subjects.map((subject) => (
                  <li key={subject} className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--clr-theme-primary)] text-xs font-bold text-white">
                      ✓
                    </span>
                    {subject}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section> */}
        <div className="w-[90vw] m-auto ">
          <CurriculumCountryExplorer
            country={countryCurriculum}
            subjects={curriculumSubjects}
          />
          <section className="mt-5 rounded-3xl bg-white p-6 shadow-sm sm:mt-6 sm:p-10 ">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--clr-theme-primary)]">
                Simple start
              </p>
              <h2 className="mt-3 text-2xl! font-bold text-slate-900! sm:text-3xl!">
                How your learning journey works
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-slate-600">
                A clear, supportive path from your first conversation to
                confident progress.
              </p>
            </div>
            <div className="mt-9 grid gap-6 md:grid-cols-3">
              {[
                [
                  "01",
                  "Tell us your goals",
                  "Share your child’s level, curriculum, and the areas where they need support.",
                ],
                [
                  "02",
                  "Meet the right tutor",
                  "We match you with a caring subject specialist who fits your learning style.",
                ],
                [
                  "03",
                  "Grow with confidence",
                  "Enjoy focused lessons, regular feedback, and visible progress over time.",
                ],
              ].map(([number, title, text]) => (
                <div
                  key={number}
                  className="relative rounded-2xl border border-slate-100 bg-slate-50 p-6"
                >
                  <span className="text-3xl font-black text-[var(--clr-theme-primary)]/20">
                    {number}
                  </span>
                  <h3 className="mt-4 text-lg! font-bold text-slate-900!">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
