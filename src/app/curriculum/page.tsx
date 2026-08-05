import type { Metadata } from "next";
import Link from "next/link";
import CountriesWeServe from "@/components/curriculum/CountriesWeServe";

export const metadata: Metadata = {
  title: "Curriculum | 1to1 Online Tutor",
  description:
    "Find personalised tutoring for your curriculum and exam pathway.",
};

export default function CurriculumPage() {
  return (
    <main className="bg-white text-slate-900">
      <section className="border-b border-slate-100 bg-[#f5f8fd] px-3 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1120px] items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--clr-theme-primary)]">
              Curriculum support
            </p>
            <h1 className="mt-5 max-w-2xl !text-4xl font-bold !leading-tight !text-slate-900 sm:!text-5xl">
              Learn with the right support for your curriculum.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              One-to-one online tutoring designed around your school, your
              subjects, and your goals.
            </p>
            <Link
              href="#countries"
              className="theme-btn mt-8 inline-flex rounded-full px-7 py-3 font-bold"
            >
              Choose your country <span className="ml-2">↓</span>
            </Link>
          </div>
          <div className="rounded-3xl bg-[var(--clr-theme-primary)] p-3 shadow-xl sm:p-7">
            <div className="rounded-2xl bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                Your learning plan
              </p>
              <h2 className="mt-2 !text-2xl font-bold !text-slate-900">
                Built around your goals.
              </h2>
              <div className="mt-6 space-y-3">
                {[
                  ["1", "Match your curriculum"],
                  ["2", "Meet an expert tutor"],
                  ["3", "Make steady progress"],
                ].map(([number, title]) => (
                  <div
                    key={number}
                    className="flex items-center gap-3 rounded-xl bg-[#f5f8fd] p-3"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--clr-theme-primary)] text-sm font-bold text-white">
                      {number}
                    </span>
                    <span className="text-sm font-semibold text-slate-700">
                      {title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <div id="countries">
        <CountriesWeServe standalone />
      </div>
      <section className="bg-white px-5 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1120px] text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--clr-theme-primary)]">
            Why 1to1 tutoring
          </p>
          <h2 className="mt-3 !text-3xl font-bold !text-slate-900 sm:!text-4xl">
            Simple, personal, effective.
          </h2>
          <div className="mt-10 grid gap-4 text-left md:grid-cols-3">
            {[
              [
                "01",
                "Personal lessons",
                "Every lesson is focused on one learner’s needs.",
              ],
              ["02", "Expert tutors", "Learn from caring subject specialists."],
              [
                "03",
                "Flexible online",
                "Study at a time and place that suits you.",
              ],
            ].map(([number, title, text]) => (
              <article key={number} className="rounded-2xl bg-[#f5f8fd] p-6">
                <span className="text-sm font-bold text-[var(--clr-theme-primary)]">
                  {number}
                </span>
                <h3 className="mt-4 !text-xl font-bold !text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="px-5 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto flex max-w-[1120px] flex-col items-start justify-between gap-6 rounded-2xl bg-[var(--clr-theme-primary)] p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="!text-2xl font-bold !text-white">
              Need help choosing the right support?
            </h2>
            <p className="mt-2 !text-white/75">
              Talk to our team about your learner’s goals.
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-white px-6 py-3 font-bold text-black"
          >
            Contact us →
          </Link>
        </div>
      </section>
    </main>
  );
}
