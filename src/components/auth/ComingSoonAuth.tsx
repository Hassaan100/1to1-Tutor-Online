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
    <section className="relative min-h-[80vh] overflow-hidden bg-[#f8fafc] py-8! sm:py-16! flex items-center justify-center">
      {/* Background Glows & Elements */}
      <div className="pointer-events-none absolute top-10 right-10 w-96 h-96 rounded-full bg-[#108E85]/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 left-10 w-96 h-96 rounded-full bg-[#10386D]/5 blur-[120px]" />

      <div className="container relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative  text-center "
        >
          {/* Top Decorative Graphic Icon */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-[#108E85]/15 to-[#07B79A]/20 text-3xl text-[#108E85] shadow-inner ring-8 ring-[#108E85]/5"
          >
            <FaRocket className="animate-pulse" />
          </motion.div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-[#108E85]/10 px-4 py-1.5 mb-5 border border-[#108E85]/20">
            <span className="h-2 w-2 rounded-full bg-[#108E85]" />
            <span className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#108E85]">
              {badgeText}
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl! sm:text-4xl! md:text-[40px]! font-extrabold  text-[#10386D]  ">
            {title}{" "}
            <span className="block sm:inline text-[#07B79A]">Coming Soon</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-2xl text-sm! sm:text-base!  leading-relaxed text-slate-600 font-normal">
            We are putting the final touches on our brand-new interactive student & parent learning portal. Soon you will be able to manage your schedule, launch virtual classrooms, and view detailed progress reports all in one dashboard.
          </p>

          {/* Feature Highlights Grid */}


          {/* Action Buttons */}
          <div className="mt-10! flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openAssessmentModal()}
              className="btn-primary w-full sm:w-auto"
            >
              <span>Book a Free Trial Lesson</span>
              <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <Link href="/" className="btn-secondary w-full sm:w-auto">
              <FaHouse className="text-sm" />
              <span>Back to Home</span>
            </Link>
          </div>

          {/* Footer Assistance */}
          <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-slate-500">

            <div className="flex items-center gap-2">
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
