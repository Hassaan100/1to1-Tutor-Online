"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { getCountry, CountryCurriculum } from "@/components/curriculum/countries";
import {
  COUNTRY_COOKIE_NAME,
  getCountryKeyFromPath,
  countryHomepages,
  ISO_TO_COUNTRY_KEY,
  CountryKey,
} from "@/lib/country-routing";

interface CountryContextType {
  activeCountry: CountryCurriculum;
  setCountry: (code: string) => void;
  isLoading: boolean;
}

const defaultCountry = getCountry("gb") as CountryCurriculum;

const CountryContext = createContext<CountryContextType>({
  activeCountry: defaultCountry,
  setCountry: () => {},
  isLoading: true,
});

export const useCountry = () => useContext(CountryContext);

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));
  if (!match) return null;
  const parts = match.split("=");
  return parts.length > 1 && parts[1] !== undefined ? decodeURIComponent(parts[1]) : null;
}

function setCookie(name: string, value: string, maxAge = 31536000) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(
    value
  )}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export const CountryProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeCountry, setActiveCountryState] = useState<CountryCurriculum>(defaultCountry);
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const initializeCountry = async () => {
      // Priority 1: Current URL Path (if user navigated directly to a country homepage)
      if (pathname) {
        const pathKey = getCountryKeyFromPath(pathname);
        if (pathKey) {
          const hpData = countryHomepages[pathKey];
          if (hpData) {
            const matchedCountry = getCountry(hpData.countryCode);
            if (matchedCountry) {
              setActiveCountryState(matchedCountry);
              setIsLoading(false);
              return;
            }
          }
        }
      }

      // Priority 2: Saved Manual Preference (Cookie first, then localStorage)
      const savedPref = getCookie(COUNTRY_COOKIE_NAME) || localStorage.getItem(COUNTRY_COOKIE_NAME);
      if (savedPref) {
        // savedPref may be a key (usa) or code (us)
        const cleanPref = savedPref.toLowerCase();
        const targetKey = ISO_TO_COUNTRY_KEY[cleanPref] || cleanPref;
        const hp = targetKey in countryHomepages ? countryHomepages[targetKey as CountryKey] : undefined;
        const countryCode = hp?.countryCode || savedPref;
        const savedCountry = getCountry(countryCode);
        if (savedCountry) {
          setActiveCountryState(savedCountry);
          setIsLoading(false);
          return;
        }
      }

      // Priority 3: Client-side IP Detection for first-time visitors on '/'
      try {
        const res = await fetch("https://ipapi.co/json/");
        if (res.ok) {
          const data = await res.json();
          const ipCountryCode = data.country_code?.toLowerCase();
          if (ipCountryCode) {
            const detectedCountry = getCountry(ipCountryCode);
            if (detectedCountry) {
              setActiveCountryState(detectedCountry);
              setIsLoading(false);
              return;
            }
          }
        }
      } catch (error) {
        // Fallback quietly without noisy errors
      }

      // Priority 4: United Kingdom Default (gb)
      setIsLoading(false);
    };

    initializeCountry();
  }, [pathname]);

  const setCountry = (code: string) => {
    const selectedCountry = getCountry(code);
    if (selectedCountry) {
      setActiveCountryState(selectedCountry);
      const cleanCode = code.toLowerCase();
      const countryKey = ISO_TO_COUNTRY_KEY[cleanCode] || cleanCode;
      setCookie(COUNTRY_COOKIE_NAME, countryKey);
      try {
        localStorage.setItem(COUNTRY_COOKIE_NAME, countryKey);
      } catch (e) {
        // Local storage might be disabled
      }
    }
  };

  return (
    <CountryContext.Provider value={{ activeCountry, setCountry, isLoading }}>
      {children}
    </CountryContext.Provider>
  );
};
