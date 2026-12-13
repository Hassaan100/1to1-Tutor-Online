"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaArrowRightLong } from "react-icons/fa6";
import Link from "next/link";

const TEAL = "#0fbf98";
const NAVY = "#0b1f4b";

/* Dot grid (top-right of the collage) */
const DotGrid = () => {
  const cols = 8;
  const rows = 6;
  return (
    <svg
      aria-hidden
      width="200"
      height="140"
      viewBox="0 0 200 140"
      className="absolute -right-2 -top-6 hidden sm:block"
    >
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => {
          const dx = Math.abs(c - 3.5) / 3.5;
          const dy = Math.abs(r - 1.5) / 3.5;
          const opacity = Math.max(0.15, 1 - dx * 0.55 - dy * 0.55);
          return (
            <circle
              key={`${r}-${c}`}
              cx={4 + c * 27}
              cy={4 + r * 26}
              r="2.6"
              fill={TEAL}
              opacity={opacity * 0.85}
            />
          );
        })
      )}
    </svg>
  );
};

/* Little "spark" strokes */
const Sparks = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden
    width="80"
    height="80"
    viewBox="0 0 90 90"
    className={className}
    fill="none"
    stroke={TEAL}
    strokeWidth="6"
    strokeLinecap="round"
  >
    <path d="M52 8 L60 30" />
    <path d="M30 22 L48 40" />
    <path d="M6 56 L26 66" />
  </svg>
);

const AboutSection2 = () => {
  return (
    <section className="relative overflow-hidden! bg-[#f7fafc] py-10! lg:py-10!">
      {/* Background blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[520px] bg-gradient-to-br from-[#e3f9f2] to-[#f1fcf9]"
        style={{ borderRadius: "48% 52% 55% 45% / 55% 45% 55% 45%" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-20 h-[460px] w-[520px] bg-[#f1f5f9]/70"
        style={{ borderRadius: "55% 45% 50% 50% / 50% 55% 45% 50%" }}
      />

      <div className="relative z-10 mx-auto! max-w-[1350px] px-6! sm:px-6 lg:px-10">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* LEFT : TWO-IMAGE COLLAGE */}
          <div className="relative w-full lg:w-[48%]">
            <div className="relative mx-auto! aspect-[1/1] w-full max-w-[600px]">
              {/* mint backdrop card (bottom-left, peeks out behind images) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="absolute bottom-0! left-0 h-[78%] w-[78%] rounded-[40px] bg-gradient-to-br from-[#e6faf3] to-[#d5f3e8]"
              />

              {/* soft circle */}
              <div className="absolute right-[2%] top-[30%] h-[34%] w-[34%] rounded-full bg-[#d6f3e8]/80" />

              {/* dotted pattern */}
              <DotGrid />

              {/* sparks */}
              <Sparks className="absolute -left-4 top-[4%] hidden sm:block" />

              {/* dashed teal ring */}
              <div className="absolute bottom-[4%] right-[2%] hidden h-[70px] w-[70px] rounded-full border-2 border-dashed border-[#0fbf98]/60 sm:block" />

              {/* MAIN IMAGE */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="absolute left-[4%] top-[3%] z-10 h-[72%] w-[76%] overflow-hidden! rounded-[36px] rounded-br-[110px] shadow-[0_24px_50px_-18px_rgba(11,31,75,0.35)]"
              >
                <Image
                  fill
                  sizes="(max-width: 1024px) 80vw, 460px"
                  src="/images/about/about.jpeg"
                  alt="Student studying with a 1to1 tutor online"
                  priority
                  className="absolute! inset-0! h-full! w-full! max-w-none! object-cover! object-top!"
                />
              </motion.div>

              {/* SECONDARY IMAGE (overlaps bottom-right) */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
                className="absolute bottom-[4%] right-[3%] z-20 h-[46%] w-[50%] overflow-hidden! rounded-[30px] rounded-tl-[90px] border-[8px] border-[#f7fafc] shadow-[0_24px_50px_-14px_rgba(11,31,75,0.4)]"
              >
                <Image
                  fill
                  sizes="(max-width: 1024px) 50vw, 300px"
                  src="/images/about/mission.jpeg"
                  alt="Learning online with a dedicated educator"
                  className="absolute! inset-0! h-full! w-full! max-w-none! object-cover! object-top!"
                />
              </motion.div>
            </div>
          </div>

          {/* RIGHT : CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex w-full flex-col items-start lg:w-[52%]"
          >
            {/* heading */}
            <h2 className="ff-heading mt-7 mb-0! text-[44px] font-extrabold leading-[1.05] tracking-tight sm:text-[56px] lg:text-[66px]">
              <span style={{ color: NAVY }}>Our </span>
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(90deg, #12c79d 0%, ${TEAL} 100%)`,
                }}
              >
                Mission
              </span>
            </h2>

            {/* underline accent */}
            <span
              className="mt-4! block h-[3px] w-[66px] rounded-full"
              style={{ backgroundColor: TEAL }}
            />

            {/* paragraph */}
            <p className="mb-10! mt-7! max-w-[740px] text-[17px] font-normal leading-[1.85] text-[#6b7280] lg:text-[19px]">
              At 1to1 Tutor Online, our mission is to empower every student to
              achieve their full academic potential through personalised,
              high-quality education tailored to their individual needs,
              abilities and goals. We are committed to connecting learners with
              dedicated educators who inspire confidence, strengthen
              understanding and foster a lifelong love of learning. Through
              individual attention, effective teaching strategies and continuous
              academic support, we strive to make learning more accessible,
              engaging and meaningful for every student we serve.
            </p>

            {/* button */}
            <div className="flex justify-center">
              <Link href="/" className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]!">
                <span>Book Free Trial Lesson</span>
                <FaArrowRightLong />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection2;