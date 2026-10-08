"use client";
import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { menuData } from "@/data";
import { useCustomContext } from "@/context/context";
import { useCountry } from "@/context/CountryContext";
import {
  curriculumSubjects,
  getCurriculumMegaMenuData,
} from "@/components/curriculum/countries";

const MobileMenuModal = () => {
  const { isMenuOpen, toggleMobileMenu, openAssessmentModal } = useCustomContext();
  const { activeCountry: activeCountryContext } = useCountry();
  const countries = useMemo(() => getCurriculumMegaMenuData(), []);
  const activeCountry = countries.find(c => c.code === activeCountryContext?.code) || countries[0];
  const [curriculumOpen, setCurriculumOpen] = useState(false);

  return (
    <>
      <div
        className={`ar-modal-overlay !z-[10000] ${isMenuOpen ? "active" : ""}`}
        role="button"
        onClick={toggleMobileMenu}
      ></div>
      <nav
        className={`main-menu mobile-menu xl:hidden !p-5 !z-[10001] ${
          isMenuOpen ? "active !block" : ""
        }`}
        id="mobile-menu"
      >
        <div className="flex items-center justify-between pb-1">
          <div className="sidebar-logo flex-shrink-0 flex items-center">
            <Link href="/" role="button" onClick={toggleMobileMenu} className="block w-full">
              <Image 
                src="/assets/img/logo.webp" 
                alt="1to1 TutorOnline" 
                width={160} 
                height={50} 
                className="h-auto w-[140px] sm:w-[160px] object-contain" 
                priority 
              />
            </Link>
          </div>
          <div className="sidebar-close-wrapper flex-shrink-0 ml-4">
            <button
              className="sidebar-close flex items-center justify-center w-10 h-10 rounded-md bg-[#f0f4f8] text-[#012454] hover:bg-[#07B79A] hover:text-white transition-colors"
              onClick={toggleMobileMenu}
            >
              <i className="fa-solid fa-times text-xl"></i>
            </button>
          </div>
        </div>
        <ul>
          {menuData.map((menu) => {
            const isCurriculum = menu.key === "curriculum";

            return (
              <li key={menu.key}>
                {isCurriculum ? (
                  <button
                    type="button"
                    className="main-nav !flex w-full items-center justify-between border-0 bg-transparent !text-[#012454] !text-left !px-0 !py-2.5"
                    onClick={() => setCurriculumOpen((open) => !open)}
                    aria-expanded={curriculumOpen}
                  >
                    <span>{menu.label}</span>
                    <span className="text-[18px] text-[#07B79A]">{curriculumOpen ? "−" : "+"}</span>
                  </button>
                ) : (
                  <Link href={menu.link} className="main-nav block w-full !text-left !px-0 !py-2.5 !text-[#012454]" role="button" onClick={toggleMobileMenu}>
                    <span>{menu.label}</span>
                  </Link>
                )}

                {isCurriculum && curriculumOpen && activeCountry && (
                  <div className="my-2 rounded-xl border border-[#dce7ee] bg-[#f7fbfc] p-3 text-left shadow-sm">
                    <div className="mb-2 flex items-center justify-between border-b border-slate-200 pb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--clr-theme-secondary)]">
                        {activeCountry.name} Subjects
                      </span>
                      <Link
                        href="/curriculum"
                        onClick={toggleMobileMenu}
                        className="text-[11px] font-semibold text-[var(--clr-theme-primary)] underline"
                      >
                        All Countries
                      </Link>
                    </div>

                    <div className="space-y-1">
                      {curriculumSubjects.map((subject) => (
                        <Link
                          key={subject.slug}
                          href={`/curriculum/${activeCountry.code}/${subject.slug}`}
                          onClick={toggleMobileMenu}
                          className="flex items-center justify-between rounded-lg px-2.5 py-2 text-[13px] font-medium text-[#012454] transition-colors hover:bg-[#e6fbf6] hover:text-[var(--clr-theme-secondary)]"
                        >
                          <span>{subject.title}</span>
                          <span className="text-xs text-[var(--clr-theme-secondary)]">→</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        
        <div className="mobile-menu-cta mt-0 flex flex-col items-start gap-2 px-0 pb-6 pt-4 border-t border-slate-100/50">
          <motion.div
            initial="initial"
            whileHover="hover"
            variants={{
              initial: { scale: 1 },
              hover: { scale: 1.02 },
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <button
              type="button"
              onClick={() => {
                toggleMobileMenu();
                openAssessmentModal();
              }}
              className="group relative inline-flex w-fit items-center justify-start gap-2 overflow-hidden bg-[var(--clr-theme-primary)] px-5 py-2.5 text-[13px] font-bold text-white shadow-sm shadow-[#10386D]/10 uppercase tracking-wide rounded-[4px] cursor-pointer"
            >
              {/* BEFORE EFFECT (Secondary) */}
              <motion.span
                variants={{
                  initial: { scaleX: 0, transformOrigin: "left" },
                  hover: { scaleX: 1, transformOrigin: "left" },
                }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0 bg-[var(--clr-theme-secondary)]"
              />
              <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
                Book a Free Trial
              </span>
            </button>
          </motion.div>
          
          <motion.div
            initial="initial"
            whileHover="hover"
            variants={{
              initial: { scale: 1 },
              hover: { scale: 1.02 },
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Link
              href="/sign-in"
              onClick={toggleMobileMenu}
              className="group relative inline-flex w-fit items-center justify-start gap-2 overflow-hidden bg-[var(--clr-theme-secondary)] px-5 py-2.5 text-[13px] font-bold text-white shadow-sm shadow-[#108E85]/10 uppercase tracking-wide rounded-[4px]"
            >
              {/* BEFORE EFFECT (Primary) */}
              <motion.span
                variants={{
                  initial: { scaleX: 0, transformOrigin: "left" },
                  hover: { scaleX: 1, transformOrigin: "left" },
                }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0 bg-[var(--clr-theme-primary)]"
              />
              <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
                Login / Register
              </span>
            </Link>
          </motion.div>
        </div>
      </nav>
    </>
  );
};

export default MobileMenuModal;
