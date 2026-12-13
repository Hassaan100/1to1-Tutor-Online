"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaRocket,
  FaArrowRight,
  FaHouse,
  FaEnvelope,
} from "react-icons/fa6";
import { useCustomContext } from "@/context/context";

interface ComingSoonAuthProps {
  mode: "sign-in" | "sign-up";
}

export default function ComingSoonAuth({ mode }: ComingSoonAuthProps) {
  const { openAssessmentModal } = useCustomContext();

  const isSignIn = mode === "sign-in";
  const title = isSignIn ? "Student & Parent Login" : "Student Registration";
  const badgeText = isSignIn ? "Login Portal In Progress" : "Sign Up Coming Soon";

  return (
    <section className="relative min-h-[80vh] overflow-hidden! bg-[#f8fafc] py-8! sm:py-16! flex items-center justify-center">
      {/* Background Glows & Elements */}
      <div className="pointer-events-none absolute top-10 right-10 w-96 h-96 rounded-full bg-[#108E85]/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 left-10 w-96 h-96 rounded-full bg-[#10386D]/5 blur-[120px]" />

      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! relative z-10 max-w-4xl sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative text-center! "
        >
          {/* Top Decorative Graphic Icon */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mx-auto! mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-[#108E85]/15 to-[#07B79A]/20 text-3xl text-[#108E85] shadow-inner ring-8 ring-[#108E85]/5"
          >
            <FaRocket className="animate-pulse" />
          </motion.div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2! rounded-full bg-[#108E85]/10 px-6! py-1.5 mb-12! [border:1px_solid_#dee2e6]! border-[#108E85]/20">
            <span className="h-2 w-2 rounded-full bg-[#108E85]" />
            <span className="text-xs sm:text-[13px] font-bold uppercase! tracking-wider text-[#108E85]">
              {badgeText}
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl! sm:text-4xl! md:text-[40px]! font-extrabold  text-[#10386D]  ">
            {title}{" "}
            <span className="block sm:inline text-[#07B79A]">Coming Soon</span>
          </h1>

          {/* Description */}
          <p className="mx-auto! mt-6! max-w-2xl text-sm! sm:text-base! leading-relaxed text-slate-600 font-normal">
            We are putting the final touches on our brand-new interactive student & parent learning portal. Soon you will be able to manage your schedule, launch virtual classrooms, and view detailed progress reports all in one dashboard.
          </p>

          {/* Feature Highlights Grid */}


          {/* Action Buttons */}
          <div className="mt-10! flex flex-col sm:flex-row items-center justify-center gap-6!">
            <button
              type="button"
              onClick={() => openAssessmentModal()}
              className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_var(--clr-theme-primary,#012454)]! bg-[var(--clr-theme-primary,#012454)]! text-white! [box-shadow:0_10px_15px_-3px_rgba(1,36,84,0.25),0_4px_6px_-4px_rgba(1,36,84,0.25)]! hover:bg-[rgba(0,24,59,0.9294117647)]! hover:[border-color:rgba(0,24,59,0.9294117647)]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(1,36,84,0.197),0_8px_10px_-6px_rgba(1,36,84,0.35)]! focus-visible:[outline:3px_solid_rgba(1,36,84,0.4)]! focus-visible:[outline-offset:3px]! w-full sm:w-auto"
            >
              <span>Book a Free Trial Lesson</span>
              <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <Link href="/" className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]! w-full sm:w-auto">
              <FaHouse className="text-sm" />
              <span>Back to Home</span>
            </Link>
          </div>

          {/* Footer Assistance */}
          <div className="mt-[10px]! pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-4! text-xs text-slate-500">

            <div className="flex items-center gap-2!">
              <FaEnvelope className="text-[#108E85]" />
              <span>Questions?</span>
              <Link href="/contact" className="font-semibold text-[#10386D] hover:underline">
                Contact our support team
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
