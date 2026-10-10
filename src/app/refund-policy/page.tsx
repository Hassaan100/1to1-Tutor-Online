import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Refund Policy | 1to1 Tutor Online",
  description:
    "Review 1to1 Tutor Online's Refund Policy covering eligibility, packages, cancellations, submission process, review timelines, and contact information.",
};

export default function RefundPolicyPage() {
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
                  Official Policy
                </span>
              </div>

              <h1 className="ff-heading text-[34px]! sm:text-[44px]! lg:text-[48px]! font-extrabold text-[#10386D] leading-[1.2] mb-3">
                Refund <span className="text-[#07B79A] font-[Oswald]!">Policy</span>
              </h1>
              
              <p className="text-gray-500 text-sm m-0">
                1to1 Tutor Online &bull; Effective and current version
              </p>
            </div>

            {/* Policy Sections */}
            <div className="space-y-10 text-gray-700 mt-6">
              
              {/* 1. Purpose and Scope */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    1
                  </span>
                  Purpose and Scope
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    This Refund Policy sets out how 1to1 Tutor Online (&ldquo;the Company&rdquo;) receives, assesses, and processes refund requests for tutoring services purchased directly from the Company. It applies to clients, parents, guardians, and students who pay for individual lessons, lesson packages, or other tutoring services.
                  </p>
                  <p className="m-0">
                    This policy should be read together with the Client Service Agreement, Lesson Policy, Makeup Lesson Policy, and Trial Lesson Policy. If a term conflicts with a mandatory legal right, the applicable law will prevail.
                  </p>
                  <p className="m-0">
                    This is a general policy for management review. Before publication, the Company should confirm the legal entity, markets covered, payment arrangements, and country-specific consumer requirements.
                  </p>
                </div>
              </section>

              {/* 2. Definitions */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    2
                  </span>
                  Definitions
                </h2>
                <div className="space-y-2.5 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100 space-y-2">
                    <p className="m-0">
                      <strong>&ldquo;Client&rdquo;</strong> means the person who books or pays for tutoring, including a parent or legal guardian.
                    </p>
                    <p className="m-0">
                      <strong>&ldquo;Student&rdquo;</strong> means the learner receiving tutoring.
                    </p>
                    <p className="m-0">
                      <strong>&ldquo;Lesson&rdquo;</strong> means a scheduled tutoring session delivered online or through another format expressly agreed by the Company.
                    </p>
                    <p className="m-0">
                      <strong>&ldquo;Package&rdquo;</strong> means a prepaid set of lessons or a block of tutoring hours.
                    </p>
                    <p className="m-0">
                      <strong>&ldquo;Refund&rdquo;</strong> means repayment of all or part of an amount paid by the client.
                    </p>
                    <p className="m-0">
                      <strong>&ldquo;Account credit&rdquo;</strong> means an amount recorded by the Company for use against future services; it is not a cash refund.
                    </p>
                  </div>
                </div>
              </section>

              {/* 3. General Principles */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    3
                  </span>
                  General Principles
                </h2>
                <div className="space-y-2.5 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  {[
                    "Refund requests will be assessed fairly, consistently, and on the facts of each case.",
                    "The Company will not exclude, restrict, or delay any consumer right or remedy that cannot lawfully be excluded.",
                    "Where approved, refunds will normally be returned to the original payment method where practicable. If that is not possible, the Company will agree a lawful alternative with the client.",
                    "The Company may request reasonable evidence to verify the transaction and understand the request.",
                    "A client should not be charged a penalty or administrative fee unless the fee was clearly disclosed, agreed where required, and is lawful.",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <FiCheckCircle className="text-[#07B79A] shrink-0 mt-1.5 text-base" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. Circumstances in Which a Refund May Be Available */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    4
                  </span>
                  Circumstances in Which a Refund May Be Available
                </h2>
                <div className="space-y-2.5 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  {[
                    "The Company is unable to provide a paid lesson or service and cannot agree a suitable replacement or alternative remedy with the client.",
                    "A duplicate payment or billing error has occurred.",
                    "A prepaid lesson has not been delivered and the client cancels in accordance with the agreed terms or applicable law.",
                    "A tutor or Company cancellation results in a lesson not being delivered and the client prefers a refund rather than a rescheduled lesson or credit.",
                    "The Company determines that a full or partial refund is an appropriate resolution following a complaint or service review.",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <FiCheckCircle className="text-[#07B79A] shrink-0 mt-1.5 text-base" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Circumstances Where a Refund May Be Restricted */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    5
                  </span>
                  Circumstances Where a Refund May Be Restricted
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <div className="space-y-2.5">
                    {[
                      "A lesson has been delivered, except where a refund or other remedy is required by law or approved following a complaint review.",
                      "A student fails to attend or cancels after the applicable notice deadline, where the deadline and consequences were clearly communicated in advance and are lawful.",
                      "The client changes their mind after a service has been delivered, subject to any applicable cancellation rights.",
                      "A discount or promotional offer has specific refund conditions that were disclosed before purchase, to the extent those conditions are lawful.",
                      "The Company is not responsible for a separate third-party fee and cannot recover it, unless applicable law or the payment arrangement places responsibility on the Company.",
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <FiCheckCircle className="text-[#07B79A] shrink-0 mt-1.5 text-base" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <p className="m-0 pt-2 text-xs sm:text-sm text-gray-500 italic">
                    These examples do not remove statutory rights, including rights that may arise if a service was not provided with reasonable care and skill, was not as described, or was otherwise non-compliant.
                  </p>
                </div>
              </section>

              {/* 6. Prepaid Packages and Partially Used Packages */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    6
                  </span>
                  Prepaid Packages and Partially Used Packages
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    When a refund is requested for a package, the Company will consider the amount paid, lessons already delivered, unused balance, any package discount clearly disclosed at purchase, and applicable law.
                  </p>
                  <p className="m-0">
                    Before selling a package, the Company must clearly disclose its validity period, cancellation terms, whether unused lessons are refundable, and how any partial refund is calculated.
                  </p>
                  <p className="m-0">
                    Management must approve and insert a transparent calculation method before this policy is published. No undisclosed deduction should be applied retrospectively.
                  </p>
                </div>
              </section>

              {/* 7. Tutor or Company Cancellations */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    7
                  </span>
                  Tutor or Company Cancellations
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    If the tutor or Company cancels a lesson, the client will be offered a reasonable rescheduling option. If rescheduling is not suitable, the client may request a refund or account credit for the undelivered lesson, subject to applicable law.
                  </p>
                  <p className="m-0">
                    The Company will notify the client promptly and keep a record of the cancellation and the remedy selected.
                  </p>
                </div>
              </section>

              {/* 8. Trial Lessons and Introductory Offers */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    8
                  </span>
                  Trial Lessons and Introductory Offers
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Any fee, duration, eligibility criteria, and refund conditions for a trial or introductory lesson must be clearly stated before the client books or pays.
                  </p>
                  <p className="m-0">
                    If a trial lesson is free, no cash refund is due for the trial itself; however, any paid amount collected in error or for a service not provided will be reviewed under this policy.
                  </p>
                  <p className="m-0">
                    Where a trial is paid, its refund treatment must be specified in the Trial Lesson Policy and comply with applicable law.
                  </p>
                </div>
              </section>

              {/* 9. How to Submit a Refund Request */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    9
                  </span>
                  How to Submit a Refund Request
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    Clients should submit requests through the Company’s official support email or contact form and provide:
                  </p>
                  <div className="space-y-2.5">
                    {[
                      "Client’s full name and registered email address.",
                      "Student’s name, if different from the client.",
                      "Payment date, amount, and transaction reference or receipt, if available.",
                      "The lesson, package, or service concerned.",
                      "A clear explanation of the reason for the request and the resolution sought.",
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <FiCheckCircle className="text-[#07B79A] shrink-0 mt-1.5 text-base" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <p className="m-0 pt-2">
                    Requests should be sent to: <span className="text-gray-800 font-medium">[Insert official support email/contact form]</span>. The Company will assist clients who need an accessible alternative method of submitting a request.
                  </p>
                </div>
              </section>

              {/* 10. Review, Decision, and Processing */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    10
                  </span>
                  Review, Decision, and Processing
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Company will acknowledge receipt within [X] business days and aim to issue a decision within [Y] business days after receiving the information reasonably needed to review the request.
                  </p>
                  <p className="m-0">
                    If additional information is required, the Company will explain what is needed and provide a reasonable opportunity to respond.
                  </p>
                  <p className="m-0">
                    Where a refund is approved, the Company will submit it to the payment provider within [Z] business days. The time for funds to appear may depend on the bank, card issuer, or payment provider.
                  </p>
                  <p className="m-0">
                    The Company will communicate the decision and, where a request is declined or partly approved, provide a clear explanation and information about how to request a review.
                  </p>
                  <p className="m-0 text-xs sm:text-sm text-gray-500 italic">
                    Management must set realistic response and processing deadlines before publication. Any statutory deadline takes precedence.
                  </p>
                </div>
              </section>

              {/* 11. Complaints and Escalation */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    11
                  </span>
                  Complaints and Escalation
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    If a client disagrees with a refund decision, they may request reconsideration and explain why they believe the decision should be reviewed.
                  </p>
                  <p className="m-0">
                    Where practicable, a manager or senior representative not involved in the original decision will review the matter.
                  </p>
                  <p className="m-0">
                    This internal process does not prevent a client from using any external dispute-resolution process or legal remedy available to them.
                  </p>
                </div>
              </section>

              {/* 12. Records and Privacy */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    12
                  </span>
                  Records and Privacy
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Company will keep appropriate records of refund requests, decisions, payments, and communications for legitimate business, accounting, and legal purposes.
                  </p>
                  <p className="m-0">
                    Personal information collected during a refund review will be handled in accordance with the Company’s Privacy Statement and applicable data-protection law. Only information reasonably necessary for the review should be requested.
                  </p>
                </div>
              </section>

              {/* 13. Policy Updates */}
              <section className="space-y-3">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    13
                  </span>
                  Policy Updates
                </h2>
                <div className="space-y-3 text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10">
                  <p className="m-0">
                    The Company may update this policy from time to time. The current version and effective date should be displayed or made available on the website.
                  </p>
                  <p className="m-0">
                    Updates will not retrospectively remove rights or remedies that have already accrued. Where a change materially affects existing clients, the Company should provide appropriate notice.
                  </p>
                </div>
              </section>

              {/* 14. Contact */}
              <section className="space-y-3 pt-4 border-t border-gray-100">
                <h2 className="ff-heading text-[22px]! sm:text-[24px]! font-bold text-[#10386D] flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#07B79A]/15 text-xs font-bold text-[#07B79A]">
                    14
                  </span>
                  Contact
                </h2>
                <div className="text-[15px]! sm:text-[16px]! leading-[1.8] text-gray-600 pl-0 sm:pl-10 space-y-4">
                  <div className="bg-gray-50/80 rounded-2xl p-6 border border-gray-100 space-y-2 text-gray-800">
                    <p className="font-bold text-[#10386D] text-[17px] m-0 ff-heading">
                      1to1 Tutor Online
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
                    <p className="m-0 text-sm">
                      <strong>Support email/contact:</strong>{" "}
                      <span className="text-gray-600">[Insert official details]</span>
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
