import Link from "next/link";
import BreadcrumbSection from "@/components/breadcrumb/BreadcrumbSection";
import MainLayout from "@/components/layout/MainLayout";

const steps = [
  {
    number: "01",
    title: "Share your profile",
    text: "Tell us about your teaching experience, your strongest subjects, and the levels you enjoy teaching most.",
  },
  {
    number: "02",
    title: "Meet our team",
    text: "We review your background, discuss your teaching style, and make sure you are a great fit for our learners.",
  },
  {
    number: "03",
    title: "Start teaching online",
    text: "Once approved, you can begin teaching flexible one-to-one online lessons with students who match your expertise.",
  },
];

const highlights = [
  "Flexible online tutoring schedule",
  "Teach students across multiple countries",
  "Focus on one-to-one personalised learning",
  "Work with English, Mathematics, Science, Social Studies, Computing, and Economics learners",
];

export default function BecomeTutorMain() {
  return (
    <MainLayout>
      <BreadcrumbSection title="Become a Tutor" />

      <section className="bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-18">
        <div className="container">
          <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--clr-theme-primary)]">
                Join our tutor team
              </p>
              <h1 className="mt-3 text-4xl! font-extrabold text-slate-900! sm:text-5xl!">
                Teach online and help students grow with confidence
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                We are looking for caring, skilled tutors who can deliver
                engaging one-to-one online lessons and support students across
                different curriculums and learning levels.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact?type=tutor-application"
                  className="theme-btn rounded-full px-7 py-3.5 font-bold"
                >
                  Apply as a Tutor
                </Link>
                <Link
                  href="/curriculum"
                  className="rounded-full border border-slate-200 px-7 py-3.5 font-bold text-slate-700 transition hover:border-[var(--clr-theme-primary)] hover:text-[var(--clr-theme-primary)]"
                >
                  View Curriculum Areas
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border-t-4 border-[var(--clr-theme-primary)] bg-[#f5f8fd] p-6 shadow-[0_22px_55px_rgba(15,63,115,.10)] sm:p-8">
              <h2 className="text-2xl! font-bold text-slate-900!">
                Why join 1to1 TutorOnline?
              </h2>
              <ul className="mt-6 space-y-4 text-slate-700">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--clr-theme-primary)] text-xs font-bold text-white">
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f9fe] px-4 py-12 sm:px-6 lg:px-8 lg:py-18">
        <div className="container">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--clr-theme-primary)]">
              Simple process
            </p>
            <h2 className="mt-3 text-3xl! font-bold text-slate-900! sm:text-4xl!">
              How to become a tutor
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <span className="text-sm font-bold text-[var(--clr-theme-primary)]">
                  {step.number}
                </span>
                <h3 className="mt-4 text-xl! font-bold text-slate-900!">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-18">
        <div className="container">
          <div className="rounded-[2rem] bg-[var(--clr-theme-primary)] p-8 text-white sm:p-10 lg:p-12">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-3xl! font-bold text-white!">
                  Ready to teach with us?
                </h2>
                <p className="mt-3 max-w-2xl text-white/85!">
                  Send your details and our team will contact you about the next
                  step in the tutor application process.
                </p>
              </div>
              <Link
                href="/contact?type=tutor-application"
                className="rounded-full bg-white px-7 py-3.5 font-bold text-slate-900 transition hover:opacity-90"
              >
                Start Your Application
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
