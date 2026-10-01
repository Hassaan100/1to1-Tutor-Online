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

          {/* Right Side - Spread out on mobile/tablet, Right on Desktop */}
          <div className="flex items-center justify-between lg:justify-end w-full lg:w-auto gap-2 sm:gap-4 flex-shrink-0 ml-auto h-full">

            {/* Dropdowns Group */}
            <div className="flex items-center gap-1 sm:gap-2 h-full">

              {/* Language */}
              <div className="flex items-center h-full scale-[0.85] sm:scale-95 lg:scale-100 origin-left lg:origin-right">
                <GoogleTranslate />
              </div>

              {/* Country */}
              <div className="flex items-center h-full scale-[0.85] sm:scale-95 lg:scale-100 origin-left lg:origin-right">
                <CountrySwitcher />
              </div>

              <Link
                href="/become-a-tutor"
                className="flex items-center justify-center h-full whitespace-nowrap text-[11px]! sm:text-[11px]! lg:text-[12px]! font-medium! text-white tracking-[0.5px]! transition-colors hover:text-gray-200"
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
