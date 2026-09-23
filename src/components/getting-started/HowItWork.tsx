"use client";
import { motion } from "framer-motion";
import { FaGraduationCap, FaRegCalendarCheck, FaRegUserCircle, FaLaptopHouse } from "react-icons/fa";

const steps = [
    {
        num: "01",
        title: "Book a Trial",
        description: "Schedule a free trial lesson and connect with an experienced tutor who understands your learning needs.",
        icon: <FaRegCalendarCheck className="text-2xl" />,
    },
    {
        num: "02",
        title: "Enrolment",
        description: "Complete a simple enrolment process and get matched with the right tutor for your academic goals.",
        icon: <FaRegUserCircle className="text-2xl" />,
    },
    {
        num: "03",
        title: "Get a Schedule",
        description: "Receive a personalised lesson schedule that fits your routine and learning pace perfectly.",
        icon: <FaLaptopHouse className="text-2xl" />,
    },
    {
        num: "04",
        title: "Start Learning",
        description: "Join live one-to-one sessions, get continuous feedback, and build the confidence to excel.",
        icon: <FaGraduationCap className="text-2xl" />,
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.2 },
    },
};

const itemVariants: any = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const HowItWork = () => {
    return (
        <section className="relative bg-[#f4f7fb] py-24 overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-[400px] h-[400px] rounded-full bg-[#108E85]/5 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-[400px] h-[400px] rounded-full bg-[#10386D]/5 blur-[100px] pointer-events-none" />

            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Heading Section */}
                <div className="mx-auto mb-20 max-w-3xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#108E85]/10 px-4 py-2 mb-4"
                    >
                        <span className="h-2 w-2 rounded-full bg-[#108E85]" />
                        <span className="text-sm font-bold uppercase tracking-wider text-[#108E85]">
                            Simple Process
                        </span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-[36px] font-extrabold text-[#10386D] sm:text-[46px] lg:text-[52px] leading-[1.15] flex justify-center gap-2.5"
                    >
                        How It <h2 className="text-[var(--clr-theme-secondary)]! w-inline">Works</h2>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mt-6 text-[17px] leading-relaxed text-slate-500 sm:text-[19px] max-w-2xl mx-auto"
                    >
                        Start your learning journey in four simple steps — from booking a
                        free trial to building long-term academic confidence.
                    </motion.p>
                </div>

                {/* Steps Grid */}
                <div className="relative">
                    {/* Animated Connecting Dashed Line (Desktop Only) */}
                    <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] border-t-2 border-dashed border-[#108E85]/30 z-0" />

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.1 }}
                        className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 relative z-10 mt-12"
                    >
                        {steps.map((item) => (
                            <motion.div
                                key={item.num}
                                variants={itemVariants}
                                className="group relative"
                            >
                                {/* Watermark Number */}
                                <div className=" absolute -top-12 -right-4 text-[120px] font-black leading-none text-slate-200/50! group-hover:text-[#108E85]/10 transition-colors duration-500 z-0 select-none ff-heading">
                                    {item.num}
                                </div>

                                {/* Card Content */}
                                <div className="relative z-10 flex flex-col h-full  bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#10386D]/10 border border-slate-100/50">

                                    {/* Icon Circle */}
                                    <div className="mb-8 flex h-[60px] w-[60px] items-center justify-center transition-all duration-500 group-hover:scale-110 bg-[var(--clr-theme-secondary)] text-white">
                                        {item.icon}
                                    </div>

                                    {/* Text */}
                                    <h3 className="mb-4 text-2xl! font-bold text-[#10386D] ff-heading transition-colors group-hover:text-[#108E85]">
                                        {item.title}
                                    </h3>
                                    <p className="text-[13px]!    text-slate-500">
                                        {item.description}
                                    </p>

                                    {/* Progress Line at bottom of card */}
                                    <div className="absolute left-0 bottom-0 mt-8 h-1 w-0 bg-[#108E85] transition-all duration-500 group-hover:w-full rounded-full" />
                                </div>

                                {/* Step dot on the global dashed line */}
                                <div className="hidden lg:flex absolute -top-[4px] left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-white border-2 border-[#108E85] shadow-[0_0_0_4px_#f4f7fb] group-hover:scale-150 transition-transform duration-300 z-10" />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default HowItWork;