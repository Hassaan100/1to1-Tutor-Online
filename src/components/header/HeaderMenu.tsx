"use client";
import Link from "next/link";
import { useCustomContext } from "@/context/context";
import { useRef, useState } from "react";
import { menuData } from "@/data";
import Image from "next/image";
import { usePathname } from "next/navigation";
import CurriculumMegaMenu from "@/components/curriculum/CurriculumMegaMenu";

interface Props {
  menuStyle: string;
}

const HeaderMenu = ({ menuStyle }: Props) => {
  const { toggleMobileMenu } = useCustomContext();
  const pathname = usePathname();
  const [isCurriculumOpen, setIsCurriculumOpen] = useState(false);
  const curriculumCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const openCurriculumMenu = () => {
    if (curriculumCloseTimer.current) {
      clearTimeout(curriculumCloseTimer.current);
      curriculumCloseTimer.current = null;
    }
    setIsCurriculumOpen(true);
  };

  const closeCurriculumMenu = () => {
    if (curriculumCloseTimer.current)
      clearTimeout(curriculumCloseTimer.current);
    curriculumCloseTimer.current = setTimeout(() => {
      setIsCurriculumOpen(false);
      curriculumCloseTimer.current = null;
    }, 220);
  };

  return (
    <nav
      className={`${menuStyle} mobile-menu d-none d-xl-block`}
      id="mobile-menu"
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
      <ul>
        {menuData.map((menu) => (
          <li
            key={menu.key}
            className={menu.key === "curriculum" ? "group static" : undefined}
            onMouseEnter={
              menu.key === "curriculum" ? openCurriculumMenu : undefined
            }
            onMouseLeave={
              menu.key === "curriculum" ? closeCurriculumMenu : undefined
            }
            onFocus={menu.key === "curriculum" ? openCurriculumMenu : undefined}
          >
            <Link
              href={menu.link}
              className={`main-nav relative group ${
                pathname === menu.link
                  ? "text-[var(--clr-theme-primary)]"
                  : "text-gray-700"
              }`}
            >
              <span
                className={`relative inline-block transition-colors duration-200
        after:content-[''] after:absolute after:left-0 after:-bottom-1
        after:h-[2px] after:bg-[var(--clr-theme-secondary)] after:transition-all after:duration-300
        ${
          pathname === menu.link
            ? "after:w-full text-[var(--clr-theme-primary)]"
            : "after:w-0 group-hover:after:w-full group-hover:text-[var(--clr-theme-secondary)]"
        }`}
              >
                {menu.label}
              </span>
            </Link>
            {menu.key === "curriculum" && (
              <CurriculumMegaMenu
                isOpen={isCurriculumOpen}
                onNavigate={closeCurriculumMenu}
                onMouseEnter={openCurriculumMenu}
                onMouseLeave={closeCurriculumMenu}
              />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default HeaderMenu;
