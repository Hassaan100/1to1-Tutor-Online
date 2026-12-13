"use client";

import { useState } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { motion } from "framer-motion";

/* ---------- Icons (inline SVG, no Font Awesome dependency) ---------- */
const QuoteIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M10 6H5.5A2.5 2.5 0 0 0 3 8.5V13a2.5 2.5 0 0 0 2.5 2.5H8c0 2-1 3-3 3.5v2c4-.5 7-3 7-8V8a2 2 0 0 0-2-2zm11 0h-4.5A2.5 2.5 0 0 0 14 8.5V13a2.5 2.5 0 0 0 2.5 2.5H19c0 2-1 3-3 3.5v2c4-.5 7-3 7-8V8a2 2 0 0 0-2-2z" />
  </svg>
);

const ArrowIcon = ({ dir }: { dir: "left" | "right" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
    aria-hidden="true"
  >
    {dir === "left" ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
  </svg>
);

const stories = [
  {
    quote:
      "My daughter struggled with Mathematics for months, but after joining 1to1TutorOnline, her confidence and grades improved significantly. The tutor was patient, supportive, and always kept us updated on her progress.",
    name: "Sarah Thompson",
    role: "Parent of a Grade 8 Student | United Kingdom",
  },
  {
    quote:
      "The lessons were interactive, well-structured, and tailored to my learning style. I achieved higher exam scores and felt much more confident in Science and English.",
    name: "Daniel Roberts",
    role: "GCSE Student | Australia",
  },
  {
    quote:
      "Finding a qualified Tutor Online was easy with 1to1TutorOnline. The flexible class schedule fit perfectly with our family's routine, and the regular progress reports gave us complete peace of mind.",
    name: "Emily Johnson",
    role: "Parent of a High School Student | Canada",
  },
  ...Array.from({ length: 17 }, (_, index) => ({
    quote: [
      "The tutor made every lesson clear and engaging. I now feel confident tackling difficult topics on my own.",
      "Our son's confidence has grown so much since starting lessons. The regular feedback has been invaluable.",
      "Flexible one-to-one lessons fit perfectly around our family schedule and delivered real progress.",
    ][index % 3],
    name: [
      "Olivia Wilson",
      "James Anderson",
      "Mia Williams",
      "Noah Taylor",
      "Sophie Brown",
    ][index % 5],
    role: "Student / Parent | Online learner",
  })),
];

const avatarColors = [
  { bg: "bg-[#DDF6F0]", text: "text-[#0A8F77]" },
  { bg: "bg-[#E3EDFF]", text: "text-[#2563EB]" },
  { bg: "bg-[#FFEBD3]", text: "text-[#EA580C]" },
  { bg: "bg-[#EDE4FF]", text: "text-[#7C3AED]" },
  { bg: "bg-[#FFE4E8]", text: "text-[#E11D48]" },
  { bg: "bg-[#E0F2FE]", text: "text-[#0284C7]" },
  { bg: "bg-[#DCFCE7]", text: "text-[#16A34A]" },
  { bg: "bg-[#FCE7F3]", text: "text-[#DB2777]" },
];

interface HomeTestimonialSectionProps {
  countryKey?: string;
  countryName?: string;
}

const DOT_COUNT = 3;

export default function HomeTestimonialSection({
  countryKey: _countryKey,
  countryName,
}: HomeTestimonialSectionProps) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [realIndex, setRealIndex] = useState(0);

  const activeStories = countryName
    ? [...stories].sort((a, b) => {
      const aMatch = a.role.toLowerCase().includes(countryName.toLowerCase());
      const bMatch = b.role.toLowerCase().includes(countryName.toLowerCase());
      if (aMatch && !bMatch) return -1;
      if (!aMatch && bMatch) return 1;
      return 0;
    })
    : stories;

  const total = activeStories.length;
  const activeDot = Math.min(
    DOT_COUNT - 1,
    Math.floor((realIndex * DOT_COUNT) / total)
  );

  return (
    <section className="relative px-4! md:px-0 py-20 lg:py-10! bg-gradient-to-b from-[#F8FBFF] to-[#F3F8FC] overflow-hidden!">
      {/* Decorative soft shapes (no image) */}
      <div className="absolute top-[-10%] right-[-6%] w-[420px] h-[420px] rounded-full bg-[#9DEBD8]/25 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-12%] left-[-6%] w-[380px] h-[380px] rounded-full bg-[#9DEBD8]/20 blur-[80px] pointer-events-none" />
      <svg
        aria-hidden="true"
        className="absolute left-6 top-8 hidden h-28 w-36 text-[#BFE9E0] lg:block pointer-events-none"
      >
        <defs>
          <pattern id="testi-dots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="2.2" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#testi-dots)" />
      </svg>

      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! max-w-7xl sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Testimonial Slider */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 relative order-2! lg:order-1 min-w-0 min-w-0!"
          >
            {/* Slider header with navigation arrows */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-6!">
                <div className="h-14 w-14 rounded-full bg-[#DDF6F0] flex items-center justify-center text-[#0FB394] shrink-0">
                  <QuoteIcon className="h-6 w-6" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1437] ff-heading">
                  What Students{" "}
                  <span className="text-[var(--clr-theme-secondary)] font-[DM Sans]! font-[800]!">Say</span>
                </h3>
              </div>
              <div className="flex gap-4!">
                <button
                  type="button"
                  className="home-testimonial-prev flex items-center justify-center w-12 h-12 rounded-full bg-[#0FB394] text-white! shadow-[0_8px_20px_-8px_rgba(15,179,148,0.7)] hover:bg-[#0a9c80] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0FB394] focus-visible:ring-offset-2"
                  aria-label="Previous testimonial"
                >
                  <ArrowIcon dir="left" />
                </button>
                <button
                  type="button"
                  className="home-testimonial-next flex items-center justify-center w-12 h-12 rounded-full bg-[#0FB394] text-white! shadow-[0_8px_20px_-8px_rgba(15,179,148,0.7)] hover:bg-[#0a9c80] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0FB394] focus-visible:ring-offset-2"
                  aria-label="Next testimonial"
                >
                  <ArrowIcon dir="right" />
                </button>
              </div>
            </div>

            <Swiper
              className="!pb-6 !pt-2"
              modules={[Navigation]}
              navigation={{
                prevEl: ".home-testimonial-prev",
                nextEl: ".home-testimonial-next",
              }}
              onSwiper={setSwiper}
              onSlideChange={(s) => setRealIndex(s.realIndex)}
              spaceBetween={24}
              slidesPerView={1}
              loop
              speed={700}
              breakpoints={{
                640: { slidesPerView: 1.5 },
                1024: { slidesPerView: 1.2 },
                1280: { slidesPerView: 1.5 },
              }}
            >
              {activeStories.map((story, index) => {
                const avatarColor =
                  avatarColors[index % avatarColors.length] ?? avatarColors[0]!;

                return (
                  <SwiperSlide
                    key={`${story.name || ""}-${index}`}
                    className="h-auto!"
                  >
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.3 }}
                      className="bg-white! rounded-2xl p-7 lg:p-8 shadow-[0_14px_36px_-20px_rgba(30,41,90,0.25)] [border:1px_solid_#dee2e6]! border-slate-100 h-full flex flex-col relative"
                    >
                      {/* Big quote mark */}
                      <QuoteIcon className="absolute top-6 right-7 h-9 w-9 text-[#0FB394]/25 rotate-180" />

                      <p className="text-[15px]! leading-relaxed text-slate-600 mb-8! pr-[10px]! flex-grow relative z-10">
                        &ldquo;{story.quote}&rdquo;
                      </p>

                      <div className="flex items-center gap-6! mt-auto! border-t border-slate-100 pt-6">
                        <div
                          className={`h-14 w-14 rounded-full flex items-center justify-center font-bold text-xl ff-heading shrink-0 shadow-xs ${avatarColor.bg} ${avatarColor.text}`}
                        >
                          {(story.name || "").charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-lg! font-extrabold text-[#0B1437] ff-heading leading-tight mb-1!">
                            {story.name || ""}
                          </h4>
                          <span className="text-[13px] font-medium text-slate-500 block">
                            {story.role}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </SwiperSlide>
                );
              })}
            </Swiper>

            {/* Pagination dots (clickable) */}
            <div className="mt-2! flex justify-center gap-4!" role="tablist" aria-label="Testimonial position">
              {Array.from({ length: DOT_COUNT }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={activeDot === i}
                  aria-label={`Go to testimonial group ${i + 1}`}
                  onClick={() => swiper?.slideToLoop(Math.floor((i * total) / DOT_COUNT))}
                  className={`h-3 w-3 rounded-full transition-colors duration-300 ${activeDot === i ? "bg-[#0FB394]" : "bg-[#CFEFE8] hover:bg-[#9DE0D2]"
                    }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Right Column: Heading & Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 order-1! lg:order-2 relative min-w-0!"
          >
            {/* Sparkle ticks */}


            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center gap-2! rounded-full bg-[#DDF6F0] px-12! py-2.5 mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-[#0FB394]" />
              <span className="text-sm font-bold uppercase! tracking-wide text-[#0A8F77]">
                Student Success Stories
              </span>
            </motion.div>

            <h2 className="text-[36px] sm:text-[46px] lg:text-[54px] font-extrabold leading-[1.1] text-[#0B1437] ff-heading mb-6">
              Empowering Students to{" "}
              <span className="text-[var(--clr-theme-secondary)] relative inline-block font-[DM Sans]! font-[800]!">
                Achieve

              </span>{" "}
              More
            </h2>

            <p className="text-[16px] leading-relaxed text-slate-500 font-medium mb-8 max-w-[34rem]">
              Discover how our personalised one-to-one tutoring has helped
              students improve their grades, build unshakeable confidence, and
              achieve their highest academic goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex items-center gap-6!">
                <div className="flex -space-x-3">
                  {["#DDF6F0", "#E3EDFF", "#FFEBD3", "#EDE4FF"].map((bg, i) => (
                    <div
                      key={i}
                      className="w-11 h-11 rounded-full border-2 border-white! flex items-center justify-center overflow-hidden! shrink-0"
                      style={{ background: bg }}
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-slate-400" aria-hidden="true">
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21a8 8 0 0 1 16 0z" />
                      </svg>
                    </div>
                  ))}
                  <div className="w-11 h-11 rounded-full border-2 border-white! bg-[#DDF6F0] flex items-center justify-center text-[#0A8F77] text-[12px] font-bold z-10 relative shrink-0">
                    +500
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="flex text-[#FFB013] gap-0.5 mb-1!" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <StarIcon key={i} />
                    ))}
                  </div>
                  <span className="text-[14px] font-semibold text-[#0B1437]">
                    4.9/5 Average Rating
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}