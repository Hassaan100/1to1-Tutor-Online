"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { FaArrowRightLong } from "react-icons/fa6";

const faqs = [
  [
    "What is 1-to-1 Tutor Onlineing?",
    "Our one-to-one Tutor Onlineing provides live, personalised lessons with expert tutors. Every session is tailored to the student's learning goals and academic level.",
  ],
  [
    "Which subjects do you offer?",
    "We offer Maths, English, Science, Computing, Social Studies, Economics, Finance, Business Studies, and more for different age groups.",
  ],
  [
    "Who can join your Tutor Onlineing classes?",
    "Our tutoring is available for primary, secondary, and high school students, as well as learners preparing for exams worldwide.",
  ],
  [
    "How do online classes work?",
    "Lessons are conducted live through secure video conferencing with interactive teaching, screen sharing, and digital learning resources.",
  ],
  [
    "Can I book a free trial lesson?",
    "Yes. We offer a free trial lesson so you can meet your tutor, experience our teaching style, and discuss your learning goals.",
  ],
  [
    "How are tutors selected?",
    "Our tutors are carefully chosen based on their qualifications, teaching experience, subject expertise, and communication skills.",
  ],
];

const containerVariants: any = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function HomeFaqSection() {
  return (
    <section className="relative bg-[#F8FAFC] py-20 lg:py-28 overflow-hidden px-2">
      {/* Decorative Orbs */}
      <div className="absolute -top-40 right-10 h-[500px] w-[500px] rounded-full bg-[var(--clr-theme-primary)]/5 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 left-[-100px] h-[500px] w-[500px] rounded-full bg-[#10386D]/5 blur-[120px] pointer-events-none" />

      <div className="container relative mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column - Heading & Support Box */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#108E85]/10 px-4 py-2 mb-4 w-fit!"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--clr-theme-secondary)]" />
              <span className="text-sm font-bold uppercase tracking-wider text-[var(--clr-theme-secondary)]">
                FAQ
              </span>
            </motion.div>

            <h2 className="mb-6 text-[36px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.15] tracking-tight text-[#10386D] ff-heading">
              Frequently Asked <br className="hidden lg:block" />
              <span className="relative inline-block text-[var(--clr-theme-secondary)] font-[oswald]!">
                Questions
              </span>
            </h2>

            <p className="mb-10 text-[15px]! leading-relaxed text-slate-500 font-medium max-w-lg">
              Find answers to common questions about our personalised online
              tutoring services. Discover how we can help your child achieve
              academic excellence with expert guidance.
            </p>

            {/* Support Box to balance layout */}
            <div className=" mt-3 group relative overflow-hidden  bg-[var(--clr-theme-primary)]! p-4 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 transition-all hover:shadow-xl hover:border-[var(--clr-theme-primary)]/30">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--clr-theme-primary)]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative z-10 flex items-start gap-5">
                {/* <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--clr-theme-secondary)] text-[var(--clr-theme-primary)] transition-transform duration-500 group-hover:scale-110 group-hover:bg-[var(--clr-theme-secondary)] text-white">
                  <FaRegEnvelope className="text-xl" />
                </div> */}
                <div>
                  <h4 className="mb-2 text-2xl! font-bold text-white! ff-heading">
                    Still have questions?
                  </h4>
                  <p className=" text-[15px]! text-white font-medium">
                    Can't find the answer you're looking for? Please chat to our
                    friendly team.
                  </p>
                  <motion.button
                    initial="initial"
                    whileHover="hover"
                    variants={{
                      initial: { scale: 1 },
                      hover: { scale: 1.03 },
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="group relative inline-flex w-fit items-center gap-2 overflow-hidden bg-[var(--clr-theme-secondary)] px-6 py-1.5 text-sm font-semibold text-white shadow-lg shadow-[#10386D]/20 hover:text-black!"
                  >
                    {/* BEFORE */}
                    <motion.span
                      variants={{
                        initial: {
                          scaleX: 0,
                          transformOrigin: "left",
                        },
                        hover: {
                          scaleX: 1,
                          transformOrigin: "left",
                        },
                      }}
                      transition={{
                        duration: 0.5,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="absolute inset-0 bg-white! "
                    />

                    {/* CONTENT */}
                    <span className="relative z-10 flex items-center gap-2">
                      Contact Us
                      <motion.span
                        variants={{
                          initial: { x: 0 },
                          hover: { x: 5 },
                        }}
                        transition={{ duration: 0.3 }}
                        className="flex"
                      >
                        <FaArrowRightLong />
                      </motion.span>
                    </span>
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - FAQ Accordion (Separated Cards) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="lg:col-span-7"
          >
            <Accordion
              type="single"
              collapsible
              defaultValue="faq-1"
              className="w-full flex flex-col gap-4"
            >
              {faqs.slice(0, 5).map(([question, answer], index) => (
                <motion.div key={question} variants={itemVariants}>
                  <motion.div key={question} variants={itemVariants}>
                    <AccordionItem
                      value={`faq-${index + 1}`}
                      className="bg-white! border border-slate-100 border-[var(--clr-theme-primary)]! px-6 sm:px-5 shadow-sm transition-all duration-300 hover:shadow-md data-[state=open]:border-[var(--clr-theme-primary)]/30 data-[state=open]:shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden"
                    >
                      <AccordionTrigger
                        className="
        flex
        min-h-[80px]
        w-full
        items-center
        justify-between

        text-[17px] sm:text-[18px]
        font-bold
        text-black
        hover:no-underline
        py-0!
        text-left
        [&[data-state=open]>div>span]:bg-[var(--clr-theme-primary)]
        [&[data-state=open]>div>span]:text-white
      "
                      >
                        <div className="flex w-full items-center gap-4">
                          {/* Number */}
                          <span
                            className="
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-full
            bg-[var(--clr-theme-secondary)]!
            text-[15px]
            font-extrabold
            leading-none
            text-white
            transition-colors
            duration-300
            border
            border-slate-100
          "
                          >
                            {index + 1}
                          </span>

                          {/* Question */}
                          <h3
                            className="
            m-0
            flex-1
            text-lg!
            
            
            tracking-wide
                font-[oswald]!
            leading-none
            text-[#10386D]
            
          "
                          >
                            {question}
                          </h3>
                        </div>
                      </AccordionTrigger>

                      <AccordionContent className="   pl-14   text-[16px] leading-relaxed text-[#1e1e1e99] font-medium ">
                        {answer}
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
