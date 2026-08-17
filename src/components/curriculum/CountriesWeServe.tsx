"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaLongArrowAltRight } from "react-icons/fa";

interface Country {
  name: string;
  flag: string;
  flagImage: string;
  description: string;
  slug: string;
}

const countries: Country[] = [
  {
    name: "United Kingdom",
    flag: "🇬🇧",
    flagImage: "https://flagcdn.com/w160/gb.png",
    description: "Online tutoring for UK curriculum and exam prep.",
    slug: "united-kingdom",
  },
  {
    name: "United States",
    flag: "🇺🇸",
    flagImage: "https://flagcdn.com/w160/us.png",
    description: "Personalised support for American learners and tests.",
    slug: "united-states",
  },
  {
    name: "United Arab Emirates",
    flag: "🇦🇪",
    flagImage: "https://flagcdn.com/w160/ae.png",
    description: "Flexible tutoring for international school students.",
    slug: "united-arab-emirates",
  },
  {
    name: "New Zealand",
    flag: "🇳🇿",
    flagImage: "https://flagcdn.com/w160/nz.png",
    description: "Expert online guidance for every learning stage.",
    slug: "new-zealand",
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    flagImage: "https://flagcdn.com/w160/au.png",
    description: "One-to-one support for confidence and better results.",
    slug: "australia",
  },
  {
    name: "Qatar",
    flag: "🇶🇦",
    flagImage: "https://flagcdn.com/w160/qa.png",
    description: "Trusted academic support built around your schedule.",
    slug: "qatar",
  },
];

const countryRoutes: Record<string, string> = {
  "united-kingdom": "gb",
  "united-states": "us",
  "united-arab-emirates": "ae",
  "new-zealand": "nz",
  australia: "au",
  qatar: "qa",
};

const CountriesWeServe = ({ standalone = false }: { standalone?: boolean }) => {
  return (
    <section
      className={`${standalone ? "min-h-screen" : ""} relative overflow-hidden bg-white px-3 py-12 sm:px-6 lg:px-8 lg:py-20`}
      aria-labelledby="countries-we-serve-title"
    >
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-40 h-72 w-72 rounded-full bg-sky-100/70 blur-3xl" />
      <div className="mx-auto w-full max-w-[1320px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h1
            id="countries-we-serve-title"
            className="mt-5 text-3xl! font-bold leading-tight text-slate-900! sm:text-4xl! lg:text-5xl!"
          >
            <span className="relative inline-block text-[#1268EB]">
              Support,{" "}
              <Image
                src="/assets/img/banner/2/line.png"
                alt=""
                width={196}
                height={10}
                className="absolute left-0 -bottom-2 w-full"
              />
            </span>{" "}
            wherever you are.
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            We connect students and families with expert tutoring across six
            global learning communities.
          </p>
        </motion.div>

        <div className="relative mt-12 grid gap-4 grid-cols-1 md:grid-cols-2">
          {countries.map((country, index) => (
            <motion.article
              key={country.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -2, scale: 1.005 }}
              className="group relative grid grid-cols-1 items-stretch gap-4 rounded-2xl border border-slate-200 bg-[#f8faff] p-4 transition-all duration-300 hover:border-[var(--clr-theme-primary)] hover:bg-white hover:shadow-md lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-4 lg:p-5"
            >
              {/* Icon + number */}
              <div className="flex items-center justify-center gap-4">
                <span
                  className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-white p-2 shadow-sm sm:h-20 sm:w-24"
                  role="img"
                  aria-label={`${country.name} flag`}
                >
                  <img
                    src={country.flagImage}
                    alt={`${country.name} flag`}
                    className="block h-auto w-full rounded bg-white object-contain"
                  />
                </span>
                <span className="text-sm font-bold text-slate-300">
                  0{index + 1}
                </span>
              </div>

              {/* Title */}
              <h2 className="min-w-0 text-center text-lg! font-bold leading-snug text-slate-900! transition-colors group-hover:text-[var(--clr-theme-primary)]! lg:text-left lg:text-xl!">
                {country.name}
              </h2>

              {/* CTA */}
              <Link
                href={`/curriculum/${countryRoutes[country.slug]}`}
                className="theme-btn inline-flex w-fit shrink-0 items-center justify-self-center rounded-full bg-[#edf4ff]! px-5 py-2.5 text-sm font-bold text-slate-900! transition-colors group-hover:bg-[var(--clr-theme-primary)]! group-hover:text-white! hover:bg-[var(--clr-theme-primary)]! hover:text-white! lg:justify-self-end"
              >
                Explore{" "}
                <span className="ml-2 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
      {standalone && (
        <div className="mx-auto mt-12 grid w-full max-w-[1320px] gap-6 px-0 sm:px-0 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-white p-6 shadow-sm sm:p-8 lg:p-10"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Simple start
            </span>
            <h2 className="mt-3 text-left text-2xl! font-bold text-slate-900! sm:text-3xl!">
              How your learning journey works
            </h2>
            <div className="mt-6 flex flex-col gap-4 sm:grid sm:grid-cols-3 lg:flex lg:flex-col">
              {[
                "Choose your region",
                "Meet your tutor",
                "Start making progress",
              ].map((step, index) => (
                <div key={step} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-1 font-semibold text-slate-700">{step}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-[#0c2b50] p-6 text-white shadow-sm sm:p-8 lg:p-10"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
              Built around you
            </span>
            <h2 className="mt-3 text-left text-2xl! font-bold text-white!">
              Support that fits real life
            </h2>
            <p className="mt-4 text-blue-100/80! leading-7">
              Flexible scheduling, caring expert tutors, and focused one-to-one
              lessons help every learner feel supported and confident.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="theme-btn inline-flex rounded-full px-7 py-3.5 font-bold shadow-md"
              >
                Get Started{" "}
                <span className="ml-2">
                  <FaLongArrowAltRight />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default CountriesWeServe;
