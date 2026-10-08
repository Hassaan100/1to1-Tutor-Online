"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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
} from "react-icons/fa";
import { useCustomContext } from "@/context/context";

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
  initialData: {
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

  const n = parseInt(numStr, 10);
  if (isNaN(n)) return numStr;

  if (systemLabel.toLowerCase() === "year") {
    return `Year ${n}`;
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
  initialData,
}: Props) {
  const { openAssessmentModal } = useCustomContext();
  const [curriculumData, setCurriculumData] = useState<ICurriculumData | null>(
    initialData?.available && initialData.data ? initialData.data : null
  );
  const [isAvailable, setIsAvailable] = useState<boolean>(
    Boolean(initialData?.available)
  );
  const [loading, setLoading] = useState(false);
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
    return (
      levels.find(
        (l) =>
          l.levelNumber.toLowerCase() === p ||
          l.levelSlug.toLowerCase() === p ||
          l.levelSlug.toLowerCase() === `grade-${p}` ||
          l.levelSlug.toLowerCase() === `year-${p}` ||
          (l.shortCode && l.shortCode.toLowerCase() === p)
      ) || null
    );
  }, []);

  // Fetch client-side if initialData is not provided or when country/subject changes
  useEffect(() => {
    let isMounted = true;
    async function loadCurriculum() {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/curriculum?country=${country.code}&subject=${subject.slug}`
        );
        if (!res.ok) throw new Error("API error");
        const json = await res.json();
        if (isMounted) {
          if (json.available && json.data) {
            setCurriculumData(json.data);
            setIsAvailable(true);
            const urlGrade =
              typeof window !== "undefined"
                ? new URLSearchParams(window.location.search).get("grade")
                : null;
            const matched = findLevelByParam(json.data.levels, urlGrade);
            if (matched) {
              setActiveLevelSlug(matched.levelSlug);
            } else if (json.data.levels?.length > 0) {
              setActiveLevelSlug(json.data.levels[0].levelSlug);
            }
          } else {
            setCurriculumData(null);
            setIsAvailable(false);
          }
        }
      } catch (err) {
        console.error("Failed to load curriculum:", err);
        if (isMounted) {
          setIsAvailable(false);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    if (initialData?.available && initialData.data) {
      setCurriculumData(initialData.data);
      setIsAvailable(true);
      const urlGrade =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("grade")
          : null;
      const matched = findLevelByParam(initialData.data.levels, urlGrade);
      if (matched) {
        setActiveLevelSlug(matched.levelSlug);
      } else if (initialData.data.levels?.[0]) {
        setActiveLevelSlug(initialData.data.levels[0].levelSlug);
      }
    } else {
      loadCurriculum();
    }

    return () => {
      isMounted = false;
    };
  }, [country.code, subject.slug, initialData, findLevelByParam]);

  // Set default / persisted level when levels load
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
        const firstLevel = curriculumData.levels[0];
        if (firstLevel) {
          setActiveLevelSlug(firstLevel.levelSlug);
        }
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

  // Filtered categories based on search query
  const filteredCategories = useMemo(() => {
    if (!activeLevel) return [];
    if (!searchQuery.trim()) return activeLevel.categories;

    const q = searchQuery.toLowerCase().trim();
    return activeLevel.categories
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
          TOP 6 SUBJECT SWITCHER PILLS BAR (BREADCRUMB REMOVED)
      ========================================================================== */}
      <section className="border-b border-slate-200/80 bg-white px-4 py-3 sm:px-6 lg:px-8 shadow-xs">
        <div className="container mx-auto max-w-7xl flex items-center justify-center sm:justify-start">
          <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto [scrollbar-width:none] py-1 w-full justify-start sm:justify-center lg:justify-start">
            {curriculumSubjects.map((s) => {
              const isActive = s.slug === subject.slug;
              const gradeQuery = activeLevel ? `?grade=${activeLevel.levelNumber || activeLevel.levelSlug}` : "";
              return (
                <Link
                  key={s.slug}
                  href={`/curriculum/${country.code}/${s.slug}${gradeQuery}`}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 ${isActive
                    ? "bg-[#012454] text-white shadow-md ring-2 ring-[#07B79A]/40"
                    : "bg-white text-[#012454] border border-slate-200 hover:border-[#07B79A] hover:text-[#07B79A] hover:bg-[#f2faf8] shadow-2xs"
                    }`}
                >
                  <span className={isActive ? "text-[#07B79A]" : "text-slate-500"}>
                    {subjectIcons[s.slug]}
                  </span>
                  <span>{s.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          MAIN WORKSPACE (100% TRUE IXL LAYOUT)
      ========================================================================== */}
      <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {loading ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center p-12 text-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#07B79A] border-t-transparent" />
            <p className="mt-4 text-sm font-semibold text-[#012454]">
              Loading {country.name} {subject.title} topics...
            </p>
          </div>
        ) : !isAvailable || !curriculumData || !curriculumData.levels || curriculumData.levels.length === 0 ? (
          /* =========================================================================
             COMING SOON STATE (When data is not yet in MongoDB)
          ========================================================================== */
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-14">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#e6fbf6] text-3xl shadow-inner text-[#07B79A]">
              {subjectIcons[subject.slug] || <FaAtom />}
            </div>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 border border-amber-200">
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping" />
              <span>Curriculum Scope in Progress</span>
            </div>

            <h2 className="mt-4 font-['Oswald'] text-3xl font-bold tracking-tight text-[#012454] sm:text-4xl">
              {country.name} {subject.title} Curriculum
            </h2>
            <p className="mt-2 font-['Oswald'] text-xl font-medium text-[#07B79A]">
              Coming Soon
            </p>

            <p className="mt-4 mx-auto max-w-xl font-['Inter'] text-sm leading-relaxed text-slate-600 sm:text-base">
              We are currently indexing the complete {country.name} curriculum
              objectives for {subject.title}. You can request a custom learning
              plan or explore our available subjects.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <motion.div
                initial="initial"
                whileHover="hover"
                variants={{
                  initial: { scale: 1 },
                  hover: { scale: 1.02 },
                }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <button
                  type="button"
                  onClick={() =>
                    openAssessmentModal({
                      country: country.name,
                      subject: subject.title,
                    })
                  }
                  className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden bg-[var(--clr-theme-primary)] px-7 py-3 text-sm font-bold text-white shadow-md shadow-[#10386D]/15 cursor-pointer rounded-none!"
                >
                  <motion.span
                    variants={{
                      initial: { scaleX: 0, transformOrigin: "left" },
                      hover: { scaleX: 1, transformOrigin: "left" },
                    }}
                    transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute inset-0 bg-[var(--clr-theme-secondary)]"
                  />
                  <span className="relative z-10 flex items-center gap-2.5">
                    <FaGraduationCap />
                    <span>Request Custom Lesson Plan</span>
                  </span>
                </button>
              </motion.div>
            </div>
          </div>
        ) : (
          /* =========================================================================
             IXL EXACT SIDEBAR-ATTACHED LAYOUT WITH MASONRY MULTI-COLUMNS
          ========================================================================== */
          <div className="relative flex items-start">
            {/* =========================================================================
                LEFT SIDE: IXL INTEGRATED VERTICAL TABS (ENLARGED GRADE NUMBERS)
            ========================================================================== */}
            <aside className="sticky top-20 z-30 w-12 sm:w-14 shrink-0 select-none">
              <div className="flex flex-col gap-1.5 py-2">
                {curriculumData.levels.map((lvl, idx) => {
                  const isSelected = lvl.levelSlug === activeLevelSlug;
                  const isHovered = lvl.levelSlug === hoveredLevelSlug;
                  const badgeText = lvl.shortCode || lvl.levelNumber;
                  const tabColor = getLevelColor(lvl, idx);
                  const fullName = getFullGradeName(
                    lvl.levelNumber || badgeText,
                    curriculumData.systemLabel
                  );

                  return (
                    <div
                      key={lvl.levelSlug}
                      className="relative h-11 w-full"
                      onMouseEnter={() => setHoveredLevelSlug(lvl.levelSlug)}
                      onMouseLeave={() => setHoveredLevelSlug(null)}
                    >
                      {/* Interactive Tab Capsule - Enlarged font & floating pill */}
                      <button
                        type="button"
                        onClick={() => handleLevelSelect(lvl)}
                        style={{
                          backgroundColor: tabColor,
                          width: isHovered ? "220px" : isSelected ? "52px" : "44px",
                          maxWidth: "none",
                          zIndex: isHovered ? 9999 : isSelected ? 20 : 10,
                          boxShadow: isHovered
                            ? "0 10px 25px -3px rgba(0, 0, 0, 0.35), 0 4px 6px -4px rgba(0, 0, 0, 0.15)"
                            : isSelected
                              ? "0 2px 5px rgba(0, 0, 0, 0.15)"
                              : "none",
                        }}
                        className={`absolute left-0 top-0 h-11 flex items-center text-white font-bold transition-all duration-200 cursor-pointer overflow-hidden ${isHovered
                          ? "rounded-full pl-3.5 pr-4 pointer-events-auto"
                          : isSelected
                            ? "rounded-l-full pl-3 font-extrabold ring-1 ring-white/20"
                            : "rounded-l-full opacity-90 hover:opacity-100 pl-2.5 "
                          }`}
                        aria-label={lvl.levelLabel}
                        aria-current={isSelected ? "true" : undefined}
                      >
                        {/* Tab badge circle/text with increased font size */}
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center font-['Oswald'] text-lg! sm:text-xl! font-black tracking-tight leading-none">
                          {badgeText}
                        </span>

                        {/* Full Grade Name on Hover (e.g., '1  First Grade' or 'P  Pre-K') */}
                        {isHovered ? (
                          <span className="ml-2.5 whitespace-nowrap font-['Inter'] text-[14px]! font-bold tracking-tight text-white animate-fadeIn">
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
                RIGHT SIDE: CONTENT ATTACHED DIRECTLY WITH LEFT SHADOW
            ========================================================================== */}
            <div className="min-w-0 flex-1 border-l border-slate-200/90 pl-6 sm:pl-8 lg:pl-10 shadow-[-8px_0_18px_-6px_rgba(0,0,0,0.04)] min-h-[600px] bg-white rounded-r-2xl py-6 pr-6 sm:pr-8">
              {activeLevel && (
                <div>
                  {/* IXL Header: Big Title + Top-Right Assessment Button */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
                    <div>
                      <h1
                        style={{ color: activeColor }}
                        className="font-['Oswald']! text-2xl! font-bold tracking-tight sm:text-3xl` lg:text-[42px]! leading-tight"
                      >
                        {activeLevel.levelLabel} <span className="text-[var(--clr-theme-secondary)] font-['Oswald']!">{subject.title} </span>
                      </h1>
                      <p className="mt-1.5 font-['Inter'] text-sm leading-relaxed text-slate-600 max-w-2xl">
                        {activeLevel.description ||
                          `Explore complete ${activeLevel.levelLabel} ${subject.title} skills and interactive learning objectives. Select any skill to practice with expert 1-to-1 tutors.`}
                      </p>
                    </div>

                    {/* Top Right: Book a Free Assessment CTA button */}
                    <div className="shrink-0">
                      <motion.div
                        initial="initial"
                        whileHover="hover"
                        variants={{
                          initial: { scale: 1 },

                        }}

                      >
                        <button
                          type="button"
                          onClick={() =>
                            openAssessmentModal({
                              country: country.name,
                              subject: subject.title,
                              grade: activeLevel?.levelLabel,
                            })
                          }
                          className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden bg-[var(--clr-theme-primary)] px-5 sm:px-3! py-2 sm:py-3! text-xs! sm:text-sm! font-bold text-white shadow-md shadow-[#10386D]/15 cursor-pointer rounded-none!"
                        >
                          {/* BEFORE EFFECT (Secondary #07B79A) */}
                          <motion.span
                            variants={{
                              initial: { scaleX: 0, transformOrigin: "left" },
                              hover: { scaleX: 1, transformOrigin: "left" },
                            }}
                            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                            className="absolute inset-0 bg-[var(--clr-theme-secondary)]"
                          />
                          <span className="relative z-10 flex items-center gap-2.5">
                            <span>Need help with {activeLevel.levelLabel} ?</span>
                            <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
                          </span>
                        </button>
                      </motion.div>
                    </div>
                  </div>

                  {/* Search bar inside active level */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="relative w-full max-w-sm">
                      <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                      <input
                        type="text"
                        placeholder={`Search ${activeLevel.levelLabel} skills...`}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full  border border-slate-200 bg-[#f8fbff] py-2 pl-9 pr-8 text-xs font-medium text-[#012454] placeholder-slate-400 focus:border-[#07B79A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#07B79A]/20 transition-all shadow-2xs"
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
                      <div className="py-12 text-center rounded-2xl bg-[#f8fbff] border border-slate-100">
                        <p className="text-sm font-semibold text-slate-600">
                          No skills found matching &quot;{searchQuery}&quot;.
                        </p>
                        <button
                          type="button"
                          onClick={() => setSearchQuery("")}
                          className="mt-2 text-xs font-bold text-[#07B79A] hover:underline cursor-pointer"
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
                            <h3 className="font-['Oswald'] text-[18px]! font-bold text-[var(--clr-theme-secondary)]! tracking-wide border-b-2 border-slate-100 pb-2 mb-3 flex items-center justify-between lg:text-[22px]!  ">
                              <span className="lg:font-bold! ">{category.categoryName}</span>
                            </h3>

                            {/* Skills Plain List */}
                            <ul className="m-0 p-0 list-none space-y-1.5">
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
                                      className="group flex items-start gap-2.5 text-left w-full cursor-pointer py-1 transition-all"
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
          IXL-STYLE SKILL PREVIEW MODAL ON CLICK
      ========================================================================== */}
      {selectedTopic && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-xl overflow-hidden  border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedTopic(null)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors cursor-pointer"
            >
              <FaTimes className="text-xs" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--clr-theme-secondary)]">
                Topic Preview
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-xs font-semibold text-slate-500">
                {selectedTopic.level} · {subject.title}
              </span>
            </div>

            {/* Modal Body */}
            <div className="mt-4">
              <span className="text-xs font-bold font-mono text-slate-400">
                {selectedTopic.category} · #{selectedTopic.indexNumber}
              </span>
              <h3 className="mt-1 font-['Oswald'] text-sm! md:text-lg! lg:text-2xl! font-bold text-[#012454]">
                {selectedTopic.topic.name}
              </h3>

              {selectedTopic.topic.description && (
                <div className="mt-4  bg-[#f8fbff] p-4 border border-blue-100/60">
                  <p className="text-[11px]! lg:text-[14px]! font-bold uppercase tracking-wider text-[#012454]">
                    Curriculum Learning Objective:
                  </p>
                  <p className="mt-1.5 font-['Inter'] text-[10px]! lg:text-[14px]! leading-relaxed text-slate-700">
                    {selectedTopic.topic.description}
                  </p>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedTopic(null)}
                className="w-full sm:w-auto rounded-full border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>

              <motion.div
                initial="initial"
                whileHover="hover"
                variants={{
                  initial: { scale: 1 },
                  hover: { scale: 1.02 },
                }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="w-full sm:w-auto"
              >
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
                  className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 overflow-hidden bg-[var(--clr-theme-primary)] px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-[#10386D]/15 cursor-pointer rounded-none!"
                >
                  <motion.span
                    variants={{
                      initial: { scaleX: 0, transformOrigin: "left" },
                      hover: { scaleX: 1, transformOrigin: "left" },
                    }}
                    transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute inset-0 bg-[var(--clr-theme-secondary)]"
                  />
                  <span className="relative z-10 flex items-center gap-2">
                    <FaGraduationCap />
                    <span>Book 1-to-1 Lesson on this Skill</span>
                  </span>
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
