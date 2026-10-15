"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaArrowRightLong } from "react-icons/fa6";

const AboutSection2 = () => {
  return (
    <section className="bg-[#f7f9fb] py-16 lg:py-28 relative overflow-hidden">
      {/* Subtle background accent similar to Pricing */}
      <div className="pointer-events-none absolute inset-0 bg-[url('/assets/img/banner/2/banner-bg2.webp')] bg-cover bg-center opacity-[0.04]" />

      <div className="container mx-auto max-w-[1250px] px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Centered Heading like Pricing */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#108E85]/10 px-4 py-2 mb-6"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--clr-theme-secondary)]" />
            <span className="text-sm font-bold uppercase tracking-wider text-[var(--clr-theme-secondary)]!">
              About our support
            </span>
          </motion.div>

          <h2 className="ff-heading text-[36px] sm:text-[44px] lg:text-[50px] font-extrabold text-[#10386D] leading-[1.15]">
            Helping every learner move{" "}
            <span className="relative inline-block text-[var(--clr-theme-secondary)]! font-[DM Sans]!">
              forward
            </span>{" "}
            with confidence
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* LEFT COMPOSITION (Image) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative flex justify-center"
          >
            <div className="relative w-full max-w-[590px]">
              <Image
                width={590}
                height={554}
                src="/assets/img/about/2/about1.webp"
                alt="About 1to1 Tutor Online"
                className="w-full h-[500px]! object-cover! object-top "
              />

              {/* Rating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6, type: "spring" }}
                className="absolute bottom-8 left-4 sm:left-10 z-20 bg-white p-4 sm:p-5 rounded-2xl shadow-lg shadow-[#10386D]/10 flex flex-col gap-1 border border-slate-100"
              >
                <div className="flex items-center gap-2 text-[14px] font-bold text-slate-600">
                  <i className="fa-solid fa-star text-amber-400 text-[16px]"></i>
                  4.5 (3.4k Reviews)
                </div>
                <h5 className="text-[17px] font-extrabold text-[#10386D] m-0 ff-heading">
                  Congratulations
                </h5>
              </motion.div>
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
            <p className="text-[17px] leading-relaxed text-slate-500 font-medium mb-8 max-w-[95%]">
              1to1TutorOnline connects students with experienced online tutors for focused, live lessons built around the way they learn best. We combine expert teaching, thoughtful guidance, and flexible scheduling to make high-quality education more personal and accessible.
            </p>

            <ul className="mb-10 space-y-4">
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[var(--clr-theme-secondary)]/10 text-[var(--clr-theme-secondary)] text-[10px]">
                  <i className="fa-solid fa-check"></i>
                </span>
                <span className="text-[16px] text-[#10386D] font-bold">Personalised lessons shaped around each student’s goals</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[var(--clr-theme-secondary)]/10 text-[var(--clr-theme-secondary)] text-[10px]">
                  <i className="fa-solid fa-check"></i>
                </span>
                <span className="text-[16px] text-[#10386D] font-bold">Experienced tutors who explain clearly and encourage progress</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[var(--clr-theme-secondary)]/10 text-[var(--clr-theme-secondary)] text-[10px]">
                  <i className="fa-solid fa-check"></i>
                </span>
                <span className="text-[16px] text-[#10386D] font-bold">Flexible one-to-one learning from anywhere in the world</span>
              </li>
            </ul>

            {/* Modern Animated Button */}
            <motion.button
              initial="initial"
              whileHover="hover"
              variants={{
                initial: { scale: 1 },
                hover: { scale: 1.03 },
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="group relative inline-flex w-fit items-center gap-2 overflow-hidden bg-[var(--clr-theme-primary)] px-8 py-2 text-sm font-semibold text-white shadow-lg shadow-[#10386D]/20 "
            >
              {/* BEFORE */}
              <motion.span
                variants={{
                  initial: { scaleX: 0, transformOrigin: "left" },
                  hover: { scaleX: 1, transformOrigin: "left" },
                }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0 bg-[var(--clr-theme-secondary)]!"
              />

              {/* CONTENT */}
              <span className="relative z-10 flex items-center gap-2">
                Join Us Now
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
