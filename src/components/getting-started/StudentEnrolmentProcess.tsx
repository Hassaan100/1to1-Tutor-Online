"use client";

import { motion } from "framer-motion";

interface StudentEnrolmentProcessProps {
  countryName?: string;
}

interface StepItem {
  number: number | string;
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

export default function StudentEnrolmentProcess({ countryName: _countryName }: StudentEnrolmentProcessProps) {
  const steps: StepItem[] = [
    {
      number: 1,
      badgeColor: "bg-[#10386D]",
      badgeBg: "bg-[#10386D]/15 text-[#10386D]",
      cardBg: "bg-gradient-to-br from-[#f0f6ff] to-[#ffffff]",
      borderColor: "border-[#dbeafe]",
      hoverBorder: "hover:border-[#93c5fd]",
      glowColor: "group-hover:shadow-[#10386D]/10",
      title: "ENQUIRY RECEIVED",
      description:
        "Parent/student submits an enquiry through the website, email or approved contact channel.",
      illustration: (
        <svg viewBox="0 0 120 100" className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="12" width="75" height="58" rx="8" fill="#ffffff" stroke="#93c5fd" strokeWidth="2" />
          <path d="M15 24h75" stroke="#e2e8f0" strokeWidth="2" />
          <circle cx="23" cy="18" r="2.5" fill="#ef4444" />
          <circle cx="31" cy="18" r="2.5" fill="#f59e0b" />
          <circle cx="39" cy="18" r="2.5" fill="#10b981" />
          <rect x="23" y="32" width="38" height="4" rx="2" fill="#93c5fd" />
          <rect x="23" y="42" width="50" height="4" rx="2" fill="#cbd5e1" />
          <rect x="23" y="52" width="30" height="4" rx="2" fill="#e2e8f0" />
          <g filter="drop-shadow(0 4px 6px rgba(16, 56, 109, 0.15))">
            <rect x="52" y="38" width="54" height="40" rx="6" fill="#10386D" />
            <path d="M52 42l27 18 27-18" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M54 75l18-14m32 14l-18-14" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          </g>
          <circle cx="108" cy="28" r="2" fill="#38bdf8" />
          <path d="M106 18l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z" fill="#0ea5e9" />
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
      title: "REQUIREMENTS GATHERED",
      description:
        "Collect learner’s grade/year, subject(s), curriculum, goals, preferred schedule, time zone and appropriate parent/guardian contact details.",
      illustration: (
        <svg viewBox="0 0 120 100" className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="16" width="60" height="74" rx="8" fill="#ffffff" stroke="#108E85" strokeWidth="2" />
          <path d="M43 12h24a4 4 0 0 1 4 4v3H39v-3a4 4 0 0 1 4-4z" fill="#108E85" />
          <rect x="49" y="10" width="12" height="4" rx="2" fill="#ffffff" />
          <rect x="34" y="30" width="10" height="10" rx="3" fill="#108E85" />
          <path d="M37 35l2 2 4-4" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="49" y="33" width="26" height="4" rx="2" fill="#64748b" />
          <rect x="34" y="46" width="10" height="10" rx="3" fill="#108E85" />
          <path d="M37 51l2 2 4-4" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="49" y="49" width="30" height="4" rx="2" fill="#64748b" />
          <rect x="34" y="62" width="10" height="10" rx="3" fill="#108E85" />
          <path d="M37 67l2 2 4-4" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="49" y="65" width="22" height="4" rx="2" fill="#64748b" />
          <g filter="drop-shadow(0 4px 6px rgba(16, 142, 133, 0.2))">
            <circle cx="92" cy="68" r="18" fill="#108E85" />
            <circle cx="92" cy="62" r="6" fill="#ffffff" />
            <path d="M80 79c0-5 5.5-8 12-8s12 3 12 8" fill="#ffffff" />
            <circle cx="92" cy="68" r="17" stroke="#ffffff" strokeWidth="2" />
          </g>
        </svg>
      ),
    },
    {
      number: 3,
      badgeColor: "bg-[#D97706]",
      badgeBg: "bg-[#D97706]/15 text-[#D97706]",
      cardBg: "bg-gradient-to-br from-[#fffbeb] to-[#ffffff]",
      borderColor: "border-[#fde68a]",
      hoverBorder: "hover:border-[#fcd34d]",
      glowColor: "group-hover:shadow-[#D97706]/10",
      title: "REQUIREMENTS REVIEWED",
      description:
        "Administration checks subject availability, learner needs, schedule and possible tutor options.",
      illustration: (
        <svg viewBox="0 0 120 100" className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="62" y="14" width="46" height="56" rx="6" fill="#ffffff" stroke="#fcd34d" strokeWidth="2" />
          <path d="M70 26l3 3 6-6" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="83" y="27" width="18" height="3" rx="1.5" fill="#94a3b8" />
          <path d="M70 38l3 3 6-6" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="83" y="39" width="18" height="3" rx="1.5" fill="#94a3b8" />
          <path d="M70 50l3 3 6-6" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="83" y="51" width="18" height="3" rx="1.5" fill="#94a3b8" />
          <g filter="drop-shadow(0 4px 6px rgba(217, 119, 6, 0.15))">
            <circle cx="38" cy="30" r="11" fill="#fde68a" />
            <path d="M30 26c0-6 4-9 8-9s8 3 8 9v3c0 1-2 2-8 2s-8-1-8-2v-3z" fill="#334155" />
            <path d="M22 66c0-10 7-16 16-16s16 6 16 16v4H22v-4z" fill="#D97706" />
            <rect x="36" y="52" width="34" height="22" rx="3" fill="#1e293b" />
            <rect x="40" y="56" width="26" height="14" rx="2" fill="#38bdf8" />
            <path d="M44 63l4 4 8-8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M30 74h46a2 2 0 0 1 2 2v1H28v-1a2 2 0 0 1 2-2z" fill="#cbd5e1" />
          </g>
        </svg>
      ),
    },
    {
      number: 4,
      badgeColor: "bg-[#E11D48]",
      badgeBg: "bg-[#E11D48]/15 text-[#E11D48]",
      cardBg: "bg-gradient-to-br from-[#fff1f2] to-[#ffffff]",
      borderColor: "border-[#fecdd3]",
      hoverBorder: "hover:border-[#fda4af]",
      glowColor: "group-hover:shadow-[#E11D48]/10",
      title: "TUTOR MATCHING",
      description:
        "Identify a suitable tutor based on subject expertise, level, availability and learner requirements.",
      illustration: (
        <svg viewBox="0 0 120 100" className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="34" cy="28" r="14" fill="#fee2e2" stroke="#fca5a5" strokeWidth="1.5" />
          <circle cx="34" cy="24" r="5" fill="#f87171" />
          <path d="M24 37c0-4 4-6 10-6s10 2 10 6" fill="#f87171" />
          <circle cx="92" cy="30" r="14" fill="#fef3c7" stroke="#fcd34d" strokeWidth="1.5" />
          <circle cx="92" cy="26" r="5" fill="#d97706" />
          <path d="M82 39c0-4 4-6 10-6s10 2 10 6" fill="#d97706" />
          <g filter="drop-shadow(0 4px 8px rgba(225, 29, 72, 0.2))">
            <circle cx="62" cy="56" r="22" fill="#ffffff" stroke="#E11D48" strokeWidth="2.5" />
            <circle cx="62" cy="49" r="8" fill="#1e293b" />
            <path d="M48 68c0-6 6-9 14-9s14 3 14 9" fill="#10386D" />
            <circle cx="78" cy="42" r="8" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
            <path d="M75 42l2 2 4-4" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g filter="drop-shadow(0 4px 6px rgba(0, 0, 0, 0.15))">
            <circle cx="68" cy="54" r="25" stroke="#1e293b" strokeWidth="4" />
            <path d="M86 72l18 18" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          </g>
        </svg>
      ),
    },
    {
      number: 5,
      badgeColor: "bg-[#7C3AED]",
      badgeBg: "bg-[#7C3AED]/15 text-[#7C3AED]",
      cardBg: "bg-gradient-to-br from-[#f5f3ff] to-[#ffffff]",
      borderColor: "border-[#ddd6fe]",
      hoverBorder: "hover:border-[#c4b5fd]",
      glowColor: "group-hover:shadow-[#7C3AED]/10",
      title: "OPTIONS SHARED WITH FAMILY",
      description:
        "Explain the proposed tutor, lesson format, schedule, fees, payment terms and applicable policies.",
      illustration: (
        <svg viewBox="0 0 120 100" className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="16" width="66" height="74" rx="8" fill="#ffffff" stroke="#7C3AED" strokeWidth="2" />
          <circle cx="58" cy="34" r="10" fill="#ede9fe" />
          <circle cx="58" cy="31" r="5" fill="#7C3AED" />
          <path d="M50 42c0-3 3-5 8-5s8 2 8 5" fill="#7C3AED" />
          <rect x="40" y="50" width="36" height="4" rx="2" fill="#7C3AED" opacity="0.8" />
          <rect x="34" y="60" width="48" height="3" rx="1.5" fill="#cbd5e1" />
          <rect x="34" y="68" width="38" height="3" rx="1.5" fill="#cbd5e1" />
          <rect x="34" y="76" width="44" height="3" rx="1.5" fill="#e2e8f0" />
          <g filter="drop-shadow(0 4px 6px rgba(124, 58, 237, 0.2))">
            <path d="M76 42h28a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6h-6l-8 8v-8h-8a6 6 0 0 1-6-6V48a6 6 0 0 1 6-6z" fill="#7C3AED" />
            <circle cx="86" cy="56" r="2" fill="#ffffff" />
            <circle cx="93" cy="56" r="2" fill="#ffffff" />
            <circle cx="100" cy="56" r="2" fill="#ffffff" />
          </g>
        </svg>
      ),
    },
    {
      number: 6,
      badgeColor: "bg-[#0284C7]",
      badgeBg: "bg-[#0284C7]/15 text-[#0284C7]",
      cardBg: "bg-gradient-to-br from-[#f0f9ff] to-[#ffffff]",
      borderColor: "border-[#bae6fd]",
      hoverBorder: "hover:border-[#7dd3fc]",
      glowColor: "group-hover:shadow-[#0284C7]/10",
      title: "TRIAL / INTRODUCTORY SESSION",
      description:
        "Arrange the trial under approved conditions and gather feedback afterwards.",
      illustration: (
        <svg viewBox="0 0 120 100" className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="20" width="84" height="54" rx="6" fill="#1e293b" />
          <rect x="22" y="24" width="76" height="46" rx="4" fill="#0369a1" />
          <circle cx="42" cy="40" r="9" fill="#e0f2fe" />
          <circle cx="42" cy="37" r="4.5" fill="#0284C7" />
          <path d="M33 48c0-3.5 3.5-5 9-5s9 1.5 9 5" fill="#0284C7" />
          <rect x="34" y="52" width="16" height="3" rx="1.5" fill="#ffffff" opacity="0.8" />
          <circle cx="78" cy="42" r="8" fill="#fef08a" />
          <circle cx="78" cy="39" r="4" fill="#d97706" />
          <path d="M70 50c0-3 3.5-4.5 8-4.5s8 1.5 8 4.5" fill="#d97706" />
          <path d="M10 74h100a4 4 0 0 1 4 4v2H6v-2a4 4 0 0 1 4-4z" fill="#94a3b8" />
          <circle cx="98" cy="22" r="10" fill="#10b981" />
          <path d="M94 22l3 3 5-5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      number: 7,
      badgeColor: "bg-[#059669]",
      badgeBg: "bg-[#059669]/15 text-[#059669]",
      cardBg: "bg-gradient-to-br from-[#ecfdf5] to-[#ffffff]",
      borderColor: "border-[#a7f3d0]",
      hoverBorder: "hover:border-[#6ee7b7]",
      glowColor: "group-hover:shadow-[#059669]/10",
      title: "FAMILY CONFIRMS ENROLMENT",
      description:
        "Parent/adult student accepts the arrangement and provides required enrolment information and consent.",
      illustration: (
        <svg viewBox="0 0 120 100" className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g filter="drop-shadow(0 4px 6px rgba(5, 150, 105, 0.15))">
            <rect x="25" y="14" width="62" height="74" rx="8" fill="#ffffff" stroke="#059669" strokeWidth="2" />
            <rect x="36" y="24" width="24" height="5" rx="2.5" fill="#059669" />
            <rect x="36" y="36" width="40" height="3" rx="1.5" fill="#cbd5e1" />
            <rect x="36" y="44" width="40" height="3" rx="1.5" fill="#cbd5e1" />
            <rect x="36" y="52" width="32" height="3" rx="1.5" fill="#cbd5e1" />
            <path d="M36 72c4-2 8 4 12-1s6 2 10-2" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g filter="drop-shadow(0 4px 8px rgba(16, 185, 129, 0.3))">
            <circle cx="86" cy="68" r="18" fill="#10b981" stroke="#ffffff" strokeWidth="3" />
            <path d="M78 68l6 6 12-12" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      ),
    },
    {
      number: 8,
      badgeColor: "bg-[#EA580C]",
      badgeBg: "bg-[#EA580C]/15 text-[#EA580C]",
      cardBg: "bg-gradient-to-br from-[#fff7ed] to-[#ffffff]",
      borderColor: "border-[#fed7aa]",
      hoverBorder: "hover:border-[#fdba74]",
      glowColor: "group-hover:shadow-[#EA580C]/10",
      title: "PAYMENT & ACCOUNT SET-UP",
      description:
        "Issue invoice/payment request under the approved fee policy; verify payment and create or update the student record.",
      illustration: (
        <svg viewBox="0 0 120 100" className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g filter="drop-shadow(0 4px 6px rgba(234, 88, 12, 0.2))">
            <rect x="18" y="24" width="74" height="46" rx="8" fill="#EA580C" />
            <rect x="18" y="34" width="74" height="8" fill="#1e293b" />
            <rect x="26" y="48" width="14" height="10" rx="2" fill="#fbbf24" />
            <rect x="46" y="52" width="34" height="3" rx="1.5" fill="#fed7aa" />
          </g>
          <g filter="drop-shadow(0 4px 6px rgba(245, 158, 11, 0.25))">
            <circle cx="88" cy="64" r="18" fill="#f59e0b" stroke="#ffffff" strokeWidth="2.5" />
            <text x="88" y="70" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="16" fontFamily="sans-serif">
              $
            </text>
          </g>
          <circle cx="102" cy="32" r="7" fill="#64748b" />
          <circle cx="102" cy="32" r="3" fill="#ffffff" />
        </svg>
      ),
    },
    {
      number: 9,
      badgeColor: "bg-[#1D4ED8]",
      badgeBg: "bg-[#1D4ED8]/15 text-[#1D4ED8]",
      cardBg: "bg-gradient-to-br from-[#eff6ff] to-[#ffffff]",
      borderColor: "border-[#bfdbfe]",
      hoverBorder: "hover:border-[#93c5fd]",
      glowColor: "group-hover:shadow-[#1D4ED8]/10",
      title: "LESSONS SCHEDULED",
      description:
        "Confirm lesson days/times, online meeting details, materials and communication channel.",
      illustration: (
        <svg viewBox="0 0 120 100" className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="72" height="64" rx="8" fill="#ffffff" stroke="#1D4ED8" strokeWidth="2" />
          <path d="M20 34h72" stroke="#1D4ED8" strokeWidth="2" />
          <path d="M20 28a8 8 0 0 1 8-8h56a8 8 0 0 1 8 8v6H20v-6z" fill="#1D4ED8" />
          <rect x="36" y="14" width="4" height="10" rx="2" fill="#ffffff" stroke="#1D4ED8" strokeWidth="1" />
          <rect x="72" y="14" width="4" height="10" rx="2" fill="#ffffff" stroke="#1D4ED8" strokeWidth="1" />
          <circle cx="34" cy="44" r="3" fill="#93c5fd" />
          <circle cx="48" cy="44" r="3" fill="#93c5fd" />
          <circle cx="62" cy="44" r="3" fill="#1D4ED8" />
          <circle cx="76" cy="44" r="3" fill="#93c5fd" />
          <circle cx="34" cy="56" r="3" fill="#1D4ED8" />
          <circle cx="62" cy="56" r="3" fill="#10b981" />
          <g filter="drop-shadow(0 4px 8px rgba(29, 78, 216, 0.25))">
            <circle cx="86" cy="70" r="18" fill="#3b82f6" stroke="#ffffff" strokeWidth="3" />
            <circle cx="86" cy="70" r="15" fill="#1D4ED8" />
            <path d="M86 62v8l6 3" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="86" cy="70" r="2" fill="#ffffff" />
          </g>
        </svg>
      ),
    },
    {
      number: 10,
      badgeColor: "bg-[#CA8A04]",
      badgeBg: "bg-[#CA8A04]/15 text-[#CA8A04]",
      cardBg: "bg-gradient-to-br from-[#fefce8] to-[#ffffff]",
      borderColor: "border-[#fef08a]",
      hoverBorder: "hover:border-[#fde047]",
      glowColor: "group-hover:shadow-[#CA8A04]/10",
      title: "TUTORING BEGINS",
      description:
        "Tutor delivers lessons and records relevant progress notes in line with agency procedures.",
      illustration: (
        <svg viewBox="0 0 120 100" className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g opacity="0.85">
            <path d="M84 20c-5-3-11-2-15 0v36c4-2 10-3 15 0z" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
            <path d="M84 20c5-3 11-2 15 0v36c-4-2-10-3-15 0z" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.5" />
          </g>
          <g filter="drop-shadow(0 4px 6px rgba(202, 138, 4, 0.2))">
            <circle cx="50" cy="34" r="11" fill="#fde047" />
            <path d="M42 30c0-6 4-9 8-9s8 3 8 9v4c0 1-2 2-8 2s-8-1-8-2v-4z" fill="#1e293b" />
            <path d="M38 34a12 12 0 0 1 24 0" stroke="#0284c7" strokeWidth="2.5" fill="none" />
            <rect x="36" y="32" width="4" height="7" rx="2" fill="#0284c7" />
            <rect x="60" y="32" width="4" height="7" rx="2" fill="#0284c7" />
            <path d="M34 68c0-9 7-14 16-14s16 5 16 14v4H34v-4z" fill="#2563eb" />
            <rect x="44" y="58" width="34" height="20" rx="3" fill="#334155" />
            <rect x="48" y="61" width="26" height="13" rx="2" fill="#38bdf8" />
            <path d="M38 78h46a2 2 0 0 1 2 2v1H36v-1a2 2 0 0 1 2-2z" fill="#94a3b8" />
          </g>
        </svg>
      ),
    },
    {
      number: 11,
      badgeColor: "bg-[#8B5CF6]",
      badgeBg: "bg-[#8B5CF6]/15 text-[#8B5CF6]",
      cardBg: "bg-gradient-to-br from-[#faf5ff] to-[#ffffff]",
      borderColor: "border-[#e9d5ff]",
      hoverBorder: "hover:border-[#d8b4fe]",
      glowColor: "group-hover:shadow-[#8B5CF6]/10",
      title: "PROGRESS REVIEW AND CONTINUED SUPPORT",
      description:
        "Check in with the family, review learning goals and adjust the plan, tutor or schedule when appropriate.",
      illustration: (
        <svg viewBox="0 0 120 100" className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="22" y="60" width="14" height="26" rx="3" fill="#cbd5e1" />
          <rect x="42" y="48" width="14" height="38" rx="3" fill="#a78bfa" />
          <rect x="62" y="34" width="14" height="52" rx="3" fill="#8B5CF6" />
          <rect x="82" y="20" width="14" height="66" rx="3" fill="#108E85" />
          <path d="M26 56l22-14 18-12 28-18" stroke="#108E85" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M84 12h14v14" stroke="#108E85" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <g filter="drop-shadow(0 4px 6px rgba(245, 158, 11, 0.3))">
            <path d="M96 22l2 4 5 1-3.5 3.5 1 5-4.5-2.5-4.5 2.5 1-5-3.5-3.5 5-1z" fill="#f59e0b" />
          </g>
        </svg>
      ),
    },
    {
      number: "12",
      badgeColor: "bg-[#108E85]",
      badgeBg: "bg-[#108E85]/15 text-[#108E85]",
      cardBg: "bg-gradient-to-br from-[#e6fbf6] via-[#f0fdfa] to-[#ffffff]",
      borderColor: "border-[#99f6e4]",
      hoverBorder: "hover:border-[#2dd4bf]",
      glowColor: "group-hover:shadow-[#108E85]/15",
      title: "ACADEMIC SUCCESS & CONFIDENCE",
      description:
        "The ultimate destination: higher grades, boosted exam confidence, and lifelong independent study habits backed by our guarantee.",
      illustration: (
        <svg viewBox="0 0 120 100" className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g filter="drop-shadow(0 4px 8px rgba(16, 142, 133, 0.25))">
            <path d="M42 22h36v24c0 10-8 18-18 18s-18-8-18-18V22z" fill="#f59e0b" stroke="#d97706" strokeWidth="2" />
            <path d="M34 26c-6 0-10 4-10 10s4 10 10 10h8v-6h-8c-2 0-4-2-4-4s2-4 4-4h8v-6h-8z" fill="#f59e0b" stroke="#d97706" strokeWidth="1.5" />
            <path d="M86 26c6 0 10 4 10 10s-4 10-10 10h-8v-6h8c2 0 4-2 4-4s-2-4-4-4h-8v-6h8z" fill="#f59e0b" stroke="#d97706" strokeWidth="1.5" />
            <path d="M60 64v14m-12 0h24" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
            <rect x="44" y="78" width="32" height="8" rx="2" fill="#10386D" stroke="#0f172a" strokeWidth="1.5" />
            <path d="M60 32l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="#ffffff" />
          </g>
          <path d="M92 18l18 7-18 7-18-7z" fill="#108E85" />
          <path d="M82 28v8c0 4 4.5 7 10 7s10-3 10-7v-8" fill="#108E85" opacity="0.8" />
          <path d="M106 25v12" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="106" cy="38" r="1.5" fill="#f59e0b" />
        </svg>
      ),
    }
  ];

  // Companion Capstone Step: Completes the 2-card pair for Row 6 with 0 blank space!
  // const outcomeStep: StepItem = {
  //   number: "★",
  //   badgeColor: "bg-[#108E85]",
  //   badgeBg: "bg-[#108E85]/15 text-[#108E85]",
  //   cardBg: "bg-gradient-to-br from-[#e6fbf6] via-[#f0fdfa] to-[#ffffff]",
  //   borderColor: "border-[#99f6e4]",
  //   hoverBorder: "hover:border-[#2dd4bf]",
  //   glowColor: "group-hover:shadow-[#108E85]/15",
  //   title: "ACADEMIC SUCCESS & CONFIDENCE",
  //   description:
  //     "The ultimate destination: higher grades, boosted exam confidence, and lifelong independent study habits backed by our guarantee.",
  //   illustration: (
  //     <svg viewBox="0 0 120 100" className="w-20 h-16 sm:w-24 sm:h-20 drop-shadow-sm transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
  //       <g filter="drop-shadow(0 4px 8px rgba(16, 142, 133, 0.25))">
  //         <path d="M42 22h36v24c0 10-8 18-18 18s-18-8-18-18V22z" fill="#f59e0b" stroke="#d97706" strokeWidth="2" />
  //         <path d="M34 26c-6 0-10 4-10 10s4 10 10 10h8v-6h-8c-2 0-4-2-4-4s2-4 4-4h8v-6h-8z" fill="#f59e0b" stroke="#d97706" strokeWidth="1.5" />
  //         <path d="M86 26c6 0 10 4 10 10s-4 10-10 10h-8v-6h8c2 0 4-2 4-4s-2-4-4-4h-8v-6h8z" fill="#f59e0b" stroke="#d97706" strokeWidth="1.5" />
  //         <path d="M60 64v14m-12 0h24" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
  //         <rect x="44" y="78" width="32" height="8" rx="2" fill="#10386D" stroke="#0f172a" strokeWidth="1.5" />
  //         <path d="M60 32l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="#ffffff" />
  //       </g>
  //       <path d="M92 18l18 7-18 7-18-7z" fill="#108E85" />
  //       <path d="M82 28v8c0 4 4.5 7 10 7s10-3 10-7v-8" fill="#108E85" opacity="0.8" />
  //       <path d="M106 25v12" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
  //       <circle cx="106" cy="38" r="1.5" fill="#f59e0b" />
  //     </svg>
  //   ),
  // };

  // Group into pairs: 2 cards per row on desktop (no blank spaces)
  const stepRows: { left: StepItem; right: StepItem }[] = [
    { left: steps[0]!, right: steps[1]! },
    { left: steps[2]!, right: steps[3]! },
    { left: steps[4]!, right: steps[5]! },
    { left: steps[6]!, right: steps[7]! },
    { left: steps[8]!, right: steps[9]! },
    { left: steps[10]!, right: steps[11]! },
  ];

  return (
    <section className="relative bg-[#f8fafc] py-20 lg:py-28 overflow-hidden" id="enrolment-process">
      {/* Background Decorative Blur Highlights */}
      <div className="absolute top-0 right-0 -mt-24 -mr-24 w-[480px] h-[480px] rounded-full bg-[#108E85]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-24 -ml-24 w-[480px] h-[480px] rounded-full bg-[#10386D]/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#07B79A]/3 blur-[140px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mx-auto mb-16 lg:mb-20 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#108E85]/10 px-4 py-2 mb-4"
          >
            <span className="h-2 w-2 rounded-full bg-[#108E85]" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#108E85]">
              Visual Workflow
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold text-[#10386D] leading-[1.18] ff-heading tracking-tight"
          >
            Student Enrolment{" "}
            <span className="text-[#108E85]">Process</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-[16px] sm:text-[18px] leading-relaxed text-slate-600 max-w-2xl mx-auto"
          >
            Proposed workflow for management review. Adjust steps to match actual enrolment, trial, payment and tutor-allocation procedures.
          </motion.p>
        </div>

        {/* Workflow Timeline Section: 2 Cards Per Row on Desktop */}
        <div className="relative">
          {/* DESKTOP/TABLET CENTER SPINE (Visible on md and above) */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-6 -translate-x-1/2 w-0.5 border-l-2 border-dashed border-[#108E85]/35 z-0" />

          {/* MOBILE LEFT SPINE (Visible below md) */}
          <div className="block md:hidden absolute left-6 sm:left-8 top-4 bottom-6 w-0.5 border-l-2 border-dashed border-[#108E85]/35 z-0" />

          {/* Step Rows Container: Each row has 2 cards side by side */}
          <div className="space-y-6 sm:space-y-8 lg:space-y-10 relative z-10">
            {stepRows.map((row, rowIdx) => (
              <div key={rowIdx} className="relative">
                {/* Connector Arrow on Center Line Between Rows (Desktop) */}
                {rowIdx < stepRows.length - 1 && (
                  <div className="hidden md:flex absolute left-1/2 -bottom-5 lg:-bottom-6 -translate-x-1/2 z-20 items-center justify-center w-6 h-6 rounded-full bg-white border border-[#108E85]/40 text-[#108E85] shadow-xs text-[11px] font-bold">
                    ↓
                  </div>
                )}

                {/* 2-CARD ROW: Left Card and Right Card Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
                  {/* LEFT CARD */}
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.45, delay: 0.05 }}
                    className={`group relative  border ${row.left.borderColor} ${row.left.hoverBorder} ${row.left.cardBg} p-2! sm:p-3! lg:p-5! rounded-xl! shadow-xs hover:shadow-xl ${row.left.glowColor} transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      {/* Left Number + Content */}
                      <div className="flex-1 pr-1">
                        <div className="flex items-center gap-3 mb-2.5">
                          <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${row.left.badgeColor} text-white font-black text-sm sm:text-base shadow-md shrink-0`}>
                            {row.left.number}
                          </div>
                          <h3 className="text-sm! sm:text-base! lg:text-lg! font-extrabold! text-[#10386D] tracking-wide! ff-heading">
                            {row.left.title}
                          </h3>
                        </div>
                        <p className="text-xs! sm:text-[14px]! leading-relaxed! text-slate-600! font-normal!">
                          {row.left.description}
                        </p>
                      </div>

                      {/* Graphic Illustration */}
                      <div className="shrink-0 flex items-center justify-center p-1 bg-white/70 rounded-xl border border-white shadow-xs">
                        {row.left.illustration}
                      </div>
                    </div>

                    {/* Desktop Anchor dot pointing towards center line */}
                    <div className="hidden md:block absolute top-1/2 -right-[17px] lg:-right-[21px] -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white border-3 border-[#108E85] shadow-sm z-20" />
                  </motion.div>

                  {/* RIGHT CARD */}
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    className={`group relative  border ${row.right.borderColor} ${row.left.hoverBorder} ${row.right.cardBg} p-2! sm:p-3! lg:p-5! rounded-xl! shadow-xs hover:shadow-xl ${row.right.glowColor} transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      {/* Right Number + Content */}
                      <div className="flex-1 pr-1">
                        <div className="flex items-center gap-3 mb-2.5">
                          <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${row.right.badgeColor} text-white font-black text-sm sm:text-base shadow-md shrink-0`}>
                            {row.right.number}
                          </div>
                          <h3 className="text-sm! sm:text-base! lg:text-lg! font-extrabold! text-[#10386D] tracking-wide! ff-heading">
                            {row.right.title}
                          </h3>
                        </div>
                        <p className="text-xs! sm:text-[14px]! leading-relaxed! text-slate-600! font-normal!">
                          {row.right.description}
                        </p>
                      </div>

                      {/* Graphic Illustration */}
                      <div className="shrink-0 flex items-center justify-center p-1 bg-white/70 rounded-xl border border-white shadow-xs">
                        {row.right.illustration}
                      </div>
                    </div>

                    {/* Desktop Anchor dot pointing towards center line */}
                    <div className="hidden md:block absolute top-1/2 -left-[17px] lg:-left-[21px] -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white border-3 border-[#108E85] shadow-sm z-20" />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM CALL TO ACTION CARD */}

      </div>
    </section>
  );
}
