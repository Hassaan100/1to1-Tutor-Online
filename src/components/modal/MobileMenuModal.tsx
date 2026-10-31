"use client";
import Link from "next/link";
import Image from "next/image";
import { useMemo, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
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
  const activeCountry =
    countries.find((c) => c.code === activeCountryContext?.code) || countries[0];
  const [curriculumOpen, setCurriculumOpen] = useState(false);
  const pathname = usePathname();

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const normalizePath = (path?: string | null) => {
    if (!path) return "/";
    const withoutQuery = path.split("?")[0] ?? "";
    const withoutHash = withoutQuery.split("#")[0] ?? "";
    const cleaned = withoutHash.replace(/\/+$/, "");
    return cleaned === "" ? "/" : cleaned;
  };

  const currentPath = normalizePath(pathname);

  const isMenuItemActive = (link: string, key?: string) => {
    const targetPath = normalizePath(link);
    if (key === "curriculum" || targetPath === "/curriculum") {
      return (
        currentPath === "/curriculum" || currentPath.startsWith("/curriculum/")
      );
    }
    if (key === "home" || targetPath === "/") {
      return currentPath === "/" || currentPath.startsWith("/online-tutoring-");
    }
    return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
  };

  return (
    <>
      {/* Dark Backdrop Overlay */}
      <div
        className={`fixed inset-0 z-[99998] bg-black/60 backdrop-blur-xs transition-opacity duration-300 xl:hidden ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleMobileMenu}
        aria-hidden="true"
      />

      {/* Slide-out Sidebar Drawer */}
      <nav
        className={`fixed top-0 right-0 z-[99999] h-full w-[84vw] max-w-[320px] sm:max-w-[360px] md:max-w-[390px] bg-white shadow-2xl p-4 sm:p-5 md:p-6 overflow-y-auto transform transition-transform duration-300 ease-in-out xl:hidden flex flex-col [scrollbar-color:#07B79A_#f1f5f9] [scrollbar-width:thin] ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        id="mobile-menu"
      >
        <div>
          {/* Header with Logo & Close Button */}
          <div className="flex items-center justify-between pb-3 sm:pb-3.5 border-b border-slate-100">
            <Link
              href="/"
              onClick={toggleMobileMenu}
              className="block cursor-pointer"
            >
              <Image
                src="/assets/img/1to1tutoronline.webp"
                alt="1to1 TutorOnline"
                width={200}
                height={60}
                className="h-auto w-[155px] sm:w-[175px] md:w-[190px] object-contain"
                priority
              />
            </Link>

            <button
              type="button"
              className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-slate-100 text-[#012454] hover:bg-[#07B79A] hover:text-white transition-colors cursor-pointer"
              onClick={toggleMobileMenu}
              aria-label="Close Menu"
            >
              <i className="fa-solid fa-xmark text-base sm:text-lg" />
            </button>
          </div>

          {/* Navigation Links */}
          <ul className="mt-3 sm:mt-3.5 flex flex-col space-y-1">
            {menuData.map((menu) => {
              const isCurriculum = menu.key === "curriculum";
              const isActive = isMenuItemActive(menu.link, menu.key);

              return (
                <li key={menu.key}>
                  {isCurriculum ? (
                    <button
                      type="button"
                      className={`flex w-full items-center justify-between px-3 py-2 sm:py-2.5 rounded-lg text-left font-semibold text-[14px] sm:text-[15px] transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#e6fbf6] text-[#07B79A]"
                          : "text-[#012454] hover:bg-slate-50 hover:text-[#07B79A]"
                      }`}
                      onClick={() => setCurriculumOpen((open) => !open)}
                      aria-expanded={curriculumOpen}
                    >
                      <span>{menu.label}</span>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-bold text-[#07B79A] shadow-2xs border border-slate-200/60">
                        {curriculumOpen ? "−" : "+"}
                      </span>
                    </button>
                  ) : (
                    <Link
                      href={menu.link}
                      className={`block px-3 py-2 sm:py-2.5 rounded-lg text-left font-semibold text-[14px] sm:text-[15px] transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#e6fbf6] text-[#07B79A]"
                          : "text-[#012454] hover:bg-slate-50 hover:text-[#07B79A]"
                      }`}
                      onClick={toggleMobileMenu}
                    >
                      <span>{menu.label}</span>
                    </Link>
                  )}

                  {/* Curriculum Submenu */}
                  {isCurriculum && curriculumOpen && activeCountry && (
                    <div className="my-1.5 rounded-xl border border-[#dce7ee] bg-[#f7fbfc] p-2 sm:p-2.5 text-left shadow-xs">
                      <div className="mb-1.5 flex items-center justify-between border-b border-slate-200/80 pb-1 px-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#07B79A]">
                          {activeCountry.name} Subjects
                        </span>
                      </div>

                      <div className="space-y-0.5">
                        {curriculumSubjects.map((subject) => (
                          <Link
                            key={subject.slug}
                            href={`/curriculum/${activeCountry.code}/${subject.slug}`}
                            onClick={toggleMobileMenu}
                            className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[12px] sm:text-[13px] font-medium text-[#012454] transition-colors hover:bg-[#e6fbf6] hover:text-[#07B79A]"
                          >
                            <span>{subject.title}</span>
                            <span className="text-xs text-[#07B79A]">→</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Action Buttons Directly Below Menu with Equal Spacing */}
          <div className="mt-3.5 sm:mt-4 flex flex-col items-stretch gap-2.5 border-t border-slate-100 pt-3.5 sm:pt-4">
            <button
              type="button"
              onClick={() => {
                toggleMobileMenu();
                openAssessmentModal();
              }}
              className="btn-secondary w-full py-2.5 sm:py-3! text-xs sm:text-sm font-bold cursor-pointer justify-center"
            >
              <span>Book a Free Trial</span>
              <i className="fa-solid fa-arrow-right text-xs" />
            </button>

            <Link
              href="/sign-in"
              onClick={toggleMobileMenu}
              className="btn-primary w-full py-2.5 sm:py-3! text-center text-xs sm:text-sm font-bold cursor-pointer justify-center"
            >
              <span>Login / Register</span>
              <i className="fa-solid fa-arrow-right text-xs" />
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default MobileMenuModal;
