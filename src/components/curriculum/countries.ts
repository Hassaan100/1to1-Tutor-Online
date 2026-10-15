import curriculumCountryContent from "@/data/curriculum-country-content.json";

export interface CurriculumSubject {
  slug: string;
  title: string;
  icon?: string;
  shortCode?: string;
  description: string;
}

export interface CountryCurriculum {
  name: string;
  code: string;
  flagImage: string;
  description: string;
  curriculum: string;
  systemLabel: string; // "Year" or "Grade"
  phone: string;
  email: string;
  levels: string[];
}

export interface Country extends CountryCurriculum {
  subjects: string[];
}

interface CurriculumCountryContent {
  breakdownOptions: string[];
  subjects: CurriculumSubject[];
  countries: CountryCurriculum[];
}

const content = curriculumCountryContent as CurriculumCountryContent;

export const curriculumSubjects: CurriculumSubject[] = content.subjects;
export const curriculumBreakdownOptions: string[] = content.breakdownOptions;

export const countries: Country[] = content.countries.map((country) => ({
  ...country,
  subjects: curriculumSubjects.map((subject) => subject.title),
}));

export function getCountry(code?: string): Country | undefined {
  if (!code) return countries.find((c) => c.code === "gb");
  const cleanCode = code.toLowerCase().trim();
  // Handle common aliases: uk -> gb, ksa -> sa, usa -> us, uae -> ae
  const codeMap: Record<string, string> = {
    uk: "gb",
    ksa: "sa",
    usa: "us",
    uae: "ae",
  };
  const resolvedCode = codeMap[cleanCode] || cleanCode;
  return countries.find((c) => c.code === resolvedCode) || countries.find((c) => c.code === "gb");
}

export function getCountryCurriculum(code?: string): CountryCurriculum | undefined {
  return getCountry(code);
}

export function getCurriculumSubject(subjectSlug?: string): CurriculumSubject | undefined {
  if (!subjectSlug) return undefined;
  const cleanSlug = subjectSlug.toLowerCase().trim();
  const aliasMap: Record<string, string> = {
    science: "general-science",
    math: "mathematics",
    maths: "mathematics",
  };
  const resolvedSlug = aliasMap[cleanSlug] || cleanSlug;
  return curriculumSubjects.find((s) => s.slug === resolvedSlug);
}

export function slugifyCurriculumLevel(level: string): string {
  return level
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getCurriculumLevelBySlug(
  country: CountryCurriculum,
  levelSlug: string
): string | undefined {
  return country.levels.find(
    (level) => slugifyCurriculumLevel(level) === levelSlug.toLowerCase()
  );
}

export function getCurriculumMegaMenuData() {
  return countries.map((country) => ({
    ...country,
    subjects: curriculumSubjects,
  }));
}
