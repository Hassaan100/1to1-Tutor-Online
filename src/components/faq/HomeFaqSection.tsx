import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
const faqs = [
  [
    "What is 1-to-1 online tutoring?",
    "Our one-to-one online tutoring provides live, personalised lessons with expert tutors. Every session is tailored to the student's learning goals and academic level.",
  ],
  [
    "Which subjects do you offer?",
    "We offer Maths, English, Science, Computing, Social Studies, Economics, Finance, Business Studies, and more for different age groups.",
  ],
  [
    "Who can join your online tutoring classes?",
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
  [
    "Can I choose my own tutor?",
    "Yes. We match students with suitable tutors, and you can request a different tutor if your learning needs change.",
  ],
  [
    "Do you provide progress reports?",
    "Yes. Parents receive regular progress updates and feedback to monitor academic improvement and learning milestones.",
  ],
  [
    "Which countries do you support?",
    "We provide online tutoring for students across the UK, USA, Canada, Australia, and many other countries with flexible scheduling.",
  ],
  [
    "How do I get started?",
    "Simply book your free assessment, choose your preferred subject and schedule, then begin learning with an experienced online tutor.",
  ],
];
export default function HomeFaqSection() {
  return (
    <section className="home-faq-area pb-115">
      <div className="container">
        <div className="home-faq-heading">
          <h2>
            Frequently Asked Questions <span>(FAQs)</span>
          </h2>
          <p>
            Find answers to common questions about our personalised online
            tutoring services and how we help students succeed.
          </p>
        </div>
        <div className="home-faq-grid">
          <Accordion defaultValue="faq-1">
            {faqs.map(([question, answer], index) => (
              <AccordionItem value={`faq-${index + 1}`} key={question}>
                <AccordionTrigger value={`faq-${index + 1}`}>
                  {index + 1}. {question}
                </AccordionTrigger>
                <AccordionContent value={`faq-${index + 1}`}>
                  <p>{answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
