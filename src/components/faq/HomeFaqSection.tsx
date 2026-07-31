import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
const faqs = [
  [
    "What is online tutoring, and how does it work?",
    "Online tutoring provides live, one-on-one sessions through video calls and digital tools. Students learn from expert tutors remotely with lessons tailored to their goals.",
  ],
  [
    "Is online tutoring as effective as in-person tutoring?",
    "Yes. Personalised lessons, focused practice, and regular feedback make online tutoring highly effective while offering extra flexibility for families.",
  ],
  [
    "How much does online tutoring cost?",
    "The cost depends on the subject, level, and lesson plan. Contact our team for a personalised plan that fits your learning goals.",
  ],
  [
    "Which subjects can students learn?",
    "We support Mathematics, English, Science, and test preparation for a range of school levels and curricula.",
  ],
  [
    "How are tutors selected?",
    "Our tutors are selected for subject expertise, communication skills, and their ability to make lessons clear, engaging, and supportive.",
  ],
  [
    "Can online tutoring help with test preparation?",
    "Absolutely. Tutors can help with exam technique, timed practice, mock tests, and targeted revision for important assessments.",
  ],
  [
    "Is online education suitable for all ages?",
    "Yes. Lessons can be adapted for younger learners, secondary students, and adults according to their confidence and pace.",
  ],
  [
    "How do I choose the right online tutor?",
    "We match each student with a tutor based on their subject, level, learning style, and specific objectives.",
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
            tutoring and learning programmes.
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
