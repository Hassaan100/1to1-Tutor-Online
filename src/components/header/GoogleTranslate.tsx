"use client";

import { useEffect, useState, useRef } from "react";
import { FaGlobe, FaChevronDown } from "react-icons/fa6";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (options: object, elementId: string) => unknown;
      };
    };
  }
}

const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "ar", name: "عربي", flag: "🇸🇦" },
  { code: "ur", name: "اردو", flag: "🇵🇰" },
];

export default function GoogleTranslate() {
  const [activeLang, setActiveLang] = useState(languages[0]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: "en,ur,ar",
            autoDisplay: false,
          },
          "google_translate_element",
        );
        let attempts = 0;
        const setEnglishDefault = window.setInterval(() => {
          const languageSelect =
            document.querySelector<HTMLSelectElement>(".goog-te-combo");
          if (languageSelect) {
            const currentCode = languageSelect.value || "en";
            const match = languages.find(l => l.code === currentCode) || languages[0];
            setActiveLang(match);

            languageSelect.addEventListener("change", () => {
              const newCode = languageSelect.value || "en";
              const newMatch = languages.find(l => l.code === newCode) || languages[0];
              setActiveLang(newMatch);
            });
          }
          attempts += 1;
          if (attempts > 20) window.clearInterval(setEnglishDefault);
        }, 100);
      }
    };

    if (!document.querySelector('script[src*="translate.google.com"]')) {
      const script = document.createElement("script");
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    } else {
      if (window.googleTranslateElementInit) {
        window.googleTranslateElementInit();
      }
    }
    return () => {
      delete window.googleTranslateElementInit;
    };
  }, []);

  const changeLanguage = (lang: typeof languages[0]) => {
    setActiveLang(lang);
    setIsOpen(false);
    const googleSelect = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (googleSelect) {
      googleSelect.value = lang.code;
      googleSelect.dispatchEvent(new Event("change", { bubbles: true }));
    }
  };

  return (
    <>
      <div className="relative inline-block text-left z-[9999]" ref={dropdownRef}>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-1.5 bg-transparent! py-1! text-[12.5px] xl:text-[13px] font-medium text-white! hover:text-white/80 whitespace-nowrap cursor-pointer transition-colors"
          id="language-menu-button"
          aria-expanded={isOpen}
          aria-haspopup="true"
          onClick={() => setIsOpen(!isOpen)}
        >
          <FaGlobe className="text-[13px] text-white/90 shrink-0" />
          <span className="whitespace-nowrap inline-block font-medium">
            {activeLang?.name || "English"}
          </span>
          <FaChevronDown
            className={`text-[9px] text-white/80 shrink-0 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div
            className="absolute left-0 lg:right-0 lg:left-auto z-[10000] mt-2! w-48 origin-top-left lg:origin-top-right rounded-md bg-white! [box-shadow:0_1rem_3rem_rgba(0,0,0,.175)]! ring-1 ring-black ring-opacity-5 focus:outline-none"
            role="menu"
            aria-orientation="vertical"
            aria-labelledby="language-menu-button"
            tabIndex={-1}
          >
            <div className="py-1!" role="none">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  className={`${activeLang?.code === lang.code
                      ? "bg-gray-100 !text-gray-900 font-medium"
                      : "!text-gray-700 hover:bg-gray-50"
                    } group flex w-full items-center px-6! py-2! text-sm text-left`}
                  role="menuitem"
                  onClick={() => changeLanguage(lang)}
                >
                  <span className="text-[16px] mr-3 leading-none">{lang.flag}</span>
                  <span className="!text-[#012454]">{lang.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Hidden original google translate element */}
      <div id="google_translate_element" className="hidden" aria-hidden="true" />
    </>
  );
}
