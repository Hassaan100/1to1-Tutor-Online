"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { FaArrowRightLong } from "react-icons/fa6";
import type { FaqItem } from "@/lib/country-routing";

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
    "Our tutors are carefully chosen based on their qualifications, teaching experience, subject expertise, and communication topics.",
  ],
];

const containerVariants: any = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

interface HomeFaqSectionProps {
  faqs?: FaqItem[];
  countryName?: string;
}

export default function HomeFaqSection({
  faqs: customFaqs,
  countryName: _countryName,
}: HomeFaqSectionProps) {
  const activeFaqs =
    customFaqs && customFaqs.length > 0
      ? customFaqs.map((f) => [f.question, f.answer] as [string, string])
      : faqs;

  return (
    <section className="relative overflow-hidden bg-[#F8FBFD] px-2 py-20 lg:py-28">
      {/* Decorative shapes */}
      <div className="pointer-events-none absolute -left-32 -top-40 h-[420px] w-[420px] rounded-full bg-[var(--clr-theme-secondary)]/[0.06]" />
      <div className="pointer-events-none absolute -left-24 top-24 h-[200px] w-[200px] rounded-full border border-[var(--clr-theme-secondary)]/15" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-[340px] w-[340px] rounded-full bg-[var(--clr-theme-secondary)]/[0.07]" />
      <div className="pointer-events-none absolute -bottom-10 -left-36 h-[300px] w-[300px] rounded-full border border-dashed border-[var(--clr-theme-secondary)]/30" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#10386D]/[0.03] blur-[120px]" />

      <div className="container relative z-10 mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-20">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            {/* Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex w-fit! items-center gap-2 rounded-full bg-[var(--clr-theme-secondary)]/10 px-4 py-2"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--clr-theme-secondary)]" />
              <span className="text-sm font-bold uppercase tracking-wide text-[var(--clr-theme-secondary)]">
                FAQ
              </span>
            </motion.div>

            {/* Heading */}
            <h2 className="ff-heading text-[36px] font-extrabold leading-[1.1] tracking-tight text-[#0B1B3F] sm:text-[44px] lg:text-[52px]">
              Frequently Asked <br className="hidden lg:block" />
              <span className="text-[var(--clr-theme-secondary)]">
                Questions
              </span>
            </h2>

            {/* Accent underline */}

            <p className="mb-10 max-w-md text-[16px]! font-medium leading-relaxed text-slate-500">
              Find answers to common questions about our personalised online
              tutoring services. Discover how we can help your child achieve
              academic excellence with expert guidance.
            </p>

            {/* Support box */}
            <div className="group relative overflow-hidden rounded-2xl border border-[var(--clr-theme-secondary)]/15 bg-gradient-to-br from-white via-[#F1F9F8] to-[#E6F4F2] p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] ">


              <div className="relative z-10">
                <h4 className="ff-heading mb-2 text-[26px]! font-extrabold text-[#0B1B3F]!">
                  Still have questions?
                </h4>
                <p className=" max-w-xs text-[16px]! font-medium leading-relaxed text-slate-500">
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
                  className="group/btn relative inline-flex w-fit items-center gap-2 overflow-hidden rounded-lg bg-[var(--clr-theme-secondary)] px-7! py-3! text-[15px]! font-semibold text-white shadow-lg shadow-[var(--clr-theme-secondary)]/25 hover:text-[#0B1B3F]!"
                >
                  {/* Hover fill */}
                  <motion.span
                    variants={{
                      initial: { scaleX: 0, transformOrigin: "left" },
                      hover: { scaleX: 1, transformOrigin: "left" },
                    }}
                    transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute inset-0 bg-white!"
                  />

                  {/* Content */}
                  <span className="relative z-10 flex items-center gap-3">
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
          </motion.div>

          {/* RIGHT COLUMN - Accordion */}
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
              className="flex w-full flex-col gap-4"
            >
              {activeFaqs.map(([question, answer], index) => (
                <motion.div key={question} variants={itemVariants}>
                  <AccordionItem
                    value={`faq-${index + 1}`}
                    className="overflow-hidden rounded-2xl border border-slate-100! border-b! bg-white px-4 shadow-[0_4px_20px_rgb(15,27,61,0.05)] transition-all duration-300 hover:shadow-[0_8px_30px_rgb(15,27,61,0.09)] data-[state=open]:shadow-[0_10px_36px_rgb(15,27,61,0.09)] sm:px-3"
                  >
                    <AccordionTrigger
                      className="
                        min-h-[84px] w-full items-center justify-between
                        px-3 py-0!
                        text-left text-[17px] font-bold text-[#0B1B3F]
                        hover:no-underline
                        sm:text-[18px]
                        [&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-[#0B1B3F]/70
                        [&[data-state=open]>svg]:text-[#0B1B3F]
                      "
                    >
                      <h3 className="m-0 flex-1 text-[17px]! font-bold! leading-snug text-[#0B1B3F] sm:text-[18px]!">
                        {question}
                      </h3>
                    </AccordionTrigger>

                    <AccordionContent className="px-0 pb-3! pt-0">
                      <div className="rounded-xl bg-[#F1F8F8] px-5! py-5! text-[16px] font-medium leading-relaxed text-slate-600">
                        {answer}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}