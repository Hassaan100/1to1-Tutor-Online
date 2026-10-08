"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaLongArrowAltRight } from "react-icons/fa";
import { countries } from "@/components/curriculum/countries";

const CountriesWeServe = ({ standalone = false }: { standalone?: boolean }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" as const },
    },
  };

  return (
    <section
      className={`${
        standalone ? "min-h-screen" : ""
      } relative overflow-hidden bg-[#f4f7fc] px-4 py-16 sm:px-6 lg:px-8 lg:py-24`}
      aria-labelledby="countries-we-serve-title"
    >
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-blue-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute -left-32 bottom-20 h-80 w-80 rounded-full bg-teal-200/40 blur-[100px]" />

      <div className="mx-auto w-full max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <span className="text-[#07B79A] font-bold tracking-[0.15em] uppercase text-xs mb-3 block">
            Global Reach
          </span>
          <h2
            id="countries-we-serve-title"
            className="text-[32px] font-extrabold leading-[1.15] tracking-tight text-[#012454] sm:text-4xl lg:text-[46px] ff-heading"
          >
            Support,{" "}
            <span className="relative inline-block text-[var(--clr-theme-secondary)]">
              wherever
            </span>{" "}
            you are.
          </h2>
          <p className="mt-6 text-[15px] leading-relaxed text-slate-600 sm:text-[17px]">
            We connect students and families with expert tutoring across 9
            global learning communities. Find your curriculum today.
          </p>
        </motion.div>

        <motion.div
          className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {countries.map((country) => (
            <motion.article
              key={country.code}
              variants={itemVariants}
              className="group relative flex flex-col justify-between gap-5 rounded-2xl bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-900/5 border border-transparent hover:border-blue-50"
            >
              <div>
                {/* Card Header: Flag & Title */}
                <div className="flex items-center gap-4">
                  <div className="relative flex h-11 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-slate-100 shadow-2xs">
                    <Image
                      src={country.flagImage}
                      alt={`${country.name} flag`}
                      width={64}
                      height={44}
                      className="h-full w-full object-cover"
                      unoptimized
                    />
                  </div>
                  <h3 className="text-2xl! font-bold text-[#012454] ff-heading transition-colors group-hover:text-[var(--clr-theme-secondary)]">
                    {country.name}
                  </h3>
                </div>

                {/* Description */}
                <p className="mt-4 text-sm leading-relaxed text-slate-500">
                  {country.description}
                </p>
              </div>

              {/* Action Area */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--clr-theme-secondary)]">
                  Explore Curriculum
                </span>
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-[#012454] transition-all duration-300 group-hover:bg-[var(--clr-theme-secondary)] group-hover:text-white! group-hover:rotate-[-45deg]"
                  aria-label={`Explore ${country.name} Curriculum`}
                >
                  <FaLongArrowAltRight />
                </span>
              </div>

              {/* Clickable overlay for whole card */}
              <Link
                href={`/curriculum/${country.code}`}
                className="absolute inset-0 z-10"
                aria-label={`Go to ${country.name} Curriculum`}
              >
                <span className="sr-only">Go to {country.name}</span>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {standalone && (
        <div className="mx-auto mt-20 grid w-full max-w-[1320px] gap-6 px-0 sm:px-0 lg:grid-cols-2 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-white p-6 shadow-sm sm:p-8 lg:p-10 border border-slate-100"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--clr-theme-secondary)]">
              Simple start
            </span>
            <h2 className="mt-3 text-left text-2xl! font-bold text-[#012454] sm:text-3xl! ff-heading">
              How your learning journey works
            </h2>
            <div className="mt-6 flex flex-col gap-4 sm:grid sm:grid-cols-3 lg:flex lg:flex-col">
              {[
                "Choose your region & subject",
                "Meet your qualified tutor",
                "Make confident, steady progress",
              ].map((step, index) => (
                <div key={step} className="flex gap-4 items-center">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#07B79A]/10 text-lg font-bold text-[var(--clr-theme-secondary)]">
                    {index + 1}
                  </span>
                  <p className="font-semibold text-slate-700">{step}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-[#012454] p-6 text-white shadow-lg shadow-[#012454]/20 sm:p-8 lg:p-10"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--clr-theme-secondary)]">
              Built around you
            </span>
            <h2 className="mt-3 text-left text-2xl! font-bold text-white! ff-heading">
              Support that fits real life
            </h2>
            <p className="mt-4 text-blue-100/90 leading-relaxed text-sm sm:text-base">
              Flexible scheduling, caring expert tutors, and focused one-to-one
              lessons help every learner feel supported and confident.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--clr-theme-secondary)] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#069c83]"
              >
                Get Started
                <FaLongArrowAltRight />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default CountriesWeServe;
