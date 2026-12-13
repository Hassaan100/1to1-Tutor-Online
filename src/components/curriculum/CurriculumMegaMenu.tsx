"use client";

import Link from "next/link";
import { useCountry } from "@/context/CountryContext";
import { curriculumSubjects } from "@/components/curriculum/countries";
import {
  FaDna,
  FaFlask,
  FaBookOpen,
  FaAtom,
  FaCalculator,
  FaBolt,
  FaChevronRight,
} from "react-icons/fa";

interface CurriculumMegaMenuProps {
  isOpen?: boolean;
  onNavigate?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const subjectIcons: Record<string, { icon: React.ReactNode; bg: string }> = {
  biology: {
    icon: <FaDna className="text-emerald-600" />,
    bg: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100",
  },
  chemistry: {
    icon: <FaFlask className="text-purple-600" />,
    bg: "bg-purple-50 text-purple-600 group-hover:bg-purple-100",
  },
  english: {
    icon: <FaBookOpen className="text-amber-600" />,
    bg: "bg-amber-50 text-amber-600 group-hover:bg-amber-100",
  },
  "general-science": {
    icon: <FaAtom className="text-cyan-600" />,
    bg: "bg-cyan-50 text-cyan-600 group-hover:bg-cyan-100",
  },
  mathematics: {
    icon: <FaCalculator className="text-[var(--clr-theme-secondary)]!" />,
    bg: "bg-blue-50 text-blue-600 group-hover:bg-blue-100",
  },
  physics: {
    icon: <FaBolt className="text-orange-600" />,
    bg: "bg-orange-50 text-orange-600 group-hover:bg-orange-100",
  },
};

export default function CurriculumMegaMenu({
  isOpen = false,
  onNavigate,
  onMouseEnter,
  onMouseLeave,
}: CurriculumMegaMenuProps) {
  const { activeCountry, isLoading } = useCountry();

  if (isLoading || !activeCountry) return null;

  const panelState = isOpen
    ? "visible pointer-events-auto translate-y-0 opacity-100 scale-100"
    : "invisible pointer-events-none -translate-y-1 opacity-0 scale-95";

  return (
    <div
      className={`absolute left-0 top-full z-[999] mt-2! w-[280px] overflow-hidden! rounded-2xl [border:1px_solid_#dee2e6]! border-slate-100 bg-white! p-2.5 shadow-[0_18px_45px_rgba(1,36,84,0.14)] transition-all duration-200 ease-out origin-top ${panelState}`}
      role="region"
      aria-label="Curriculum subjects dropdown"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="flex flex-col gap-1!">
        {curriculumSubjects.map((subject) => {
          const itemMeta = subjectIcons[subject.slug] || {
            icon: <FaAtom className="text-teal-600" />,
            bg: "bg-teal-50 text-teal-600",
          };

          return (
            <Link
              key={subject.slug}
              href={`/curriculum/${activeCountry.code}/${subject.slug}`}
              onClick={() => onNavigate?.()}
              className="group flex items-center justify-between rounded-xl px-4! py-2.5 text-slate-700 transition-all duration-150 hover:bg-[#e6fbf6]/60 hover:text-[var(--clr-theme-secondary)]"
            >
              <div className="flex items-center gap-4!">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm transition-transform duration-200 group-hover:scale-110 ${itemMeta.bg}`}
                >
                  {itemMeta.icon}
                </div>
                <span className="font-['DM Sans'] text-[15px] font-bold tracking-wide text-[#012454] transition-colors group-hover:text-[var(--clr-theme-secondary)]">
                  {subject.title}
                </span>
              </div>

              <FaChevronRight className="text-[10px] text-slate-300 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--clr-theme-secondary)]" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
