import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Privacy Statement | 1to1 Tutor Online",
  description:
    "Review 1to1 Tutor Online's Privacy Statement explaining how we collect, use, protect, and handle personal data and individual privacy rights.",
};

export default function PrivacyStatementPage() {
  return (
    <MainLayout>
      <section className="bg-[#f7f9fb] py-10 lg:py-16! relative overflow-hidden">
        {/* Subtle background texture */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#07B79A_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />

        <div className="container mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Main Document Container */}
          <div className="bg-white rounded-3xl p-6 sm:p-12 lg:p-16 shadow-sm border border-gray-100">

            {/* Header Area */}
            <div className="border-b border-gray-100 pb-8 mb-10 text-center sm:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#108E85]/10 px-4 py-2 mb-4">
                <span className="h-2 w-2 rounded-full bg-[var(--clr-theme-secondary,#07B79A)]" />
                <span className="text-sm! font-bold uppercase tracking-wider text-[var(--clr-theme-secondary,#07B79A)]">
                  Privacy Statement
                </span>
              </div>

              <h1 className="ff-heading text-[34px]! sm:text-[44px]! lg:text-[48px]! font-extrabold text-[#10386D] leading-[1.2] mb-3">
                Privacy <span className="text-[#07B79A] font-[DM Sans]!">Statement</span>
              </h1>

              <p className="text-gray-500 text-sm m-0">
                1to1 Tutor Online &bull; Effective and current version
              </p>
            </div>

            {/* Policy Sections */}
            <div className="space-y-10 text-gray-700 mt-6">

              {/* 1. Introduction */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    1
                  </span>
                  Introduction
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    1to1 Tutor Online (&ldquo;the Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) respects the privacy of students, parents and guardians, tutors, prospective customers, website visitors and other individuals who interact with our services.
                  </p>
                  <p className="m-0">
                    This Privacy Statement explains what personal information we may collect, why we use it, how we protect it, when we share it, and the choices and rights available to individuals. It applies to our website, enquiries, trial lessons, tutoring services, communications and related business operations.
                  </p>
                </div>
              </section>

              {/* 2. Who We Are and How to Contact Us */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    2
                  </span>
                  Who We Are and How to Contact Us
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The organisation responsible for deciding how personal information is used is: <span className="text-gray-800 font-medium">[Insert full legal entity name and registration details, if applicable]</span>.
                  </p>
                  <p className="m-0">
                    Privacy contact: <span className="text-gray-800 font-medium">info@1to1tutoronline.com</span>.
                  </p>
                  <p className="m-0">
                    If a Data Protection Officer or other privacy lead is appointed, their contact details should be inserted here: <span className="text-gray-800 font-medium">[Insert details]</span>.
                  </p>
                </div>
              </section>

              {/* 3. Personal Information We May Collect */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    3
                  </span>
                  Personal Information We May Collect
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The information collected depends on how a person interacts with us. We aim to collect only information that is relevant and necessary for the stated purpose.
                  </p>
                  <div className="space-y-3 pt-1">
                    <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100 space-y-2">
                      <p className="m-0">
                        <strong>Identity and contact details:</strong> name, email address, telephone number, country or time zone, and parent/guardian contact details.
                      </p>
                      <p className="m-0">
                        <strong>Student and learning information:</strong> age or year/grade, subjects, learning goals, academic progress, lesson notes, preferences, and information voluntarily shared to help tutors support the student.
                      </p>
                      <p className="m-0">
                        <strong>Account and service information:</strong> bookings, attendance, lesson history, package or subscription details, invoices, payment status and customer-support correspondence.
                      </p>
                      <p className="m-0">
                        <strong>Tutor information:</strong> application and professional profile details, qualifications, experience, references, availability, contractual information and payment details necessary for engagement.
                      </p>
                      <p className="m-0">
                        <strong>Technical information:</strong> IP address, device and browser details, log data, cookie identifiers and website usage information, subject to applicable consent requirements.
                      </p>
                      <p className="m-0">
                        <strong>Communications and media:</strong> messages, feedback, and any lesson recordings, screenshots or other media only where the Company has a valid purpose and has provided appropriate notice and obtained consent or another lawful basis where required.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 4. How We Collect Information */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    4
                  </span>
                  How We Collect Information
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    We may receive information directly from individuals through website forms, email, telephone, messaging, account registration, booking and payment processes, lesson participation, surveys or customer support.
                  </p>
                  <p className="m-0">
                    For a child or student who is not legally able to provide consent independently, we may collect relevant information from a parent or legal guardian. We may also receive limited information from tutors, service providers or other authorised representatives where appropriate.
                  </p>
                </div>
              </section>

              {/* 5. Why We Use Information */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    5
                  </span>
                  Why We Use Information
                </h2>
                <div className="space-y-2.5 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0 mb-2">
                    We use personal information for clear, legitimate and proportionate purposes, including:
                  </p>
                  {[
                    "Responding to enquiries and arranging consultations or trial lessons.",
                    "Matching students with suitable tutors and delivering, administering and improving tutoring services.",
                    "Managing accounts, bookings, attendance, payments, refunds and customer support.",
                    "Communicating service updates, lesson reminders, policy changes and important notices.",
                    "Recruiting, onboarding, supporting and paying tutors, and managing contractual relationships.",
                    "Maintaining service quality, preventing fraud or misuse, protecting users and safeguarding children.",
                    "Operating, securing, troubleshooting and improving our website, systems and services.",
                    "Meeting legal, regulatory, accounting and record-keeping obligations, and establishing or defending legal claims.",
                    "Sending promotional communications where permitted by law and, where required, with the individual’s consent.",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <FiCheckCircle className="text-[#07B79A] shrink-0 mt-1.5 text-base" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. Lawful Bases for Processing */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    6
                  </span>
                  Lawful Bases for Processing
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Where data protection laws require a lawful basis, we will identify and rely on an appropriate basis for each processing activity. Depending on the circumstances and jurisdiction, this may include performance of a contract, steps requested before entering a contract, compliance with a legal obligation, legitimate interests balanced against individual rights, consent, or another basis permitted by law.
                  </p>
                  <p className="m-0">
                    Where we rely on consent, individuals may withdraw it at any time. Withdrawal does not affect the lawfulness of processing carried out before withdrawal. We will explain when information is required to provide a service and the consequences, if any, of not providing it.
                  </p>
                </div>
              </section>

              {/* 7. Children’s Information and Parental Involvement */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    7
                  </span>
                  Children’s Information and Parental Involvement
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Our services may be used by children and young people. We seek to handle their information with particular care and in an age-appropriate manner.
                  </p>
                  <p className="m-0">
                    Where required by law or appropriate to the service, we will obtain permission or consent from a parent or legal guardian before collecting or using a child’s information. We encourage parents or guardians to participate in account setup, service decisions and communications concerning younger students.
                  </p>
                  <p className="m-0">
                    We do not knowingly ask children to provide more personal information than is reasonably necessary for educational services. Parents or guardians may contact us to review, correct or request deletion of a child’s information, subject to legal and contractual requirements.
                  </p>
                </div>
              </section>

              {/* 8. Sharing Information */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    8
                  </span>
                  Sharing Information
                </h2>
                <div className="space-y-2.5 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0 mb-2">
                    We do not sell personal information. We may disclose information only where necessary and subject to appropriate safeguards, including to:
                  </p>
                  {[
                    "Tutors assigned to a student, to the extent needed to prepare for and deliver lessons.",
                    "Technology, hosting, video-conferencing, scheduling, customer-support, analytics and payment providers acting on our instructions.",
                    "Professional advisers, auditors, insurers and financial or legal service providers where reasonably necessary.",
                    "Regulators, law-enforcement bodies, courts or other parties where disclosure is required by law or necessary to protect rights, safety or security.",
                    "A successor organisation in connection with a merger, restructuring, acquisition or transfer of business, subject to appropriate confidentiality and legal protections.",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <FiCheckCircle className="text-[#07B79A] shrink-0 mt-1.5 text-base" />
                      <span>{item}</span>
                    </div>
                  ))}
                  <p className="m-0 pt-2 text-xs sm:text-sm text-gray-500">
                    We require service providers to protect information, use it only for authorised purposes and apply suitable security and confidentiality measures. Where applicable, we put data-processing agreements or equivalent contractual safeguards in place.
                  </p>
                </div>
              </section>

              {/* 9. International Transfers */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    9
                  </span>
                  International Transfers
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Because our tutoring services may operate across countries, personal information may be accessed or processed in a country other than the country where it was collected. Where applicable law requires safeguards for international transfers, we will use an appropriate transfer mechanism, such as an adequacy decision, approved contractual clauses or another legally recognised safeguard.
                  </p>
                  <p className="m-0">
                    Individuals may contact us for further information about relevant transfer safeguards, subject to lawful limitations.
                  </p>
                </div>
              </section>

              {/* 10. Data Retention */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    10
                  </span>
                  Data Retention
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    We keep personal information only for as long as reasonably necessary for the purposes described in this Statement, including service delivery, contractual administration, safeguarding, dispute resolution and legal or accounting obligations.
                  </p>
                  <p className="m-0">
                    Retention periods may vary by data type and jurisdiction. The Company should maintain an internal retention schedule specifying periods for student records, tutor records, financial records, support communications, marketing preferences, technical logs and any recordings. When information is no longer required, we will securely delete, anonymise or otherwise dispose of it, unless retention is legally required.
                  </p>
                </div>
              </section>

              {/* 11. Security */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    11
                  </span>
                  Security
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    We use reasonable technical, organisational and administrative measures designed to protect personal information against accidental loss, unauthorised access, alteration, disclosure or destruction. Measures may include access controls, staff confidentiality obligations, secure systems, encryption where appropriate, backups and vendor due diligence.
                  </p>
                  <p className="m-0">
                    No method of transmission or storage is completely secure. Individuals should use strong passwords, protect their devices and notify us promptly if they suspect an account or communication has been compromised.
                  </p>
                </div>
              </section>

              {/* 12. Cookies and Similar Technologies */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    12
                  </span>
                  Cookies and Similar Technologies
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Our website may use cookies and similar technologies for essential operation, preferences, analytics, performance and marketing. Non-essential cookies or tracking technologies will be used only in accordance with applicable consent requirements.
                  </p>
                  <p className="m-0">
                    Where a cookie banner or preference centre is required, it should allow visitors to accept, reject or manage non-essential cookies and change their choices later. Browser settings may also allow cookie controls, although disabling certain cookies can affect website functionality.
                  </p>
                  <p className="m-0 text-xs sm:text-sm text-gray-500 italic">
                    Before publication, the Company should list the actual cookies and third-party tracking tools in use, their purposes, providers and retention periods.
                  </p>
                </div>
              </section>

              {/* 13. Marketing Communications */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    13
                  </span>
                  Marketing Communications
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    We may send service-related communications needed to administer tutoring. Promotional messages will be sent only where permitted by applicable law and with consent where required.
                  </p>
                  <p className="m-0">
                    Recipients may opt out of marketing at any time by using the unsubscribe link, replying as instructed or contacting us. We may retain a minimal suppression record to ensure that opt-out preferences are respected.
                  </p>
                </div>
              </section>

              {/* 14. Individual Rights */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    14
                  </span>
                  Individual Rights
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Depending on the applicable law and circumstances, individuals may have the right to request access to their personal information, correction of inaccurate information, deletion, restriction of processing, objection to certain processing, data portability, or withdrawal of consent. Individuals may also have the right to complain to a relevant data protection authority.
                  </p>
                  <p className="m-0">
                    To exercise a right, contact <span className="text-gray-800 font-medium">info@1to1tutoronline.com</span>. We may need to verify identity or authority, particularly when a request concerns a child. We will respond within the time required by applicable law and explain if a request cannot be fulfilled or is subject to an exception.
                  </p>
                </div>
              </section>

              {/* 15. Automated Decisions and Profiling */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    15
                  </span>
                  Automated Decisions and Profiling
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    We do not intend to make decisions producing legal or similarly significant effects solely through automated processing without appropriate safeguards. If the Company introduces automated profiling, student assessment or decision-making tools, this Statement and the underlying processes must be reviewed and updated before implementation.
                  </p>
                </div>
              </section>

              {/* 16. Third-Party Websites and Platforms */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    16
                  </span>
                  Third-Party Websites and Platforms
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Our website or communications may contain links to third-party websites or platforms, including video-conferencing and payment services. Those providers may have their own privacy notices and terms. We encourage users to review them. We are not responsible for privacy practices of independent third parties except to the extent required by law.
                  </p>
                </div>
              </section>

              {/* 17. Data Breaches */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    17
                  </span>
                  Data Breaches
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    We maintain an internal process for identifying, assessing, documenting and responding to suspected personal-data breaches. Where required by law, we will notify affected individuals and/or relevant authorities within applicable time limits and provide information about the incident and recommended protective steps.
                  </p>
                </div>
              </section>

              {/* 18. Complaints */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    18
                  </span>
                  Complaints
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    If you have a concern about how we handle personal information, please contact <span className="text-gray-800 font-medium">[Insert privacy email]</span> and describe your concern. We will review and respond as promptly as reasonably possible.
                  </p>
                  <p className="m-0">
                    You may also have the right to complain to the data protection or privacy regulator in your country or region. The relevant regulator will depend on where you live and which entity provides the service.
                  </p>
                </div>
              </section>

              {/* 19. Changes to This Statement */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    19
                  </span>
                  Changes to This Statement
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    We may update this Statement to reflect changes in our services, data practices or legal requirements. We will publish the current version on our website and, where appropriate, notify users of material changes. The &ldquo;Last updated&rdquo; date will indicate when the Statement was most recently revised.
                  </p>
                </div>
              </section>

              {/* 20. Contact Us */}
              <section className="space-y-3 pt-4 border-t border-gray-100">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    20
                  </span>
                  Contact Us
                </h2>
                <div className="text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10 space-y-4">
                  <p className="m-0">
                    For privacy questions, requests or complaints, contact:
                  </p>

                  <div className="bg-gray-50/80 rounded-2xl p-6 border border-gray-100 space-y-2 text-gray-800">
                    <p className="font-bold text-[#10386D] text-[17px] m-0 ff-heading">
                      1to1 Tutor Online — Privacy Team
                    </p>
                    <p className="m-0 text-sm">
                      <strong>Email:</strong>{" "}
                      <span className="text-gray-600">[Insert privacy email]</span>
                    </p>
                    <p className="m-0 text-sm">
                      <strong>Address:</strong>{" "}
                      <span className="text-gray-600">[Insert business address]</span>
                    </p>
                    <p className="m-0 text-sm">
                      <strong>Website:</strong>{" "}
                      <Link
                        href="/"
                        className="text-[#07B79A] hover:underline font-medium"
                      >
                        https://www.1to1tutoronline.com/
                      </Link>
                    </p>
                  </div>
                </div>
              </section>

            </div>

          </div>
        </div>
      </section>
    </MainLayout>
  );
}
