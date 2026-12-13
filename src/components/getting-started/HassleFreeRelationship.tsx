"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

/* ---------- Icons (inline SVG, no extra dependency) ---------- */
const Svg = ({ children, className = "h-7 w-7" }: { children: ReactNode; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const icons = {
  calendar: (
    <Svg>
      <rect x="3" y="4.5" width="18" height="16" rx="3" />
      <path d="M8 2.5v4M16 2.5v4M3 10h18" />
    </Svg>
  ),
  userPlus: (
    <Svg>
      <circle cx="9" cy="7.5" r="3.5" />
      <path d="M3 20v-1a5 5 0 0 1 5-5h2" />
      <circle cx="18" cy="17" r="3.2" />
      <path d="M18 15.5v3M16.5 17h3" />
    </Svg>
  ),
  file: (
    <Svg>
      <path d="M14 3H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7z" />
      <path d="M14 3v4h4M9 13h6M9 17h4" />
    </Svg>
  ),
  card: (
    <Svg>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M3 10h18M7 15h3" />
    </Svg>
  ),
  shieldCheck: (
    <Svg>
      <path d="M12 3l7 3v5.5c0 4.3-2.9 8-7 9.5-4.1-1.5-7-5.2-7-9.5V6z" />
      <path d="M8.8 12.2l2.2 2.2 4.2-4.4" />
    </Svg>
  ),
  sliders: (
    <Svg>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9M4 12h16" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
      <circle cx="12" cy="12" r="2" />
    </Svg>
  ),
  shieldSmall: (
    <Svg className="h-5 w-5">
      <path d="M12 3l7 3v5.5c0 4.3-2.9 8-7 9.5-4.1-1.5-7-5.2-7-9.5V6z" />
      <path d="M8.8 12.2l2.2 2.2 4.2-4.4" />
    </Svg>
  ),
  arrow: (
    <Svg className="h-5 w-5">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  ),
};

const features = [
  {
    title: "Rescheduling",
    description:
      "Easily reschedule your classes with flexible options that perfectly fit your family's busy life.",
    icon: icons.calendar,
    color: "#0FB394",
    soft: "#DDF6F0",
  },
  {
    title: "Tutor Replacement",
    description:
      "Not the right match? We offer hassle-free tutor replacements at any time to ensure the best fit.",
    icon: icons.userPlus,
    color: "#2563EB",
    soft: "#E3EDFF",
  },
  {
    title: "Reporting",
    description:
      "Track progress effortlessly with detailed monthly reports and regular parent-tutor feedback sessions.",
    icon: icons.file,
    color: "#F59E0B",
    soft: "#FFEBD3",
  },
  {
    title: "Payment",
    description:
      "Enjoy secure, transparent, and flexible payment plans with absolutely no hidden charges.",
    icon: icons.card,
    color: "#7C3AED",
    soft: "#EDE4FF",
  },
  {
    title: "Privacy",
    description:
      "Your child's safety, security, and data privacy remain our utmost priorities in every session.",
    icon: icons.shieldCheck,
    color: "#0FB394",
    soft: "#DDF6F0",
  },
  {
    title: "Customize Learning",
    description:
      "Access high-quality, premium education tailored to your budget without compromising on standards.",
    icon: icons.sliders,
    color: "#2563EB",
    soft: "#E3EDFF",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 80, damping: 15 },
  },
};

const HassleFreeRelationship = () => {
  return (
    <section className="bg-gradient-to-b from-[#F8FBFF] to-[#F3F7FD] py-16 md:py-10! lg:py-10 relative overflow-hidden!">
      {/* Decorative soft circles */}
      <div className="absolute top-[-8%] right-[-6%] w-[420px] h-[420px] bg-[#BFD7FF]/30 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-[8%] left-[-6%] w-[320px] h-[320px] bg-[#9DEBD8]/30 rounded-full blur-[80px] pointer-events-none" />

      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! max-w-[1300px] sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="relative mx-auto! mb-14 max-w-3xl text-center!">
          {/* Sparkle ticks (desktop only) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 60 50"
            className="pointer-events-none absolute -left-24 top-10 hidden h-12 w-14 xl:block"
          >
            <path d="M32 6l10 16" stroke="#F5A623" strokeWidth="5" strokeLinecap="round" />
            <path d="M6 36l22 6" stroke="#F5A623" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 60 50"
            className="pointer-events-none absolute -right-24 top-10 hidden h-12 w-14 xl:block"
          >
            <path d="M44 8l-8 14" stroke="#0FB394" strokeWidth="4" strokeLinecap="round" />
            <path d="M20 34l26-8" stroke="#0FB394" strokeWidth="4" strokeLinecap="round" />
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center gap-2! rounded-full bg-[#DDF6F0] px-6 py-4! mb-6 text-[#0A8F77]"
          >
            {icons.shieldSmall}
            <span className="text-sm font-bold uppercase! tracking-wide">
              Why Choose Us
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[36px] font-extrabold text-[#0B1437] sm:text-[46px] lg:text-[58px] ff-heading leading-[1.15]"
          >
            Hassle Free{" "}
            <span className="text-[var(--clr-theme-secondary)]! relative inline-block font-[600]! font-[DM Sans]!">
              Relationship

            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto! mt-6 max-w-2xl text-[17px] leading-relaxed text-slate-500 font-medium"
          >
            We believe in providing a seamless, stress-free experience for
            parents and students alike. Focus on learning, we'll handle the
            rest.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative flex min-h-[240px] flex-col overflow-hidden! rounded-2xl [border:1px_solid_#dee2e6]! border-transparent bg-white! p-6 sm:p-7 shadow-[0_8px_28px_-16px_rgba(30,41,90,0.2)] transition-all duration-500 hover:border-[#7FE3D0] hover:shadow-[0_20px_44px_-18px_rgba(15,179,148,0.45)] hover:-translate-y-2 z-10"
            >
              {/* Hover Fill Effect (soft teal tint rising from bottom) */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#E4FAF4] via-[#F1FCF9] to-white translate-y-[100%] transition-transform duration-500 ease-out group-hover:translate-y-0 z-[-1]"></div>

              {/* Top Section: Number circle & icon tile */}
              <div className="flex items-start justify-between mb-6">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-full text-lg font-black leading-none ff-heading"
                  style={{ background: item.soft, color: item.color }}
                >
                  0{index + 1}
                </span>
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-2xl"
                  style={{ background: item.soft, color: item.color }}
                >
                  {item.icon}
                </span>
              </div>

              {/* Text Content */}
              <div className="flex-1">
                <h3 className="mb-4! text-xl! font-extrabold uppercase! tracking-tight text-[#0B1437] ff-heading">
                  {item.title}
                </h3>
                <p className="max-w-[34ch] pr-[10px]! text-[15px]! leading-relaxed text-slate-500 font-medium">
                  {item.description}
                </p>
              </div>

              {/* Arrow button */}
              {/* <span
                aria-hidden="true"
                className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_6px_16px_-6px_rgba(30,41,90,0.35)] transition-transform duration-500 group-hover:translate-x-1"
                style={{ color: item.color }}
              >
                {icons.arrow}
              </span> */}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HassleFreeRelationship;