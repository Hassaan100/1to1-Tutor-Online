"use client";

import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";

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

export default function HomeTestimonialSection() {
  return (
    <section className="relative px-3 py-20 lg:py-28 bg-[#f8fafc] overflow-hidden">
      {/* Decorative background blurs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[400px] h-[400px] rounded-full bg-[#108E85]/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] rounded-full bg-[#10386D]/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Column: Testimonial Slider */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 relative order-2 lg:order-1 min-w-0"
          >
            {/* Header for slider with navigation arrows */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-[#108E85]/10 flex items-center justify-center text-[#108E85] text-xl">
                  <i className="fa-solid fa-quote-left"></i>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#10386D] ff-heading">
                  What Students Say
                </h3>
              </div>
              <div className="flex gap-3">
                <button
                  className="home-testimonial-prev flex items-center justify-center w-11 h-11  border-2 border-slate-200  bg-[#108E85] text-white! hover:border-[#108E85] transition-all duration-300 shadow-sm"
                  aria-label="Previous testimonial"
                >
                  <i className="fa-regular fa-arrow-left" />
                </button>
                <button
                  className="home-testimonial-next flex items-center justify-center w-11 h-11  border-2 border-slate-200  bg-[#108E85] text-white! hover:border-[#108E85] transition-all duration-300 shadow-sm"
                  aria-label="Next testimonial"
                >
                  <i className="fa-regular fa-arrow-right" />
                </button>
              </div>
            </div>

            <Swiper
              className="!pb-10 !pt-2"
              modules={[Navigation]}
              navigation={{
                prevEl: ".home-testimonial-prev",
                nextEl: ".home-testimonial-next",
              }}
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
              {stories.map((story, index) => (
                <SwiperSlide
                  key={`${story.name || ""}-${index}`}
                  className="h-auto"
                >
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white  p-8 lg:p-10 shadow-xl shadow-[#10386D]/5 border border-slate-100 h-full flex flex-col relative group"
                  >
                    {/* Decorative quote mark in background */}
                    <div className="absolute top-6 right-8 text-6xl text-[#108E85]/5 font-serif leading-none group-hover:text-[#108E85]/10 transition-colors">
                      &rdquo;
                    </div>

                    <p className="text-[15px]! leading-relaxed text-slate-600 mb-0! flex-grow relative z-10 font-sans italic">
                      &ldquo;{story.quote}&rdquo;
                    </p>

                    <div className="flex items-center gap-4 mt-auto border-t border-slate-100 pt-6">
                      <div className="h-12 w-12 rounded-full bg-[#10386D]/10 flex items-center justify-center text-[#10386D] font-bold text-lg ff-heading shrink-0">
                        {(story.name || "" || "").charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-xl! font-bold text-[#10386D] ff-heading leading-tight mb-1">
                          {story.name || ""}
                        </h4>
                        <span className="text-[13px] font-medium text-[#108E85] block">
                          {story.role}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          {/* Right Column: Heading & Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 order-1 lg:order-2"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#108E85]/10 px-4 py-2 mb-4"
            >
              <span className="h-2 w-2 rounded-full bg-[#108E85]" />
              <span className="text-sm font-bold uppercase tracking-wider text-[#108E85]">
                Student Success Stories
              </span>
            </motion.div>

            <h2 className="text-[36px] sm:text-[46px] lg:text-[50px] font-extrabold leading-[1.15] text-[#10386D] ff-heading mb-6">
              Empowering Students to{" "}
              <span className="text-[var(--clr-theme-secondary)] font-[Oswald]! relative inline-block">
                Achieve
              </span>{" "}
              More
            </h2>

            <p className="text-[15px] leading-relaxed text-slate-500 font-medium mb-8">
              Discover how our personalised one-to-one tutoring has helped
              students improve their grades, build unshakeable confidence, and
              achieve their highest academic goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-[#f8fafc] bg-slate-200 flex items-center justify-center overflow-hidden shrink-0"
                    >
                      <i className="fa-solid fa-user text-slate-400"></i>
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-[#f8fafc] bg-[#10386D] flex items-center justify-center text-white text-[11px] font-bold z-10 relative shrink-0">
                    +500
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="flex text-[#ffb013] text-sm gap-1 mb-1">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>
                  <span className="text-[13px] font-bold text-[#10386D]">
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
