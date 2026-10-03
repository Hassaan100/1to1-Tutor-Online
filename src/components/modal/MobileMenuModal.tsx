"use client";
import Link from "next/link";
import Image from "next/image";
import { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { menuData } from "@/data";
import { useCustomContext } from "@/context/context";
import { useCountry } from "@/context/CountryContext";
import {
  getCurriculumMegaMenuData,
  slugifyCurriculumLevel,
} from "@/components/curriculum/countries";

const MobileMenuModal = () => {
  const { isMenuOpen, toggleMobileMenu, openAssessmentModal } = useCustomContext();
  const { activeCountry: activeCountryContext } = useCountry();
  const countries = useMemo(() => getCurriculumMegaMenuData(), []);
  const activeCountry = countries.find(c => c.code === activeCountryContext?.code) || countries[0];
  const [curriculumOpen, setCurriculumOpen] = useState(false);
  const [activeLevelSlug, setActiveLevelSlug] = useState(activeCountry?.levels[0]?.slug ?? "");

  useEffect(() => {
    if (activeCountry) {
      setActiveLevelSlug(activeCountry.levels[0]?.slug ?? "");
    }
  }, [activeCountry]);

  const activeLevel = activeCountry?.levels.find((level) => level.slug === activeLevelSlug) ?? activeCountry?.levels[0];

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

                {isCurriculum && curriculumOpen && activeCountry && activeLevel && (
                  <div className="fixed left-3 right-3 top-20 z-[1001] max-h-[calc(100vh-96px)] overflow-y-auto rounded-2xl border border-[#dce7ee] bg-[#f7fbfc] p-4 pb-12 text-left shadow-[0_18px_45px_rgba(1,36,84,0.22)] [scrollbar-color:#07B79A_#e5edf0] [scrollbar-width:thin]">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <Link href="/curriculum" onClick={toggleMobileMenu} className="block !text-[12px] font-semibold uppercase tracking-[0.08em] !text-[#07B79A]">
                        Explore curriculum →
                      </Link>
                      <button type="button" aria-label="Close curriculum menu" onClick={() => setCurriculumOpen(false)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d3e0e5] bg-white !text-[22px] !font-normal leading-none !text-[#012454] shadow-sm">
                        ×
                      </button>
                    </div>



                    <p className="mb-2 mt-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8190a4]">{activeCountry.systemLabel}s</p>
                    <div className="max-h-36 space-y-1 overflow-y-auto">
                      {activeCountry.levels.map((level) => {
                        const selected = level.slug === activeLevel.slug;
                        return (
                          <button key={level.slug} type="button" onClick={() => setActiveLevelSlug(level.slug)} className={`flex w-full items-center justify-between rounded-lg px-2 py-2 text-left text-[13px] ${selected ? "bg-[#e3f7f3] font-medium text-[#012454]" : "text-[#52647a]"}`}>
                            {level.label}<span>›</span>
                          </button>
                        );
                      })}
                    </div>

                    <p className="mb-2 mt-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8190a4]">Subjects · {activeLevel.label}</p>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                      {activeLevel.subjects.map((subject) => (
                        <Link key={subject.slug} href={`/curriculum/${activeCountry.code}/worksheets/${subject.slug}/${slugifyCurriculumLevel(activeLevel.label)}`} onClick={toggleMobileMenu} className="py-1 !text-[13px] !text-[#40516a] underline underline-offset-2 hover:!text-[#07B79A]">
                          {subject.title}
                        </Link>
                      ))}
                    </div>
                    <div className="pointer-events-none sticky bottom-0 -mx-4 -mb-12 mt-3 flex h-12 items-end justify-center bg-gradient-to-t from-[#f7fbfc] via-[#f7fbfc]/90 to-transparent pb-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[#8190a4]">
                      Swipe to explore ↓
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
