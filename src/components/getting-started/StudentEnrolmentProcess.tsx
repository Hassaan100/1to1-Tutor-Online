"use client";

import { motion } from "framer-motion";

interface StudentEnrolmentProcessProps {
  countryName?: string;
}

interface StepItem {
  number: number;
  badgeColor: string;
  badgeBg: string;
  cardBg: string;
  borderColor: string;
  hoverBorder: string;
  glowColor: string;
  title: string;
  description: string;
  illustration: React.ReactNode;
}

export default function StudentEnrolmentProcess({
  countryName: _countryName,
}: StudentEnrolmentProcessProps) {
  const steps: StepItem[] = [
    {
      number: 1,
      badgeColor: "bg-[#10386D]",
      badgeBg: "bg-[#10386D]/15 text-[#10386D]",
      cardBg: "bg-gradient-to-br from-[#f0f6ff] to-[#ffffff]",
      borderColor: "border-[#dbeafe]",
      hoverBorder: "hover:border-[#93c5fd]",
      glowColor: "group-hover:shadow-[#10386D]/10",
      title: "Book a Trial",
      description:
        "Submit a free trial request through our quick form with your learner's subject, grade level, and learning goals.",
      illustration: (
        <svg
          viewBox="0 0 120 100"
          className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="15"
            y="12"
            width="75"
            height="58"
            rx="8"
            fill="#ffffff"
            stroke="#93c5fd"
            strokeWidth="2"
          />
          <path d="M15 24h75" stroke="#e2e8f0" strokeWidth="2" />
          <circle cx="23" cy="18" r="2.5" fill="#ef4444" />
          <circle cx="31" cy="18" r="2.5" fill="#f59e0b" />
          <circle cx="39" cy="18" r="2.5" fill="#10b981" />
          <rect x="23" y="32" width="38" height="4" rx="2" fill="#93c5fd" />
          <rect x="23" y="42" width="50" height="4" rx="2" fill="#cbd5e1" />
          <rect x="23" y="52" width="30" height="4" rx="2" fill="#e2e8f0" />
          <g filter="drop-shadow(0 4px 6px rgba(16, 56, 109, 0.15))">
            <rect x="52" y="38" width="54" height="40" rx="6" fill="#10386D" />
            <path
              d="M52 42l27 18 27-18"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M54 75l18-14m32 14l-18-14"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.6"
            />
          </g>
          <circle cx="108" cy="28" r="2" fill="#38bdf8" />
          <path
            d="M106 18l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z"
            fill="#0ea5e9"
          />
        </svg>
      ),
    },
    {
      number: 2,
      badgeColor: "bg-[#108E85]",
      badgeBg: "bg-[#108E85]/15 text-[#108E85]",
      cardBg: "bg-gradient-to-br from-[#e6fbf6] to-[#ffffff]",
      borderColor: "border-[#bbf7d0]",
      hoverBorder: "hover:border-[#6ee7b7]",
      glowColor: "group-hover:shadow-[#108E85]/10",
      title: "Get Schedule",
      description:
        "We match an expert tutor to your curriculum and coordinate a flexible schedule that fits your routine.",
      illustration: (
        <svg
          viewBox="0 0 120 100"
          className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="20"
            y="20"
            width="72"
            height="64"
            rx="8"
            fill="#ffffff"
            stroke="#108E85"
            strokeWidth="2"
          />
          <path d="M20 34h72" stroke="#108E85" strokeWidth="2" />
          <path
            d="M20 28a8 8 0 0 1 8-8h56a8 8 0 0 1 8 8v6H20v-6z"
            fill="#108E85"
          />
          <rect
            x="36"
            y="14"
            width="4"
            height="10"
            rx="2"
            fill="#ffffff"
            stroke="#108E85"
            strokeWidth="1"
          />
          <rect
            x="72"
            y="14"
            width="4"
            height="10"
            rx="2"
            fill="#ffffff"
            stroke="#108E85"
            strokeWidth="1"
          />
          <circle cx="34" cy="44" r="3" fill="#99f6e4" />
          <circle cx="48" cy="44" r="3" fill="#99f6e4" />
          <circle cx="62" cy="44" r="3" fill="#108E85" />
          <circle cx="76" cy="44" r="3" fill="#99f6e4" />
          <circle cx="34" cy="56" r="3" fill="#108E85" />
          <circle cx="62" cy="56" r="3" fill="#10b981" />
          <g filter="drop-shadow(0 4px 8px rgba(16, 142, 133, 0.25))">
            <circle
              cx="86"
              cy="70"
              r="18"
              fill="#108E85"
              stroke="#ffffff"
              strokeWidth="3"
            />
            <path
              d="M86 62v8l6 3"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="86" cy="70" r="2" fill="#ffffff" />
          </g>
        </svg>
      ),
    },
    {
      number: 3,
      badgeColor: "bg-[#d97706]",
      badgeBg: "bg-[#f59e0b]/15 text-[#d97706]",
      cardBg: "bg-gradient-to-br from-[#fffbeb] to-[#ffffff]",
      borderColor: "border-[#fde68a]",
      hoverBorder: "hover:border-[#fcd34d]",
      glowColor: "group-hover:shadow-[#f59e0b]/10",
      title: "Start Learning",
      description:
        "Begin interactive 1-to-1 lessons with your dedicated tutor, track ongoing progress, and achieve top grades.",
      illustration: (
        <svg
          viewBox="0 0 120 100"
          className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="drop-shadow(0 4px 8px rgba(217, 119, 6, 0.25))">
            <path
              d="M42 22h36v24c0 10-8 18-18 18s-18-8-18-18V22z"
              fill="#f59e0b"
              stroke="#d97706"
              strokeWidth="2"
            />
            <path
              d="M34 26c-6 0-10 4-10 10s4 10 10 10h8v-6h-8c-2 0-4-2-4-4s2-4 4-4h8v-6h-8z"
              fill="#f59e0b"
              stroke="#d97706"
              strokeWidth="1.5"
            />
            <path
              d="M86 26c6 0 10 4 10 10s-4 10-10 10h-8v-6h8c2 0 4-2 4-4s-2-4-4-4h-8v-6h8z"
              fill="#f59e0b"
              stroke="#d97706"
              strokeWidth="1.5"
            />
            <path
              d="M60 64v14m-12 0h24"
              stroke="#d97706"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <rect
              x="44"
              y="78"
              width="32"
              height="8"
              rx="2"
              fill="#10386D"
              stroke="#0f172a"
              strokeWidth="1.5"
            />
            <path
              d="M60 32l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z"
              fill="#ffffff"
            />
          </g>
          <path d="M92 18l18 7-18 7-18-7z" fill="#108E85" />
          <path
            d="M82 28v8c0 4 4.5 7 10 7s10-3 10-7v-8"
            fill="#108E85"
            opacity="0.8"
          />
          <path
            d="M106 25v12"
            stroke="#f59e0b"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="106" cy="38" r="1.5" fill="#f59e0b" />
        </svg>
      ),
    },
  ];

  /*
    Card layout:
      [ badge ] [ heading            ] [ illustration ]
                [ description (tight) ]
    - Heading and description are one block, so the gap between them is small.
    - Badge sits slightly lower, aligned with the heading.
    - Illustration is hidden on very small phones to give the text full width.
  */
  const renderCard = (step: StepItem) => (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45 }}
      className={`group relative [border:1px_solid_#dee2e6]! ${step.borderColor} ${step.hoverBorder} ${step.cardBg} p-3.5 sm:p-4 lg:p-5 rounded-2xl shadow-xs hover:shadow-xl ${step.glowColor} transition-all duration-300 hover:-translate-y-1.5 flex flex-row! items-center gap-4! h-full`}
    >
      {/* Left: badge + (heading, description) */}
      <div className="flex min-w-0 flex-1 items-start gap-4!">
        <div
          className={`mt-1! w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-full flex items-center justify-center ${step.badgeColor} text-white! font-black text-base sm:text-lg lg:text-xl shadow-md shrink-0`}
        >
          {step.number}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="m-0! text-base! sm:text-lg! lg:text-xl! font-extrabold! leading-tight! text-[#10386D] tracking-wide! ff-heading">
            {step.title}
          </h3>
          <p className="m-0! mt-1! text-sm! sm:text-[14px]! lg:text-[15px]! leading-normal! text-slate-600! font-normal!">
            {step.description}
          </p>
        </div>
      </div>

      {/* Illustration (sm and above) */}
      <div className="hidden sm:flex shrink-0 items-center justify-center p-1.5 lg:p-2 bg-white/80 rounded-xl lg:rounded-2xl [border:1px_solid_#fff]! shadow-xs sm:[&_svg]:!w-14 sm:[&_svg]:!h-12 lg:[&_svg]:!w-24 lg:[&_svg]:!h-20">
        {step.illustration}
      </div>
    </motion.div>
  );

  return (
    <section
      className="relative bg-[#f8fafc] py-10 sm:py-10! lg:py-10! overflow-hidden!"
      id="enrolment-process"
    >
      {/* Background Decorative Blur Highlights */}
      <div className="absolute top-0! right-0 -mt-24 -mr-24 w-[480px] h-[480px] rounded-full bg-[#108E85]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0! left-0 -mb-24 -ml-24 w-[480px] h-[480px] rounded-full bg-[#10386D]/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#07B79A]/3 blur-[140px] pointer-events-none" />

      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! max-w-7xl sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mx-auto! mb-6 sm:mb-8 lg:mb-8 max-w-3xl text-center!">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center gap-2! rounded-full bg-[#108E85]/10 px-6! py-2! mb-6!"
          >
            <span className="h-2 w-2 rounded-full bg-[#108E85]" />
            <span className="text-xs sm:text-sm font-bold uppercase! tracking-wider text-[#108E85]">
              How It Works
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[28px] sm:text-[38px] lg:text-[46px] font-bold! text-[#10386D] leading-[1.18] ff-heading tracking-tight"
          >
            Student Enrolment <span className="text-[var(--clr-theme-secondary)] font-bold!">Process</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6! text-sm sm:text-[16px] lg:text-[17px] leading-relaxed text-slate-600 max-w-2xl mx-auto!"
          >
            Start your learning journey in three simple steps — from booking your free trial to regular one-to-one lessons.
          </motion.p>
        </div>

        {/* Workflow: 1 column on mobile, 2 columns from md, 3rd card centered */}
        <div className="relative w-full mx-auto!">
          {/* Row 1: Cards 1 & 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4! md:gap-4 lg:gap-5 items-stretch w-full">
            {renderCard(steps[0]!)}
            {renderCard(steps[1]!)}
          </div>

          {/* Central Connecting Flow Downward Indicator (md and above) */}
          <div className="hidden md:flex justify-center my-2! relative z-20">
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-white! [border:1px_solid_#dee2e6]! border-[#108E85]/35 text-[#108E85] shadow-xs text-[10px] font-bold">
              ↓
            </div>
          </div>

          {/* Row 2: Card 3 (full width on mobile, centered half width from md) */}
          <div className="mt-4! md:mt-0 flex justify-center w-full">
            <div className="w-full md:w-[calc(50%-8px)] lg:w-[calc(50%-10px)]">
              {renderCard(steps[2]!)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}