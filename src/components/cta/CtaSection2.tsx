"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRightLong } from "react-icons/fa6";

const CtaSection2 = () => {
  return (
    <section className="bg-[var(--clr-theme-primary)] px-2 py-12 lg:py-16 relative overflow-hidden rounded-none">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1250px] relative z-10">
        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
          <h2 className="text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold text-white! ff-heading leading-[1.15] mb-4">
            Are You Ready To Start{" "}
            <span className="relative inline-block mt-2 sm:mt-0 text-white">
              Your Course?
            </span>
          </h2>

          <p className="text-[16px] leading-relaxed text-white/90! font-medium mb-10 max-w-2xl mx-auto">
            Join thousands of students globally and embark on a transformative
            learning journey tailored just for you.
          </p>

          {/* Buttons Row - Sharp Corporate Style */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mt-2">
            <motion.div
              initial="initial"
              whileHover="hover"
              variants={{
                initial: { scale: 1 },
                hover: { scale: 1.03 },
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="w-full sm:w-auto"
            >
              <Link
                href="/courses"
                className="group relative inline-flex w-full sm:w-fit items-center justify-center gap-3 overflow-hidden bg-[var(--clr-theme-secondary)] px-8 py-2 font-bold text-white rounded-none border-2 border-[var(--clr-theme-secondary)]"
              >
                {/* BEFORE EFFECT */}
                <motion.span
                  variants={{
                    initial: { scaleX: 0, transformOrigin: "left" },
                    hover: { scaleX: 1, transformOrigin: "left" },
                  }}
                  transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  className="absolute inset-0 bg-white"
                />

                <span className="relative z-10 flex items-center gap-2 text-[15px] group-hover:text-[var(--clr-theme-secondary)] transition-colors duration-300">
                  View All Courses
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
              </Link>
            </motion.div>

            <motion.div
              initial="initial"
              whileHover="hover"
              variants={{
                initial: { scale: 1 },
                hover: { scale: 1.03 },
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="w-full sm:w-auto"
            >
              <Link
                href="/contact"
                className="group relative inline-flex w-full sm:w-fit items-center justify-center gap-3 overflow-hidden bg-transparent border-2 border-white px-8 py-2 font-bold text-white rounded-none"
              >
                {/* BEFORE EFFECT */}
                <motion.span
                  variants={{
                    initial: { scaleX: 0, transformOrigin: "left" },
                    hover: { scaleX: 1, transformOrigin: "left" },
                  }}
                  transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  className="absolute inset-0 bg-white"
                />

                <span className="relative z-10 flex items-center gap-2 text-[15px] group-hover:text-[var(--clr-theme-primary)] transition-colors duration-300">
                  Contact Us
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection2;
