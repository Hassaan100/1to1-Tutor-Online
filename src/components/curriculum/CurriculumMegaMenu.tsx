"use client";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { useCountry } from "@/context/CountryContext";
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
  const { activeCountry: activeCountryContext, isLoading } = useCountry();
  const megaMenuData = useMemo(() => getCurriculumMegaMenuData(), []);
  const activeCountry = megaMenuData.find(c => c.code === activeCountryContext?.code) || megaMenuData[0];
  const [activeLevelSlug, setActiveLevelSlug] = useState(activeCountry?.levels[0]?.slug ?? "");

  useEffect(() => {
    if (activeCountry) {
      setActiveLevelSlug(activeCountry.levels[0]?.slug ?? "");
    }
  }, [activeCountry]);

  const activeLevel = activeCountry?.levels.find(level => level.slug === activeLevelSlug) ?? activeCountry?.levels[0];

  if (isLoading || !activeCountry || !activeLevel) return null;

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
      <div className="grid grid-cols-[1fr_2fr]">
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
