"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CountryCurriculum,
  CurriculumSubject,
  curriculumSubjects,
} from "@/components/curriculum/countries";
import {
  FaDna,
  FaFlask,
  FaBookOpen,
  FaAtom,
  FaCalculator,
  FaBolt,
  FaSearch,
  FaArrowRight,
  FaGraduationCap,
  FaTimes,
  FaChevronDown,
  FaCheck,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { useCustomContext } from "@/context/context";

import {
  useGetCurriculumSubjectQuery,
  usePrefetch,
} from "@/store/api/apiSlice";

export interface ITopic {
  code?: string;
  name: string;
  description?: string;
}

export interface ICategory {
  categoryName: string;
  topics: ITopic[];
}

export interface ILevel {
  levelNumber: string;
  levelLabel: string;
  levelSlug: string;
  shortCode?: string;
  description?: string;
  categories: ICategory[];
}

export interface ICurriculumData {
  countryCode: string;
  countryName: string;
  subjectSlug: string;
  subjectName: string;
  systemLabel: string;
  description?: string;
  levels: ILevel[];
}

interface Props {
  country: CountryCurriculum;
  subject: CurriculumSubject;
  initialData?: {
    available: boolean;
    data?: ICurriculumData;
    message?: string;
  } | null;
}

const subjectIcons: Record<string, React.ReactNode> = {
  biology: <FaDna className="text-emerald-500" />,
  chemistry: <FaFlask className="text-purple-500" />,
  english: <FaBookOpen className="text-amber-500" />,
  "general-science": <FaAtom className="text-cyan-500" />,
  mathematics: <FaCalculator className="text-blue-500" />,
  physics: <FaBolt className="text-orange-500" />,
};

// IXL Grade Tab Color Palette
const levelColorMap: Record<string, string> = {
  p: "#00A3E0",
  "pre-k": "#00A3E0",
  k: "#E5A93C",
  kindergarten: "#E5A93C",
  "1": "#5CB85C",
  "2": "#F4511E",
  "3": "#039BE5",
  "4": "#8E24AA",
  "5": "#00897B",
  "6": "#FB8C00",
  "7": "#2E7D32",
  "8": "#3949AB",
  "9": "#C2185B",
  "10": "#5E35B1",
  "11": "#1E88E5",
  "12": "#6D4C41",
  "13": "#455A64",
  // Class & Year Palette
  ji: "#00A3E0",
  "junior-infants": "#00A3E0",
  si: "#E5A93C",
  "senior-infants": "#E5A93C",
  ty: "#5E35B1",
  "transition-year": "#5E35B1",
  "1st": "#5CB85C",
  "2nd": "#F4511E",
  "3rd": "#039BE5",
  "4th": "#8E24AA",
  "5th": "#00897B",
  "6th": "#FB8C00",
  "7th": "#2E7D32",
  "8th": "#3949AB",
  "9th": "#C2185B",
  "10th": "#5E35B1",
  "11th": "#1E88E5",
  "12th": "#6D4C41",
  "1y": "#2E7D32",
  "2y": "#3949AB",
  "3y": "#C2185B",
  "4y": "#5E35B1",
  "5y": "#1E88E5",
  "6y": "#6D4C41",
};

const defaultPalette: string[] = [
  "#5CB85C",
  "#F4511E",
  "#039BE5",
  "#8E24AA",
  "#00897B",
  "#FB8C00",
  "#2E7D32",
  "#3949AB",
  "#C2185B",
  "#5E35B1",
  "#1E88E5",
  "#6D4C41",
];

function getFullGradeName(numStr: string, systemLabel: string = "Grade"): string {
  const cleaned = numStr.trim().toLowerCase();
  if (cleaned === "p" || cleaned === "pre-k") return "Pre-K";
  if (cleaned === "k" || cleaned === "kindergarten") return "Kindergarten";
  if (cleaned === "ji" || cleaned === "junior-infants") return "Junior Infants";
  if (cleaned === "si" || cleaned === "senior-infants") return "Senior Infants";
  if (cleaned === "ty" || cleaned === "transition-year") return "Transition Year";
  if (/class|year|infant/i.test(numStr)) return numStr;

  const n = parseInt(numStr, 10);
  if (isNaN(n)) return numStr;

  if (systemLabel.toLowerCase() === "year") {
    return `Year ${n}`;
  }

  if (systemLabel.toLowerCase() === "class") {
    return `Class ${n}`;
  }

  const ordinalWords: Record<number, string> = {
    1: "First Grade",
    2: "Second Grade",
    3: "Third Grade",
    4: "Fourth Grade",
    5: "Fifth Grade",
    6: "Sixth Grade",
    7: "Seventh Grade",
    8: "Eighth Grade",
    9: "Ninth Grade",
    10: "Tenth Grade",
    11: "Eleventh Grade",
    12: "Twelfth Grade",
    13: "Thirteenth Grade",
  };

  return ordinalWords[n] || `Grade ${n}`;
}

export default function IXLSubjectWorkspace({
  country,
  subject,
}: Props) {
  const { openAssessmentModal } = useCustomContext();
  const prefetchSubject = usePrefetch("getCurriculumSubject");

  // RTK Query: Cached, fast, and auto-managed loading states
  const {
    data: rtkResponse,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetCurriculumSubjectQuery(
    { country: country.code, subject: subject.slug },
    {
      refetchOnFocus: false,
      refetchOnReconnect: false,
    }
  );

  const curriculumData = rtkResponse?.available ? rtkResponse.data : null;
  const isAvailable = Boolean(rtkResponse?.available && curriculumData?.levels && curriculumData.levels.length > 0);
  const isBusy = isLoading || isFetching;

  const [activeLevelSlug, setActiveLevelSlug] = useState<string>("");
  const [hoveredLevelSlug, setHoveredLevelSlug] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<{
    topic: ITopic;
    category: string;
    level: string;
    indexNumber: number;
  } | null>(null);

  // Helper to find a level by query param or slug
  const findLevelByParam = useCallback((levels: ILevel[], param: string | null) => {
    if (!param || !levels || levels.length === 0) return null;
    const p = param.trim().toLowerCase();
    const pSlug = p.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return (
      levels.find(
        (l) =>
          l.levelNumber.toLowerCase() === p ||
          l.levelSlug.toLowerCase() === p ||
          l.levelSlug.toLowerCase() === pSlug ||
          l.levelLabel.toLowerCase() === p ||
          l.levelSlug.toLowerCase() === `grade-${p}` ||
          l.levelSlug.toLowerCase() === `year-${p}` ||
          (l.shortCode && l.shortCode.toLowerCase() === p)
      ) || null
    );
  }, []);

  // Sync activeLevelSlug when curriculumData loads or URL grade param changes
  useEffect(() => {
    if (curriculumData?.levels && curriculumData.levels.length > 0) {
      const urlGrade =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("grade")
          : null;
      const matched = findLevelByParam(curriculumData.levels, urlGrade);
      if (matched) {
        setActiveLevelSlug(matched.levelSlug);
      } else if (
        !activeLevelSlug ||
        !curriculumData.levels.some((l) => l.levelSlug === activeLevelSlug)
      ) {
        const first = curriculumData.levels[0];
        if (first) setActiveLevelSlug(first.levelSlug);
      }
    }
  }, [curriculumData, activeLevelSlug, findLevelByParam]);

  const handleLevelSelect = (lvl: ILevel) => {
    setActiveLevelSlug(lvl.levelSlug);
    setSearchQuery("");
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("grade", lvl.levelNumber || lvl.levelSlug);
      window.history.replaceState({}, "", url.toString());
    }
  };

  // Country educational system label (Grade, Year, Class)
  const currentSystemLabel = useMemo(() => {
    return (curriculumData?.systemLabel || country.systemLabel || "Grade").trim();
  }, [curriculumData?.systemLabel, country.systemLabel]);

  // Mobile Dropdown state & outside click handler
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const mobileDropdownRef = React.useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        mobileDropdownRef.current &&
        !mobileDropdownRef.current.contains(e.target as Node)
      ) {
        setIsMobileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Top subject switcher horizontal scroller with navigation arrows
  const subjectScrollRef = React.useRef<HTMLDivElement | null>(null);
  const activeSubjectRef = React.useRef<HTMLAnchorElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkSubjectScroll = useCallback(() => {
    const el = subjectScrollRef.current;
    if (!el) return;
    const hasOverflow = el.scrollWidth > el.clientWidth + 4;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    checkSubjectScroll();
    const el = subjectScrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkSubjectScroll, { passive: true });
    window.addEventListener("resize", checkSubjectScroll);
    return () => {
      el.removeEventListener("scroll", checkSubjectScroll);
      window.removeEventListener("resize", checkSubjectScroll);
    };
  }, [checkSubjectScroll]);

  // Ensure active subject is visible on load/switch
  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;
    if (activeSubjectRef.current && subjectScrollRef.current) {
      activeSubjectRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
      timer = setTimeout(checkSubjectScroll, 300);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [subject.slug, checkSubjectScroll]);

  const scrollSubjects = (direction: "left" | "right") => {
    if (!subjectScrollRef.current) return;
    const offset = direction === "left" ? -220 : 220;
    subjectScrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  const activeLevel = useMemo(() => {
    if (!curriculumData?.levels || curriculumData.levels.length === 0)
      return null;
    return (
      curriculumData.levels.find((l) => l.levelSlug === activeLevelSlug) ||
      curriculumData.levels[0]
    );
  }, [curriculumData, activeLevelSlug]);

  // Total topics count in current level
  const totalTopicsCount = useMemo(() => {
    if (!activeLevel) return 0;
    return activeLevel.categories.reduce(
      (acc, cat) => acc + (cat.topics?.length || 0),
      0
    );
  }, [activeLevel]);

  // Filtered categories based on search query with alphabet prefix support
  const filteredCategories = useMemo(() => {
    if (!activeLevel || !Array.isArray(activeLevel.categories)) return [];

    // Ensure every category has an alphabet prefix (e.g., A. B. C. ...) if not already present
    const normalizedCategories: ICategory[] = activeLevel.categories.map((cat, idx) => {
      const rawName = (cat.categoryName || "").trim();
      // If it already starts with an alphabet prefix like "A. ", "B. ", keep it as is
      if (/^[A-Z]\.\s*/i.test(rawName)) {
        return cat;
      }

      // Check if topics have a code prefix like "A.1", "B.2"
      const codeMatch = cat.topics?.find((t) => t.code)?.code?.match(/^([A-Z]+)[.\-_]/i);
      const letter = codeMatch && codeMatch[1] ? codeMatch[1].toUpperCase() : String.fromCharCode(65 + idx);

      return {
        ...cat,
        categoryName: `${letter}. ${rawName}`,
      };
    });

    if (!searchQuery.trim()) return normalizedCategories;

    const q = searchQuery.toLowerCase().trim();
    return normalizedCategories
      .map((cat) => {
        const matchingTopics = cat.topics.filter(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            t.code?.toLowerCase().includes(q) ||
            t.description?.toLowerCase().includes(q)
        );
        const matchesCategoryName = cat.categoryName.toLowerCase().includes(q);

        if (matchesCategoryName) return cat;
        if (matchingTopics.length > 0) {
          return {
            ...cat,
            topics: matchingTopics,
          };
        }
        return null;
      })
      .filter((cat): cat is ICategory => cat !== null);
  }, [activeLevel, searchQuery]);

  // Get color for a level
  const getLevelColor = (lvl: ILevel, idx: number) => {
    const key = (lvl.shortCode || lvl.levelNumber).toLowerCase();
    return levelColorMap[key] || defaultPalette[idx % defaultPalette.length] || "#012454";
  };

  const activeColor = useMemo(() => {
    if (!activeLevel || !curriculumData?.levels) return "#012454";
    const idx = curriculumData.levels.findIndex((l) => l.levelSlug === activeLevel.levelSlug);
    return getLevelColor(activeLevel, idx);
  }, [activeLevel, curriculumData]);

  return (
    <main className="min-h-screen bg-[#fafcff] text-[#222222]">
      {/* =========================================================================
          HERO HEADER BANNER (Identical layout to Country Curriculum page)
      ========================================================================== */}
      <section className="relative border-b border-slate-200/80 bg-white! py-4! sm:py-5!">
        <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! max-w-7xl sm:px-6 lg:px-8">
          {/* Breadcrumb */}


          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4! sm:gap-4">
            <div className="relative flex h-10 w-14 sm:h-11 sm:w-16 shrink-0 items-center justify-center overflow-hidden! rounded-lg [border:1px_solid_#dee2e6]! border-slate-200 bg-slate-50 shadow-2xs">
              <Image
                src={country.flagImage}
                alt={`${country.name} flag`}
                width={64}
                height={44}
                className="h-full! w-full! object-cover"
                unoptimized
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#108E85]/10 px-2.5 py-0.5 mb-1! mt-0!">
                <span className="h-1.5 w-1.5 rounded-full bg-[#108E85]" />
                <span className="text-[10px]! font-bold uppercase! tracking-wider text-[#108E85]">
                  National & International Curriculum
                </span>
              </div>
              <h1 className="mt-3! text-xl! sm:text-2xl! lg:text-3xl! font-bold tracking-tight text-[#10386D] leading-tight mb-3! ">
                {subject.title} Curriculum
              </h1>
              <p className="max-w-2xl text-xs sm:text-sm leading-relaxed text-slate-600 mb-0! mt-0!">
                {country.curriculum}. Explore our interactive {subject.title} topics and topics mapped to {country.name} {country.systemLabel.toLowerCase()} levels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          TOP 6 SUBJECT SWITCHER PILLS BAR WITH SCROLL ARROWS
      ========================================================================== */}
      <section className="border-b border-slate-200/80 bg-white! py-2! sm:py-2.5 shadow-xs relative">
        <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! max-w-7xl sm:px-6 lg:px-8">
          <div className="relative flex items-center">
            {/* Left Scroll Navigation Arrow */}
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => scrollSubjects("left")}
                className="absolute left-0 z-30 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-[#012454] hover:bg-[#02316e] active:bg-[#011c40] text-white! [border:1px_solid_#dee2e6]! border-[#012454] shadow-md transition-all cursor-pointer"
                aria-label="Scroll subjects left"
              >
                <FaChevronLeft className="text-[10px] sm:text-xs text-white!" />
              </button>
            )}

            {/* Scrollable Subjects Track (Never justify-center on mobile/tablet to avoid clipping 1st subject) */}
            <div
              ref={subjectScrollRef}
              className="flex items-center gap-2! sm:gap-2.5 overflow-x-auto [scrollbar-width:none] py-1! w-full justify-start scroll-smooth px-1!"
            >
              {curriculumSubjects.map((s) => {
                const isActive = s.slug === subject.slug;
                const gradeQuery = activeLevel ? `?grade=${activeLevel.levelNumber || activeLevel.levelSlug}` : "";
                return (
                  <Link
                    key={s.slug}
                    ref={isActive ? activeSubjectRef : undefined}
                    href={`/curriculum/${country.code}/${s.slug}${gradeQuery}`}
                    prefetch={true}
                    onMouseEnter={() => {
                      prefetchSubject({ country: country.code, subject: s.slug });
                    }}
                    className={`inline-flex shrink-0 items-center gap-2! rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 ${isActive
                      ? "bg-[#012454] text-white! shadow-md ring-2 ring-[#07B79A]/40"
                      : "bg-white! text-[#012454] [border:1px_solid_#dee2e6]! border-slate-200 hover:border-[#07B79A] hover:text-[#07B79A] hover:bg-[#f2faf8] shadow-2xs"
                      }`}
                  >
                    <span className={isActive ? "text-[#07B79A]" : "text-slate-500"}>
                      {subjectIcons[s.slug]}
                    </span>
                    <span className="whitespace-nowrap">{s.title}</span>
                  </Link>
                );
              })}
            </div>

            {/* Right Scroll Navigation Arrow */}
            {canScrollRight && (
              <button
                type="button"
                onClick={() => scrollSubjects("right")}
                className="absolute right-0 z-30 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-[#012454] hover:bg-[#02316e] active:bg-[#011c40] text-white! [border:1px_solid_#dee2e6]! border-[#012454] shadow-md transition-all cursor-pointer"
                aria-label="Scroll subjects right"
              >
                <FaChevronRight className="text-[10px] sm:text-xs text-white!" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================================
          MAIN WORKSPACE (100% TRUE IXL LAYOUT)
      ========================================================================== */}
      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! max-w-7xl py-8 sm:px-6 lg:px-8">
        {isBusy ? (
          /* =========================================================================
             FAST 1-2S SKELETON LOADER
          ========================================================================== */
          <div className="space-y-6 animate-pulse">
            <div className="flex items-center justify-between border-b border-slate-200 pb-6!">
              <div className="space-y-2">
                <div className="h-7 w-64 rounded-[0.375rem]! bg-slate-200" />
                <div className="h-4 w-40 rounded-[0.375rem]! bg-slate-100" />
              </div>
              <div className="h-10 w-48 rounded-full bg-slate-200" />
            </div>

            <div className="flex gap-4! sm:gap-4">
              {/* Vertical tabs skeleton */}
              <div className="hidden md:block w-12 sm:w-14 shrink-0 space-y-2 py-2!">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="h-11 w-full rounded-full bg-slate-200" />
                ))}
              </div>

              {/* Topics masonry skeleton */}
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="p-6! rounded-xl [border:1px_solid_#dee2e6]! border-slate-200 bg-white! space-y-3">
                    <div className="h-5 w-3/4 rounded-[0.375rem]! bg-slate-200" />
                    <div className="space-y-2 pt-2!">
                      <div className="h-3.5 w-full rounded-[0.375rem]! bg-slate-100" />
                      <div className="h-3.5 w-5/6 rounded-[0.375rem]! bg-slate-100" />
                      <div className="h-3.5 w-4/6 rounded-[0.375rem]! bg-slate-100" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : isError ? (
          /* =========================================================================
             ERROR STATE WITH RETRY BUTTON
          ========================================================================== */
          <div className="relative overflow-hidden! [border:1px_solid_#dee2e6]! border-red-200 bg-red-50/50 p-8 text-center! sm:p-12 rounded-2xl">
            <h3 className="text-xl font-bold text-red-900">Failed to load curriculum data</h3>
            <p className="mt-2! text-sm text-red-700 max-w-md mx-auto!">
              We couldn&apos;t retrieve the curriculum details at this moment. Please check your connection and try again.
            </p>
            <button
              onClick={() => refetch()}
              className="mt-6 inline-flex items-center gap-2! rounded-full bg-[#012454] px-6 py-2.5 text-sm font-semibold text-white! [box-shadow:0_.5rem_1rem_rgba(0,0,0,.15)]! hover:bg-[#07B79A] transition-colors"
            >
              Retry Loading
            </button>
          </div>
        ) : !isAvailable || !curriculumData || !curriculumData.levels || curriculumData.levels.length === 0 ? (
          /* =========================================================================
             COMING SOON STATE (When data is not yet in MongoDB)
          ========================================================================== */
          <div className="relative overflow-hidden! [border:1px_solid_#dee2e6]! border-slate-200 bg-white! p-8 text-center! [box-shadow:0_.125rem_.25rem_rgba(0,0,0,.075)]! sm:p-14">
            <div className="mx-auto! flex h-20 w-20 items-center justify-center rounded-3xl bg-[#e6fbf6] text-3xl shadow-inner text-[#07B79A]">
              {subjectIcons[subject.slug] || <FaAtom />}
            </div>

            <div className="mt-6 inline-flex items-center gap-2! rounded-full bg-amber-50 px-6! py-1.5 text-xs font-bold uppercase! tracking-wider text-amber-800 [border:1px_solid_#dee2e6]! border-amber-200">
              <span className="h-2 w-2 rounded-full bg-amber-500 " />
              <span>Curriculum Scope in Progress</span>
            </div>

            <h2 className="mt-6! font-['DM Sans'] text-3xl! font-bold tracking-tight text-[#012454] sm:text-4xl">
              {country.name} {subject.title} Curriculum
            </h2>
            <p className="mt-2! font-['DM Sans'] text-xl! font-medium text-[#07B79A]">
              Coming Soon
            </p>

            <p className="mt-6! mx-auto! max-w-xl font-['Inter'] text-sm! leading-relaxed text-slate-600 sm:text-base">
              We are currently indexing the complete {country.name} curriculum
              objectives for {subject.title}. You can request a custom learning
              plan or explore our available subjects.
            </p>

            <div className="mt-8 flex flex-wrap! items-center justify-center gap-6!">
              <button
                type="button"
                onClick={() =>
                  openAssessmentModal({
                    country: country.name,
                    subject: subject.title,
                  })
                }
                className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_var(--clr-theme-primary,#012454)]! bg-[var(--clr-theme-primary,#012454)]! text-white! [box-shadow:0_10px_15px_-3px_rgba(1,36,84,0.25),0_4px_6px_-4px_rgba(1,36,84,0.25)]! hover:bg-[rgba(0,24,59,0.9294117647)]! hover:[border-color:rgba(0,24,59,0.9294117647)]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(1,36,84,0.197),0_8px_10px_-6px_rgba(1,36,84,0.35)]! focus-visible:[outline:3px_solid_rgba(1,36,84,0.4)]! focus-visible:[outline-offset:3px]!"
              >
                <span>Request Custom Lesson Plan</span>
                <FaGraduationCap className="text-sm" />
              </button>
            </div>
          </div>
        ) : (
          /* =========================================================================
             IXL EXACT SIDEBAR-ATTACHED LAYOUT WITH MASONRY MULTI-COLUMNS
          ========================================================================== */
          <div className="relative flex items-start gap-4! sm:gap-4">
            {/* =========================================================================
                LEFT SIDE: IXL INTEGRATED VERTICAL TABS (DESKTOP ONLY)
            ========================================================================== */}
            <aside className="hidden md:block sticky top-20 z-30 w-12 sm:w-14 shrink-0 select-none">
              <div className="flex flex-col gap-2! py-2!">
                {curriculumData.levels.map((lvl, idx) => {
                  const isSelected = lvl.levelSlug === activeLevelSlug;
                  const isHovered = lvl.levelSlug === hoveredLevelSlug;
                  const badgeText = lvl.shortCode || lvl.levelNumber;
                  const tabColor = getLevelColor(lvl, idx);
                  const fullName =
                    lvl.levelLabel && !lvl.levelLabel.toLowerCase().startsWith("grade ")
                      ? lvl.levelLabel
                      : getFullGradeName(
                        lvl.levelNumber || badgeText,
                        curriculumData.systemLabel
                      );

                  return (
                    <div
                      key={lvl.levelSlug}
                      className="relative h-11 w-full flex items-center justify-center"
                      onMouseEnter={() => setHoveredLevelSlug(lvl.levelSlug)}
                      onMouseLeave={() => setHoveredLevelSlug(null)}
                    >
                      {/* Interactive Tab Capsule - Enlarged font & floating pill */}
                      <button
                        type="button"
                        onClick={() => handleLevelSelect(lvl)}
                        style={{
                          backgroundColor: tabColor,
                          width: isHovered
                            ? "220px"
                            : isSelected
                              ? "calc(100% + 20px)"
                              : "100%",
                          maxWidth: "none",
                          zIndex: isHovered ? 9999 : isSelected ? 20 : 10,
                          boxShadow: isHovered
                            ? "0 10px 25px -3px rgba(0, 0, 0, 0.35), 0 4px 6px -4px rgba(0, 0, 0, 0.15)"
                            : isSelected
                              ? "0 3px 8px rgba(0, 0, 0, 0.22)"
                              : "none",
                        }}
                        className={`absolute left-0 top-0! h-11 flex items-center text-white! font-bold transition-all duration-200 cursor-pointer overflow-hidden! ${isHovered
                          ? "rounded-full px-6! justify-start pointer-events-auto"
                          : isSelected
                            ? "rounded-full justify-center px-2! font-extrabold ring-2 ring-white/50 shadow-md"
                            : "rounded-full justify-center px-2! opacity-90 hover:opacity-100"
                          }`}
                        aria-label={lvl.levelLabel}
                        aria-current={isSelected ? "true" : undefined}
                      >
                        {/* Tab badge circle/text with increased font size */}
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center font-['DM Sans'] text-lg! sm:text-xl! font-black tracking-tight leading-none">
                          {badgeText}
                        </span>

                        {/* Full Grade Name on Hover (e.g., '1  First Grade' or 'P  Pre-K') */}
                        {isHovered ? (
                          <span className="ml-2.5 whitespace-nowrap font-['Inter'] text-[14px]! font-bold tracking-tight text-white! animate-fadeIn">
                            {fullName}
                          </span>
                        ) : null}
                      </button>
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* =========================================================================
                RIGHT SIDE: CONTENT (FULL-WIDTH ON MOBILE, ATTACHED ON DESKTOP)
            ========================================================================== */}
            <div className="min-w-0 flex-1 [border:1px_solid_#dee2e6]! border-slate-200/90 p-6! sm:p-6 md:p-8 lg:p-10 shadow-xs min-h-[600px] bg-white! rounded-2xl">
              {activeLevel && (
                <div>
                  {/* =====================================================================
                      MOBILE LEVEL DROPDOWN SELECTOR (< md screens only)
                  ====================================================================== */}
                  <div ref={mobileDropdownRef} className="md:hidden relative mb-12!">
                    <div className="mb-1! flex items-center justify-between px-1!">
                      <span className="text-[10px] font-bold uppercase! tracking-wider text-slate-500">
                        Select {currentSystemLabel}:
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsMobileDropdownOpen((prev) => !prev)}
                      className="w-full flex items-center justify-between rounded-xl bg-white! [border:1px_solid_#dee2e6]! border-slate-200 px-3.5 py-2.5 shadow-2xs hover:border-[#07B79A] transition-all cursor-pointer text-left"
                      aria-expanded={isMobileDropdownOpen}
                      aria-label={`Select ${currentSystemLabel}`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          style={{ backgroundColor: activeColor }}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black text-white! shadow-xs"
                        >
                          {activeLevel.shortCode || activeLevel.levelNumber}
                        </span>
                        <div className="truncate">
                          <span className="block text-xs font-bold text-[#012454] truncate">
                            {activeLevel.levelLabel}
                          </span>
                          <span className="block text-[10px] text-slate-400 font-medium">
                            Tap to switch {currentSystemLabel.toLowerCase()}
                          </span>
                        </div>
                      </div>

                      <FaChevronDown
                        className={`text-xs text-slate-400 transition-transform duration-200 shrink-0 ${isMobileDropdownOpen ? "rotate-180 text-[#07B79A]" : ""
                          }`}
                      />
                    </button>

                    {/* Dropdown Menu List */}
                    {isMobileDropdownOpen && (
                      <div className="absolute left-0 top-full mt-1.5 w-full z-50 max-h-64 overflow-y-auto rounded-xl [border:1px_solid_#dee2e6]! border-slate-200 bg-white! p-1.5 shadow-xl [scrollbar-width:thin]">
                        {curriculumData.levels.map((lvl, idx) => {
                          const isSelected = lvl.levelSlug === activeLevelSlug;
                          const badgeText = lvl.shortCode || lvl.levelNumber;
                          const tabColor = getLevelColor(lvl, idx);

                          return (
                            <button
                              key={lvl.levelSlug}
                              type="button"
                              onClick={() => {
                                handleLevelSelect(lvl);
                                setIsMobileDropdownOpen(false);
                              }}
                              className={`w-full flex items-center justify-between rounded-lg px-2.5 py-2! text-xs font-medium transition-colors cursor-pointer ${isSelected
                                ? "bg-[#e6fbf6] text-[#07B79A] font-bold"
                                : "text-slate-700 hover:bg-slate-50 hover:text-[#012454]"
                                }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <span
                                  style={{ backgroundColor: tabColor }}
                                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-black text-white!"
                                >
                                  {badgeText}
                                </span>
                                <span>{lvl.levelLabel}</span>
                              </div>

                              {isSelected && <FaCheck className="text-xs text-[#07B79A]" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  {/* IXL Header: Big Title + Top-Right Assessment Button */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 ">
                    <div>
                      <h1
                        style={{ color: activeColor }}
                        className="font-['DM Sans']! text-2xl! font-bold tracking-tight sm:text-2xl` lg:text-[36px]! leading-tight "
                      >
                        {activeLevel.levelLabel} <span className="text-[var(--clr-theme-secondary)] font-['DM Sans']! font-bold!">{subject.title} </span>
                      </h1>
                      <p className="mt-1.5 font-['Inter'] text-sm leading-relaxed text-slate-600 max-w-2xl">
                        {activeLevel.description ||
                          `Explore complete ${activeLevel.levelLabel} ${subject.title} topics and interactive learning objectives. Select any topic to practice with expert 1-to-1 tutors.`}
                      </p>
                    </div>

                    {/* Top Right: Book a Free Assessment CTA button */}
                    <div className="shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          openAssessmentModal({
                            country: country.name,
                            subject: subject.title,
                            grade: activeLevel?.levelLabel,
                          })
                        }
                        className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]! py-3! text-[14px]! font-bold"
                      >
                        <span>Need help with {activeLevel.levelLabel}?</span>
                        <FaArrowRight className="text-sm!  transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>

                  {/* Search bar inside active level */}
                  <div className="mt-6 flex flex-wrap! items-center justify-between gap-6!">
                    <div className="relative w-full max-w-sm">
                      <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                      <input
                        type="text"
                        placeholder={`Search ${activeLevel.levelLabel} topics...`}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full [border:1px_solid_#dee2e6]! border-slate-200 bg-[#f8fbff] py-2! pl-9 pr-8 text-xs font-medium text-[#012454] placeholder-slate-400 focus:border-[#07B79A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#07B79A]/20 transition-all shadow-2xs"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery("")}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          <FaTimes className="text-xs" />
                        </button>
                      )}
                    </div>

                    <div className="text-xs font-semibold text-slate-500">
                      Showing <span className="font-bold text-[#012454]">{totalTopicsCount}</span> topics
                    </div>
                  </div>

                  {/* =========================================================================
                      IXL TOPICS VIEW: CSS MULTI-COLUMNS (NO EMPTY GAPS / NO BLANK SPACES)
                  ========================================================================== */}
                  <div className="mt-8">
                    {filteredCategories.length === 0 ? (
                      <div className="py-12 text-center! rounded-2xl bg-[#f8fbff] [border:1px_solid_#dee2e6]! border-slate-100">
                        <p className="text-sm font-semibold text-slate-600">
                          No topics found matching &quot;{searchQuery}&quot;.
                        </p>
                        <button
                          type="button"
                          onClick={() => setSearchQuery("")}
                          className="mt-2! text-xs font-bold text-[#07B79A] hover:underline cursor-pointer"
                        >
                          Clear search filter
                        </button>
                      </div>
                    ) : (
                      /* CSS Multi-Columns flow ensures natural top-to-bottom continuous fit with 0 gaps */
                      <div className="columns-1 md:columns-2 lg:columns-3 gap-x-10 [column-fill:_balance]">
                        {filteredCategories.map((category) => (
                          <div
                            key={category.categoryName}
                            className="break-inside-avoid mb-8 flex flex-col"
                          >
                            {/* Category Title: e.g. A. Reading Foundations */}
                            <h3 className="font-['DM Sans'] text-[18px]! font-bold text-[var(--clr-theme-secondary)]! tracking-wide border-b-2 border-slate-100 pb-2! mb-4! flex items-center justify-between lg:text-[22px]! ">
                              <span className="lg:font-bold! ">{category.categoryName}</span>
                            </h3>

                            {/* topics Plain List */}
                            <ul className="m-0! p-0! list-none space-y-1.5">
                              {category.topics.map((topic, topicIdx) => {
                                const indexNum = topicIdx + 1;
                                return (
                                  <li key={topic.name + topicIdx}>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setSelectedTopic({
                                          topic,
                                          category: category.categoryName,
                                          level: activeLevel.levelLabel,
                                          indexNumber: indexNum,
                                        })
                                      }
                                      className="group flex items-start gap-2.5 text-left w-full cursor-pointer py-1! transition-all"
                                    >
                                      {/* Number */}
                                      <span className="w-5 shrink-0 font-['Inter'] text-sm! font-bold text-[#07B79A] pt-0.5 group-hover:text-[#012454] transition-colors">
                                        {indexNum}
                                      </span>

                                      {/* Topic Title */}
                                      <span className="font-['Inter'] text-[14px]! leading-snug text-[#223548] group-hover:text-[#07B79A] group-hover:underline underline-offset-3 transition-colors">
                                        {topic.name}
                                      </span>
                                    </button>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* =========================================================================
          IXL-STYLE topic PREVIEW MODAL ON CLICK
      ========================================================================== */}
      {selectedTopic && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 p-6! backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-xl overflow-hidden! [border:1px_solid_#dee2e6]! border-slate-200 bg-white! p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedTopic(null)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors cursor-pointer"
            >
              <FaTimes className="text-xs" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-2! border-b border-slate-100 pb-4!">
              <span className="text-xs font-bold uppercase! tracking-wider text-[var(--clr-theme-secondary)]">
                Topic Preview
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-xs font-semibold text-slate-500">
                {selectedTopic.level} · {subject.title}
              </span>
            </div>

            {/* Modal Body */}
            <div className="mt-6!">
              <span className="text-xs font-bold font-mono text-slate-400">
                {selectedTopic.category} · #{selectedTopic.indexNumber}
              </span>
              <h3 className="mt-1! font-['DM Sans'] text-sm! md:text-lg! lg:text-2xl! font-bold text-[#012454]">
                {selectedTopic.topic.name}
              </h3>

              {selectedTopic.topic.description && (
                <div className="mt-6! bg-[#f8fbff] p-6! [border:1px_solid_#dee2e6]! border-blue-100/60">
                  <p className="text-[11px]! lg:text-[14px]! font-bold uppercase! tracking-wider text-[#012454]">
                    Curriculum Learning Objective:
                  </p>
                  <p className="mt-1.5 font-['Inter'] text-[10px]! lg:text-[14px]! leading-relaxed text-slate-700">
                    {selectedTopic.topic.description}
                  </p>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-end gap-4! pt-6! border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedTopic(null)}
                className="w-full sm:w-auto rounded-full [border:1px_solid_#dee2e6]! border-slate-200 px-12! py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => {
                  const topicData = selectedTopic;
                  setSelectedTopic(null);
                  openAssessmentModal({
                    country: country.name,
                    subject: subject.title,
                    grade: topicData.level,
                    category: topicData.category,
                    topic: topicData.topic.name,
                  });
                }}
                className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]! w-full sm:w-auto"
              >
                <span>Book 1-to-1 Lesson on this topic</span>
                <FaGraduationCap className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
