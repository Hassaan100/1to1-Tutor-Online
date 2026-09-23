"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import Link from "next/link";

const FreeQuranSection = () => {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative overflow-hidden rounded-lg bg-[#10386D] shadow-2xl shadow-[#10386D]/20"
        >
          {/* Background Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/20 to-transparent" />

          <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#108E85]/20 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full bg-[#108E85]/30 blur-[120px]" />

          {/* Main Grid */}
          <div className="relative z-10 grid grid-cols-1 items-center gap-10 p-8 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">

            {/* ================= CONTENT SIDE ================= */}
            <div className="relative z-10 order-2 flex flex-col gap-[4px]! justify-center lg:order-1 lg:col-span-7">

              {/* Free Opportunity Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2 mb-4 w-fit!"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--clr-theme-secondary)]!" />
                <span className="text-sm font-bold uppercase tracking-wider text-[#108E85]">
                  Free Oppurtunity

                </span>
              </motion.div>

              {/* Heading */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mb-6 text-[36px] font-extrabold leading-[1.1] text-white! sm:text-5xl lg:text-[52px] ff-heading"
              >
                Help your child grow with the{" "}
                <h2 className="relative inline-block whitespace-nowrap text-[var(--clr-theme-secondary)]!">
                  Light of Quran
                </h2>
              </motion.h2>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mb-8 text-[17px] font-medium leading-relaxed text-white sm:text-[15px]"
              >
                One-to-one online lessons with caring, qualified teachers—
                planned around your family schedule and your child&apos;s
                unique learning pace.
              </motion.p>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mb-10 flex flex-wrap gap-4"
              >
                {[
                  "Qualified teachers",
                  "Flexible timings",
                  "Personal attention",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2  border border-white/10 bg-black/20 px-4 py-2 backdrop-blur-sm"
                  >
                    <FaCheckCircle
                      className="shrink-0 text-[#108E85]"
                      size={18}
                    />

                    <span className="text-[12px] font-semibold text-white">
                      {item}
                    </span>
                  </div>
                ))}
              </motion.div>

              {/* ================= CTA ================= */}
              {/* ================= CTA ================= */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="mt-3 flex items-center gap-4"
              >
                {/* Button */}
                <motion.div
                  initial="initial"
                  whileHover="hover"
                  variants={{
                    initial: { scale: 1 },
                    hover: { scale: 1.03 },
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <Link
                    href="/contact?trial=true"
                    className="group relative inline-flex w-fit items-center justify-center gap-2 overflow-hidden bg-[var(--clr-theme-secondary)] hover:text-black!  px-5! py-1 text-[12px]! md:text-[13px]! lg:text-[14px]! font-bold text-white shadow-sm shadow-[#10386D]/10  tracking-wide "
                  >
                    {/* BEFORE EFFECT (Secondary) */}
                    <motion.span
                      variants={{
                        initial: { scaleX: 0, transformOrigin: "left" },
                        hover: { scaleX: 1, transformOrigin: "left" },
                      }}
                      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                      className="absolute inset-0 bg-white"
                    />

                    <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
                      Book a Free Trial
                    </span>
                  </Link>
                </motion.div>


                {/* Trial Text */}
                <p className="m-0 flex h-14 items-center leading-none text-sm text-white">
                  * Limited time free trial available
                </p>
              </motion.div>

            </div>

            {/* ================= IMAGE SIDE ================= */}
            <div className="relative z-10 order-1 flex items-center justify-center lg:order-2 lg:col-span-5">

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.9,
                  rotate: -3,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: 0.3,
                }}
                className="relative aspect-square w-full max-w-[400px] overflow-hidden rounded-lg border-4 border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.3)] backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:rotate-0"
              >
                <Image
                  src="/assets/img/quran-learning-new.png"
                  alt="Online Quran learning"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />

                {/* 100% FREE Badge */}
                <div className="absolute right-[-8px] top-6 rotate-3 rounded-l-full bg-[#108E85] px-6 py-2 font-bold text-white shadow-lg">
                  100% FREE
                </div>
              </motion.div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default FreeQuranSection;