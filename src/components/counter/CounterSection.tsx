"use client";
import CountUp from "../utils/CountUp";
import { motion } from "framer-motion";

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
    icon: "fa-thin fa-globe",
  },
  {
    id: 2,
    value: 12,
    suffix: "k",
    label: "Classes Complete",
    icon: "fa-thin fa-book-open",
  },
  {
    id: 3,
    value: 214,
    suffix: "k",
    label: "Students Enrolled",
    icon: "fa-thin fa-user-group",
  },
  {
    id: 4,
    value: 56,
    suffix: "k",
    label: "Certified Teachers",
    icon: "fa-thin fa-medal",
  },
];

const CounterSection = ({ style }: Props) => {
  return (
    <section
      className={`relative  pt-0! overflow-hidden ${style ? style : ""} bg-[#FBFCFD]`}
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-slate-200/60 bg-white shadow-2xl shadow-[#10386D]/10 border border-slate-100 p-4 sm:p-6 lg:p-8"
        >
          {counters.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="group relative flex items-center justify-center py-3 px-2 sm:px-4 lg:px-4"
            >
              <div className="flex flex-row items-center gap-2 sm:gap-4 transition-all duration-300 group-hover:-translate-y-1">
                {/* Icon */}
                <div className="flex-shrink-0 flex h-[48px] w-[48px] sm:h-[64px] sm:w-[64px] items-center justify-center rounded-2xl bg-[#108E85]/10 text-2xl sm:text-3xl text-[#108E85] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#108E85] group-hover:text-white group-hover:shadow-lg group-hover:shadow-[#108E85]/30">
                  <i className={item.icon}></i>
                </div>

                {/* Content */}
                <div className="flex flex-col text-left gap-0! p-0! m-0!">
                  {/* Counter Number */}
                  <div className="text-xl! sm:text-2xl! font-extrabold text-[#10386D] transition-colors group-hover:text-[#108E85] leading-none">
                    <CountUp
                      value={item.value}
                      suffix={item.suffix}
                      className="odometer"
                    />
                  </div>

                  {/* Counter Text */}
                  <p className="text-[11px]! sm:text-[14px]! font-semibold text-slate-500 capitalize tracking-wide font-sans leading-tight">
                    {item.label}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CounterSection;
