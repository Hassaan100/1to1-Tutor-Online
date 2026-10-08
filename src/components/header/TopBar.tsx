"use client";

import Link from "next/link";
import GoogleTranslate from "./GoogleTranslate";
import CountrySwitcher from "./CountrySwitcher";
import { useCountry } from "@/context/CountryContext";




export default function TopBar() {
  const { activeCountry, isLoading } = useCountry();

  const phone = isLoading ? "+1 (234) 567-890" : activeCountry?.phone || "+1 (234) 567-890";
  const email = isLoading ? "info@1to1TutorOnline.com" : activeCountry?.email || "info@1to1TutorOnline.com";

  // clean phone number for tel link (remove non-digits except +)
  const telLink = `tel:${phone.replace(/[^\d+]/g, "")}`;

  return (
    <div className="site-topbar relative z-[9999]">
      <div className="container">
        <div className="flex flex-row items-center justify-between min-h-[40px] py-1.5 lg:py-0 gap-4">
          {/* Left Contact - Hidden on Mobile and Tablet */}
          <div className="hidden lg:flex items-center gap-5 whitespace-nowrap flex-shrink-0">
            <a
              href={telLink}
              className="inline-flex items-center gap-1.5 md:gap-2 text-[11px]! sm:text-[11px]! lg:text-[12px]! font-medium! text-white tracking-[0.5px]! cursor-pointer  leading-none hover:text-gray-200 transition-colors"
            >
              <i className="fa-solid fa-phone text-[10px] md:text-[12px]" />
              <span>{phone}</span>
            </a>
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-1.5 md:gap-2 text-[11px]! sm:text-[11px]! lg:text-[12px]! font-medium! text-white tracking-[0.5px]! cursor-pointer  leading-none hover:text-gray-200 transition-colors"
            >
              <i className="fa-solid fa-envelope text-[10px] md:text-[12px]" />
              <span>{email}</span>
            </a>
          </div>

          {/* Controls Bar: On Mobile: Left (Language & Country) & Right (Become a Tutor) */}
          <div className="flex items-center justify-between w-full lg:w-auto lg:justify-end gap-2 sm:gap-4 flex-shrink-0 lg:ml-auto h-full">
            {/* Left Side: Language & Country Switcher */}
            <div className="flex items-center gap-1 sm:gap-2 h-full">
              {/* Language */}
              <div className="flex items-center h-full">
                <GoogleTranslate />
              </div>

              {/* Country */}
              <div className="flex items-center h-full">
                <CountrySwitcher />
              </div>
            </div>

            {/* Right Side: Become a Tutor with Underline */}
            <div className="flex items-center h-full shrink-0 ml-auto lg:ml-2">
              <Link
                href="/become-a-tutor"
                className="flex items-center justify-center h-full whitespace-nowrap text-[11px]! sm:text-[11px]! lg:text-[12px]! font-medium! text-white underline underline-offset-3 decoration-white/90 hover:decoration-white tracking-[0.5px]! transition-colors hover:text-gray-200"
              >
                Become a Tutor
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
