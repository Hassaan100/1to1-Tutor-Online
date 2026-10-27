"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaArrowRight,
  FaUsers,
  FaLaptop,
  FaCalendarAlt,
} from "react-icons/fa";
import { HeroData } from "@/lib/country-routing";

export interface HomeHeroProps {
  heroData?: HeroData;
  countryName?: string;
  eyebrow?: string;
  headingPart1?: string;
  headingHighlight?: string;
  headingPart2?: string;
  description?: string;
  primaryBtnText?: string;
  primaryBtnUrl?: string;
  secondaryBtnText?: string;
  secondaryBtnUrl?: string;
}

export default function HomeHero({
  heroData,
  countryName,
  ...props
}: HomeHeroProps) {
  // Use props or heroData from country configuration, with high-quality defaults
  const eyebrow = props.eyebrow || heroData?.eyebrowText || "PERSONALISED ONLINE LEARNING";
  const headingPart1 = props.headingPart1 || heroData?.headingPart1 || "Personalised";
  const headingHighlight = props.headingHighlight || heroData?.headingHighlight || "Online Tutoring";
  const headingPart2 =
    props.headingPart2 ||
    heroData?.headingPart2 ||
    (countryName ? `in ${countryName}` : "to Help Every Student Succeed");

  // Split highlight words (e.g. "Online Tutoring" -> "Online" on line 1, "Tutoring" on line 2)
  const highlightWords = headingHighlight.trim().split(/\s+/);
  const highlightFirst = highlightWords[0] || "";
  const highlightRest = highlightWords.slice(1).join(" ");

  const description =
    props.description ||
    heroData?.description ||
    "One-to-one online lessons with experienced tutors, tailored to your child’s goals, confidence and curriculum.";
  const primaryBtnText =
    props.primaryBtnText || heroData?.primaryBtnText || "Book a Free Trial Lesson";
  const primaryBtnUrl =
    props.primaryBtnUrl || heroData?.primaryBtnUrl || "/sign-up";
  const secondaryBtnText =
    props.secondaryBtnText || heroData?.secondaryBtnText || "Talk to an Advisor";
  const secondaryBtnUrl =
    props.secondaryBtnUrl || heroData?.secondaryBtnUrl || "/contact";

  return (
    <section className="relative overflow-hidden bg-[var(--clr-theme-secondary)]! pt-5! pb-10! md:pb-6! lg:pb-10! sm:pt-24 sm:pb-24 lg:pt-5! lg:pb-10 px-2">
      {/* Subtle Ambient Brand Glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-white/10 blur-3xl pointer-events-none" />

      {/* Background Dot Matrix Pattern (Top Right) */}
      <div className="hidden lg:grid absolute top-10 right-10 xl:right-16 grid-cols-6 gap-2.5 opacity-75 pointer-events-none z-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-white" />
        ))}
      </div>

      <div className="container mx-auto md:max-w-4xl lg:max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-[1.25fr_1fr] lg:grid-cols-12 gap-12 md:gap-6 lg:gap-8 items-center ">
          {/* ================= LEFT CONTENT COLUMN ================= */}
          <div className=" lg:col-span-6 xl:col-span-6 text-start! lg:text-left! z-10 w-9xl!">
            {/* Eyebrow Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#E6F9F3] border border-[#B3EEDC] px-4 py-1.5 mb-6 md:mb-4 shadow-xs"
            >
              <div className="w-5 h-5 rounded-full bg-[#07B79A] text-white flex items-center! justify-center! text-[10px] shadow-xs">
                <FaGraduationCap />
              </div>
              <span className="text-[11px]! sm:text-[12px]! font-extrabold uppercase tracking-wider text-[#012454]">
                {eyebrow}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-[34px]! sm:text-[40px]! md:text-[32px]! lg:text-[42px]! xl:text-[53px]! font-[700]! tracking-tight leading-[1.12] text-white!"
            >
              {headingPart1}{" "}
              {highlightFirst && (
                <span className="text-white inline-block font-[DM Sans]! font-[700]!">
                  {highlightFirst}
                </span>
              )}
              {highlightRest && (
                <>
                  <br className="hidden sm:inline" />
                  <span className="text-white inline-block font-[DM Sans]! font-[700]!">
                    {highlightRest}
                  </span>{" "}
                </>
              )}
              {headingPart2 === "to Help Every Student Succeed" ? (
                <>
                  to Help Every
                  <br className="hidden sm:inline" />
                  Student Succeed
                </>
              ) : (
                headingPart2
              )}
            </motion.h1>

            {/* Subtitle / Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-6 md:mt-4 text-sm! sm:text-lg! md:text-[14px]! lg:text-[15px]! xl:text-[16px]! text-white leading-relaxed font-normal max-w-xl"
            >
              {description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-8 sm:mt-10 md:mt-6 lg:mt-10 flex flex-wrap flex-col sm:flex-row md:flex-nowrap lg:flex-nowrap xl:flex-wrap items-start justify-start! lg:justify-start gap-4 sm:gap-5 md:gap-3 lg:gap-3 xl:gap-5"
            >
              {/* Primary Action Button (Solid Navy with White text) */}
              <Link
                href={primaryBtnUrl}
                className="group inline-flex items-center justify-center gap-3 md:gap-2 lg:gap-3 rounded-xl bg-[#012454] hover:bg-[#001735] text-white font-bold text-[15px] sm:text-[16px] md:text-[12px] lg:text-[13px] xl:text-[16px] px-7 py-3.5 sm:py-4 md:px-3 md:py-2.5 lg:px-4 lg:py-3 xl:px-7 xl:py-4 shadow-lg shadow-[#012454]/25 transition-all duration-300 hover:-translate-y-0.5 w-auto! text-center"
              >
                <span>{primaryBtnText}</span>
                <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1 text-white" />
              </Link>

              {/* Secondary Action Button (Solid White with Teal text) */}
              <Link
                href={secondaryBtnUrl}
                className="group inline-flex items-center justify-center gap-3 md:gap-2 lg:gap-3 rounded-xl bg-white hover:bg-slate-50 text-[#07B79A] font-bold text-[15px] sm:text-[16px] md:text-[12px] lg:text-[13px] xl:text-[16px] px-7 py-3.5 sm:py-4 md:px-3 md:py-2.5 lg:px-4 lg:py-3 xl:px-7 xl:py-4 shadow-md transition-all duration-300 hover:-translate-y-0.5 w-auto! text-center"
              >
                <span>{secondaryBtnText}</span>
                <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1 text-[#07B79A]" />
              </Link>
            </motion.div>

            {/* Trust Badges Bar */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-8 sm:mt-10 md:mt-6 lg:mt-10 flex flex-wrap md:flex-nowrap items-center justify-start lg:justify-start gap-4 sm:gap-8 md:gap-3 lg:gap-4 xl:gap-8 text-white"
            >
              {/* Badge 1 */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-10 xl:h-10 rounded-full bg-white text-[#07B79A] flex items-center justify-center text-base md:text-xs lg:text-base shadow-sm shrink-0">
                  <FaUsers />
                </div>
                <span className="font-semibold text-sm sm:text-[15px] md:text-[12px] lg:text-[13px] xl:text-[15px] text-white">
                  Trusted by Families
                </span>
              </div>

              {/* Vertical Divider */}
              <div className="h-6 w-px bg-white/40" />

              {/* Badge 2 */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-10 xl:h-10 rounded-full bg-white text-[#07B79A] flex items-center justify-center text-base md:text-xs lg:text-base shadow-sm shrink-0">
                  <FaLaptop />
                </div>
                <span className="font-semibold text-sm sm:text-[15px] md:text-[12px] lg:text-[13px] xl:text-[15px] text-white">
                  Flexible Online Lessons
                </span>
              </div>
            </motion.div>
          </div>

          {/* ================= RIGHT VISUAL COLLAGE ================= */}
          {/* Hidden below md (768px), visible from md and up */}
          <div className="hidden md:!flex lg:col-span-6 xl:col-span-6 !relative !mt-6 lg:!mt-0 !items-center !justify-center">
            {/* Visual container (square artboard) */}
            <div className="!relative !w-full !max-w-[560px] lg:!max-w-[600px] !aspect-square ![container-type:inline-size]">
              {/* ============ BACK DECOR LAYER (blob, dots, circle, dashed loop) ============ */}
              <svg
                viewBox="0 0 837 837"
                fill="none"
                className="!absolute !inset-0 !w-full !h-full !pointer-events-none !z-0"
                aria-hidden="true"
              >
                {/* Organic backdrop shape in soft lighter mint */}
                <path
                  d="M 388 82
               C 410 30, 470 8, 530 12
               C 585 16, 620 50, 632 84
               L 700 130
               C 745 190, 735 280, 748 340
               C 790 390, 822 450, 812 512
               C 804 566, 770 590, 722 628
               L 640 700
               L 220 720
               L 120 560
               L 118 380
               C 70 340, 56 270, 76 220
               C 90 190, 112 172, 136 160
               C 200 130, 300 140, 388 82 Z"
                  fill="rgba(255, 255, 255, 0.22)"
                />

                {/* Dotted grid (top right) — 5 columns x 6 rows */}
                <g fill="white" fillOpacity="0.75">
                  {Array.from({ length: 6 }).map((_, r) =>
                    Array.from({ length: 5 }).map((_, c) => (
                      <circle key={`${r}-${c}`} cx={646 + c * 35} cy={69 + r * 17.5} r="2.4" />
                    ))
                  )}
                </g>

                {/* Accent circle behind the girl photo */}
                <circle cx="80" cy="490" r="36" fill="white" fillOpacity="0.25" stroke="white" strokeWidth="1.5" />

                {/* Dashed white loop (towards Personalised Learning card) */}
                <path
                  d="M 420 742 C 480 748, 530 716, 548 674"
                  stroke="white"
                  strokeWidth="2.4"
                  strokeDasharray="6 7"
                  strokeLinecap="round"
                  strokeOpacity="0.85"
                />
              </svg>

              {/* ============ MAIN PHOTO: Boy with Headphones ============ */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="!absolute !z-10 !left-[13.2%] !top-[7.6%] !w-[74.6%]"
                style={{ rotate: 2 }}
              >
                <div className="!relative !overflow-hidden !bg-white !aspect-[1.44/1] !rounded-[5cqw] !border-solid !border-white !border-[0.9cqw] !shadow-[0_2cqw_5cqw_rgba(0,0,0,0.14)]">
                  <Image
                    src="/assets/img/hero/hero-boy-student.jpg"
                    alt="Student with headphones learning online with tutor"
                    fill
                    sizes="(max-width: 768px) 85vw, 45vw"
                    priority
                    className="!object-cover !object-center"
                  />
                </div>
              </motion.div>

              {/* ============ OVERLAPPING PHOTO: Girl on Video Call ============ */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, x: -20, y: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                className="!absolute !z-30 !left-[1.2%] !top-[59.5%] !w-[48.6%]"
                style={{ rotate: 5 }}
              >
                <div className="!relative !overflow-hidden !bg-white !aspect-[1.38/1] !rounded-[4.4cqw] !border-solid !border-white !border-[0.9cqw] !shadow-[0_1.8cqw_4.5cqw_rgba(0,0,0,0.18)]">
                  <Image
                    src="/assets/img/hero/hero-girl-student.jpg"
                    alt="Young student in interactive online lesson with teacher"
                    fill
                    sizes="(max-width: 768px) 60vw, 30vw"
                    priority
                    className="!object-cover !object-center"
                  />
                </div>
              </motion.div>

              {/* ============ FRONT DECOR LAYER (yellow dashes, light-teal strokes) ============ */}
              <svg
                viewBox="0 0 837 837"
                fill="none"
                className="!absolute !inset-0 !w-full !h-full !pointer-events-none !z-20"
                aria-hidden="true"
              >
                {/* Yellow dashes — top-left of boy photo */}
                <path d="M 101 101 L 120 124" stroke="#FBBF24" strokeWidth="6" strokeLinecap="round" />
                <path d="M 86 133 L 112 138" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />

                {/* Soft cyan strokes — left of girl photo */}
                <path d="M 18 494 L 34 514" stroke="#7AEBD2" strokeWidth="6" strokeLinecap="round" />
                <path d="M 4 520 L 24 531" stroke="#7AEBD2" strokeWidth="6" strokeLinecap="round" />
              </svg>

              {/* ============ FLOATING CARD 1: Flexible Scheduling (Top Right) ============ */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="!absolute !z-40 !left-[71.4%] !top-[21.8%] !w-[25.4%]"
              >
                <motion.div
                  animate={{ y: [-3, 3, -3] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="!flex !items-center !bg-white !rounded-[2.2cqw] !py-[2.8cqw] !px-[2.6cqw] !gap-[2.4cqw] !shadow-[0_1.6cqw_4cqw_rgba(0,0,0,0.12)]">
                    {/* Calendar icon */}
                    <div className="!flex !items-center !justify-center !shrink-0 !w-[5.6cqw] !h-[5.6cqw] !text-[length:4.9cqw] !text-[#07B79A] [&_svg]:!w-[1em] [&_svg]:!h-[1em]">
                      <FaCalendarAlt />
                    </div>
                    {/* Content */}
                    <div className="!min-w-0">
                      <h4 className="!m-0 !p-0 !font-extrabold !text-[#012454] !text-[length:2.35cqw] !leading-[1.28] !whitespace-nowrap ff-heading">
                        Flexible
                        <br />
                        Scheduling
                      </h4>
                      {/* Placeholder Lines */}
                      <div className="!mt-[1.1cqw]">
                        <span className="!block !w-[10cqw] !h-[0.85cqw] !rounded-full !bg-[#E3E5EA]" />
                        <span className="!block !w-[7.2cqw] !h-[0.85cqw] !mt-[0.7cqw] !rounded-full !bg-[#E3E5EA]" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* ============ FLOATING CARD 2: Personalised Learning (Bottom Right) ============ */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="!absolute !z-40 !left-[65.5%] !top-[74.4%] !w-[29.5%]"
              >
                <motion.div
                  animate={{ y: [3, -3, 3] }}
                  transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                >
                  <div className="!flex !items-center !bg-white !rounded-[2.2cqw] !py-[2.4cqw] !px-[2.6cqw] !gap-[2.2cqw] !shadow-[0_1.6cqw_4cqw_rgba(0,0,0,0.12)]">
                    {/* Graduation cap icon */}
                    <div className="!flex !items-center !justify-center !shrink-0 !w-[8.4cqw] !h-[8.4cqw] !rounded-full !bg-[#D7F7EE] !text-[#07B79A] !text-[length:4.6cqw] [&_svg]:!w-[1em] [&_svg]:!h-[1em]">
                      <FaGraduationCap />
                    </div>
                    {/* Content */}
                    <div className="!min-w-0">
                      <h4 className="!m-0 !p-0 !font-extrabold !text-[#012454] !text-[length:2.35cqw] !leading-[1.28] !whitespace-nowrap ff-heading">
                        Personalised
                        <br />
                        Learning
                      </h4>
                      {/* Placeholder Lines */}
                      <div className="!mt-[1.1cqw]">
                        <span className="!block !w-[14.5cqw] !h-[0.85cqw] !rounded-full !bg-[#E3E5EA]" />
                        <span className="!block !w-[8.6cqw] !h-[0.85cqw] !mt-[0.7cqw] !rounded-full !bg-[#E3E5EA]" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}