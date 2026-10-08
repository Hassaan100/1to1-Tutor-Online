"use client";
import Image from "next/image";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "framer-motion";

const BannerSection2 = () => {
  return (
    <section className="h2_banner-area ">
      <div className="h2_single-banner px-2">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-5">
            <div className="w-full! md:w-full! ">
              <div className="order-2 lg:order-1">
                {/* Eyebrow badge */}
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#108E85]/20 bg-[#108E85]/5 py-1.5 pl-1.5 pr-4">
                  <span className="rounded-full bg-[#108E85] px-3 py-1 text-xs font-semibold text-white">
                    New
                  </span>
                  <span className="text-sm font-medium text-[#10386D]">
                    Empower Your Learning Journey
                  </span>
                </div>

                {/* Heading */}
                <h1 className="text-[34px] font-extrabold leading-[1.15] tracking-tight text-[#10386D] sm:text-4xl! md:text-5xl! lg:text-[62px]!">
                  World-Class Tutoring For{" "}
                  <span className="relative inline-block font-extrabold! text-[var(--clr-theme-secondary)]! ">
                    1to1 Online
                  </span>{" "}
                  Learning
                </h1>

                {/* Paragraph */}
                <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-[17px]">
                  Unlock your full academic potential with personalised
                  one-to-one tutoring from experienced subject specialists. Our
                  live, interactive lessons help students improve grades, build
                  confidence, and achieve their learning goals — anytime,
                  anywhere in the world.
                </p>

                {/* Checklist */}
                <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                  {[
                    "World's Top Instructors",
                    "Skill-Based Training",
                    "Future-Proof Your Career",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#108E85]">
                        <svg
                          className="h-3 w-3 text-white"
                          viewBox="0 0 12 12"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M2.5 6.5L4.8 8.8L9.5 3.5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-sm font-medium text-slate-700">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA buttons */}
                <div className="mt-7 flex flex-wrap gap-3 sm:mt-9 sm:gap-x-8">
                  <motion.button
                    initial="initial"
                    whileHover="hover"
                    variants={{
                      initial: { scale: 1 },
                      hover: { scale: 1.03 },
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="group relative inline-flex w-fit items-center gap-2 overflow-hidden bg-[var(--clr-theme-primary)] px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-[#10386D]/20"
                  >
                    {/* BEFORE */}
                    <motion.span
                      variants={{
                        initial: {
                          scaleX: 0,
                          transformOrigin: "left",
                        },
                        hover: {
                          scaleX: 1,
                          transformOrigin: "left",
                        },
                      }}
                      transition={{
                        duration: 0.5,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="absolute inset-0 bg-[var(--clr-theme-secondary)]"
                    />

                    {/* CONTENT */}
                    <span className="relative z-10 flex items-center gap-2">
                      Book Free Trial Lesson
                      <motion.span
                        variants={{
                          initial: { x: 0 },
                          hover: { x: 5 },
                        }}
                        transition={{ duration: 0.3 }}
                        className="flex"
                      >
                        <FaArrowRightLong />
                      </motion.span>
                    </span>
                  </motion.button>

                  <motion.button
                    initial="initial"
                    whileHover="hover"
                    variants={{
                      initial: { scale: 1 },
                      hover: { scale: 1.03 },
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="group relative inline-flex w-fit   items-center gap-2 overflow-hidden bg-[var(--clr-theme-secondary)] px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-[#10386D]/20"
                  >
                    {/* BEFORE */}
                    <motion.span
                      variants={{
                        initial: {
                          scaleX: 0,
                          transformOrigin: "left",
                        },
                        hover: {
                          scaleX: 1,
                          transformOrigin: "left",
                        },
                      }}
                      transition={{
                        duration: 0.5,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="absolute inset-0 bg-[var(--clr-theme-primary)]"
                    />

                    {/* CONTENT */}
                    <span className="relative z-10 flex items-center gap-2">
                      Talk to an Advisor
                      <motion.span
                        variants={{
                          initial: { x: 0 },
                          hover: { x: 5 },
                        }}
                        transition={{ duration: 0.3 }}
                        className="flex"
                      >
                        <FaArrowRightLong />
                      </motion.span>
                    </span>
                  </motion.button>
                </div>

                {/* Review badges */}
                <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-2 sm:gap-3.5 w-full max-w-[440px]">
                  <div className="flex items-center gap-2 sm:gap-3 border border-slate-200 bg-white px-2.5 py-2 sm:px-4 sm:py-3 shadow-sm rounded-md">
                    <img
                      src="https://cdn.simpleicons.org/trustpilot/00B67A"
                      alt="Trustpilot"
                      className="h-5 w-5 sm:h-7 sm:w-7 shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="block text-[12px]! sm:text-xs! font-bold! text-slate-500">
                        Trustpilot
                      </span>
                      <span className="flex flex-wrap items-center gap-1 text-[13px]! sm:text-sm! font-bold text-slate-800">
                        <span>Excellent</span>
                        <span className="tracking-tight text-[#00b67a] text-[10px] sm:text-xs">
                          ★★★★★
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 border border-slate-200 bg-white px-2.5 py-2 sm:px-4 sm:py-3 shadow-sm rounded-md">
                    <svg className="h-5 w-5 sm:h-7 sm:w-7 shrink-0" viewBox="0 0 48 48">
                      <path
                        fill="#FFC107"
                        d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.9 6.1 29.7 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"
                      />
                      <path
                        fill="#FF3D00"
                        d="M6.3 14.7l6.6 4.8C14.6 15.9 18.9 13 24 13c3.1 0 5.8 1.1 8 3l5.7-5.7C34.9 6.1 29.7 4 24 4c-7.4 0-13.8 4.1-17.1 10.2z"
                      />
                      <path
                        fill="#4CAF50"
                        d="M24 44c5.6 0 10.7-2.1 14.5-5.6l-6.7-5.7c-2 1.5-4.6 2.4-7.8 2.4-5.3 0-9.7-3.4-11.3-8l-6.6 5.1C9.9 39.8 16.4 44 24 44z"
                      />
                      <path
                        fill="#1976D2"
                        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4 5.5l6.7 5.7C39.9 37.1 44 31.5 44 24c0-1.3-.1-2.7-.4-3.5z"
                      />
                    </svg>
                    <div className="min-w-0">
                      <span className="block text-[12px]! sm:text-xs! font-bold text-slate-500 truncate">
                        Google Reviews
                      </span>
                      <span className="flex flex-wrap items-center gap-1 text-[13px] sm:text-sm font-bold text-slate-800">
                        <span>4.9</span>
                        <span className="tracking-tight text-[#fbbc04] text-[10px] sm:text-xs">
                          ★★★★★
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden lg:block w-full md:w-full! ">
              <div className="h2_banner-right pl-0 lg:pl-[80px] mx-auto max-w-[500px] lg:max-w-none">
                <div className="h2_banner-img w-full">
                  <Image
                    width={550}
                    height={530}
                    src="/assets/img/banner/2/banner-bg2.webp"
                    alt="img"
                    priority={true}
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div className="h2_banner-right-shape">
                  <Image
                    width={34}
                    height={34}
                    className="h2_banner-shape-1"
                    src="/assets/img/banner/2/shape_1.png"
                    alt="img"
                  />
                </div>
                <div className="h2_banner-meta">
                  <div className="h2_banner-meta-info">
                    <span>Popular Course</span>
                    <h5>Start Learning Today!!</h5>
                  </div>
                  <div className="h2_banner-meta-rating">
                    <span>
                      <i className="fa-solid fa-star"></i>4.5 (3.4k Reviews)
                    </span>
                    <h5>Congratulations</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerSection2;
