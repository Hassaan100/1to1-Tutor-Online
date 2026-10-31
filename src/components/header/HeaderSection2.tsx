"use client";

import Link from "next/link";
import HeaderMenu from "./HeaderMenu";
import { useCustomContext } from "@/context/context";
import Image from "next/image";

const HeaderSection2 = () => {
  const { toggleMobileMenu, openAssessmentModal } = useCustomContext();

  return (
    <header className="relative w-full z-[999] bg-white border-b border-slate-100 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px]">
        <div className="flex flex-row items-center justify-between gap-3 h-[64px] sm:h-[70px] lg:h-[75px]">

          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center h-full">
            <Link href="/" className="relative flex items-center">
              <Image
                width={200}
                height={60}
                src="/assets/img/1to1tutoronline.webp"
                alt="1to1 TutorOnline"
                className="w-[150px] sm:w-[175px] md:w-[190px] object-contain"
                priority
              />
            </Link>
          </div>

          {/* Navigation Menu - Hidden on mobile/tablet, visible on xl+ */}
          <div className="hidden xl:flex flex-1 justify-center items-center w-full h-full px-4">
            <HeaderMenu menuStyle="" />
          </div>

          {/* Action Buttons - Hidden on mobile/tablet, visible on xl+ */}
          <div className="hidden xl:flex items-center gap-3">
            <button
              type="button"
              onClick={() => openAssessmentModal()}
              className="btn-secondary btn-sm"
            >
              <span>Book a Free Trial</span>
              <i className="fa-solid fa-arrow-right" />
            </button>

            <Link
              href="/sign-up"
              className="btn-primary btn-sm"
            >
              <span>Login / Register</span>
              <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
          {/* Mobile Menu Toggle - Visible below xl (1280px) */}
          <button
            type="button"
            className="flex xl:hidden shrink-0 items-center justify-center w-10 h-10 rounded-md bg-[var(--clr-theme-primary)]/5 text-[var(--clr-theme-primary)] hover:bg-[var(--clr-theme-primary)] hover:text-white transition-colors cursor-pointer border-0 outline-none"
            aria-label="Open Navigation Menu"
            onClick={toggleMobileMenu}
          >
            <i className="fa-solid fa-bars text-xl" />
          </button>

        </div>
      </div>
    </header>
  );
};

export default HeaderSection2;
