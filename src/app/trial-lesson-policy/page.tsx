import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Trial Lesson Policy | 1to1 Tutor Online",
  description:
    "Review 1to1 Tutor Online's official Trial Lesson Policy covering purpose, scope, eligibility, scheduling, attendance, responsibilities, and contact information.",
};

export default function TrialLessonPolicyPage() {
  return (
    <MainLayout>
      <section className="bg-[#f7f9fb] py-10 lg:py-16 relative overflow-hidden">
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
                  Official Policy
                </span>
              </div>

              <h1 className="ff-heading text-[34px]! sm:text-[44px]! lg:text-[48px]! font-extrabold text-[#10386D] leading-[1.2] mb-3">
                Trial Lesson <span className="text-[#07B79A] font-[DM Sans]!">Policy</span>
              </h1>

              <p className="text-gray-500 text-sm m-0">
                1to1 Tutor Online &bull; Effective and current version
              </p>
            </div>

            {/* Policy Sections */}
            <div className="space-y-10 text-gray-700">

              {/* 1. Purpose */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    1
                  </span>
                  Purpose
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Trial Lesson Policy explains how prospective clients can experience 1to1 Tutor Online’s tutoring services before deciding whether to purchase ongoing lessons or a package.
                  </p>
                  <p className="m-0">
                    The trial is intended to help the Student, parent or guardian and Tutor assess learning needs, teaching approach, communication and suitability. It is an introductory opportunity and does not guarantee a particular academic result or continued availability of a specific Tutor.
                  </p>
                </div>
              </section>

              {/* 2. Scope */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    2
                  </span>
                  Scope
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    This policy applies to trial lessons arranged by 1to1 Tutor Online through its website, staff, approved booking channels or other authorised representatives.
                  </p>
                  <p className="m-0">
                    It applies to prospective Students and their parents or guardians, as well as Tutors and staff involved in arranging or delivering a trial. Where a separate written offer sets different terms, that offer will apply to the extent it is lawful and clearly communicated before booking.
                  </p>
                </div>
              </section>

              {/* 3. Eligibility */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    3
                  </span>
                  Eligibility
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Trial lessons are available to prospective clients subject to tutor availability, service coverage, age-appropriate arrangements and any eligibility conditions stated in the relevant offer.
                  </p>
                  <p className="m-0">
                    Unless a promotion expressly states otherwise, a trial is intended for a new Student who has not previously used the same trial offer. The Company may reasonably limit repeat or duplicate bookings to prevent misuse, while considering individual circumstances fairly.
                  </p>
                  <p className="m-0">
                    For Students under the age of legal majority, a parent or legal guardian must arrange the trial and provide any consent required by law or Company procedure.
                  </p>
                </div>
              </section>

              {/* 4. Trial Format and Duration */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    4
                  </span>
                  Trial Format and Duration
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The trial will normally be delivered online using a platform confirmed by the Company. The exact duration, format and any preparation requirements will be disclosed during booking.
                  </p>
                  <p className="m-0">
                    The trial may include an introduction, discussion of the Student’s goals and current level, sample teaching activities, and an opportunity for the Student or parent to ask questions.
                  </p>
                  <p className="m-0">
                    The Tutor may recommend a learning plan or next steps after the session. Any recommendation is advisory and should be based on the information available during the trial.
                  </p>
                </div>
              </section>

              {/* 5. Fees and Promotional Offers */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    5
                  </span>
                  Fees and Promotional Offers
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The applicable trial price, currency, payment requirement and any promotional conditions will be shown clearly before the Client confirms the booking. A trial may be free or paid depending on the offer available at the time.
                  </p>
                  <p className="m-0">
                    If payment is required, the booking will be confirmed once payment is successfully received or another arrangement is expressly approved by the Company.
                  </p>
                  <p className="m-0">
                    Promotional offers cannot be combined unless the Company confirms otherwise in writing. The Company may change future offers, but changes will not retrospectively alter a trial already confirmed.
                  </p>
                </div>
              </section>

              {/* 6. Booking and Confirmation */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    6
                  </span>
                  Booking and Confirmation
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Clients should provide accurate contact details, Student age or grade, subject, learning objectives, preferred times and relevant information needed to arrange a suitable Tutor.
                  </p>
                  <p className="m-0">
                    The Company will confirm the date, time, time zone, lesson duration, joining instructions, Tutor details where available and any preparation needed. The Client is responsible for checking the confirmation and notifying the Company promptly of any error.
                  </p>
                  <p className="m-0">
                    A booking is not final until the Company has issued a confirmation or otherwise expressly accepted it.
                  </p>
                </div>
              </section>

              {/* 7. Rescheduling and Cancellation */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    7
                  </span>
                  Rescheduling and Cancellation
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Clients who need to change or cancel a trial should contact the Company as early as possible using [Insert booking/support contact]. Requests are subject to Tutor availability and any cancellation window disclosed at booking.
                  </p>
                  <p className="m-0">
                    Where the Client provides sufficient notice, the Company will make reasonable efforts to reschedule the trial without an additional charge, subject to the stated offer terms.
                  </p>
                  <p className="m-0">
                    Late cancellations or failure to attend may result in the trial being treated as used or the offer being forfeited, but only where that condition was clearly disclosed before booking and is permitted by applicable law.
                  </p>
                  <p className="m-0">
                    If the Company or Tutor must cancel, the Client will be offered a rescheduled trial or another appropriate remedy. If a paid trial cannot be rearranged, a refund will be provided in accordance with the Refund Policy and applicable law.
                  </p>
                </div>
              </section>

              {/* 8. Attendance and Punctuality */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    8
                  </span>
                  Attendance and Punctuality
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Student should join on time, with the required device, internet connection, materials and a suitable learning environment.
                  </p>
                  <p className="m-0">
                    If the Student is late, the Tutor may use the remaining scheduled time. The session may end at the originally scheduled finish time to respect subsequent bookings.
                  </p>
                  <p className="m-0">
                    If the Tutor is late, the Company will make reasonable efforts to provide the full trial duration or arrange a replacement session. If technical problems prevent a meaningful session, the Client should contact the Company promptly so that an appropriate solution can be considered.
                  </p>
                </div>
              </section>

              {/* 9. Student and Parent Responsibilities */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    9
                  </span>
                  Student and Parent Responsibilities
                </h2>
                <div className="space-y-2.5 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  {[
                    "Provide truthful information about the Student’s grade, subject knowledge, goals and learning needs.",
                    "Ensure the Student behaves respectfully and participates appropriately.",
                    "For younger Students, arrange suitable adult supervision in line with age, circumstances and applicable law.",
                    "Do not record, photograph, screenshot or distribute the trial without prior authorisation and any consent required by law.",
                    "Use the joining link only for the booked Student and do not share it with unauthorised people.",
                    "Raise concerns or accessibility needs with the Company as early as possible.",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <FiCheckCircle className="text-[#07B79A] shrink-0 mt-1.5 text-base" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 10. Tutor Responsibilities */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    10
                  </span>
                  Tutor Responsibilities
                </h2>
                <div className="space-y-2.5 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  {[
                    "Review the information supplied before the trial and prepare an age-appropriate introductory session.",
                    "Arrive punctually and communicate professionally and respectfully.",
                    "Assess the Student’s needs sensitively without making unsupported promises about results.",
                    "Explain the teaching approach and provide reasonable feedback or suggested next steps.",
                    "Protect Student information and follow safeguarding, privacy and professional-boundary requirements.",
                    "Report attendance issues, technical difficulties or safeguarding concerns through the Company’s approved process.",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <FiCheckCircle className="text-[#07B79A] shrink-0 mt-1.5 text-base" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 11. After the Trial */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    11
                  </span>
                  After the Trial
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Where appropriate, the Company or Tutor may provide a brief summary of the Student’s needs, suggested learning priorities and possible lesson arrangements.
                  </p>
                  <p className="m-0">
                    The Client may choose whether to continue. There is no obligation to purchase ongoing lessons unless the Client separately agrees to a package, subscription or other service.
                  </p>
                  <p className="m-0">
                    If the Client decides to proceed, ongoing fees, scheduling, cancellation rules and other terms will be confirmed before the next paid lesson or package begins.
                  </p>
                </div>
              </section>

              {/* 12. Tutor Continuity and Replacement */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    12
                  </span>
                  Tutor Continuity and Replacement
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Company will make reasonable efforts to maintain continuity with the Tutor who delivered the trial if the Client wishes to continue and the Tutor remains available and suitable.
                  </p>
                  <p className="m-0">
                    The Company cannot guarantee that the same Tutor will always be available. If a change is necessary, the Company will explain the reason where appropriate and offer a suitable alternative in accordance with the Tutor Replacement Policy.
                  </p>
                </div>
              </section>

              {/* 13. Privacy and Safeguarding */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    13
                  </span>
                  Privacy and Safeguarding
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Information collected during booking and the trial will be handled in accordance with the Company’s Privacy Statement and applicable data-protection law.
                  </p>
                  <p className="m-0">
                    Trial sessions must not be recorded unless the Company has authorised recording in advance and the required notice, consent and safeguards are in place.
                  </p>
                  <p className="m-0">
                    Any safeguarding concern or inappropriate conduct should be reported promptly to [Insert safeguarding contact]. The Company may take reasonable protective action and make disclosures where required or permitted by law.
                  </p>
                </div>
              </section>

              {/* 14. Complaints and Support */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    14
                  </span>
                  Complaints and Support
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    If the Client has concerns about the trial, they should contact [Insert support email/contact], ideally providing the Student’s name, trial date and a description of the issue.
                  </p>
                  <p className="m-0">
                    The Company will review concerns fairly and seek an appropriate resolution. A Client’s decision not to continue after a trial will not, by itself, be treated as a complaint.
                  </p>
                </div>
              </section>

              {/* 15. Changes to This Policy */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    15
                  </span>
                  Changes to This Policy
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Company may update this policy to reflect operational or legal changes. The current version will be made available through the Company’s website or booking channels. Material changes will be communicated where appropriate.
                  </p>
                  <p className="m-0">
                    The terms shown to a Client at the time of a confirmed booking will apply to that booking, subject to mandatory legal rights.
                  </p>
                </div>
              </section>

              {/* 16. Contact Information */}
              <section className="space-y-3 pt-4 border-t border-gray-100">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    16
                  </span>
                  Contact Information
                </h2>
                <div className="text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10 space-y-4">
                  <p className="m-0">
                    For trial bookings, rescheduling, questions or complaints, contact:
                  </p>

                  <div className="bg-gray-50/80 rounded-2xl p-6 border border-gray-100 space-y-2 text-gray-800 mt-3">
                    <p className="font-bold text-[#10386D] text-[17px] m-0 ff-heading">
                      1to1 Tutor Online — Client Support
                    </p>
                    <p className="m-0 text-sm">
                      <strong>Email:</strong>{" "}
                      <span className="text-gray-600">info@1to1tutoronline.com</span>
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
                    {/* <p className="m-0 text-sm pt-2 border-t border-gray-200/60">
                      <strong>For safeguarding concerns:</strong>{" "}
                      <span className="text-gray-600">[Insert designated safeguarding contact and escalation route].</span>
                    </p> */}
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
