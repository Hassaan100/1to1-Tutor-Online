"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  getCurriculumMegaMenuData,
  slugifyCurriculumLevel,
  type MegaMenuLevel,
} from "@/components/curriculum/countries";

interface CurriculumMegaMenuProps {
  onNavigate?: () => void;
  isOpen?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export default function CurriculumMegaMenu({
  onNavigate,
  isOpen = false,
  onMouseEnter,
  onMouseLeave,
}: CurriculumMegaMenuProps) {
  const countries = useMemo(() => getCurriculumMegaMenuData(), []);

  const [activeCountryCode, setActiveCountryCode] = useState(
    countries[0]?.code ?? "",
  );

  const [activeLevelSlug, setActiveLevelSlug] = useState(
    countries[0]?.levels[0]?.slug ?? "",
  );

  const activeCountry =
    countries.find((country) => country.code === activeCountryCode) ??
    countries[0];

  const activeLevel =
    activeCountry?.levels.find((level) => level.slug === activeLevelSlug) ??
    activeCountry?.levels[0];

  if (!activeCountry || !activeLevel) {
    return null;
  }

  const selectCountry = (code: string) => {
    const country = countries.find((item) => item.code === code);

    setActiveCountryCode(code);
    setActiveLevelSlug(country?.levels[0]?.slug ?? "");
  };

  const panelState = isOpen
    ? "visible pointer-events-auto translate-y-0 opacity-100"
    : "invisible pointer-events-none translate-y-1 opacity-0";

  return (
    <div
      role="region"
      aria-label="Curriculum explorer"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`
        absolute
        left-1/2
        top-full
        z-[9999]

        w-[90vw]
        max-w-[1180px]

        -translate-x-1/2

        overflow-hidden

        rounded-xl
        sm:rounded-2xl

        border
        border-[#e3eaf0]

        bg-white

        shadow-[0_18px_45px_rgba(1,36,84,0.14)]

        transition-all
        duration-200

        ${panelState}
      `}
    >
      {/* =====================================================
          MAIN MEGA MENU
          ===================================================== */}

      <div
        className="
          grid
          grid-cols-1

          lg:grid-cols-[0.85fr_0.85fr_1.5fr]

          xl:grid-cols-[0.9fr_0.9fr_1.5fr]
        "
      >
        {/* =====================================================
            COUNTRIES
            ===================================================== */}

        <section
          className="
            min-w-0

            border-b
            border-[#e8edf2]

            px-4
            py-4

            sm:px-5
            sm:py-4

            lg:border-b-0
            lg:border-r

            lg:px-5
            lg:py-4

            xl:px-6
            xl:py-4
          "
        >
          {/* Heading */}

          <h3
            className="
              m-0

              text-[20px]!
              font-semibold
              leading-6

              text-[#012454]

              sm:text-[15px]!
              xl:text-[18px]!
            "
          >
            Countries
          </h3>

          <p
            className="
              mb-2
              mt-1

              text-[12px]
              leading-4

              text-[#8190a4]

              sm:text-[10px]!
              xl:text-[12px]!
            "
          >
            Select your country
          </p>

          {/* Countries Scroll */}

          <div
            className="
              max-h-[280px]

              overflow-y-auto
              overflow-x-hidden

              pr-1

              [scrollbar-width:thin]
              [scrollbar-color:#07b79a_transparent]

              [&::-webkit-scrollbar]:w-[5px]
              [&::-webkit-scrollbar-track]:bg-transparent
              [&::-webkit-scrollbar-thumb]:rounded-full
              [&::-webkit-scrollbar-thumb]:bg-[#07b79a]
            "
          >
            {countries.map((country) => {
              const selected = country.code === activeCountry.code;

              return (
                <button
                  key={country.code}
                  type="button"
                  aria-pressed={selected}
                  onMouseEnter={() => selectCountry(country.code)}
                  onFocus={() => selectCountry(country.code)}
                  onClick={() => selectCountry(country.code)}
                  className={`
                    flex
                    min-h-[46px]

                    w-full
                    items-center

                    gap-3

                    border-b
                    border-[#edf1f5]

                    text-left

                    transition-all
                    duration-150

                    ${
                      selected
                        ? `
                          border-l-[3px]
                          border-l-[#07B79A]

                          bg-[#eaf9f6]

                          pl-2

                          font-semibold
                          text-[#012454]
                        `
                        : `
                          my-[2px]
                          pl-3

                          font-medium
                          text-[#40516a]

                          hover:bg-[#f7fafc]
                          hover:text-[#012454]
                        `
                    }
                  `}
                >
                  <Image
                    src={country.flagImage}
                    alt=""
                    width={34}
                    height={22}
                    unoptimized
                    className="
                      h-[21px]
                      w-[32px]

                      shrink-0

                      rounded-[3px]

                      object-cover

                      shadow-sm
                    "
                  />

                  <span
                    className="
                      min-w-0
                      flex-1
                      truncate

                      text-[12px]!

                      sm:text-[12px]!

                      xl:text-[13px]!
                    "
                  >
                    {country.name}
                  </span>

                  <span
                    className="
                      shrink-0
                      pr-1

                      text-[18px]
                      leading-none

                      text-[#9aa8b7]
                    "
                  >
                    ›
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* =====================================================
            YEARS / LEVELS
            ===================================================== */}

        <section
          className="
            min-w-0

            border-b
            border-[#e8edf2]

            px-4
            py-4

            sm:px-5
            sm:py-4

            lg:border-b-0
            lg:border-r

            lg:px-5
            lg:py-4

            xl:px-6
            xl:py-4
          "
        >
          {/* Heading */}

          <h3
            className="
              m-0

              text-[20px]!
              font-semibold
              leading-6

              text-[#012454]

              sm:text-[15px]!
              xl:text-[18px]!
            "
          >
            {activeCountry.systemLabel}s
          </h3>

          <p
            className="
              mb-2
              mt-1

              text-[12px]
              leading-4

              text-[#8190a4]

              sm:text-[10px]!
              xl:text-[12px]!
            "
          >
            Select {activeCountry.systemLabel.toLowerCase()}
          </p>

          {/* Years Scroll */}

          <div
            className="
              max-h-[280px]

              overflow-y-auto
              overflow-x-hidden

              pr-1

              [scrollbar-width:thin]
              [scrollbar-color:#07b79a_transparent]

              [&::-webkit-scrollbar]:w-[5px]
              [&::-webkit-scrollbar-track]:bg-transparent
              [&::-webkit-scrollbar-thumb]:rounded-full
              [&::-webkit-scrollbar-thumb]:bg-[#07b79a]
            "
          >
            {activeCountry.levels.map((level: MegaMenuLevel) => {
              const selected = level.slug === activeLevel.slug;

              return (
                <button
                  key={level.slug}
                  type="button"
                  aria-pressed={selected}
                  onMouseEnter={() => setActiveLevelSlug(level.slug)}
                  onFocus={() => setActiveLevelSlug(level.slug)}
                  onClick={() => setActiveLevelSlug(level.slug)}
                  className={`
                      flex
                      min-h-[46px]

                      w-full
                      items-center

                      border-b
                      border-[#edf1f5]

                      text-left

                      
                      text-[12px]!

                      sm:text-[12px]!

                      xl:text-[13px]!

                      transition-all
                      duration-150

                      ${
                        selected
                          ? `
                            border-l-[3px]
                            border-l-[#07B79A]

                            bg-[#eaf9f6]

                            pl-2

                            font-semibold
                            text-[#012454]
                          `
                          : `
                            my-[2px]
                            pl-3

                            font-medium
                            text-[#40516a]

                            hover:bg-[#f7fafc]
                            hover:text-[#012454]
                          `
                      }
                    `}
                >
                  <span className="min-w-0 flex-1 truncate">{level.label}</span>

                  <span
                    className="
                        shrink-0
                        pr-1

                        text-[18px]
                        leading-none

                        text-[#9aa8b7]!
                      "
                  >
                    ›
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* =====================================================
            SUBJECTS
            ===================================================== */}

        <section
          className="
            min-w-0

            px-4
            py-4

            sm:px-5
            sm:py-4

            lg:px-5
            lg:py-4

            xl:px-6
            xl:py-4
          "
        >
          {/* Heading */}

          <h3
            className="
               m-0

              text-[20px]!
              font-semibold
              leading-6

              text-[#012454]

              sm:text-[15px]!
              xl:text-[18px]!
            "
          >
            Subjects
          </h3>

          <p
            className="
              mb-2
              mt-1

              text-[12px]
              leading-4

              text-[#8190a4]

              sm:text-[10px]!
              xl:text-[12px]!
            "
          >
            {activeLevel.label}
          </p>

          {/* Subjects Scroll */}

          <div
            className="
              grid

              grid-cols-1

              sm:grid-cols-2

              xl:grid-cols-3

              gap-x-6

              max-h-[280px]

              overflow-y-auto
              overflow-x-hidden

              pr-1

              [scrollbar-width:thin]
              [scrollbar-color:#07b79a_transparent]

              [&::-webkit-scrollbar]:w-[5px]
              [&::-webkit-scrollbar-track]:bg-transparent
              [&::-webkit-scrollbar-thumb]:rounded-full
              [&::-webkit-scrollbar-thumb]:bg-[#07b79a]
            "
          >
            {activeLevel.subjects.map((subject) => (
              <Link
                key={subject.slug}
                href={`/curriculum/${activeCountry.code}/worksheets/${subject.slug}/${slugifyCurriculumLevel(
                  activeLevel.label,
                )}`}
                onClick={() => onNavigate?.()}
                className="
                  flex

                  min-h-[40px]

                  items-center

                  border-b
                  border-[#edf1f5]

                  py-1

                 

                  font-normal
                  leading-5

                    text-[#40516a]!

                  underline
                  decoration-[#c2ccd6]
                  underline-offset-4

                  transition-colors
                  duration-150

                  hover:text-[#07B79A]!
                  hover:decoration-[#07B79A]!

                 
                      text-[12px]!

                      sm:text-[12px]!

                      xl:text-[13px]!
                "
              >
                {subject.title}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
