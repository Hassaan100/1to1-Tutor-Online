"use client";
import { motion } from "framer-motion";
import { FaArrowRightLong } from "react-icons/fa6";
import Link from "next/link";
import clsx from "clsx";

const plans = [
  {
    eyebrow: "For Teachers & Families",
    text: "Get the support, resources, and expert guidance needed to make learning clearer and more engaging.",
    points: [
      "Expert one-to-one tutoring",
      "Practice built around mastery",
      "Flexible lessons for busy families",
    ],
    action: "Start Learning",
    href: "/sign-up",
    isPrimary: false,
  },
  {
    eyebrow: "For Partner Schools",
    text: "Give your school community access to trusted tutors, structured programmes, and progress tools.",
    points: [
      "Consistent support across classrooms",
      "Subject specialists for every level",
      "Secure and flexible learning plans",
    ],
    action: "Explore Partnerships",
    href: "/contact",
    isPrimary: true,
  },
];

export default function HomeLearningPlans() {
  return (
    <section className="bg-white py-16 lg:py-18 relative overflow-hidden px-2">
      {/* Reduced container max-width to make the boxes smaller overall */}
      <div className="container mx-auto max-w-[950px] px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#108E85]/10 px-4 py-2 mb-4 w-fit!"
          >
            <span className="h-2 w-2 rounded-full bg-[#108E85]" />
            <span className="text-sm font-bold uppercase tracking-wider text-[#108E85]">
              Learn With Confidence
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[32px] sm:text-[40px] font-extrabold text-[var(--clr-theme-primary)] ff-heading leading-[1.15]"
          >
            More support for every <br className="hidden sm:block" />
            <span className="relative inline-block z-10">
              <span className="relative z-10 text-[var(--clr-theme-secondary)] font-[oswald]!">
                learning journey
              </span>
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 text-[15px] leading-relaxed text-slate-500 font-medium max-w-xl mx-auto"
          >
            Whether you are learning at home or supporting a whole school, our
            programmes are designed to help students move forward.
          </motion.p>
        </div>

        {/* Sharp Square Layout - Colored Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.eyebrow}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={clsx(
                "rounded-none p-8 sm:p-10 flex flex-col h-full shadow-lg",
                plan.isPrimary
                  ? "bg-[var(--clr-theme-primary)] text-white"
                  : "bg-[var(--clr-theme-secondary)] text-white",
              )}
            >
              {/* Added gap between content elements */}
              <div className="flex flex-col gap-2! flex-1">
                <h3 className="text-3xl! font-bold ff-heading text-white!">
                  {plan.eyebrow}
                </h3>

                <p className="text-[15px] leading-relaxed text-white!">
                  {plan.text}
                </p>

                <ul className="space-y-4">
                  {plan.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        <i className="fa-solid fa-check text-[14px] text-white"></i>
                      </div>
                      <span className="text-[14px] font-medium leading-tight text-white">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  href={plan.href}
                  className={clsx(
                    "group relative inline-flex w-fit items-center justify-center gap-3 overflow-hidden px-8 py-2 font-bold text-[15px] shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:text-black!",
                    plan.isPrimary
                      ? "bg-[var(--clr-theme-secondary)] "
                      : "bg-[var(--clr-theme-primary)]",
                  )}
                >
                  {/* Hover Background */}
                  <span
                    className={clsx(
                      "absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100",
                      "bg-white",
                    )}
                  />

                  {/* Button Content */}
                  <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5">
                    {plan.action}
                  </span>

                  <FaArrowRightLong className="relative z-10 transition-all duration-300 group-hover:translate-x-2 group-hover:scale-110" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
