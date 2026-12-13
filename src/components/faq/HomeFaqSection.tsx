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
import Link from "next/link";

const faqs = [
  [
    "What is 1to1 Tutor Online?",
    "1to1 Tutor Online provides personalised one-to-one online tutoring. Lessons are designed around a student’s learning needs, current level and academic goals.",
  ],
  [
    "How does online tutoring work?",
    "Students connect with a tutor online at an agreed lesson time. The tutor explains concepts, guides practice and adapts the session to the student’s progress. Please see our How Do We Work? page for the full process.",
  ],
  [
    "Who can benefit from one-to-one tutoring?",
    "One-to-one tutoring can support students who want help understanding school topics, building confidence, preparing for assessments or extending their learning. The most suitable support depends on each learner’s needs.",
  ],
  [
    "Which countries do you serve?",
    "Please contact us to confirm whether tutoring is currently available in your country and which curricula or time zones can be supported.",
  ],
  [
    "How do I get started?",
    "Contact our team and share the student’s year or grade, subjects, learning goals and preferred schedule. We can then discuss available tutoring options and the next steps.",
  ],

];

const faqNumberColors = [
  {
    bg: "bg-[#E6F8F5]",
    text: "text-[#07B79A]",
    border: "border-[#07B79A]/25",
  },
  {
    bg: "bg-[#EEF2FF]",
    text: "text-[#4F46E5]",
    border: "border-[#4F46E5]/25",
  },
  {
    bg: "bg-[#FFF7ED]",
    text: "text-[#EA580C]",
    border: "border-[#EA580C]/25",
  },
  {
    bg: "bg-[#F5F3FF]",
    text: "text-[#7C3AED]",
    border: "border-[#7C3AED]/25",
  },
  {
    bg: "bg-[#FFF1F2]",
    text: "text-[#E11D48]",
    border: "border-[#E11D48]/25",
  },
  {
    bg: "bg-[#F0F9FF]",
    text: "text-[#0284C7]",
    border: "border-[#0284C7]/25",
  },
  {
    bg: "bg-[#ECFDF5]",
    text: "text-[#059669]",
    border: "border-[#059669]/25",
  },
  {
    bg: "bg-[#FEFCE8]",
    text: "text-[#CA8A04]",
    border: "border-[#CA8A04]/25",
  },
  {
    bg: "bg-[#FDF2F8]",
    text: "text-[#DB2777]",
    border: "border-[#DB2777]/25",
  },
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
    <section className="relative overflow-hidden! bg-[#F8FBFD] px-2! py-10 lg:py-10">
      {/* Decorative shapes */}
      <div className="pointer-events-none absolute -left-32 -top-40 h-[420px] w-[420px] rounded-full bg-[var(--clr-theme-secondary)]/[0.06]" />
      <div className="pointer-events-none absolute -left-24 top-24 h-[200px] w-[200px] rounded-full [border:1px_solid_#dee2e6]! border-[var(--clr-theme-secondary)]/15" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-[340px] w-[340px] rounded-full bg-[var(--clr-theme-secondary)]/[0.07]" />
      <div className="pointer-events-none absolute -bottom-10 -left-36 h-[300px] w-[300px] rounded-full [border:1px_solid_#dee2e6]! border-dashed border-[var(--clr-theme-secondary)]/30" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#10386D]/[0.03] blur-[120px]" />

      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! relative z-10 max-w-[1300px] sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-20">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col justify-center lg:col-span-5 min-w-0!"
          >
            {/* Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-12! inline-flex w-fit! items-center gap-2! rounded-full bg-[var(--clr-theme-secondary)]/10 px-6! py-2!"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--clr-theme-secondary)]" />
              <span className="text-sm font-bold uppercase! tracking-wide text-[var(--clr-theme-secondary)]">
                FAQ
              </span>
            </motion.div>

            {/* Heading */}
            <h2 className="ff-heading text-[36px] font-bold! leading-[1.1] tracking-tight text-[#0B1B3F] sm:text-[44px] lg:text-[52px]">
              Frequently Asked <br className="hidden lg:block" />
              <span className="text-[var(--clr-theme-secondary)] font-bold!">
                Questions
              </span>
            </h2>

            {/* Accent underline */}

            <p className="mb-[10px]! max-w-md text-[16px]! font-medium leading-relaxed text-slate-500">
              Find answers to common questions about our personalised online
              tutoring services. Discover how we can help your child achieve
              academic excellence with expert guidance.
            </p>

            {/* Support box */}
            <div className="group relative overflow-hidden! rounded-2xl [border:1px_solid_#dee2e6]! border-[var(--clr-theme-secondary)]/15 bg-gradient-to-br from-white via-[#F1F9F8] to-[#E6F4F2] p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] ">


              <div className="relative z-10">
                <h4 className="ff-heading mb-2! text-[26px]! font-extrabold text-[#0B1B3F]!">
                  Still have questions?
                </h4>
                <p className=" max-w-xs text-[16px]! font-medium leading-relaxed text-slate-500">
                  Can't find the answer you're looking for? Please chat to our
                  friendly team.
                </p>

                <Link
                  href="/contact"
                  className="w-full sm:w-auto text-sm! py-3! inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[22px]! sm:px-[28px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]! "
                >

                  <span>Contact Us  </span>
                  <FaArrowRightLong />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN - Accordion */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="lg:col-span-7 min-w-0!"
          >
            <Accordion
              type="single"
              collapsible
              defaultValue="faq-1"
              className="flex w-full flex-col gap-6!"
            >
              {activeFaqs.map(([question, answer], index) => {
                const colorStyle =
                  faqNumberColors[index % faqNumberColors.length] ??
                  faqNumberColors[0]!;
                const numberFormatted = String(index + 1).padStart(2, "0");

                return (
                  <motion.div key={question} variants={itemVariants}>
                    <AccordionItem
                      value={`faq-${index + 1}`}
                      className="overflow-hidden! rounded-2xl border! border-solid! border-slate-100! border-b! bg-white! px-6! shadow-[0_4px_20px_rgb(15,27,61,0.05)] transition-all duration-300 hover:shadow-[0_8px_30px_rgb(15,27,61,0.09)] data-[state=open]:shadow-[0_10px_36px_rgb(15,27,61,0.09)] sm:px-4"
                    >
                      <AccordionTrigger
                        className="
 group min-h-[84px] w-full items-center justify-between
 px-2! py-0!
 text-left text-[17px] font-bold text-[#0B1B3F]
 hover:no-underline
 sm:text-[18px]
 [&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-[#0B1B3F]/70
 [&[data-state=open]>svg]:text-[#0B1B3F]
 "
                      >
                        <div className="flex flex-1 items-center gap-3.5 sm:gap-4 pr-3 text-left">
                          <span
                            className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl text-[14px] sm:text-[15px] font-extrabold [border:1px_solid_#dee2e6]! shadow-xs transition-transform duration-300 group-hover:scale-105 ${colorStyle.bg} ${colorStyle.text} ${colorStyle.border}`}
                          >
                            {numberFormatted}
                          </span>
                          <h3 className="m-0! flex-1 text-[17px]! font-bold! leading-snug text-[#0B1B3F] sm:text-[18px]!">
                            {question}
                          </h3>
                        </div>
                      </AccordionTrigger>

                      <AccordionContent className="px-0! pb-3! pt-0!">
                        <div className="rounded-xl bg-[#F1F8F8] px-5! py-5! text-[15px]! font-medium leading-relaxed text-slate-600">
                          {answer}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                );
              })}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}