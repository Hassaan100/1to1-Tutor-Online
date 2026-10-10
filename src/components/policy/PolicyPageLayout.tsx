"use client";

import React, { ReactNode } from "react";
import Link from "next/link";
import BreadcrumbSection from "@/components/breadcrumb/BreadcrumbSection";
import MainLayout from "@/components/layout/MainLayout";
import {
  FiFileText,
  FiShield,
  FiRotateCcw,
  FiClock,
  FiLock,
  FiMail,
  FiPhone,
  FiCheckCircle,
  FiHelpCircle
} from "react-icons/fi";

export interface PolicyHighlight {
  icon?: React.ReactNode;
  title: string;
  description: string;
}

interface PolicyPageLayoutProps {
  title: string;
  badge: string;
  lastUpdated?: string;
  currentSlug: string;
  summary: string;
  highlights?: PolicyHighlight[];
  children: ReactNode;
}

export const POLICIES_NAV = [
  {
    title: "Trial Lesson Policy",
    slug: "trial-lesson-policy",
    href: "/trial-lesson-policy",
    icon: <FiClock className="text-lg" />,
    shortDesc: "Rules, booking limits & attendance for trial lessons",
  },
  {
    title: "Service Agreement",
    slug: "service-agreement",
    href: "/service-agreement",
    icon: <FiFileText className="text-lg" />,
    shortDesc: "Terms of engagement, responsibilities & service standards",
  },
  {
    title: "Refund Policy",
    slug: "refund-policy",
    href: "/refund-policy",
    icon: <FiRotateCcw className="text-lg" />,
    shortDesc: "Eligibility, package cancellations & payout timelines",
  },
  {
    title: "Makeup Lesson Policy",
    slug: "makeup-lesson-policy",
    href: "/makeup-lesson-policy",
    icon: <FiShield className="text-lg" />,
    shortDesc: "Rescheduling notice, allowances & validity windows",
  },
  {
    title: "Privacy Statement",
    slug: "privacy-statement",
    href: "/privacy-statement",
    icon: <FiLock className="text-lg" />,
    shortDesc: "Data safeguarding, COPPA/GDPR compliance & your rights",
  },
];

export default function PolicyPageLayout({
  title,
  badge,
  lastUpdated = "October 2026",
  currentSlug,
  summary,
  highlights = [],
  children,
}: PolicyPageLayoutProps) {
  return (
    <MainLayout>
      <BreadcrumbSection title={title} />

      <section className="bg-[#f7f9fb] py-12 lg:py-20 relative">
        {/* Subtle background pattern */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#07B79A_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />

        <div className="container mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-10 lg:gap-12 items-start">

            {/* =========================
                SIDEBAR NAVIGATION
            ========================== */}
            <aside className="space-y-6 lg:sticky lg:top-28">
              {/* Policies Menu Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-5 pb-4 border-b border-gray-100">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#07B79A]" />
                  <h3 className="text-lg font-bold text-[#10386D] uppercase tracking-wider ff-heading m-0">
                    All Policies
                  </h3>
                </div>

                <nav className="flex flex-col space-y-2">
                  {POLICIES_NAV.map((item) => {
                    const isActive = item.slug === currentSlug;
                    return (
                      <Link
                        key={item.slug}
                        href={item.href}
                        className={`group flex items-start gap-3.5 p-3.5 rounded-xl transition-all duration-200 ${isActive
                            ? "bg-[#07B79A]/10 text-[#07B79A] font-semibold shadow-xs"
                            : "text-gray-700 hover:bg-gray-50 hover:text-[#07B79A]"
                          }`}
                      >
                        <span
                          className={`mt-0.5 p-2 rounded-lg transition-colors duration-200 ${isActive
                              ? "bg-[#07B79A] text-white"
                              : "bg-gray-100 text-gray-500 group-hover:bg-[#07B79A]/15 group-hover:text-[#07B79A]"
                            }`}
                        >
                          {item.icon}
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="block text-[15px] leading-tight">
                            {item.title}
                          </span>
                          <span className="block text-[12px] text-gray-500 font-normal mt-1 leading-snug line-clamp-1">
                            {item.shortDesc}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Need Assistance Card */}
              <div className="bg-gradient-to-br from-[#10386D] to-[#1e1e1e] rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#07B79A]/20 rounded-full blur-2xl pointer-events-none" />

                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#07B79A] mb-4">
                  <FiHelpCircle className="text-2xl" />
                </div>

                <h4 className="text-xl font-bold text-white mb-2 ff-heading">
                  Questions About This Policy?
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed mb-5">
                  Our academic advisory team is here to assist you with any questions or specific requirements.
                </p>

                <div className="space-y-3 pt-2 border-t border-white/10 text-sm">
                  <a
                    href="mailto:info@1to1tutoronline.com"
                    className="flex items-center gap-3 text-gray-200 hover:text-[#07B79A] transition-colors"
                  >
                    <FiMail className="text-[#07B79A] shrink-0" />
                    <span className="truncate">info@1to1tutoronline.com</span>
                  </a>
                  <a
                    href="tel:+15551234567"
                    className="flex items-center gap-3 text-gray-200 hover:text-[#07B79A] transition-colors"
                  >
                    <FiPhone className="text-[#07B79A] shrink-0" />
                    <span>+1 (555) 123-4567</span>
                  </a>
                </div>

                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center rounded-xl bg-[#07B79A] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#069e85] hover:shadow-lg shadow-sm"
                  >
                    Contact Support
                  </Link>
                </div>
              </div>
            </aside>

            {/* =========================
                MAIN POLICY CONTENT
            ========================== */}
            <main className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm border border-gray-100 min-w-0">

              {/* Header section */}
              <div className="border-b border-gray-100 pb-8 mb-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#07B79A]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#07B79A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#07B79A]" />
                    {badge}
                  </span>
                  <span className="text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200/80 px-3 py-1 rounded-full">
                    {lastUpdated}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#10386D] leading-tight ff-heading mb-4">
                  {title}
                </h1>

                {/* Executive Summary Card */}
                <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#07B79A]/10 via-[#07B79A]/5 to-transparent border-l-4 border-[#07B79A] p-5 sm:p-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#07B79A] mb-1.5">
                    Summary Overview
                  </h4>
                  <p className="text-gray-700 text-[15px] sm:text-base leading-relaxed m-0 font-normal">
                    {summary}
                  </p>
                </div>
              </div>

              {/* Highlights cards */}
              {highlights.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                  {highlights.map((hl, idx) => (
                    <div
                      key={idx}
                      className="bg-gray-50/80 rounded-2xl p-5 border border-gray-100 hover:border-[#07B79A]/40 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#07B79A]/10 text-[#07B79A] flex items-center justify-center mb-3">
                        {hl.icon || <FiCheckCircle className="text-lg" />}
                      </div>
                      <h4 className="text-[15px] font-bold text-[#10386D] mb-1 ff-heading">
                        {hl.title}
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed m-0 font-normal">
                        {hl.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Policy Body Clauses */}
              <div className="prose prose-slate max-w-none space-y-10 text-gray-700">
                {children}
              </div>

              {/* Bottom acknowledgement & contact footer */}
              <div className="mt-14 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6 bg-gray-50/70 p-6 rounded-2xl">
                <div>
                  <h4 className="text-[16px] font-bold text-[#10386D] mb-1 ff-heading">
                    Still have questions regarding this policy?
                  </h4>
                  <p className="text-xs text-gray-500 m-0 font-normal">
                    Our student support coordination team is available 7 days a week.
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-xl bg-[#10386D] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#07B79A]"
                  >
                    Get in Touch
                  </Link>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center justify-center rounded-xl bg-[#07B79A] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#069e85]"
                  >
                    Explore Courses
                  </Link>
                </div>
              </div>

            </main>

          </div>
        </div>
      </section>
    </MainLayout>
  );
}
