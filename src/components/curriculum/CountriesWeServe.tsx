"use client";

import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { LuGlobe, LuArrowRight } from "react-icons/lu";
import { FaLongArrowAltRight } from "react-icons/fa";
import { countries } from "@/components/curriculum/countries";

/* ---------- Accent palettes (match reference) ---------- */
const palettes = {
  blue: { text: "#2563EB", tint: "#E8EFFD", corner: "#E4EDFC", ring: true },
  teal: { text: "#07B79A", tint: "#DCF6F0", corner: "#DDF6EE", ring: false },
  orange: { text: "#E8710A", tint: "#FCEFDF", corner: "#FDEBD6", ring: false },
  red: { text: "#E11D2E", tint: "#FDE4E6", corner: "#FDE3E5", ring: false },
  green: { text: "#12A150", tint: "#DCF6E9", corner: "#D9F5E6", ring: false },
};

type Accent = keyof typeof palettes;

/* Country code -> accent. Unknown codes fall back to the cycle below. */
const accentByCode: Record<string, Accent> = {
  uk: "blue",
  gb: "blue",
  uae: "teal",
  ae: "teal",
  sa: "orange",
  ksa: "orange",
  "saudi-arabia": "orange",
  us: "blue",
  usa: "blue",
  ca: "red",
  canada: "red",
  ie: "green",
  ireland: "green",
};

const fallbackCycle: Accent[] = ["blue", "teal", "orange", "blue", "red", "green"];

const getAccent = (code: string, index: number) => {
  const normalized = String(code).toLowerCase();
  const accentKey: Accent = accentByCode[normalized] ?? fallbackCycle[index % fallbackCycle.length] ?? "blue";
  return palettes[accentKey];
};

/* ---------- Decorative pin ---------- */
const Pin = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d="M0 0 C -10 -14 -14 -20 -14 -27 a14 14 0 1 1 28 0 C 14 -20 10 -14 0 0 Z"
      fill="#12B8A0"
    />
    <circle cx="0" cy="-27" r="5.5" fill="#fff" />
  </g>
);

const Node = ({ x, y }: { x: number; y: number }) => (
  <g>
    <circle cx={x} cy={y} r="9" fill="#C4F2E8" stroke="#5FD8C2" strokeWidth="2" />
    <circle cx={x} cy={y} r="3.5" fill="#3CCBB1" />
  </g>
);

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
      className={`${standalone ? "min-h-screen" : ""
        } relative overflow-hidden! bg-gradient-to-b from-[#F3F7FD] to-[#FAFBFE] px-6! py-10! sm:px-6 lg:px-8 lg:pb-20 lg:pt-16`}
      aria-labelledby="countries-we-serve-title"
    >
      {/* ============ Decorative background ============ */}
      {/* Soft dotted texture behind heading */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0! hidden h-[420px] opacity-60 lg:block [background-image:radial-gradient(#C9D9EE_1.6px,transparent_1.6px)] [background-size:11px_11px] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_65%)]"
        aria-hidden="true"
      />

      {/* Soft blobs */}
      <div className="pointer-events-none absolute -left-32 top-64 h-80 w-80 rounded-full bg-blue-100/50 blur-[90px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-teal-100/40 blur-[90px]" />

      {/* Left dashed route */}
      <svg
        viewBox="0 0 300 160"
        fill="none"
        className="pointer-events-none absolute left-[5%] top-[130px] hidden h-[160px] w-[300px] lg:block"
        aria-hidden="true"
      >
        <path
          d="M 24 133 C 40 80, 120 40, 209 20 C 240 14, 270 14, 300 20"
          stroke="#7FDCCB"
          strokeWidth="1.6"
          strokeDasharray="5 6"
          strokeLinecap="round"
        />
        <Node x={24} y={133} />
        <Node x={209} y={20} />
      </svg>

      {/* Right globe + pins + dashed routes */}
      <svg
        viewBox="0 0 520 340"
        fill="none"
        className="pointer-events-none absolute right-0 top-0! hidden h-[340px] w-[520px] lg:block"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="cws-globe-fill" cx="35%" cy="30%" r="80%">
            <stop offset="0" stopColor="#F4F9FE" />
            <stop offset="1" stopColor="#D5E6F8" />
          </radialGradient>
          <clipPath id="cws-globe-clip">
            <circle cx="364" cy="210" r="128" />
          </clipPath>
        </defs>

        {/* <circle cx="364" cy="210" r="128" fill="url(#cws-globe-fill)" opacity="0.85" />
        <g clipPath="url(#cws-globe-clip)" fill="#C5DCF4" opacity="0.9">
          <path d="M 270 150 C 290 120, 330 118, 350 140 C 365 158, 350 185, 330 190 C 315 205, 290 200, 280 180 Z" />
          <path d="M 372 175 C 395 165, 420 172, 430 192 C 440 215, 425 250, 405 262 C 390 270, 378 250, 380 230 C 382 212, 365 190, 372 175 Z" />
          <path d="M 385 130 C 400 118, 430 120, 445 135 C 440 150, 415 158, 398 152 Z" />
          <path d="M 300 235 C 315 228, 335 240, 332 262 C 328 285, 312 300, 305 285 C 296 268, 292 245, 300 235 Z" />
        </g>
        <circle cx="364" cy="210" r="128" stroke="#D3E3F5" strokeWidth="1.5" /> */}

        {/* dashed routes */}
        <g stroke="#7FDCCB" strokeWidth="1.6" strokeDasharray="5 6" strokeLinecap="round">
          <path d="M 40 108 C 62 98, 88 92, 107 93" />
          <path d="M 107 93 C 154 60, 244 70, 281 134" />
          <path d="M 281 134 C 310 140, 340 138, 367 128" />
          <path d="M 446 196 C 450 250, 420 285, 384 312" />
        </g>

        <Node x={107} y={93} />
        <Node x={281} y={134} />
        <Node x={384} y={312} />
        <Pin x={367} y={142} />
        <Pin x={446} y={198} />
      </svg>

      {/* ============ Content ============ */}
      <div className="relative z-10 mx-auto! w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto! mb-12 max-w-3xl text-center! lg:mb-14"
        >
          {/* Badge */}
          <span className="inline-flex items-center gap-2.5 rounded-full [border:1px_solid_#dee2e6]! border-[#BDEDE2] bg-[#E2F8F3] px-6 py-2.5 text-[12px] font-bold uppercase! tracking-[0.18em] text-[#0B2A4A] sm:text-[13px]">
            <LuGlobe className="h-5 w-5 text-[#0B2A4A]" strokeWidth={1.75} />
            Global Reach
          </span>

          <h2
            id="countries-we-serve-title"
            className="ff-heading mt-6! text-[36px] font-bold! leading-[1.1] tracking-tight text-[#0A0A2E] sm:text-5xl lg:text-[60px]"
          >
            Support,{" "}
            <span className="inline-block font-bold!  text-[var(--clr-theme-secondary)]!">
              wherever
            </span>{" "}
            you are.
          </h2>

          <p className="mx-auto! mt-6! max-w-2xl text-[16px] leading-relaxed text-[#5B6785] sm:text-[18px]">
            We connect students and families with expert tutoring across 9
            global learning communities. Find your curriculum today.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-4! sm:grid-cols-2 sm:gap-6! lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {countries.map((country, index) => {
            const a = getAccent(country.code, index);
            const vars = {
              "--accent": a.text,
              "--tint": a.tint,
              "--corner": a.corner,
            } as CSSProperties;

            return (
              <motion.article
                key={country.code}
                variants={itemVariants}
                style={vars as any}
                className="group relative flex flex-col overflow-hidden! rounded-2xl [border:1px_solid_#dee2e6]! border-slate-100/80 bg-white! p-6 shadow-[0_8px_30px_rgba(30,60,120,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(30,60,120,0.12)] sm:p-7"
              >
                {/* Corner accent */}
                {/* <span
                  className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-[var(--corner)]"
                  aria-hidden="true"
                /> */}

                {/* Card Header: Flag & Title */}
                <div className="relative flex items-center gap-6! sm:gap-5">
                  <div
                    className={`relative h-[72px] w-[72px] shrink-0 rounded-full ${a.ring ? "bg-[#E6EEFB] p-[6px]" : "p-0!"
                      }`}
                  >
                    <div className="relative h-full w-full overflow-hidden! rounded-full bg-white! shadow-[0_4px_14px_rgba(15,30,70,0.18)]">
                      <Image
                        src={country.flagImage}
                        alt={`${country.name} flag`}
                        fill
                        sizes="72px"
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  </div>
                  <h3 className="ff-heading m-0! text-xl! font-bold text-[#0B1030] sm:text-2xl!">
                    {country.name}
                  </h3>
                </div>

                {/* Description */}
                <p className="relative mb-6! mt-5! text-[14px]! leading-relaxed! text-[#5B6785] sm:text-[15px]!">
                  {country.description}
                </p>

                {/* Action Area */}
                <div className="relative mt-auto! flex items-center justify-between border-t border-slate-100 pt-6!">
                  <span className="text-[12px]! font-extrabold! uppercase! tracking-[0.12em]! text-[var(--accent)]">
                    Explore Curriculum
                  </span>
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--tint)] text-[var(--accent)] transition-all duration-300 group-hover:-rotate-45 group-hover:bg-[var(--accent)] group-hover:text-white!"
                    aria-label={`Explore ${country.name} Curriculum`}
                  >
                    <LuArrowRight className="h-5 w-5" strokeWidth={2.25} />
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
            );
          })}
        </motion.div>
      </div>

      {standalone && (
        <div className="relative z-10 mx-auto! mt-[20px]! grid w-full max-w-[1320px] gap-6 px-0! sm:px-0 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl [border:1px_solid_#dee2e6]! border-slate-100 bg-white! p-6 [box-shadow:0_.125rem_.25rem_rgba(0,0,0,.075)]! sm:p-8 lg:p-10"
          >
            <span className="text-xs font-bold uppercase! tracking-[0.2em] text-[#07B79A]">
              Simple start
            </span>
            <h2 className="ff-heading mt-4! text-left text-2xl! font-bold text-[#012454] sm:text-3xl!">
              How your learning journey works
            </h2>
            <div className="mt-6 flex flex-col gap-6! sm:grid sm:grid-cols-3 lg:flex lg:flex-col">
              {[
                "Choose your region & subject",
                "Meet your qualified tutor",
                "Make confident, steady progress",
              ].map((step, index) => (
                <div key={step} className="flex items-center gap-6!">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#07B79A]/10 text-lg font-bold text-[#07B79A]">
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
            className="rounded-2xl bg-[#012454] p-6 text-white! [box-shadow:0_1rem_3rem_rgba(0,0,0,.175)]! shadow-[#012454]/20 sm:p-8 lg:p-10"
          >
            <span className="text-xs font-bold uppercase! tracking-[0.2em] text-[#07B79A]">
              Built around you
            </span>
            <h2 className="ff-heading mt-4! text-left text-2xl! font-bold text-white!">
              Support that fits real life
            </h2>
            <p className="mt-6! text-sm leading-relaxed text-blue-100/90 sm:text-base">
              Flexible scheduling, caring expert tutors, and focused one-to-one
              lessons help every learner feel supported and confident.
            </p>
            <div className="mt-8 flex flex-wrap! items-center gap-12!">
              <Link
                href="/contact"
                className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]!"
              >
                <span>Get Started</span>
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