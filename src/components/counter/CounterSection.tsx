"use client";
import CountUp from "../utils/CountUp";
import { motion } from "framer-motion";
import { LuUsers, LuBookOpen, LuGraduationCap, LuPresentation } from "react-icons/lu";

interface Props {
  style?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const counters = [
  {
    id: 1,
    value: 34,
    suffix: "k",
    label: "Foreign Followers",
    Icon: LuUsers,
    circle: "bg-[#E3F7F3]",
    number: "text-[#0F9A8E]",
  },
  {
    id: 2,
    value: 500,
    suffix: "k+",
    label: "Classes Complete",
    Icon: LuBookOpen,
    circle: "bg-[#E8F0FD]",
    number: "text-[#0F2A8C]",
  },
  {
    id: 3,
    value: 40,
    suffix: "k+",
    label: "Students Enrolled",
    Icon: LuGraduationCap,
    circle: "bg-[#FEF1DD]",
    number: "text-[#FBA10F]",
  },
  {
    id: 4,
    value: 10,
    suffix: "k+",
    label: "Certified Local Teachers",
    Icon: LuPresentation,
    circle: "bg-[#EDE8FB]",
    number: "text-[#7A2BEF]",
  },
];

/* 3 x 3 dotted grid */
const Dots = ({ color, className }: { color: string; className: string }) => (
  <div className={`absolute hidden lg:grid grid-cols-3 gap-[14px] ${className}`} aria-hidden="true">
    {Array.from({ length: 9 }).map((_, i) => (
      <span key={i} className={`block h-[6px] w-[6px] rounded-full ${color}`} />
    ))}
  </div>
);

const CounterSection = ({ style }: Props) => {
  return (
    <section
      className={`relative pt-5! pb-12 sm:pb-16 overflow-hidden! ${style ? style : ""} bg-[#FBFCFD] pb-10!`}
    >
      {/* ============ Decorative background ============ */}
      {/* Left teal blob */}
      <svg
        viewBox="0 0 200 420"
        fill="none"
        className="pointer-events-none absolute left-0 top-1/2 hidden h-[75%] -translate-y-1/2 lg:block"
        aria-hidden="true"
      >
        <path
          d="M0 0 C40 40 130 50 175 110 C215 170 195 250 140 300 C95 340 40 370 0 420 Z"
          fill="#E9F8F5"
        />
      </svg>

      {/* Right lavender blob */}
      <svg
        viewBox="0 0 160 360"
        fill="none"
        className="pointer-events-none absolute right-0 bottom-0! hidden h-[70%] lg:block"
        aria-hidden="true"
      >
        <path
          d="M160 0 C110 40 50 90 20 150 C-10 210 20 270 80 310 C110 330 140 345 160 360 Z"
          fill="#F1EEFC"
        />
      </svg>

      {/* Dots */}
      <Dots color="bg-[#8FE3D3]" className="left-[3%] top-[46%]" />
      <Dots color="bg-[#C9C3F2]" className="right-[3%] top-[36%]" />

      {/* ============ Content ============ */}
      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! max-w-7xl sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 gap-y-12 md:grid-cols-4 lg:grid-cols-4 lg:gap-y-0"
        >
          {counters.map((item, index) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="group relative flex items-start justify-center px-2! sm:px-4"
            >
              {/* Vertical divider */}
              {index > 0 && (
                <span
                  className="absolute bottom-0! left-0 top-[27%] hidden w-px bg-slate-200 lg:block"
                  aria-hidden="true"
                />
              )}

              <div className="flex flex-col items-center text-center! transition-transform duration-300 group-hover:-translate-y-1">
                {/* Icon circle */}
                <div
                  className={`flex h-[64px]! w-[64px]! sm:h-[74px]! sm:w-[74px]! items-center justify-center rounded-full transition-transform duration-500 group-hover:scale-110 ${item.circle}`}
                >
                  <item.Icon
                    className="h-9! w-9! sm:h-10! sm:w-10! text-[#0B2A5B]"
                    strokeWidth={1.75}
                  />
                </div>

                {/* Counter Number */}
                <div
                  className={`ff-heading mt-5! sm:mt-6! text-5xl! sm:text-6xl! font-extrabold leading-none ${item.number}`}
                >
                  <CountUp value={item.value} suffix={item.suffix} className="" />
                </div>

                {/* Label */}
                <p className="m-0!  p-0! text-[15px]! sm:text-lg! font-medium lg:font-bold! leading-tight text-[#6B7A99]">
                  {item.label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CounterSection;