"use client";

import { useEffect, useState } from "react";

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

const GoogleTranslate = () => {
  const [language, setLanguage] = useState("en");

  const languageFlags: Record<string, string> = {
    en: "🇬🇧",
    ur: "🇵🇰",
    ar: "🇸🇦",
  };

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
          const englishOption =
            languageSelect &&
            Array.from(languageSelect.options).find(
              (option) => option.value === "en",
            );
          if (languageSelect) {
            const defaultOption = englishOption || languageSelect.options[0];
            if (defaultOption) {
              defaultOption.textContent = "English";
              languageSelect.value = defaultOption.value;
              languageSelect.selectedIndex = defaultOption.index;
            }
            setLanguage(languageSelect.value || "en");
            languageSelect.blur();
            languageSelect.addEventListener("change", () => {
              setLanguage(languageSelect.value || "en");
            });
          }
          if (languageSelect && (englishOption || languageSelect.options[0])) {
            window.clearInterval(setEnglishDefault);
          }
          attempts += 1;
          if (attempts > 20) window.clearInterval(setEnglishDefault);
        }, 100);
      }
    };

    if (!document.querySelector('script[src*="translate.google.com"]')) {
      const script = document.createElement("script");
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    } else {
      window.googleTranslateElementInit();
    }

    return () => {
      delete window.googleTranslateElementInit;
    };
  }, []);

  const changeLanguage = (value: string) => {
    setLanguage(value);
    const googleSelect =
      document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (googleSelect) {
      googleSelect.value = value;
      googleSelect.dispatchEvent(new Event("change", { bubbles: true }));
    }
  };

  return (
    <div className="google-translate-wrap" aria-label="Language selector">
      <span className="google-translate-flag" aria-hidden="true">
        {languageFlags[language] || "🌐"}
      </span>
      <select
        value={language}
        onChange={(event) => changeLanguage(event.target.value)}
        aria-label="Select language"
      >
        <option value="en">English</option>
        <option value="ar">Arabic</option>
        <option value="ur">Urdu</option>
      </select>

      <div id="google_translate_element" aria-hidden="true" />
    </div>
  );
};

export default GoogleTranslate;
