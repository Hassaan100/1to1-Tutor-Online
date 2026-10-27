"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion, type Variants } from "framer-motion";
// import { FaArrowRightLong } from "react-icons/fa6";
// import Link from "next/link";
// import { FaGraduationCap, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const faqs = [
  [
    "Which subjects are available?",
    "Tutoring may be available in subjects such as Mathematics, English, Science, Computing and other areas offered by the agency. Contact us to confirm current availability for your student’s level and curriculum.",
  ],
  [
    "Are lessons personalised?",
    "Yes. One-to-one lessons are intended to focus on the student’s learning goals, strengths and areas that need more practice. Tutors can adjust explanations and activities as the student progresses.",
  ],
  [
    "Do you support school curricula and examinations?",
    "We can discuss support for the student’s school curriculum and examination goals. Please tell us the relevant country, curriculum, year or grade, and exam or qualification when you enquire so we can confirm a suitable match.",
  ],
  [
    "How long is each lesson?",
    "Lesson duration and scheduling should be confirmed with our team before booking. We will explain the available options when discussing your requirements.",
  ],
  [
    "How often should a student have lessons?",
    "The ideal frequency depends on the student’s goals, workload and availability. Our team can discuss a suitable schedule with you; progress and needs can be reviewed over time.",
  ],
  [
    "What does a student need for an online lesson?",
    "A reliable internet connection, a suitable device with audio, and a quiet place to learn are recommended. Any additional materials or platform instructions will be shared before the lesson.",
  ],
  [
    "Do you offer a free trial lesson?",
    "Please contact us to confirm current trial availability, eligibility, duration and booking conditions. If a trial is available, our team will explain how to arrange it.",
  ],
  [
    "How much do tutoring lessons cost?",
    "Fees may depend on the subject, level, lesson format and schedule. Contact us for current pricing and any applicable payment details.",
  ],
  [
    "How can I book a lesson?",
    "Send an enquiry through our Contact Us page or use the booking option provided on the website. Share the student’s subject, grade or year, goals and preferred times so our team can guide you.",
  ],
  [
    "Can I change or cancel a lesson?",
    "Please contact the team as early as possible if you need to change or cancel a session. The applicable notice period, rescheduling options and any fees are governed by the current booking and cancellation policy.",
  ],
  [
    "What is your refund policy?",
    "Refund eligibility and processing depend on the agency’s published Refund Policy and the circumstances of the booking. Please review that policy or contact us before making a payment if you have questions.",
  ],
  [
    "Can parents discuss a child’s learning needs with the tutor?",
    "Parents or guardians can share relevant learning goals and concerns with the team. Any arrangements for ongoing updates or direct communication should be agreed at the start of tutoring.",
  ],
  [
    "How will I know if my child is making progress?",
    "Progress can be discussed through feedback on topics covered, areas of improvement and next learning goals. The format and frequency of updates should be confirmed with the tutor or team.",
  ],
  [
    "What if my child does not understand a topic?",
    "Students are encouraged to ask questions. Tutors can revisit concepts, explain them in a different way and provide further guided practice based on the student’s needs.",
  ],
  [
    "What if we have a technical problem during a lesson?",
    "If a connection or platform issue occurs, try reconnecting and contact the team if the problem continues. Any rescheduling arrangements will follow the agency’s current lesson policy.",
  ],
  [
    "How can I contact customer support?",
    "Use the Contact Us page to send your enquiry. Include enough information for the team to understand your question, but avoid sending sensitive personal information unless it is necessary and requested through an appropriate channel.",
  ]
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
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function FaqPageSection() {
  return (
    <section className="relative overflow-hidden bg-[#F8FBFD] px-4 py-14 sm:py-10 lg:py-12">
      {/* Decorative background shapes matching brand */}
      <div className="pointer-events-none absolute -left-32 -top-40 h-[420px] w-[420px] rounded-full bg-[var(--clr-theme-secondary,#07B79A)]/[0.06]" />
      <div className="pointer-events-none absolute -left-24 top-24 h-[200px] w-[200px] rounded-full border border-[var(--clr-theme-secondary,#07B79A)]/15" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-[340px] w-[340px] rounded-full bg-[var(--clr-theme-secondary,#07B79A)]/[0.07]" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#10386D]/[0.03] blur-[120px]" />

      <div className="container relative z-10 mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">




        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="lg:col-span-10 justify-center! items-center!"
        >
          <Accordion
            type="single"
            collapsible
            defaultValue="faq-1"
            className="flex w-full flex-col gap-4 mx-auto!"
          >
            {faqs.map(([question, answer], index) => {
              const colorStyle =
                faqNumberColors[index % faqNumberColors.length] ??
                faqNumberColors[0]!;
              const numberFormatted = String(index + 1).padStart(2, "0");

              return (
                <motion.div key={question} variants={itemVariants}>
                  <AccordionItem
                    value={`faq-${index + 1}`}
                    className="overflow-hidden rounded-2xl border border-slate-100! border-b! bg-white px-4 shadow-[0_4px_20px_rgb(15,27,61,0.05)] transition-all duration-300 hover:shadow-[0_8px_30px_rgb(15,27,61,0.09)] data-[state=open]:shadow-[0_10px_36px_rgb(15,27,61,0.09)] sm:px-4"
                  >
                    <AccordionTrigger
                      className="
                                          group min-h-[84px] w-full items-center justify-between
                                          px-2 py-0!
                                          text-left text-[17px] font-bold text-[#0B1B3F]
                                          hover:no-underline
                                          sm:text-[18px]
                                          [&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-[#0B1B3F]/70
                                          [&[data-state=open]>svg]:text-[#0B1B3F]
                                        "
                    >
                      <div className="flex flex-1 items-center gap-3.5 sm:gap-4 pr-3 text-left">
                        <span
                          className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl text-[14px] sm:text-[15px] font-extrabold border shadow-xs transition-transform duration-300 group-hover:scale-105 ${colorStyle.bg} ${colorStyle.text} ${colorStyle.border}`}
                        >
                          {numberFormatted}
                        </span>
                        <h3 className="m-0 flex-1 text-[17px]! font-bold! leading-snug text-[#0B1B3F] sm:text-[18px]!">
                          {question}
                        </h3>
                      </div>
                    </AccordionTrigger>

                    <AccordionContent className="px-0 pb-3! pt-0">
                      <div className="rounded-xl bg-[#F1F8F8] px-5! py-5! text-[16px] font-medium leading-relaxed text-slate-600">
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
    </section>
  );
}
