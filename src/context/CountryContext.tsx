"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { getCountry, CountryCurriculum } from "@/components/curriculum/countries";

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

export const CountryProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeCountry, setActiveCountryState] = useState<CountryCurriculum>(defaultCountry);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeCountry = async () => {
      // Priority 2: Saved Preference
      const savedCountryCode = localStorage.getItem("user-country");
      if (savedCountryCode) {
        const savedCountry = getCountry(savedCountryCode);
        if (savedCountry) {
          setActiveCountryState(savedCountry);
          setIsLoading(false);
          return;
        }
      }

      // Priority 3: IP Detection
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
        // Fallback gracefully without throwing a console.error that triggers the Next.js overlay
        console.warn("IP country detection failed or blocked by client. Falling back to default.");
      }

      // Priority 4: United Kingdom Default (already set by defaultCountry)
      setIsLoading(false);
    };

    initializeCountry();
  }, []);

  const setCountry = (code: string) => {
    const selectedCountry = getCountry(code);
    if (selectedCountry) {
      setActiveCountryState(selectedCountry);
      localStorage.setItem("user-country", code.toLowerCase());
    }
  };

  return (
    <CountryContext.Provider value={{ activeCountry, setCountry, isLoading }}>
      {children}
    </CountryContext.Provider>
  );
};
