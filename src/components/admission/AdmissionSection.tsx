"use client";

import AdmissionForm from "../form/AdmissionForm";
import { motion } from "framer-motion";
import { FaArrowRightLong } from "react-icons/fa6";

const AdmissionSection = () => {
  const points = [
    "Personalised Learning Plan",
    "Qualified Subject Specialists",
    "Flexible Online Classes",
    "Regular Progress Updates",
  ];

  return (
    <section className="relative px-3 py-20 lg:py-28 bg-[#f8fafc] overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-[500px] h-[500px] rounded-full bg-[#108E85]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-[500px] h-[500px] rounded-full bg-[#10386D]/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12! lg:gap-8! items-center">
          {/* Left Column: Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col gap-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#108E85]/10 px-4 py-2 w-fit!"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--clr-theme-secondary)]" />
              <span className="text-sm font-bold uppercase tracking-wider text-[var(--clr-theme-secondary)]">
                Start Your Journey
              </span>
            </motion.div>
            <h2 className="text-[38px] sm:text-[46px] lg:text-[54px] font-extrabold  text-[#10386D] ff-heading mb-0! ">
              Free Learning{" "}
              <h2 className="text-[var(--clr-theme-secondary)]! relative inline-block">
                Assessment
              </h2>
            </h2>

            <p className="text-[17px] leading-relaxed text-slate-500 font-medium mb-10 max-w-lg">
              Take the first step toward academic success. Our expert tutors
              evaluate strengths, identify learning gaps, and create a
              personalised one-to-one tutoring plan designed to improve
              confidence, performance, and long-term results.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {points.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-[#108E85]/10 text-[#108E85]">
                    <i className="fa-solid fa-check text-sm"></i>
                  </div>
                  <span className="text-[15px] font-bold text-[#10386D]">
                    {point}
                  </span>
                </motion.div>
              ))}
            </div>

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
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="w-full relative"
          >
            {/* Background offset card for 3D effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#108E85] to-[#0d736c]  translate-x-4 translate-y-4 opacity-10"></div>

            <div className="relative bg-white  shadow-2xl shadow-[#10386D]/10 border border-slate-100 px-3 py-8 sm:p-10 z-10 overflow-hidden">
              {/* Subtle top border accent */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#108E85] to-[#10386D]"></div>

              <div className="mb-8 text-center">
                <h5 className="text-[26px]! font-extrabold text-[#10386D] ff-heading mb-2">
                  Book Your Free Assessment
                </h5>
                <p className="text-[15px] text-slate-500 font-medium">
                  Fill out the form below and we'll get back to you shortly.
                </p>
              </div>

              <div className="relative z-10">
                <AdmissionForm />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionSection;
