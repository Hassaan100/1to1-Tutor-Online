"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaArrowRightLong } from "react-icons/fa6";

const AboutSection2 = () => {
  return (
    <section className="bg-white py-16 lg:py-28 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[var(--clr-theme-secondary)]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-[1250px] px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-15">

          {/* LEFT COMPOSITION (Images) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative w-full max-w-[550px] mx-auto aspect-square sm:aspect-auto sm:h-[550px]">

              {/* Image 1 (Yellow Background - Woman) */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="absolute top-0 left-0 w-[55%] h-[80%] rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 z-10"
              >
                <Image
                  src="/assets/img/about/2/about1.webp"
                  alt="Expert Tutor"
                  fill
                  className="object-cover"
                />
              </motion.div>

              {/* Image 2 (Teal Background - Man) */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="absolute bottom-0 right-0 w-[55%] h-[80%] rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 z-10"
              >
                <Image
                  src="/assets/img/about/2/about2.webp"
                  alt="Student"
                  fill
                  className="object-cover"
                />
              </motion.div>

              {/* Rating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6, type: "spring" }}
                className="absolute bottom-16 left-[-5%] sm:left-[5%] z-20 bg-white p-4 sm:p-5 rounded-2xl shadow-xl shadow-[#10386D]/10 flex flex-col gap-1 border border-slate-50"
              >
                <div className="flex items-center gap-2 text-[14px] font-bold text-slate-600">
                  <i className="fa-solid fa-star text-amber-400 text-[16px]"></i>
                  4.5 (3.4k Reviews)
                </div>
                <h5 className="text-[17px] font-extrabold text-[#10386D] m-0 ff-heading">
                  Congratulations
                </h5>
              </motion.div>

              {/* Decorative Arrow (shape-1) */}
              <motion.div
                initial={{ opacity: 0, rotate: -20 }}
                whileInView={{ opacity: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="absolute top-0 right-[-10%] sm:right-[5%] z-20"
              >
                <Image
                  width={234}
                  height={73}
                  src="/assets/img/about/2/shape-1.png"
                  alt="Arrow Shape"
                  className="w-40 sm:w-52"
                />
              </motion.div>

              {/* Small Dots (shape-2, shape-3, shape-5) */}
              <Image width={14} height={14} src="/assets/img/about/2/shape-2.png" alt="dot" className="absolute top-[20%] left-[-10%] animate-pulse" />
              <Image width={17} height={16} src="/assets/img/about/2/shape-3.png" alt="dot" className="absolute bottom-[10%] right-[-5%] animate-bounce" />
              <Image width={12} height={12} src="/assets/img/about/2/shape-5.png" alt="dot" className="absolute top-[5%] left-[50%] animate-pulse" />
              <Image width={330} height={390} src="/assets/img/about/2/shape-4.png" alt="shape" className="absolute top-10 left-10 opacity-30 mix-blend-multiply z-0 pointer-events-none hidden sm:block" />
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full lg:w-1/2 flex flex-col items-start gap-3"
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
                Why Choose Us
              </span>
            </motion.div>

            <h2 className="text-[36px] sm:text-[44px] lg:text-[50px] font-extrabold text-[#10386D] ff-heading leading-[1.15] mb-6">
              Expert Tutor Onlines Helping{" "}
              <h2 className="relative inline-block text-[var(--clr-theme-secondary)]!">
                Students

              </h2>{" "}
              Learn, Grow & Succeed
            </h2>

            <p className="text-[17px] leading-relaxed text-slate-500 font-medium mb-10 max-w-[90%]">
              At <b className="text-[var(--clr-theme-primary)]!">1to1TutorOnline</b>, our dedicated tutors inspire
              confidence, strengthen subject knowledge, and help students
              achieve their academic goals. Every live online lesson is
              tailored to individual learning needs, ensuring engaging,
              flexible, and results-driven education for students across the
              world.
            </p>

            {/* Modern Animated Button */}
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
                className="absolute inset-0 bg-[var(--clr-theme-secondary)]!"
              />

              {/* CONTENT */}
              <span className="relative z-10 flex items-center gap-2">
                Contact Us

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
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection2;
