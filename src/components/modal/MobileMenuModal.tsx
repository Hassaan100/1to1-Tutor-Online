"use client";
import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { menuData } from "@/data";
import { useCustomContext } from "@/context/context";
import {
  getCurriculumMegaMenuData,
  slugifyCurriculumLevel,
} from "@/components/curriculum/countries";

const MobileMenuModal = () => {
  const { isMenuOpen, toggleMobileMenu } = useCustomContext();
  const countries = useMemo(() => getCurriculumMegaMenuData(), []);
  const [curriculumOpen, setCurriculumOpen] = useState(false);
  const [activeCountryCode, setActiveCountryCode] = useState(countries[0]?.code ?? "");
  const [activeLevelSlug, setActiveLevelSlug] = useState(countries[0]?.levels[0]?.slug ?? "");
  const activeCountry = countries.find((country) => country.code === activeCountryCode) ?? countries[0];
  const activeLevel = activeCountry?.levels.find((level) => level.slug === activeLevelSlug) ?? activeCountry?.levels[0];

  const selectCountry = (code: string) => {
    const country = countries.find((item) => item.code === code);
    setActiveCountryCode(code);
    setActiveLevelSlug(country?.levels[0]?.slug ?? "");
  };

  return (
    <>
      <div
        className={`ar-modal-overlay ${isMenuOpen ? "active" : ""}`}
        role="button"
        onClick={toggleMobileMenu}
      ></div>
      <nav
        className={`main-menu mobile-menu d-block d-xl-none ${
          isMenuOpen ? "active" : ""
        }`}
        id="mobile-menu"
      >
        <div className="row align-items-center d-xl-none d-flex">
          <div className="col-xl-6 col-8">
            <div className="sidebar-logo">
              <Link href="/" role="button" onClick={toggleMobileMenu}>
                <Image src="/assets/img/logo.webp" alt="1to1 TutorOnline" width={190} height={70} className="h-auto w-[190px] object-contain" priority />
              </Link>
            </div>
          </div>
          <div className="col-xl-6 col-4">
            <div className="sidebar-close-wrapper text-end">
              <button
                className="sidebar-close side-info-close"
                onClick={toggleMobileMenu}
              >
                <i className="fal fa-times"></i>
              </button>
            </div>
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
                    className="main-nav !flex w-full items-center justify-between border-0 bg-transparent !text-[#012454] text-left"
                    onClick={() => setCurriculumOpen((open) => !open)}
                    aria-expanded={curriculumOpen}
                  >
                    <span>{menu.label}</span>
                    <span className="text-[18px] text-[#07B79A]">{curriculumOpen ? "−" : "+"}</span>
                  </button>
                ) : (
                  <Link href={menu.link} className="main-nav" role="button" onClick={toggleMobileMenu}>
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

                    <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8190a4]">Countries</p>
                    <div className="max-h-40 space-y-1 overflow-y-auto">
                      {countries.map((country) => {
                        const selected = country.code === activeCountry.code;
                        return (
                          <button key={country.code} type="button" onClick={() => selectCountry(country.code)} className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-[13px] ${selected ? "bg-[#e3f7f3] font-medium text-[#012454]" : "text-[#52647a]"}`}>
                            <Image src={country.flagImage} alt="" width={24} height={16} className="h-4 w-6 rounded object-cover" unoptimized />
                            <span className="truncate">{country.name}</span>
                            <span className="ml-auto">›</span>
                          </button>
                        );
                      })}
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
        <div className="mobile-menu-cta">
          <Link
            href="/contact?trial=true"
            className="theme-btn"
            role="button"
            onClick={toggleMobileMenu}
          >
            Book a Free Trial
          </Link>
        </div>
      </nav>
    </>
  );
};

export default MobileMenuModal;
