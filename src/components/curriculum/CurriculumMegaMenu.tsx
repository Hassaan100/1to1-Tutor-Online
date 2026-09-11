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

  if (!activeCountry || !activeLevel) return null;

  const selectCountry = (code: string) => {
    const country = countries.find((item) => item.code === code);
    setActiveCountryCode(code);
    setActiveLevelSlug(country?.levels[0]?.slug ?? "");
  };

  const panelState = isOpen
    ? "visible pointer-events-auto translate-y-0 opacity-100"
    : "invisible pointer-events-none translate-y-2 opacity-0";
  const listItem =
    "flex min-h-[54px] w-full items-center border-b border-[#e8edf2] text-left !text-[12px] !font-medium leading-5 text-[b#0000] transition-colors duration-150 hover:text-[#012454]";
  const heading = "m-0 !text-[16px] !font-semibold leading-6 text-[#012454]";

  return (
    <div
      className={`absolute left-1/2 top-30 z-[120] h-[450px] w-[min(1240px,calc(100vw-32px))] -translate-x-1/2 overflow-hidden rounded-[20px] border border-[#e3eaf0] bg-white shadow-[0_24px_60px_rgba(1,36,84,0.16)] transition-all duration-200 ${panelState}`}
      role="region"
      aria-label="Curriculum explorer"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* <div className="flex min-h-[98px] items-center justify-between border-b border-[#e8edf2] px-8 py-5">
        <div className="flex items-center gap-5">
          <div className="flex h-[54px] w-[54px] items-center justify-center rounded-[15px] bg-[#012454] text-[26px] text-white shadow-[0_8px_18px_rgba(1,36,84,0.18)]">
            <span aria-hidden="true">▣</span>
          </div>
          <div>
            <p className="m-0 text-[14px] font-bold uppercase tracking-[0.12em] text-[#07B79A]">Explore by curriculum</p>
            <p className="m-0 mt-1 text-[20px] font-bold leading-7 text-[#012454]">Find the right learning path</p>
          </div>
        </div>
        <p className="m-0 hidden text-[16px] text-[#71829a] lg:block">Choose a country, level, and subject to begin learning.</p>
        <Link href="/curriculum" onClick={() => onNavigate?.()} className="flex shrink-0 items-center gap-2 rounded-[14px] bg-[#eaf0f8] px-6 py-4 text-[16px] font-bold text-[#012454] transition-colors hover:bg-[#dce7f3]">
          View all <span aria-hidden="true">→</span>
        </Link>
      </div> */}

      <div className="grid grid-cols-[1fr_1fr_1.7fr]">
        <section className="min-w-0 border-r border-[#e8edf2] px-8 py-7">
          <div className={heading}>Countries</div>
          <p className="mb-4 mt-1 text-[14px] text-[#8190a4]">
            Select your country
          </p>
          <div className="max-h-[380px] overflow-y-auto pr-3 [scrollbar-color:#aeb8c2_transparent] [scrollbar-width:thin]">
            {countries.map((country) => {
              const selected = country.code === activeCountry.code;
              return (
                <button
                  key={country.code}
                  type="button"
                  onMouseEnter={() => selectCountry(country.code)}
                  onFocus={() => selectCountry(country.code)}
                  onClick={() => selectCountry(country.code)}
                  className={`${listItem} gap-3 ${selected ? "border-l-4 border-[#07B79A] bg-[#eaf9f6] pl-3 font-bold text-[#012454]" : "pl-4"}`}
                  aria-pressed={selected}
                >
                  <Image
                    src={country.flagImage}
                    alt=""
                    width={38}
                    height={25}
                    className="h-[25px] w-[38px] shrink-0 rounded-[4px] object-cover shadow-sm"
                    unoptimized
                  />
                  <span className="truncate">{country.name}</span>
                  <span className="ml-auto text-[25px] font-normal leading-none text-[#8b9aab]">
                    ›
                  </span>
                </button>
              );
            })}
          </div>
          {/* <p className="m-0 mt-4 text-[15px] font-bold text-[#7b8ca2]">
            More countries ({countries.length}) <span className="ml-1">⌄</span>
          </p> */}
        </section>

        <section className="min-w-0 border-r border-[#e8edf2] px-8 py-7">
          <div className={heading}>{activeCountry.systemLabel}s</div>
          <p className="mb-4 mt-1 text-[14px] text-[#8190a4]">
            Select {activeCountry.systemLabel.toLowerCase()}
          </p>
          <div className="max-h-[380px] overflow-y-auto pr-3 [scrollbar-color:#aeb8c2_transparent] [scrollbar-width:thin]">
            {activeCountry.levels.map((level: MegaMenuLevel) => {
              const selected = level.slug === activeLevel.slug;
              return (
                <button
                  key={level.slug}
                  type="button"
                  onMouseEnter={() => setActiveLevelSlug(level.slug)}
                  onFocus={() => setActiveLevelSlug(level.slug)}
                  onClick={() => setActiveLevelSlug(level.slug)}
                  className={`${listItem} ${selected ? "border-l-4 border-[#07B79A] bg-[#eaf9f6] pl-4 font-bold text-[#012454]" : "pl-5"}`}
                  aria-pressed={selected}
                >
                  {level.label}
                  <span className="ml-auto text-[25px] font-normal leading-none text-[#8b9aab]">
                    ›
                  </span>
                </button>
              );
            })}
          </div>
          {/* <p className="m-0 mt-4 text-[15px] font-bold text-[#7b8ca2]">
            More {activeCountry.systemLabel.toLowerCase()}s (
            {activeCountry.levels.length}) <span className="ml-1">⌄</span>
          </p> */}
        </section>

        <section className="min-w-0 px-8 py-7">
          <div className={heading}>Subjects</div>
          <p className="mb-4 mt-1 text-[14px] text-[#8190a4]">
            {activeLevel.label}
          </p>
          <div className="grid max-h-[380px] grid-cols-3 gap-x-10 overflow-y-auto pr-3 [scrollbar-color:#aeb8c2_transparent] [scrollbar-width:thin]">
            {activeLevel.subjects.map((subject) => (
              <Link
                key={subject.slug}
                href={`/curriculum/${activeCountry.code}/worksheets/${subject.slug}/${slugifyCurriculumLevel(activeLevel.label)}`}
                onClick={() => onNavigate?.()}
                className="flex min-h-[49px] items-start! text-[14px]! font-normal! leading-5 text-[#40516a] underline! decoration-[#b8c4d0] underline-offset-4 transition-colors hover:text-[#07B79A]! hover:decoration-[#07B79A]!"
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
