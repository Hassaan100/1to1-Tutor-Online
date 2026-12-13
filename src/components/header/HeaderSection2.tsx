"use client";

import { FaArrowRight, FaBars } from "react-icons/fa6";
import Link from "next/link";
import HeaderMenu from "./HeaderMenu";
import { useCustomContext } from "@/context/context";
import Image from "next/image";

const HeaderSection2 = () => {
  const { toggleMobileMenu, openAssessmentModal } = useCustomContext();

  return (
    <header className="relative w-full z-[999] bg-white! border-b border-slate-100 [box-shadow:0_.125rem_.25rem_rgba(0,0,0,.075)]!">
      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! sm:px-6 lg:px-8 max-w-[1400px]">
        <div className="flex flex-row! items-center justify-between gap-4! h-[64px] sm:h-[70px] lg:h-[75px]">

          {/* Logo Section */}
          <div className="shrink-0! flex items-center h-full">
            <Link href="/" className="relative flex items-center">
              <Image
                width={200}
                height={60}
                src="/images/brand/logo.webp"
                alt="1to1 TutorOnline"
                className="w-[150px] sm:w-[175px] md:w-[190px] object-contain"
                priority
              />
            </Link>
          </div>

          {/* Navigation Menu - Hidden on mobile/tablet, visible on xl+ */}
          <div className="hidden xl:flex flex-1 justify-center items-center w-full h-full px-6!">
            <HeaderMenu menuStyle="" />
          </div>

          {/* Action Buttons - Hidden on mobile/tablet, visible on xl+ */}
          <div className="hidden xl:flex items-center gap-4!">
            <button
              type="button"
              onClick={() => openAssessmentModal()}
              className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! font-['Lexend',sans-serif]! font-bold! leading-[1.5]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! px-[18px]! py-[10px]! text-[14px]! rounded-[10px]! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]!"
            >
              <span>Book a Free Trial</span>
              <FaArrowRight className="align-[-0.125em]!" aria-hidden="true" />
            </button>

            <Link
              href="/sign-up"
              className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! font-['Lexend',sans-serif]! font-bold! leading-[1.5]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! px-[18px]! py-[10px]! text-[14px]! rounded-[10px]! [border:1px_solid_var(--clr-theme-primary,#012454)]! bg-[var(--clr-theme-primary,#012454)]! text-white! [box-shadow:0_10px_15px_-3px_rgba(1,36,84,0.25),0_4px_6px_-4px_rgba(1,36,84,0.25)]! hover:bg-[rgba(0,24,59,0.9294117647)]! hover:[border-color:rgba(0,24,59,0.9294117647)]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(1,36,84,0.197),0_8px_10px_-6px_rgba(1,36,84,0.35)]! focus-visible:[outline:3px_solid_rgba(1,36,84,0.4)]! focus-visible:[outline-offset:3px]!"
            >
              <span>Login / Register</span>
              <FaArrowRight className="align-[-0.125em]!" aria-hidden="true" />
            </Link>
          </div>
          {/* Mobile Menu Toggle - Visible below xl (1280px) */}
          <button
            type="button"
            className="flex xl:hidden shrink-0 items-center justify-center w-10 h-10 rounded-md bg-[var(--clr-theme-primary)]/5 text-[var(--clr-theme-primary)] hover:bg-[var(--clr-theme-primary)] hover:text-white transition-colors cursor-pointer [border:0]! outline-none"
            aria-label="Open Navigation Menu"
            onClick={toggleMobileMenu}
          >
            <FaBars className="text-xl align-[-0.125em]!" aria-hidden="true" />
          </button>

        </div>
      </div>
    </header>
  );
};

export default HeaderSection2;
