"use client";
import Link from "next/link";
import { useCustomContext } from "@/context/context";
import { useState, useRef } from "react";
import { menuData } from "@/data";
import Image from "next/image";
import { usePathname } from "next/navigation";
import CurriculumMegaMenu from "@/components/curriculum/CurriculumMegaMenu";
import { FaChevronDown } from "react-icons/fa";

interface Props {
  menuStyle: string;
}

const HeaderMenu = ({ menuStyle }: Props) => {
  const { toggleMobileMenu } = useCustomContext();
  const pathname = usePathname();
  const [isCurriculumOpen, setIsCurriculumOpen] = useState(false);
  const curriculumCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openCurriculumMenu = () => {
    if (curriculumCloseTimer.current) {
      clearTimeout(curriculumCloseTimer.current);
      curriculumCloseTimer.current = null;
    }
    setIsCurriculumOpen(true);
  };

  const closeCurriculumMenu = () => {
    if (curriculumCloseTimer.current) {
      clearTimeout(curriculumCloseTimer.current);
    }
    curriculumCloseTimer.current = setTimeout(() => {
      setIsCurriculumOpen(false);
      curriculumCloseTimer.current = null;
    }, 200);
  };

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

    // Curriculum section
    if (key === "curriculum" || targetPath === "/curriculum") {
      return currentPath === "/curriculum" || currentPath.startsWith("/curriculum/");
    }

    // Home section: matches "/" and country-specific landing pages
    if (key === "home" || targetPath === "/") {
      return currentPath === "/" || currentPath.startsWith("/online-tutoring-");
    }

    // Other pages (e.g., /about, /pricing, /contact):
    return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
  };

  return (
    <nav
      className={`${menuStyle} mobile-menu flex items-center justify-center relative`}
      id="desktop-menu"
    >
      <div className="row align-items-center d-xl-none d-flex">
        <div className="col-xl-6 col-8">
          <div className="sidebar-logo">
            <Link href="/">
              <Image
                width={132}
                height={44}
                src="/assets/img/logo/logo-white.png"
                alt="logo-img"
              />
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
      <ul className="flex items-center gap-5 sm:gap-6 lg:gap-8 m-0 p-0">
        {menuData.map((menu) => {
          const isActive = isMenuItemActive(menu.link, menu.key);

          if (menu.key === "curriculum") {
            return (
              <li
                key={menu.key}
                className={`relative group list-none cursor-pointer py-2 ${isActive ? "active" : ""}`}
                onMouseEnter={openCurriculumMenu}
                onMouseLeave={closeCurriculumMenu}
                onFocus={openCurriculumMenu}
              >
                <button
                  type="button"
                  onClick={() => setIsCurriculumOpen((prev) => !prev)}
                  className={`flex items-center gap-1.5 font-bold text-[13px] sm:text-[14px] lg:text-[15px] tracking-wide relative group transition-colors duration-300 bg-transparent border-none p-0 cursor-pointer ${
                    isActive || isCurriculumOpen
                      ? "active text-[var(--clr-theme-primary)]"
                      : "text-black hover:text-[var(--clr-theme-secondary)]"
                  }`}
                  aria-expanded={isCurriculumOpen}
                  aria-haspopup="true"
                >
                  <span
                    className={`relative inline-block py-1 font-[DM Sans]! text-[16px]
            after:content-[''] after:absolute after:left-0 after:bottom-0 tracking-[0.5px]
            after:h-[2px] after:bg-[var(--clr-theme-secondary)] after:transition-all after:duration-300
            ${
              isActive || isCurriculumOpen
                ? "active after:w-full text-[var(--clr-theme-primary)]"
                : "after:w-0 group-hover:after:w-full group-hover:text-[var(--clr-theme-secondary)]"
            }`}
                  >
                    {menu.label}
                  </span>
                  <FaChevronDown
                    className={`text-[10px] transition-transform duration-200 ${
                      isCurriculumOpen ? "rotate-180 text-[var(--clr-theme-secondary)]" : "text-slate-400"
                    }`}
                  />
                </button>

                <CurriculumMegaMenu
                  isOpen={isCurriculumOpen}
                  onNavigate={() => setIsCurriculumOpen(false)}
                  onMouseEnter={openCurriculumMenu}
                  onMouseLeave={closeCurriculumMenu}
                />
              </li>
            );
          }

          return (
            <li key={menu.key} className={`list-none py-2 ${isActive ? "active" : ""}`}>
              <Link
                href={menu.link}
                className={`block font-bold text-[13px] sm:text-[14px] lg:text-[15px] tracking-wide relative group transition-colors duration-300 ${
                  isActive
                    ? "active text-[var(--clr-theme-primary)]"
                    : "text-black hover:text-[var(--clr-theme-secondary)]"
                }`}
              >
                <span
                  className={`relative inline-block py-1 font-[DM Sans]! text-[16px]
          after:content-[''] after:absolute after:left-0 after:bottom-0 tracking-[0.5px]
          after:h-[2px] after:bg-[var(--clr-theme-secondary)] after:transition-all after:duration-300
          ${
            isActive
              ? "active after:w-full text-[var(--clr-theme-primary)]"
              : "after:w-0 group-hover:after:w-full group-hover:text-[var(--clr-theme-secondary)]"
          }`}
                >
                  {menu.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default HeaderMenu;
