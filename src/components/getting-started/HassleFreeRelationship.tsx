"use client";
import { motion } from "framer-motion";

const features = [
  {
    title: "Rescheduling",
    description:
      "Easily reschedule your classes with flexible options that perfectly fit your family's busy life.",
  },
  {
    title: "Tutor Replacement",
    description:
      "Not the right match? We offer hassle-free tutor replacements at any time to ensure the best fit.",
  },
  {
    title: "Reporting",
    description:
      "Track progress effortlessly with detailed monthly reports and regular parent-tutor feedback sessions.",
  },
  {
    title: "Payment",
    description:
      "Enjoy secure, transparent, and flexible payment plans with absolutely no hidden charges.",
  },
  {
    title: "Privacy",
    description:
      "Your child's safety, security, and data privacy remain our utmost priorities in every session.",
  },
  {
    title: "Customize Learning",
    description:
      "Access high-quality, premium education tailored to your budget without compromising on standards.",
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
    <section className="bg-slate-50/50 py-16 lg:py-28 relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#108E85]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#10386D]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#108E85]/10 px-4 py-2 mb-4"
          >
            <span className="h-2 w-2 rounded-full bg-[#108E85]" />
            <span className="text-sm font-bold uppercase tracking-wider text-[#108E85]">
              Our Guarantee
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[36px] font-extrabold text-[#10386D] sm:text-[42px] lg:text-[50px] ff-heading leading-[1.15]"
          >
            Hassle Free{" "}
            <h2 className="text-[var(--clr-theme-secondary)]! relative inline-block">
              Relationship
            </h2>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-[17px] leading-relaxed text-slate-500 font-medium"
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
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8"
        >
          {features.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative flex flex-col overflow-hidden  bg-white p-3 sm:p-5 shadow-sm border border-slate-100 transition-all duration-500 hover:shadow-2xl hover:shadow-[#108E85]/10 hover:-translate-y-2 z-10"
            >
              {/* Hover Fill Effect (Before/After) */}
              <div className="absolute inset-0 bg-[var(--clr-theme-secondary)]! translate-y-[100%]   transition-transform duration-500 ease-out group-hover:translate-y-0 z-[-1]"></div>

              {/* Top Section: Number & Divider */}
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-2xl! font-black leading-none text-[#108E85]/20 ff-heading transition-colors duration-500 group-hover:text-white!">
                  0{index + 1}
                </h4>
                <div className="h-[2px] w-12 bg-slate-200 transition-colors duration-500 group-hover:bg-white/40"></div>
              </div>

              {/* Text Content */}
              <div className="flex-1">
                <h3 className="mb-4 text-xl! font-extrabold uppercase tracking-wide text-[#10386D] ff-heading transition-colors duration-500 group-hover:text-white!">
                  {item.title}
                </h3>
                <p className="text-[15px]! leading-relaxed text-slate-500 font-medium transition-colors duration-500 group-hover:text-white!">
                  {item.description}
                </p>
              </div>

              {/* Decorative Corner Icon (Optional/Abstract) */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#108E85]/5 rounded-full scale-0 transition-transform duration-500 group-hover:scale-100 group-hover:bg-white/10 z-[-1]"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HassleFreeRelationship;
