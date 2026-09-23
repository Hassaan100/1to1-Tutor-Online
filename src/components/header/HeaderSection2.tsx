"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import HeaderMenu from "./HeaderMenu";
import { useCustomContext } from "@/context/context";
import Image from "next/image";
import clsx from "clsx";
import { motion } from "framer-motion";

interface Props {
  variant?: boolean;
}

const HeaderSection2 = ({ variant }: Props) => {
  const { toggleMobileMenu } = useCustomContext();
  const headerRef = useRef<HTMLElement>(null);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className={clsx(
        "w-full z-[999] transition-all duration-300 bg-white border-b border-slate-100 shadow-sm",
        {
          "fixed top-0 left-0 animate-fadeInDown shadow-md": isSticky,
          "relative": !isSticky,
        }
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px]">
        <div className="flex flex-row items-center justify-between h-[70px] lg:h-[75px]">

          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center h-full">
            <Link href="/" className="relative flex items-center">
              <Image
                width={180}
                height={55}
                src="/assets/img/logo.webp"
                alt="1to1 TutorOnline"
                className="w-36 sm:w-44 object-contain"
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

            <motion.div
              initial="initial"
              whileHover="hover"
              variants={{
                initial: { scale: 1 },
                hover: { scale: 1.03 },
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Link
                href="/contact?trial=true"
                className="group relative inline-flex w-fit items-center justify-center gap-2 overflow-hidden bg-[var(--clr-theme-primary)]  px-5! py-1 text-[12px]! md:text-[13px]! lg:text-[14px]! font-bold text-white shadow-sm shadow-[#10386D]/10  tracking-wide "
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
              </Link>
            </motion.div>

            <motion.div
              initial="initial"
              whileHover="hover"
              variants={{
                initial: { scale: 1 },
                hover: { scale: 1.03 },
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Link
                href="/become-a-tutor"
                className="group relative inline-flex w-fit items-center justify-center gap-2 overflow-hidden bg-[var(--clr-theme-secondary)] px-5! py-1 text-[12px]! md:text-[13px]! lg:text-[14px]! font-bold text-white shadow-sm shadow-[#108E85]/10  tracking-wide "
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
                  {variant ? "Become a Tutor Now" : "Become a Tutor"}
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Toggle - Visible below xl */}
          <div
            className="flex xl:hidden items-center justify-center w-10 h-10 rounded-md bg-[var(--clr-theme-primary)]/5 text-[var(--clr-theme-primary)] hover:bg-[var(--clr-theme-primary)] hover:text-white transition-colors cursor-pointer ml-auto"
            role="button"
            tabIndex={0}
            onClick={toggleMobileMenu}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                toggleMobileMenu();
              }
            }}
          >
            <i className="fa-solid fa-bars text-xl"></i>
          </div>

        </div>
      </div>
    </header>
  );
};

export default HeaderSection2;
