"use client";
import { FaXmark, FaArrowRight } from "react-icons/fa6";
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
            ? "opacity-100! pointer-events-auto"
            : "opacity-0! pointer-events-none"
        }`}
        onClick={toggleMobileMenu}
        aria-hidden="true"
      />

      {/* Slide-out Sidebar Drawer */}
      <nav
        className={`fixed top-0! right-0 z-[99999] h-full w-[84vw] max-w-[320px] sm:max-w-[360px] md:max-w-[390px] bg-white! shadow-2xl p-6! sm:p-5 md:p-6 overflow-y-auto transform transition-transform duration-300 ease-in-out xl:hidden flex flex-col [scrollbar-color:#07B79A_#f1f5f9] [scrollbar-width:thin] ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        id="mobile-menu"
      >
        <div>
          {/* Header with Logo & Close Button */}
          <div className="flex items-center justify-between pb-4! sm:pb-3.5 border-b border-slate-100">
            <Link
              href="/"
              onClick={toggleMobileMenu}
              className="block cursor-pointer"
            >
              <Image
                src="/images/brand/logo.webp"
                alt="1to1 TutorOnline"
                width={200}
                height={60}
                className="h-auto! w-[155px] sm:w-[175px] md:w-[190px] object-contain"
                priority
              />
            </Link>

            <button
              type="button"
              className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-slate-100 text-[#012454] hover:bg-[#07B79A] hover:text-white transition-colors cursor-pointer"
              onClick={toggleMobileMenu}
              aria-label="Close Menu"
            >
              <FaXmark className="text-base sm:text-lg align-[-0.125em]!" aria-hidden="true" />
            </button>
          </div>

          {/* Navigation Links */}
          <ul className="mt-4! sm:mt-3.5 flex flex-col space-y-1">
            {menuData.map((menu) => {
              const isCurriculum = menu.key === "curriculum";
              const isActive = isMenuItemActive(menu.link, menu.key);

              return (
                <li key={menu.key}>
                  {isCurriculum ? (
                    <button
                      type="button"
                      className={`flex w-full items-center justify-between px-4! py-2! sm:py-2.5 rounded-lg text-left font-semibold text-[14px] sm:text-[15px] transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#e6fbf6] text-[#07B79A]"
                          : "text-[#012454] hover:bg-slate-50 hover:text-[#07B79A]"
                      }`}
                      onClick={() => setCurriculumOpen((open) => !open)}
                      aria-expanded={curriculumOpen}
                    >
                      <span>{menu.label}</span>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white! text-xs font-bold text-[#07B79A] shadow-2xs [border:1px_solid_#dee2e6]! border-slate-200/60">
                        {curriculumOpen ? "−" : "+"}
                      </span>
                    </button>
                  ) : (
                    <Link
                      href={menu.link}
                      className={`block px-4! py-2! sm:py-2.5 rounded-lg text-left font-semibold text-[14px] sm:text-[15px] transition-all cursor-pointer ${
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
                    <div className="my-1.5 rounded-xl [border:1px_solid_#dee2e6]! border-[#dce7ee] bg-[#f7fbfc] p-2! sm:p-2.5 text-left shadow-xs">
                      <div className="mb-1.5 flex items-center justify-between border-b border-slate-200/80 pb-1! px-1!">
                        <span className="text-[11px] font-bold uppercase! tracking-wider text-[#07B79A]">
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
              className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[22px]! py-[14px]! sm:px-[28px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[15px]! sm:text-[16px]! leading-[1.5]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]! w-full py-2.5 sm:py-3! text-xs sm:text-sm font-bold cursor-pointer justify-center"
            >
              <span>Book a Free Trial</span>
              <FaArrowRight className="text-xs align-[-0.125em]!" aria-hidden="true" />
            </button>

            <Link
              href="/sign-in"
              onClick={toggleMobileMenu}
              className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[22px]! py-[14px]! sm:px-[28px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[15px]! sm:text-[16px]! leading-[1.5]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_var(--clr-theme-primary,#012454)]! bg-[var(--clr-theme-primary,#012454)]! text-white! [box-shadow:0_10px_15px_-3px_rgba(1,36,84,0.25),0_4px_6px_-4px_rgba(1,36,84,0.25)]! hover:bg-[rgba(0,24,59,0.9294117647)]! hover:[border-color:rgba(0,24,59,0.9294117647)]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(1,36,84,0.197),0_8px_10px_-6px_rgba(1,36,84,0.35)]! focus-visible:[outline:3px_solid_rgba(1,36,84,0.4)]! focus-visible:[outline-offset:3px]! w-full py-2.5 sm:py-3! text-center! text-xs sm:text-sm font-bold cursor-pointer justify-center"
            >
              <span>Login / Register</span>
              <FaArrowRight className="text-xs align-[-0.125em]!" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default MobileMenuModal;
