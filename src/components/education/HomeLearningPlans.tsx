"use client";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { FaArrowRightLong, FaCheck } from "react-icons/fa6";
import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";
import type { LearningPlansData } from "@/lib/country-routing";
import { useCustomContext } from "@/context/context";

/* Brand colours from the reference (change here if you want your CSS vars instead) */
const TEAL = "#14b8a6";

/* ---------- Illustrations (swap with real photos via `image`) ---------- */
const Book = ({
  x, y, w, h, cover, spine,
}: { x: number; y: number; w: number; h: number; cover: string; spine: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={7} fill={cover} />
    <rect x={x + w * 0.07} y={y + h * 0.2} width={w * 0.93} height={h * 0.6} rx={3} fill="#fffdf8" />
    <path
      d={`M${x + w * 0.12} ${y + h * 0.4}H${x + w * 0.98}M${x + w * 0.12} ${y + h * 0.6}H${x + w * 0.98}`}
      stroke="#ece7d9"
      strokeWidth="1.5"
    />
    <rect x={x} y={y} width={w * 0.08} height={h} rx={6} fill={spine} />
  </g>
);

const BooksLaptop = () => (
  <svg viewBox="0 0 420 290" className="h-full w-full" aria-hidden="true">
    <ellipse cx="200" cy="278" rx="190" ry="9" fill="#0a2358" opacity=".08" />
    {/* laptop (bleeds off the card edge) */}
    <path d="M262 64L420 50V240H262Z" fill="#d5dae1" />
    <path d="M273 75L420 62V229H273Z" fill="#f8f9fb" />
    <path d="M236 240H420V256L254 266Z" fill="#c2c8d0" />
    <path d="M254 252L420 244" stroke="#a9b0ba" strokeWidth="2" />
    {/* books */}
    <Book x={30} y={232} w={272} h={40} cover="#e6e0cf" spine="#cfc7ae" />
    <Book x={48} y={188} w={244} h={44} cover="#2a9d94" spine="#1d7f77" />
    {/* pencil cup */}
    <g strokeLinecap="round" strokeWidth="7">
      <path d="M134 142L125 98" stroke="#0a2358" />
      <path d="M146 142L145 90" stroke="#14b8a6" />
      <path d="M158 142L167 100" stroke="#0a2358" />
    </g>
    <rect x="120" y="136" width="52" height="52" rx="9" fill="#ffffff" stroke="#e2e8f0" />
    <rect x="120" y="156" width="52" height="6" fill="#e8f7f5" />
  </svg>
);

const SchoolBuilding = () => (
  <svg viewBox="0 0 420 300" className="h-full w-full" aria-hidden="true">
    {/* left wing */}
    <rect x="14" y="150" width="116" height="126" fill="#4f7fb8" />
    <rect x="8" y="142" width="128" height="10" fill="#3c669c" />
    {[0, 1, 2].map((r) =>
      [0, 1, 2].map((c) => (
        <rect key={`${r}${c}`} x={26 + c * 36} y={166 + r * 36} width="24" height="26" rx="2" fill="#c3dcf3" />
      )),
    )}
    {/* main block */}
    <rect x="130" y="92" width="270" height="184" fill="#d2ad85" />
    <rect x="120" y="78" width="290" height="16" rx="2" fill="#efe4d2" />
    <rect x="130" y="94" width="270" height="44" fill="#c29b72" />
    <rect x="208" y="100" width="158" height="34" rx="4" fill="#f4ebdc" />
    <text x="287" y="125" textAnchor="middle" fontSize="25" fontWeight="800" letterSpacing="1.5" fill="#1b2a4a" fontFamily="Inter, system-ui, sans-serif">
      SCHOOL
    </text>
    {/* windows */}
    <rect x="146" y="160" width="92" height="90" rx="2" fill="#1d3358" />
    <rect x="316" y="160" width="68" height="90" rx="2" fill="#1d3358" />
    <g stroke="#7f9cc6" strokeWidth="2">
      <path d="M169 160V250M192 160V250M215 160V250M339 160V250M362 160V250" />
      <path d="M146 205H238M316 205H384" />
    </g>
    {/* entrance */}
    <rect x="246" y="186" width="62" height="8" fill="#9aa3b2" />
    <rect x="254" y="194" width="46" height="76" fill="#14264a" />
    <path d="M277 194V270" stroke="#7f9cc6" strokeWidth="2" />
    <rect x="236" y="268" width="82" height="8" fill="#b9bec7" />
    <rect x="0" y="276" width="420" height="6" fill="#aeb4be" />
    {/* tree */}
    <rect x="404" y="236" width="8" height="42" fill="#5b4632" />
    <circle cx="408" cy="214" r="30" fill="#5a9a4a" />
  </svg>
);

const FamilyIcon = () => (
  <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="9" r="3.5" />
    <circle cx="21" cy="9" r="3.5" />
    <path d="M4 25c0-4.5 3.2-7.5 7-7.5s7 3 7 7.5zM18 17.8c.9-.3 1.9-.5 3-.5 3.8 0 7 3 7 7.5h-8" />
  </svg>
);

const SchoolIcon = () => (
  <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 3v6M16 4h5l-2 2 2 2h-5" />
    <path d="M5 28V15l11-5 11 5v13zM12 28v-6h8v6M10 17h2M15 17h2M20 17h2M2 28h28" />
  </svg>
);

/* ---------- Data ---------- */
type Plan = {
  title: string;
  text: string;
  points: string[];
  action: string;
  href?: string;
  isPrimary: boolean; // true = navy card
  icon: ReactNode;
  image?: string; // optional real photo (transparent PNG works best)
  illustration: ReactNode;
};

const plans: Plan[] = [
  {
    title: "For Teachers & Families",
    text: "Get the support, resources, and expert guidance needed to make learning clearer and more engaging.",
    points: [
      "Expert one-to-one tutoring",
      "Practice built around mastery",
      "Flexible lessons for busy families",
    ],
    action: "Start Learning",
    isPrimary: false,
    icon: <FamilyIcon />,
    illustration: <BooksLaptop />,
  },
  {
    title: "For Partner Schools",
    text: "Give your school community access to trusted tutors, structured programmes, and progress tools.",
    points: [
      "Consistent support across classrooms",
      "Subject specialists for every level",
      "Secure and flexible learning plans",
    ],
    action: "Explore Partnerships",
    href: "/contact",
    isPrimary: true,
    icon: <SchoolIcon />,
    illustration: <SchoolBuilding />,
  },
];

/* ---------- Component ---------- */
interface HomeLearningPlansProps {
  learningPlansData?: LearningPlansData;
  countryName?: string;
}

export default function HomeLearningPlans({
  learningPlansData,
  countryName: _countryName,
}: HomeLearningPlansProps) {
  const reduce = useReducedMotion();
  const { openAssessmentModal } = useCustomContext();

  const heading =
    learningPlansData?.heading || "More support for every learning journey";
  const description =
    learningPlansData?.description ||
    "Whether you are learning at home or supporting a whole school, our programmes are designed to help students move forward.";

  // "Flexible Learning Plans for UK Students" -> line 1 / "for" + teal remainder
  const m = heading.match(/^(.*?)\s+(for)\s+(.*)$/i);
  const [h1, hFor, hHi] = m ? [m[1], m[2], m[3]] : [heading, "", ""];

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    show: (d: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: d, ease: [0.2, 0.7, 0.2, 1] },
    }),
  };

  const list: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14, delayChildren: 0.5 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, x: reduce ? 0 : -16 },
    show: { opacity: 1, x: 0, transition: { duration: 0.45 } },
  };
  const pop: Variants = {
    hidden: { scale: reduce ? 1 : 0.4, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 380, damping: 14 } },
  };

  return (
    <section className="relative overflow-hidden! bg-white! px-2! py-12 lg:py-12">
      {/* Background decoration */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-[#d9f5f1]/70"
        animate={reduce ? false : { y: [0, -14, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-28 top-28 h-96 w-96 rounded-full bg-[#e8efff]/80"
        animate={reduce ? false : { y: [0, 14, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-40 top-44 hidden h-24 w-20 opacity-60 md:block"
        style={{ backgroundImage: "radial-gradient(#b9e8e1 2px, transparent 2px)", backgroundSize: "16px 16px" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-16 top-28 hidden h-24 w-28 opacity-60 md:block"
        style={{ backgroundImage: "radial-gradient(#cdd8f0 2px, transparent 2px)", backgroundSize: "16px 16px" }}
      />

      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! relative z-10 max-w-[1100px] sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto! mb-[10px]! max-w-2xl text-center!">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mx-auto! mb-6 block h-[3px] w-16 origin-center rounded-full"
            style={{ background: TEAL }}
          />

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={0.05}
            className="ff-heading relative m-0! text-[30px]! font-bold! leading-[1.15]! tracking-tight text-[#1e1e1e]! sm:text-[36px]! md:text-[42px]!"
          >
            {h1}
            {hFor && (
              <>
                <br />
                {hFor} <span className="font-bold!" style={{ color: TEAL }}>{hHi}</span>
              </>
            )}
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={0.2}
            className="mx-auto! mt-4! max-w-lg text-balance text-[15px]! font-medium leading-relaxed! text-slate-600!"
          >
            {description}
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-2">
          {plans.map((plan, index) => {
            const dark = plan.isPrimary;
            return (
              <motion.article
                key={plan.title}
                initial={{ opacity: 0, x: reduce ? 0 : index === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, delay: 0.1 + index * 0.15, ease: [0.2, 0.7, 0.2, 1] }}
                whileHover={reduce ? {} : { y: -4 }}
                className={clsx(
                  "group relative flex min-h-[400px] flex-col overflow-hidden! rounded-3xl p-7 sm:p-8",
                  dark
                    ? "bg-[#0a2358] shadow-[0_18px_50px_-20px_rgba(10,35,88,0.6)] hover:shadow-[0_30px_60px_-20px_rgba(10,35,88,0.85)]"
                    : "[border:1px_solid_#dee2e6]! border-[#d6f0ec] bg-gradient-to-br from-[#e6f9f6] via-[#f3fcfb] to-white shadow-[0_18px_50px_-20px_rgba(15,42,92,0.25)] hover:shadow-[0_30px_60px_-20px_rgba(20,184,166,0.45)]",
                  "transition-shadow duration-500",
                )}
              >
                {/* Blob behind illustration */}
                {/* <motion.div
                  aria-hidden
                  className={clsx(
                    "absolute -bottom-16 -right-10 h-[250px] w-[290px] rounded-[55%_45%_50%_50%]",
                    dark ? "bg-[#123a8a]/70" : "bg-[#c9f1ec]/80",
                  )}
                  animate={reduce ? undefined : { y: [0, -12, 0], rotate: [0, 3, 0] }}
                  transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                /> */}

                {/* Content */}
                <div className="relative z-10 flex max-w-[520px] flex-1 flex-col">
                  <div className="flex items-center gap-6!">
                    <span
                      className={clsx(
                        "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl  ",
                        dark
                          ? "bg-[#1d3a78] ring-1 ring-white/10 "
                          : "bg-[#14b8a6] [box-shadow:0_1rem_3rem_rgba(0,0,0,.175)]! shadow-teal-500/30 ",
                      )}
                    >
                      {plan.icon}
                    </span>
                    <h3
                      className={clsx(
                        "ff-heading m-0! text-[20px]! font-extrabold! leading-tight! sm:text-[24px]! xl:whitespace-nowrap",
                        dark ? "text-white!" : "text-[#0a1f4d]!",
                      )}
                    >
                      {plan.title}
                    </h3>
                  </div>

                  <p className={clsx("m-0! mt-5! text-[15px]! font-medium leading-relaxed!", dark ? "text-slate-200!" : "text-slate-600!")}>
                    {plan.text}
                  </p>

                  <motion.ul
                    variants={list}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="m-0! mt-5! flex list-none flex-col gap-4! p-0!"
                  >
                    {plan.points.map((point) => (
                      <motion.li
                        key={point}
                        variants={item}
                        className={clsx(
                          "m-0! flex items-center gap-4! text-[15px] font-semibold",
                          dark ? "text-white!" : "text-[#0a1f4d]!",
                        )}
                      >
                        <motion.span
                          variants={pop}
                          className={clsx(
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white!",
                            dark
                              ? "bg-[#14b8a6] shadow-[0_0_0_3px_rgba(20,184,166,0.25)]"
                              : "bg-[#5fd3c4] shadow-[0_0_0_3px_rgba(95,211,196,0.3)]",
                          )}
                        >
                          <FaCheck className="h-3 w-3" />
                        </motion.span>
                        {point}
                      </motion.li>
                    ))}
                  </motion.ul>

                  <div className="mt-auto! pt-7">
                    {plan.href ? (
                      <Link
                        href={plan.href}
                        className={clsx(
                          "w-full sm:w-auto text-sm! py-3!",
                          dark ? "inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[22px]! sm:px-[28px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]!" : "inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[22px]! sm:px-[28px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_var(--clr-theme-primary,#012454)]! bg-[var(--clr-theme-primary,#012454)]! text-white! [box-shadow:0_10px_15px_-3px_rgba(1,36,84,0.25),0_4px_6px_-4px_rgba(1,36,84,0.25)]! hover:bg-[rgba(0,24,59,0.9294117647)]! hover:[border-color:rgba(0,24,59,0.9294117647)]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(1,36,84,0.197),0_8px_10px_-6px_rgba(1,36,84,0.35)]! focus-visible:[outline:3px_solid_rgba(1,36,84,0.4)]! focus-visible:[outline-offset:3px]!"
                        )}
                      >
                        <span>{plan.action}</span>
                        <FaArrowRightLong />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openAssessmentModal()}
                        className={clsx(
                          "w-full sm:w-auto text-sm! py-3! cursor-pointer",
                          dark ? "inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[22px]! sm:px-[28px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]!" : "inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[22px]! sm:px-[28px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_var(--clr-theme-primary,#012454)]! bg-[var(--clr-theme-primary,#012454)]! text-white! [box-shadow:0_10px_15px_-3px_rgba(1,36,84,0.25),0_4px_6px_-4px_rgba(1,36,84,0.25)]! hover:bg-[rgba(0,24,59,0.9294117647)]! hover:[border-color:rgba(0,24,59,0.9294117647)]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(1,36,84,0.197),0_8px_10px_-6px_rgba(1,36,84,0.35)]! focus-visible:[outline:3px_solid_rgba(1,36,84,0.4)]! focus-visible:[outline-offset:3px]!"
                        )}
                      >
                        <span>{plan.action}</span>
                        <FaArrowRightLong />
                      </button>
                    )}
                  </div>
                </div>

                {/* Illustration */}
                {/* <motion.div
                  aria-hidden
                  initial={{ opacity: 0, x: reduce ? 0 : 50, y: reduce ? 0 : 24 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.6 + index * 0.15, ease: [0.2, 0.7, 0.2, 1] }}
                  className={clsx(
                    "pointer-events-none absolute right-0 hidden sm:block",
                    dark
                      ? "bottom-0 h-[150px] w-[210px] lg:h-[165px] lg:w-[230px]"
                      : "bottom-4 h-[150px] w-[218px] lg:h-[165px] lg:w-[240px]",
                  )}
                >
                  <motion.div
                    className="h-full w-full"
                    animate={reduce || dark ? undefined : { y: [0, -6, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    {plan.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={plan.image} alt="" className="h-full w-full object-contain object-right-bottom" />
                    ) : (
                      plan.illustration
                    )}
                  </motion.div>
                </motion.div> */}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}