import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import { FiCheckCircle } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Service Agreement | 1to1 Tutor Online",
  description:
    "Service Agreement Between Tutor and Company governing assignments, lesson delivery, professional standards, safeguarding, fees, and privacy at 1to1 Tutor Online.",
};

export default function ServiceAgreementPage() {
  return (
    <MainLayout>
      <section className="bg-[#f7f9fb] py-10 lg:py-16! relative overflow-hidden">
        {/* Subtle background texture */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#07B79A_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />

        <div className="container mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Main Document Container */}
          <div className="bg-white rounded-3xl p-6 sm:p-12 lg:p-16 shadow-sm border border-gray-100">

            {/* Header Area */}
            <div className="border-b border-gray-100  text-center sm:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#108E85]/10 px-4 py-2 mb-4">
                <span className="h-2 w-2 rounded-full bg-[var(--clr-theme-secondary,#07B79A)]" />
                <span className="text-sm! font-bold uppercase tracking-wider text-[var(--clr-theme-secondary,#07B79A)]">
                  Service Agreement
                </span>
              </div>

              <h1 className="ff-heading text-[34px]! sm:text-[44px]! lg:text-[48px]! font-extrabold text-[#10386D] leading-[1.2] mb-3">
                Service Agreement Between <span className="text-[#07B79A] font-[DM Sans]!">Tutor and Company</span>
              </h1>


            </div>

            {/* Policy Sections */}
            <div className="space-y-10 text-gray-700 mt-3">

              {/* 1. Parties and Purpose */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    1
                  </span>
                  Parties and Purpose
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    This Service Agreement (&ldquo;Agreement&rdquo;) is entered into between [Insert full legal entity name], trading as 1to1 Tutor Online (&ldquo;Company&rdquo;), and [Insert Tutor full legal name] (&ldquo;Tutor&rdquo;).
                  </p>
                  <p className="m-0">
                    The Agreement sets out the terms on which the Tutor may provide educational tutoring services to students referred or assigned by the Company. It should be read with any written assignment, tutor handbook and policies supplied by the Company.
                  </p>
                  <p className="m-0">
                    Nothing in this Agreement is intended to misclassify the relationship. The parties’ actual working practices and the applicable law will determine whether the Tutor is an employee, worker, independent contractor or other category. The Company must select and adapt the appropriate legal form before signature.
                  </p>
                </div>
              </section>

              {/* 2. Appointment and Services */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    2
                  </span>
                  Appointment and Services
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Company may offer the Tutor assignments based on subject expertise, qualifications, experience, availability and student needs. The Tutor may accept or decline proposed assignments, subject to any separate employment or minimum-availability commitments agreed in writing.
                  </p>
                  <p className="m-0">
                    For accepted assignments, the Tutor will deliver lessons in the agreed subjects, levels, format, duration and schedule, and will provide reasonable preparation, progress feedback and related educational support.
                  </p>
                  <p className="m-0">
                    The Tutor must not represent that they can guarantee grades, examination results, admissions or other outcomes. Any learning goals should be realistic and communicated clearly to students and parents.
                  </p>
                </div>
              </section>

              {/* 3. Qualifications and Information */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    3
                  </span>
                  Qualifications and Information
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Before commencing work, the Tutor will provide accurate information about identity, contact details, qualifications, teaching experience, subject competence, availability and any other information reasonably required for safe and effective service delivery.
                  </p>
                  <p className="m-0">
                    The Tutor must promptly notify the Company of any material change, including a change in qualifications, professional status, right to work where relevant, contact information, availability or circumstances affecting suitability to tutor.
                  </p>
                  <p className="m-0">
                    The Company may verify credentials and references where lawful and appropriate. Any background or safeguarding checks will be conducted in accordance with the applicable law and the Company’s documented procedures.
                  </p>
                </div>
              </section>

              {/* 4. Assignments, Scheduling and Attendance */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    4
                  </span>
                  Assignments, Scheduling and Attendance
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Company will communicate proposed student assignments and relevant information needed for lesson delivery. The Tutor should confirm acceptance and availability through the agreed booking system or channel.
                  </p>
                  <p className="m-0">
                    The Tutor must attend accepted lessons punctually, be prepared, and notify the Company as soon as possible if illness, emergency or other circumstances prevent attendance.
                  </p>
                  <p className="m-0">
                    The Tutor must not independently change lesson times, duration, fees or service arrangements with a Client without the Company’s prior written approval.
                  </p>
                  <p className="m-0">
                    If a Tutor expects to be late or unable to attend, they must promptly inform the Company and follow the relevant cancellation and cover procedure.
                  </p>
                </div>
              </section>

              {/* 5. Lesson Delivery and Professional Standards */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    5
                  </span>
                  Lesson Delivery and Professional Standards
                </h2>
                <div className="space-y-2.5 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  {[
                    "Plan and deliver lessons appropriate to the Student’s age, level, curriculum and learning goals.",
                    "Use respectful, inclusive, age-appropriate language and maintain professional boundaries.",
                    "Encourage active learning, independent thinking and academic integrity; do not complete assessed work on a Student’s behalf.",
                    "Keep reasonable lesson notes and provide progress updates in the format and frequency requested by the Company.",
                    "Use only approved communication channels and platforms for student-related contact.",
                    "Follow the Company’s Lesson Policy, safeguarding guidance, privacy requirements and other applicable procedures.",
                    "Raise concerns about learning needs, conduct, safety or service quality promptly with the designated Company contact.",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <FiCheckCircle className="text-[#07B79A] shrink-0 mt-1.5 text-base" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. Safeguarding and Conduct */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    6
                  </span>
                  Safeguarding and Conduct
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Tutor acknowledges the heightened duty of care involved in working with children and vulnerable learners. The Tutor must follow all applicable safeguarding laws, reporting duties and Company procedures.
                  </p>
                  <p className="m-0">
                    The Tutor must not engage in harassment, discrimination, bullying, exploitation, grooming, inappropriate personal contact, or any conduct that places a Student at risk.
                  </p>
                  <p className="m-0">
                    Any safeguarding concern, disclosure, allegation, boundary issue or suspected abuse must be reported promptly through [Insert safeguarding contact and process]. The Tutor must not promise secrecy where a disclosure indicates risk of harm.
                  </p>
                  <p className="m-0">
                    The Company may take immediate protective measures, including pausing assignments or access to systems, while concerns are assessed. Reports will be handled sensitively and shared only with those who need to know, subject to legal duties.
                  </p>
                </div>
              </section>

              {/* 7. Privacy, Confidentiality and Data Security */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    7
                  </span>
                  Privacy, Confidentiality and Data Security
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Tutor may access personal information about Students, parents, Clients and Company operations only as necessary to perform accepted assignments and in accordance with the Company’s Privacy Statement and instructions.
                  </p>
                  <p className="m-0">
                    The Tutor must keep confidential all non-public information obtained through the engagement, including student records, contact details, learning needs, lesson notes, pricing, business processes and other Tutors’ information.
                  </p>
                  <p className="m-0">
                    The Tutor must use secure devices and accounts, protect passwords, avoid unauthorised downloads or disclosures, and promptly report suspected loss, unauthorised access or data breach to [Insert privacy/security contact].
                  </p>
                  <p className="m-0">
                    Student information must not be retained, copied, shared, used for personal purposes or transferred to another service after the assignment ends, except where the Company has authorised it or the law requires it.
                  </p>
                  <p className="m-0">
                    Confidentiality and data-protection obligations continue after termination of this Agreement.
                  </p>
                </div>
              </section>

              {/* 8. Communication and Client Relationships */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    8
                  </span>
                  Communication and Client Relationships
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Tutor will communicate with Students and parents courteously, promptly and through Company-approved channels. Messages should relate to lessons, learning progress, scheduling or other authorised service matters.
                  </p>
                  <p className="m-0">
                    The Tutor must not solicit or accept private tutoring arrangements from a Student introduced by the Company, or redirect a Client away from the Company, except with prior written permission or where prohibited by applicable law.
                  </p>
                  <p className="m-0">
                    The Tutor must promptly refer complaints, requests for refunds, fee discussions, safeguarding issues or changes to service terms to the Company rather than making commitments outside their authority.
                  </p>
                </div>
              </section>

              {/* 9. Fees, Invoicing and Payment */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    9
                  </span>
                  Fees, Invoicing and Payment
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Tutor’s rate, payment currency, payment basis (for example, per completed lesson or agreed service period), invoicing requirements and payment schedule will be set out in Schedule A or a written assignment confirmation.
                  </p>
                  <p className="m-0">
                    Unless otherwise agreed, the Tutor must submit accurate lesson records and invoices by [Insert deadline]. The Company will review and pay approved, undisputed amounts within [Insert payment period] by the agreed method.
                  </p>
                  <p className="m-0">
                    The Company may query inaccurate or incomplete records and will communicate the reason for any payment hold or adjustment. Any deductions, withholding, tax reporting or social contributions will be handled in accordance with the applicable law and the agreed legal status of the Tutor.
                  </p>
                  <p className="m-0">
                    The Tutor is responsible for their own taxes and statutory contributions only to the extent that applicable law places those responsibilities on the Tutor. The Company must not use this clause to avoid obligations it legally owes.
                  </p>
                </div>
              </section>

              {/* 10. Expenses and Equipment */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    10
                  </span>
                  Expenses and Equipment
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Unless agreed in writing, the Tutor is responsible for ordinary equipment and connectivity needed to deliver online lessons, including a suitable device, stable internet connection, webcam and microphone.
                  </p>
                  <p className="m-0">
                    Any reimbursable expenses must be approved in writing in advance and supported by reasonable documentation. The Company will not be responsible for unapproved expenses.
                  </p>
                </div>
              </section>

              {/* 11. Learning Materials and Intellectual Property */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    11
                  </span>
                  Learning Materials and Intellectual Property
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Tutor retains ownership of materials they created independently before the engagement, subject to any rights of third parties.
                  </p>
                  <p className="m-0">
                    Unless otherwise agreed in writing, materials specifically commissioned and paid for by the Company will be owned or licensed as specified in Schedule A, subject to applicable law. The Tutor grants the Company a non-exclusive licence to use lesson materials created for an assignment as reasonably necessary to provide, review and support the Services.
                  </p>
                  <p className="m-0">
                    The Tutor must not use third-party materials in a way that infringes copyright or other rights and must respect licences and attribution requirements.
                  </p>
                  <p className="m-0">
                    The Tutor may not publish student work, images, names, testimonials or lesson content without valid authorisation and any consent required by law.
                  </p>
                </div>
              </section>

              {/* 12. Lesson Recording */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    12
                  </span>
                  Lesson Recording
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Lessons must not be recorded, photographed, screen-captured or transcribed by the Tutor unless the Company has authorised the practice in advance and the necessary notice, consent, safeguarding and privacy safeguards are in place.
                  </p>
                  <p className="m-0">
                    Any authorised recording may be used only for the stated purpose and for the approved retention period. The Tutor must not make personal copies or distribute recordings.
                  </p>
                </div>
              </section>

              {/* 13. Conflicts of Interest and Company Property */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    13
                  </span>
                  Conflicts of Interest and Company Property
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Tutor must disclose any actual or potential conflict of interest that could affect impartiality, student welfare, confidentiality or the Company’s business interests.
                  </p>
                  <p className="m-0">
                    Company accounts, lesson links, documents, software access and other resources are provided only for authorised work. The Tutor must not share credentials or use Company resources for unlawful, misleading or unauthorised purposes.
                  </p>
                  <p className="m-0">
                    Upon request or termination, the Tutor must return or securely delete Company property and information, subject to any lawful retention requirement.
                  </p>
                </div>
              </section>

              {/* 14. Quality Assurance and Complaints */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    14
                  </span>
                  Quality Assurance and Complaints
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Company may review lesson feedback, attendance, records and service quality to maintain standards and respond to concerns. Any monitoring will be proportionate, transparent and conducted in accordance with applicable law and privacy requirements.
                  </p>
                  <p className="m-0">
                    The Tutor will cooperate reasonably with complaint reviews, quality checks and safeguarding investigations, while respecting confidentiality and procedural fairness.
                  </p>
                  <p className="m-0">
                    Where improvement is needed, the Company may provide guidance, request corrective action, offer training, reassign a Student or take other proportionate steps.
                  </p>
                </div>
              </section>

              {/* 15. Term and Termination */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    15
                  </span>
                  Term and Termination
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    This Agreement begins on [Insert start date] and continues until ended under this section or replaced by a new written agreement.
                  </p>
                  <p className="m-0">
                    Either party may terminate the Agreement by giving [Insert notice period] written notice, subject to applicable employment and contractor laws and any accepted assignment commitments.
                  </p>
                  <p className="m-0">
                    The Company may suspend or terminate the engagement immediately where reasonably necessary for serious misconduct, safeguarding concerns, fraud, material breach, serious confidentiality or data-security failure, loss of required qualifications, or other grounds permitted by law.
                  </p>
                  <p className="m-0">
                    On termination, the Tutor must complete or hand over any accepted work as reasonably agreed, submit final accurate records, return Company property, stop representing themselves as acting for the Company, and securely delete or return personal information as instructed.
                  </p>
                  <p className="m-0">
                    The Company will pay all amounts lawfully due for approved services delivered up to the termination date, subject to applicable law and any genuine, documented dispute.
                  </p>
                </div>
              </section>

              {/* 16. Independent Status and Legal Compliance */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    16
                  </span>
                  Independent Status and Legal Compliance
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The intended relationship is [Select and confirm: employee / worker / independent contractor / other]. This label does not override the legal test applied by the relevant jurisdiction.
                  </p>
                  <p className="m-0">
                    The parties will comply with applicable laws concerning employment status, minimum pay, working time, tax, social contributions, right to work, safeguarding, equality, data protection and consumer services, as relevant.
                  </p>
                  <p className="m-0">
                    If the Tutor is engaged as an independent contractor, they generally control the manner of delivering accepted lessons within agreed service and safeguarding standards, but the exact rights and obligations must be determined by the applicable law and actual working arrangement.
                  </p>
                </div>
              </section>

              {/* 17. Liability and Indemnity */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    17
                  </span>
                  Liability and Indemnity
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Each party is responsible for losses caused by its own breach, negligence, wilful misconduct or unlawful conduct, subject to applicable law.
                  </p>
                  <p className="m-0">
                    Any indemnity or limitation of liability must be proportionate, clearly drafted and reviewed for enforceability in the relevant jurisdiction. Nothing in this Agreement excludes liability that cannot lawfully be excluded or limits statutory rights.
                  </p>
                </div>
              </section>

              {/* 18. Dispute Resolution and Governing Law */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    18
                  </span>
                  Dispute Resolution and Governing Law
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The parties will first attempt to resolve disputes through good-faith discussion and the Company’s designated contact. This does not prevent either party from seeking advice, reporting a concern to a regulator or exercising a legal right.
                  </p>
                  <p className="m-0">
                    This Agreement is governed by the laws of [Insert governing law after legal review], and disputes will be handled by the courts or tribunal with jurisdiction under applicable law. This clause is subject to mandatory employment, worker, contractor and other protections.
                  </p>
                </div>
              </section>

              {/* 19. Changes and General Terms */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    19
                  </span>
                  Changes and General Terms
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Any material amendment must be recorded in writing and communicated to the Tutor. If a provision is unenforceable, the remaining provisions will continue to apply to the extent permitted by law.
                  </p>
                  <p className="m-0">
                    This Agreement, together with accepted assignment confirmations and applicable policies, represents the parties’ understanding concerning the engagement, replacing prior discussions on the same subject unless expressly preserved in writing.
                  </p>
                  <p className="m-0">
                    The Tutor may not transfer or subcontract an assignment without the Company’s prior written approval and any required safeguarding or legal checks.
                  </p>
                </div>
              </section>

              {/* 20. Policies and Procedures */}
              <section className="space-y-3 pt-4 border-t border-gray-100">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    20
                  </span>
                  Policies and Procedures
                </h2>
                <div className="text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10 space-y-3">
                  <p className="m-0">
                    The Tutor agrees to review and follow the current versions of relevant Company policies supplied to them, including:
                  </p>

                  <div className="space-y-2.5 pt-1">
                    {[
                      "Lesson Policy",
                      "Tutor Replacement Policy (as it relates to continuity and handovers)",
                      "Privacy Statement and data-handling instructions",
                      "Safeguarding and professional-conduct procedures",
                      "Attendance, cancellation and makeup lesson procedures",
                      "Remote Work Policy, where applicable",
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <FiCheckCircle className="text-[#07B79A] shrink-0 mt-1.5 text-base" />
                        <span>{item}</span>
                      </div>
                    ))}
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
