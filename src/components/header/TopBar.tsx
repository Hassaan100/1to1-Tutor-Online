"use client";

import Link from "next/link";
import GoogleTranslate from "./GoogleTranslate";
import CountrySwitcher from "./CountrySwitcher";
import { useCountry } from "@/context/CountryContext";
import { FaPhone, FaEnvelope, FaUser } from "react-icons/fa6";

export default function TopBar() {
  const { activeCountry, isLoading } = useCountry();

  const phone = isLoading ? "+44 7538 023657" : activeCountry?.phone || "+44 7538 023657";
  const email = isLoading ? "info@1to1tutoronline.com" : activeCountry?.email || "info@1to1tutoronline.com";

  // clean phone number for tel link (remove non-digits except +)
  const telLink = `tel:${phone.replace(/[^\d+]/g, "")}`;

  return (
    <div className="min-h-[34px] text-[12px] [&_a]:text-white! [&_a:hover]:text-white/75! [&_i]:mr-[6px]! [&_i]:text-[11px]! relative z-[9999] bg-[var(--clr-theme-primary)]! border-b border-white/10 text-white!">
      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! sm:px-6 lg:px-8 max-w-[1400px]">
        <div className="flex items-center justify-between min-h-[38px] py-1! lg:py-0">
          {/* Left Contact - Hidden on Mobile and Tablet */}
          <div className="hidden lg:flex items-center gap-6! xl:gap-5 whitespace-nowrap shrink-0">
            <a
              href={telLink}
              className="inline-flex items-center gap-2! text-[12.5px] xl:text-[13px] font-medium text-white! hover:text-white/80 transition-colors"
            >
              <FaPhone className="text-[11px] text-white/90 shrink-0" />
              <span>{phone}</span>
            </a>

            <span className="h-3.5 w-px bg-white/20 shrink-0" aria-hidden="true" />

            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2! text-[12.5px] xl:text-[13px] font-medium text-white! hover:text-white/80 transition-colors"
            >
              <FaEnvelope className="text-[12px] text-white/90 shrink-0" />
              <span>{email}</span>
            </a>
          </div>

          {/* Right Controls Bar - Language | Country | Become a Tutor */}
          <div className="flex items-center justify-between w-full lg:w-auto lg:justify-end gap-4! sm:gap-4 shrink-0 lg:ml-auto">
            {/* Language Switcher */}
            <div className="flex items-center">
              <GoogleTranslate />
            </div>

            <span className="h-3.5 w-px bg-white/20 shrink-0" aria-hidden="true" />

            {/* Country Switcher */}
            <div className="flex items-center">
              <CountrySwitcher />
            </div>

            <span className="h-3.5 w-px bg-white/20 shrink-0" aria-hidden="true" />

            {/* Become a Tutor */}
            <div className="flex items-center">
              <Link
                href="/become-a-tutor"
                className="inline-flex items-center gap-2! text-[12.5px] xl:text-[13px] font-medium text-white! hover:text-white/80 transition-colors whitespace-nowrap"
              >
                <FaUser className="text-[11px] text-white/90 shrink-0" />
                <span>Become a Tutor</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
