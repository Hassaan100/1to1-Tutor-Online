"use client";

import { useCountry } from "@/context/CountryContext";
import { countries } from "@/components/curriculum/countries";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import PageLoader from "@/components/loaders/PageLoader";

import { usePathname, useRouter } from "next/navigation";

export default function CountrySwitcher() {
  const { activeCountry, setCountry, isLoading } = useCountry();
  const [isOpen, setIsOpen] = useState(false);
  const [isChangingCountry, setIsChangingCountry] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (isLoading || !activeCountry) return null;

  const handleSelectCountry = (code: string) => {
    setIsOpen(false);
    setIsChangingCountry(true);
    setCountry(code);

    // If user is currently on a curriculum page (e.g. /curriculum/us/biology), switch to /curriculum/<newCode>/biology
    if (pathname && pathname.startsWith("/curriculum")) {
      const parts = pathname.split("/").filter(Boolean); // ['curriculum', 'us', 'biology']
      if (parts.length >= 3) {
        const currentSubject = parts[2];
        const search = typeof window !== "undefined" ? window.location.search : "";
        router.push(`/curriculum/${code.toLowerCase()}/${currentSubject}${search}`);
      } else if (parts.length === 2) {
        router.push(`/curriculum/${code.toLowerCase()}`);
      }
    }

    setTimeout(() => {
      setIsChangingCountry(false);
    }, 1200); // Show loader for 1.2s to simulate transition
  };

  return (
    <>
      {isChangingCountry && typeof document !== "undefined" && createPortal(<PageLoader />, document.body)}
      <div className="relative z-[9999] ml-1 inline-block text-left sm:ml-4" ref={dropdownRef}>
        <button
          type="button"
          className="inline-flex w-full items-center justify-center gap-x-1.5 rounded-md bg-transparent px-2 py-2 sm:px-3 sm:py-2 text-[12px] sm:text-sm font-semibold text-white hover:bg-white/10 whitespace-nowrap"
          id="country-menu-button"
          aria-expanded={isOpen}
          aria-haspopup="true"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Image
            src={activeCountry.flagImage}
            alt={activeCountry.name}
            width={24}
            height={16}
            className="h-4 w-6 object-cover rounded-[2px]"
            unoptimized
          />
          <span className="hidden whitespace-nowrap min-[400px]:inline">{activeCountry.name}</span>
          <i className={`fa-solid fa-chevron-down text-[10px] ml-1 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>

        {isOpen && (
          <div
            className="absolute left-0 lg:right-0 lg:left-auto z-[10000] mt-2 w-56 origin-top-left lg:origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
            role="menu"
            aria-orientation="vertical"
            aria-labelledby="country-menu-button"
            tabIndex={-1}
          >
            <div className="py-1" role="none">
              {countries.map((country) => (
                <button
                  key={country.code}
                  className={`${
                    activeCountry.code === country.code
                      ? "bg-gray-100 !text-gray-900 font-medium"
                      : "!text-gray-700 hover:bg-gray-50"
                  } group flex w-full items-center px-4 py-2 text-sm text-left`}
                  role="menuitem"
                  onClick={() => handleSelectCountry(country.code)}
                >
                  <Image
                    src={country.flagImage}
                    alt={country.name}
                    width={24}
                    height={16}
                    className="mr-3 h-4 w-6 object-cover rounded-[2px]"
                    unoptimized
                  />
                  <span className="!text-[#012454]">{country.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
