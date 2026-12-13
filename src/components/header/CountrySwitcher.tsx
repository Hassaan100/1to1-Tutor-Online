"use client";

import { useCountry } from "@/context/CountryContext";
import Image from "next/image";
import { useState, useRef, useEffect, useMemo } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { createPortal } from "react-dom";
import PageLoader from "@/components/loaders/PageLoader";
import { usePathname, useRouter } from "next/navigation";
import {
  getAllCountryHomepages,
  getCountryKeyFromPath,
  countryHomepages,
  CountryHomepageData,
  defaultUkData,
  ISO_TO_COUNTRY_KEY,
} from "@/lib/country-routing";

export default function CountrySwitcher() {
  const { activeCountry, setCountry, isLoading } = useCountry();
  const [isOpen, setIsOpen] = useState(false);
  const [isChangingCountry, setIsChangingCountry] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const allCountries = useMemo(() => getAllCountryHomepages(), []);

  // Determine current active country configuration
  const currentCountry: CountryHomepageData = useMemo(() => {
    // 1. Check if on a country homepage path
    if (pathname) {
      const pathKey = getCountryKeyFromPath(pathname);
      if (pathKey && countryHomepages[pathKey]) {
        return countryHomepages[pathKey];
      }
    }
    // 2. Check activeCountry from context
    if (activeCountry?.code) {
      const key = ISO_TO_COUNTRY_KEY[activeCountry.code.toLowerCase()];
      if (key && countryHomepages[key]) {
        return countryHomepages[key];
      }
    }
    return defaultUkData;
  }, [pathname, activeCountry?.code]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (isLoading && !currentCountry) return null;

  const handleSelectCountry = (country: CountryHomepageData) => {
    setIsOpen(false);
    setIsChangingCountry(true);
    setCountry(country.countryCode);

    // If currently on a curriculum page, update the curriculum country parameter
    if (pathname && pathname.startsWith("/curriculum")) {
      const parts = pathname.split("/").filter(Boolean); // ['curriculum', 'us', 'biology']
      if (parts.length >= 3) {
        const currentSubject = parts[2];
        const search = typeof window !== "undefined" ? window.location.search : "";
        router.push(`/curriculum/${country.countryCode.toLowerCase()}/${currentSubject}${search}`);
      } else if (parts.length === 2) {
        router.push(`/curriculum/${country.countryCode.toLowerCase()}`);
      }
    } else {
      // Navigate directly to that country's homepage URL
      router.push(country.slug);
    }

    setTimeout(() => {
      setIsChangingCountry(false);
    }, 1000);
  };

  return (
    <>
      {isChangingCountry &&
        typeof document !== "undefined" &&
        createPortal(<PageLoader />, document.body)}
      <div className="relative z-[9999] inline-block text-left" ref={dropdownRef}>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-1.5 bg-transparent! py-1! text-[12.5px] xl:text-[13px] font-medium text-white! hover:text-white/80 whitespace-nowrap cursor-pointer transition-colors"
          id="country-menu-button"
          aria-expanded={isOpen}
          aria-haspopup="true"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Image
            src={currentCountry.flagImage}
            alt={currentCountry.countryName}
            width={20}
            height={14}
            className="h-3.5! w-5! object-cover rounded-[2px] shrink-0"
            unoptimized
          />
          <span className="whitespace-nowrap inline-block font-medium">
            {currentCountry.shortLabel}
          </span>
          <FaChevronDown
            className={`text-[9px] text-white/80 shrink-0 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div
            className="absolute left-0 lg:right-0 lg:left-auto z-[10000] mt-2! w-64 origin-top-left lg:origin-top-right rounded-md bg-white! shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none divide-y divide-gray-100"
            role="menu"
            aria-orientation="vertical"
            aria-labelledby="country-menu-button"
            tabIndex={-1}
          >
            <div className="py-1!" role="none">
              {allCountries.map((country) => {
                const isSelected = currentCountry.key === country.key;
                return (
                  <button
                    key={country.key}
                    className={`${
                      isSelected
                        ? "bg-slate-100 !text-gray-900 font-bold"
                        : "!text-gray-700 hover:bg-slate-50 font-medium"
                    } group flex w-full items-center justify-between px-3.5 py-2! text-xs sm:text-sm text-left transition-colors cursor-pointer`}
                    role="menuitem"
                    onClick={() => handleSelectCountry(country)}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Image
                        src={country.flagImage}
                        alt={country.countryName}
                        width={22}
                        height={15}
                        className="h-3.5! w-5! object-cover rounded-[2px] shrink-0"
                        unoptimized
                      />
                      <span className="font-bold text-[#012454] shrink-0">
                        {country.shortLabel}
                      </span>
                      <span className="text-slate-500 text-xs truncate">
                        {country.countryName}
                      </span>
                    </div>
                    {isSelected && (
                      <span className="text-[var(--clr-theme-secondary)] font-bold text-xs ml-2 shrink-0">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
