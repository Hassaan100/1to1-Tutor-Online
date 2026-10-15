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

/**
 * Reusable Online Tutoring Hero Component
 * Matches the reference design pixel-perfect with Tailwind CSS & Framer Motion
 *
 * @param {Object} props
 * @param {Object} [props.heroData] - Optional dynamic hero copy from country routing
 * @param {string} [props.countryName] - Optional country context
 */
export default function HomeHero({ heroData, countryName }) {
  // Default copy matching the reference design exactly, with dynamic override capability
  const eyebrow = heroData?.eyebrowText || "PERSONALISED ONLINE LEARNING";
  const description =
    heroData?.description ||
    "One-to-one online lessons with experienced tutors, tailored to your child’s goals, confidence and curriculum.";
  const primaryBtnText =
    heroData?.primaryBtnText || "Book a Free Trial Lesson";
  const primaryBtnUrl = heroData?.primaryBtnUrl || "/sign-up";
  const secondaryBtnText = heroData?.secondaryBtnText || "Talk to an Advisor";
  const secondaryBtnUrl = heroData?.secondaryBtnUrl || "/contact";

  return (
    <section className="relative overflow-hidden bg-[#F4F5FA] pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-36 lg:pb-28">
      {/* Background Dot Matrix Pattern (Top Right Corner - geometric 6x5 grid) */}
      <div className="hidden lg:grid absolute top-10 right-10 xl:right-16 grid-cols-6 gap-2.5 opacity-40 pointer-events-none z-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#A5B4FC]" />
        ))}
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ================= LEFT CONTENT COLUMN ================= */}
          <div className="lg:col-span-6 xl:col-span-6 text-center lg:text-left z-10">
            {/* Eyebrow Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#D7F9F1] border border-[#A3EEDF] px-4 py-1.5 mb-6 shadow-xs"
            >
              <div className="w-5 h-5 rounded-full bg-[#07B79A] text-white flex items-center justify-center text-[10px]">
                <FaGraduationCap />
              </div>
              <span className="text-[11px] sm:text-[12px] font-extrabold uppercase tracking-wider text-[#012454]">
                {eyebrow}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-[36px] sm:text-[48px] md:text-[54px] lg:text-[52px] xl:text-[58px] font-black tracking-tight leading-[1.12] text-[#012454] ff-heading"
            >
              Personalised{" "}
              <span className="text-[#07B79A] inline-block">Online</span>
              <br />
              <span className="text-[#07B79A] inline-block">Tutoring</span>{" "}
              to Help Every
              <br />
              Student Succeed
            </motion.h1>

            {/* Subtitle / Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg lg:text-[18px] text-slate-600 leading-relaxed font-normal max-w-xl mx-auto lg:mx-0"
            >
              {description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-5"
            >
              {/* Primary Navy Button */}
              <Link
                href={primaryBtnUrl}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-xl bg-[#012454] hover:bg-[#001735] text-white font-bold text-base sm:text-[16px] px-7 py-4 shadow-lg shadow-[#012454]/25 hover:shadow-xl hover:shadow-[#012454]/35 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{primaryBtnText}</span>
                <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              {/* Secondary Teal Button */}
              <Link
                href={secondaryBtnUrl}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-xl bg-[#07B79A] hover:bg-[#059e85] text-white font-bold text-base sm:text-[16px] px-7 py-4 shadow-lg shadow-[#07B79A]/25 hover:shadow-xl hover:shadow-[#07B79A]/35 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{secondaryBtnText}</span>
                <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* Trust Badges Bar */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-10 sm:mt-12 pt-6 border-t border-slate-200/80 flex items-center justify-center lg:justify-start gap-6 sm:gap-8 text-slate-700"
            >
              {/* Badge 1 */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E6FBF6] text-[#07B79A] flex items-center justify-center text-base shadow-xs shrink-0">
                  <FaUsers />
                </div>
                <span className="font-bold text-sm sm:text-[15px] text-[#012454]">
                  Trusted by Families
                </span>
              </div>

              {/* Vertical Divider */}
              <div className="h-6 w-px bg-slate-300" />

              {/* Badge 2 */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E6FBF6] text-[#07B79A] flex items-center justify-center text-base shadow-xs shrink-0">
                  <FaLaptop />
                </div>
                <span className="font-bold text-sm sm:text-[15px] text-[#012454]">
                  Flexible Online Lessons
                </span>
              </div>
            </motion.div>
          </div>

          {/* ================= RIGHT VISUAL COLLAGE ================= */}
          <div className="lg:col-span-6 xl:col-span-6 relative mt-6 lg:mt-0 flex items-center justify-center">
            {/* Visual Container */}
            <div className="relative w-full max-w-[540px] sm:max-w-[560px] lg:max-w-[580px] h-[450px] sm:h-[490px] lg:h-[530px]">
              
              {/* Geometric Lavender Backdrop Panel (Geometric rounded rectangle with clean structure) */}
              <div
                className="absolute pointer-events-none -z-10 rounded-[32px] sm:rounded-[38px] bg-[#EAE8FD] border border-[#DDD9F8] shadow-xl shadow-indigo-950/10"
                style={{
                  inset: "-4% -3% -4% -6%",
                }}
              />

              {/* Decorative Yellow Boomerang Accent (Top-Left of boy photo) */}
              <motion.div
                animate={{ rotate: [0, 8, 0], y: [0, -4, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute z-20 pointer-events-none"
                style={{ top: "4%", left: "4%" }}
              >
                <svg width="34" height="26" viewBox="0 0 34 26" fill="none">
                  <path
                    d="M3 18 L10 6 L18 18"
                    stroke="#FBBF24"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M15 18 L22 6 L30 18"
                    stroke="#F59E0B"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>

              {/* Decorative Teal Curved Strokes (Near girl photo on left) */}
              <motion.div
                animate={{ rotate: [0, -8, 0], y: [0, 4, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute z-20 pointer-events-none"
                style={{ top: "48%", left: "-4%" }}
              >
                <svg width="28" height="34" viewBox="0 0 28 34" fill="none">
                  <path
                    d="M4 8C10 6 18 10 20 16"
                    stroke="#07B79A"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4 22C10 20 18 24 20 30"
                    stroke="#07B79A"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>

              {/* Dashed Blue Curved Loop (Underneath laptop towards bottom-right card) */}
              <div
                className="absolute pointer-events-none z-10"
                style={{ right: "-2%", bottom: "10%", width: "42%", height: "42%" }}
              >
                <svg viewBox="0 0 160 140" fill="none" className="w-full h-full">
                  <path
                    d="M 10 120 C 50 140, 140 130, 150 40"
                    stroke="#93C5FD"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    fill="none"
                  />
                </svg>
              </div>

              {/* ============ MAIN PHOTO: Boy with Headphones ============ */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="absolute z-10"
                style={{
                  top: "2%",
                  right: "1%",
                  width: "82%",
                  transform: "rotate(3.5deg)",
                  transformOrigin: "center center",
                }}
              >
                <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] border-[6px] sm:border-[8px] border-white shadow-2xl shadow-indigo-950/15 aspect-[4/3.1]">
                  <Image
                    src="/assets/img/hero/hero-boy-student.jpg"
                    alt="Student with headphones learning online with tutor"
                    fill
                    sizes="(max-width: 768px) 85vw, 45vw"
                    priority
                    className="object-cover object-center transform hover:scale-102 transition-transform duration-700"
                  />
                </div>
              </motion.div>

              {/* ============ OVERLAPPING PHOTO: Girl on Video Call ============ */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: -20, y: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                className="absolute z-30"
                style={{
                  bottom: "1%",
                  left: "0%",
                  width: "58%",
                  maxWidth: "340px",
                  transform: "rotate(3.5deg)",
                  transformOrigin: "center center",
                }}
              >
                <div className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] border-[5px] sm:border-[7px] border-white shadow-2xl shadow-indigo-950/25 aspect-[16/10.5]">
                  <Image
                    src="/assets/img/hero/hero-girl-student.jpg"
                    alt="Young student in interactive online lesson with teacher"
                    fill
                    sizes="(max-width: 768px) 60vw, 30vw"
                    priority
                    className="object-cover object-center transform hover:scale-103 transition-transform duration-700"
                  />
                </div>
              </motion.div>

              {/* ============ FLOATING CARD 1: Flexible Scheduling (Top Right) ============ */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute z-40"
                style={{ top: "5%", right: "-4%" }}
              >
                <motion.div
                  animate={{ y: [-4, 4, -4] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="bg-white rounded-2xl px-3.5 py-3 sm:px-4 sm:py-3.5 shadow-xl shadow-slate-900/10 border border-slate-100 flex items-center gap-3 sm:gap-3.5 min-w-[155px]">
                    {/* Calendar Icon */}
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#E6FBF6] flex items-center justify-center text-[#07B79A] text-lg sm:text-xl shrink-0">
                      <FaCalendarAlt />
                    </div>
                    {/* Content */}
                    <div>
                      <h4 className="font-extrabold text-[#012454] text-xs sm:text-[13px] leading-tight ff-heading whitespace-nowrap">
                        Flexible
                      </h4>
                      <h4 className="font-extrabold text-[#012454] text-xs sm:text-[13px] leading-tight ff-heading whitespace-nowrap">
                        Scheduling
                      </h4>
                      {/* Placeholder Lines */}
                      <div className="mt-1.5 space-y-1">
                        <div className="w-12 h-1.5 bg-slate-200 rounded-full" />
                        <div className="w-7 h-1.5 bg-slate-200 rounded-full" />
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
                className="absolute z-40"
                style={{ bottom: "5%", right: "-4%" }}
              >
                <motion.div
                  animate={{ y: [4, -4, 4] }}
                  transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                >
                  <div className="bg-white rounded-2xl px-3.5 py-3 sm:px-4 sm:py-3.5 shadow-xl shadow-slate-900/10 border border-slate-100 flex items-center gap-3 sm:gap-3.5 min-w-[155px]">
                    {/* Cap Icon */}
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#E6FBF6] flex items-center justify-center text-[#07B79A] text-lg sm:text-xl shrink-0">
                      <FaGraduationCap />
                    </div>
                    {/* Content */}
                    <div>
                      <h4 className="font-extrabold text-[#012454] text-xs sm:text-[13px] leading-tight ff-heading whitespace-nowrap">
                        Personalised
                      </h4>
                      <h4 className="font-extrabold text-[#012454] text-xs sm:text-[13px] leading-tight ff-heading whitespace-nowrap">
                        Learning
                      </h4>
                      {/* Placeholder Lines */}
                      <div className="mt-1.5 space-y-1">
                        <div className="w-14 h-1.5 bg-slate-200 rounded-full" />
                        <div className="w-9 h-1.5 bg-slate-200 rounded-full" />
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
