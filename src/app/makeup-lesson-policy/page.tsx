import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Makeup Lesson Policy | 1to1 Tutor Online",
  description:
    "Review 1to1 Tutor Online's Makeup Lesson Policy covering cancellations, rescheduling procedures, notice windows, deadlines, and technical difficulties.",
};

export default function MakeupLessonPolicyPage() {
  return (
    <MainLayout>
      <section className="bg-[#f7f9fb] py-10 lg:py-16! relative overflow-hidden!">
        {/* Subtle background texture */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#07B79A_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />

        <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! max-w-[1000px] sm:px-6 lg:px-8 relative z-10">

          {/* Main Document Container */}
          <div className="bg-white! rounded-3xl p-6 sm:p-12 lg:p-16 [box-shadow:0_.125rem_.25rem_rgba(0,0,0,.075)]! [border:1px_solid_#dee2e6]! border-gray-100">

            {/* Header Area */}
            <div className="border-b border-gray-100 pb-8 mb-[10px]! text-center! sm:text-left">
              <div className="inline-flex items-center gap-2! rounded-full bg-[#108E85]/10 px-6! py-2! mb-6!">
                <span className="h-2 w-2 rounded-full bg-[var(--clr-theme-secondary,#07B79A)]" />
                <span className="text-sm! font-bold uppercase! tracking-wider text-[var(--clr-theme-secondary,#07B79A)]">
                  Official Policy
                </span>
              </div>

              <h1 className="ff-heading text-[34px]! sm:text-[44px]! lg:text-[48px]! font-extrabold text-[#10386D] leading-[1.2] mb-4!">
                Makeup Lesson <span className="text-[#07B79A] font-[DM Sans]!">Policy</span>
              </h1>

              <p className="text-gray-500 text-sm m-0!">
                1to1 Tutor Online &bull; Effective and current version
              </p>
            </div>

            {/* Policy Sections */}
            <div className="space-y-10 text-gray-700 mt-6">

              {/* 1. Purpose and Scope */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-4!">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    1
                  </span>
                  Purpose and Scope
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0!">
                    This policy explains how 1to1 Tutor Online handles requests to reschedule or replace a scheduled lesson that a student or tutor cannot attend. It applies to individual lessons, recurring bookings, and lesson packages arranged through the Company, subject to the terms confirmed at booking and mandatory legal rights.
                  </p>
                  <p className="m-0!">
                    Read this policy alongside the Refund Policy, Lesson Policy, Trial Lesson Policy, and applicable Client Service Agreement.
                  </p>
                </div>
              </section>

              {/* 2. Definitions */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-4!">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    2
                  </span>
                  Definitions
                </h2>
                <div className="space-y-2.5 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <div className="p-6! rounded-2xl bg-gray-50/80 [border:1px_solid_#dee2e6]! border-gray-100 space-y-2">
                    <p className="m-0!">
                      <strong>&ldquo;Makeup lesson&rdquo;</strong> means a replacement session arranged for a lesson that could not take place as scheduled.
                    </p>
                    <p className="m-0!">
                      <strong>&ldquo;Late cancellation&rdquo;</strong> means cancellation received after the notice deadline specified by the Company.
                    </p>
                    <p className="m-0!">
                      <strong>&ldquo;No-show&rdquo;</strong> means a participant does not attend the scheduled lesson and has not provided timely notice.
                    </p>
                    <p className="m-0!">
                      <strong>&ldquo;Client&rdquo;</strong> means the person arranging or paying for tutoring, including a parent or guardian.
                    </p>
                  </div>
                </div>
              </section>

              {/* 3. Core Principles */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-4!">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    3
                  </span>
                  Core Principles
                </h2>
                <div className="space-y-2.5 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  {[
                    "Makeup lessons are intended to replace eligible missed sessions; they are not additional free lessons unless the Company expressly confirms otherwise.",
                    "All rescheduling is subject to tutor availability, reasonable notice, and the student’s learning needs.",
                    "A new session is not confirmed until the Company communicates the agreed date and time in writing.",
                    "The Company will apply this policy consistently and will not limit any non-waivable legal rights.",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4!">
                      <FiCheckCircle className="text-[#07B79A] shrink-0 mt-1.5 text-base" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. Student or Client Cancellations */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-4!">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    4
                  </span>
                  Student or Client Cancellations
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0!">
                    Clients should notify the Company as soon as they know a student cannot attend, using the official support channel or agreed booking system.
                  </p>
                  <p className="m-0!">
                    To qualify for a makeup lesson, notice must be received at least <strong>24 hours</strong> before the scheduled start time. This time is measured in business hours.
                  </p>
                  <p className="m-0!">
                    Where timely notice is received, the Company will make reasonable efforts to arrange a replacement session at a mutually suitable time, subject to tutor availability.
                  </p>
                  <p className="m-0!">
                    Where notice is late or the student does not attend, the lesson may be counted as used and a makeup may not be offered, provided this consequence was disclosed before purchase and is lawful.
                  </p>
                  <p className="m-0!">
                    Exceptions may be considered for emergencies or other circumstances beyond the client’s reasonable control.
                  </p>
                </div>
              </section>

              {/* 5. Tutor or Company Cancellations */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-4!">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    5
                  </span>
                  Tutor or Company Cancellations
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0!">
                    If a tutor or the Company cancels, the affected lesson will not be treated as delivered.
                  </p>
                  <p className="m-0!">
                    The client will be offered a makeup session at a mutually suitable time. If rescheduling is not suitable, the client may request an account credit or refund for the undelivered lesson, subject to applicable law and the Refund Policy.
                  </p>
                  <p className="m-0!">
                    The Company will notify the client as soon as reasonably practicable and make reasonable efforts to minimise disruption.
                  </p>
                </div>
              </section>

              {/* 6. Late Arrival and Session Duration */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-4!">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    6
                  </span>
                  Late Arrival and Session Duration
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0!">
                    Students and tutors should join promptly using the agreed meeting link or learning platform.
                  </p>
                  <p className="m-0!">
                    If a student arrives late, the tutor may teach for the remaining scheduled time. The session will not automatically be extended, unless the tutor is available and agrees.
                  </p>
                  <p className="m-0!">
                    If the tutor is late, the tutor should, where reasonably possible, make up the lost teaching time during the same session or arrange an appropriate replacement.
                  </p>
                  <p className="m-0!">
                    If the tutor does not join, the client should contact the Company promptly. The Company will investigate and arrange a makeup or other remedy if the lesson was not delivered.
                  </p>
                </div>
              </section>

              {/* 7. Technical Difficulties */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-4!">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    7
                  </span>
                  Technical Difficulties
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0!">
                    If a technical issue prevents or materially disrupts a lesson, the tutor and student should first make reasonable efforts to reconnect or use an agreed alternative platform.
                  </p>
                  <p className="m-0!">
                    If the issue cannot be resolved and a meaningful lesson cannot be delivered, the Company will arrange a makeup session or other appropriate remedy for the undelivered portion.
                  </p>
                  <p className="m-0!">
                    Clients and tutors should report recurring connectivity or platform problems so that reasonable adjustments can be considered.
                  </p>
                </div>
              </section>

              {/* 8. Request and Confirmation Procedure */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-4!">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    8
                  </span>
                  Request and Confirmation Procedure
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0!">
                    To request a makeup lesson, the client should provide:
                  </p>
                  <div className="space-y-2.5">
                    {[
                      "Student’s name and registered contact details.",
                      "Original lesson date, time, and subject.",
                      "Tutor’s name, if known.",
                      "Reason for the request, where relevant.",
                      "Two or more preferred alternative time slots, if possible.",
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-4!">
                        <FiCheckCircle className="text-[#07B79A] shrink-0 mt-1.5 text-base" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <p className="m-0! pt-2!">
                    The Company will coordinate with the tutor and client. The replacement session is confirmed only after the date, time, duration, and meeting arrangements have been communicated in writing.
                  </p>
                </div>
              </section>

              {/* 9. Deadline for Using Makeup Lessons */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-4!">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    9
                  </span>
                  Deadline for Using Makeup Lessons
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0!">
                    An approved makeup lesson must be scheduled and completed within <strong>7 business days</strong> of the original session, unless the Company confirms an extension in writing.
                  </p>
                  <p className="m-0!">
                    If the client does not arrange or attend the makeup session within the approved period, the entitlement may expire where the rule was disclosed in advance and is lawful.
                  </p>
                  <p className="m-0! text-xs sm:text-sm text-gray-500 italic">
                    Management should decide whether unused makeup entitlements carry over when the Company is responsible for the original cancellation.
                  </p>
                </div>
              </section>

              {/* 10. Packages, Recurring Lessons, and Expiry */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-4!">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    10
                  </span>
                  Packages, Recurring Lessons, and Expiry
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0!">
                    Makeup arrangements for prepaid packages and recurring bookings are subject to the package terms and this policy.
                  </p>
                  <p className="m-0!">
                    A makeup lesson does not automatically extend a package’s expiry date unless the Company confirms an extension or applicable law requires it.
                  </p>
                  <p className="m-0!">
                    Any special conditions for discounted packages must be clearly stated before payment and must not conflict with mandatory rights.
                  </p>
                </div>
              </section>

              {/* 11. Emergencies and Exceptional Circumstances */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-4!">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    11
                  </span>
                  Emergencies and Exceptional Circumstances
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0!">
                    The Company may consider reasonable exceptions for illness, family emergencies, severe weather, power or internet outages, or other circumstances beyond a participant’s reasonable control.
                  </p>
                  <p className="m-0!">
                    Clients should provide notice as soon as practicable. The Company may request reasonable supporting information where appropriate, but should avoid requesting unnecessary sensitive details.
                  </p>
                  <p className="m-0!">
                    Exceptions will be considered individually and consistently. This discretion does not replace any legal entitlement.
                  </p>
                </div>
              </section>

              {/* 12. Repeated Cancellations or No-Shows */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-4!">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    12
                  </span>
                  Repeated Cancellations or No-Shows
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0!">
                    Where repeated late cancellations or no-shows occur, the Company may contact the client to review scheduling needs and agree a more suitable arrangement.
                  </p>
                  <p className="m-0!">
                    Any restriction, suspension, or change to a booking arrangement must follow the Client Service Agreement, be communicated clearly, and comply with applicable law.
                  </p>
                </div>
              </section>

              {/* 13. Communication and Records */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-4!">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    13
                  </span>
                  Communication and Records
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0!">
                    Clients, students, and tutors are expected to communicate respectfully and use the Company’s official channels for cancellation and rescheduling requests.
                  </p>
                  <p className="m-0!">
                    The Company may retain appropriate booking and communication records to manage lessons, resolve disputes, and meet legitimate business or legal obligations, in accordance with its Privacy Statement.
                  </p>
                </div>
              </section>

              {/* 14. Contact */}
              <section className="space-y-3 pt-6! border-t border-gray-100">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-4!">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    14
                  </span>
                  Contact
                </h2>
                <div className="text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10 space-y-4">
                  <div className="bg-gray-50/80 rounded-2xl p-6 [border:1px_solid_#dee2e6]! border-gray-100 space-y-2 text-gray-800">
                    <p className="font-bold text-[#10386D] text-[17px] m-0! ff-heading">
                      1to1 Tutor Online
                    </p>
                    <p className="m-0! text-sm">
                      <strong>Website:</strong>{" "}
                      <Link
                        href="/"
                        className="text-[#07B79A] hover:underline font-medium"
                      >
                        https://www.1to1tutoronline.com/
                      </Link>
                    </p>
                    <p className="m-0! text-sm">
                      <strong>Support email/contact:</strong>{" "}
                      <span className="text-gray-600">info@1to1tutoronline.com
                      </span>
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
