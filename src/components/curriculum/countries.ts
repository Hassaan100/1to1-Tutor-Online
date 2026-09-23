import curriculumCountryContent from "@/data/curriculum-country-content.json";

export type ResourceKind = "worksheets" | "learningPlans";

export interface CurriculumTopicGroup {
  title: string;
  items: string[];
}

export interface CurriculumSubject {
  slug: string;
  title: string;
  description: string;
  worksheetTopics: string[];
  learningPlanFocus: string[];
  curriculumTopics?: CurriculumTopicGroup[];
}

export interface CountryCurriculum {
  name: string;
  code: string;
  flagImage: string;
  description: string;
  curriculum: string;
  systemLabel: string;
  phone: string;
  email: string;
  levels: string[];
  /** Optional admin override: map a level label to the subject slugs it offers. */
  levelSubjects?: Record<string, string[]>;
}

export interface MegaMenuSubject {
  slug: string;
  title: string;
}

export interface MegaMenuLevel {
  slug: string;
  label: string;
  subjects: MegaMenuSubject[];
}

export interface MegaMenuCountry extends Omit<CountryCurriculum, "levels"> {
  levels: MegaMenuLevel[];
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

export const curriculumSubjects = content.subjects;
export const curriculumBreakdownOptions = content.breakdownOptions;

export const countries = content.countries.map((country) => ({
  ...country,
  subjects: curriculumSubjects.map((subject) => subject.title),
})) as [Country, Country, ...Country[]];

export function getCountry(code: string) {
  return countries.find((country) => country.code === code.toLowerCase());
}

export function getCountryCurriculum(code: string) {
  return content.countries.find((country) => country.code === code.toLowerCase());
}

export function getCurriculumSubject(subjectSlug: string) {
  return curriculumSubjects.find((subject) => subject.slug === subjectSlug);
}

export function slugifyCurriculumLevel(level: string) {
  return level
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getCurriculumLevelBySlug(
  country: CountryCurriculum,
  levelSlug: string,
) {
  return country.levels.find(
    (level) => slugifyCurriculumLevel(level) === levelSlug.toLowerCase(),
  );
}

/**
 * Converts the admin-friendly JSON shape into the nested shape used by the
 * header. Adding countries, levels, or subjects to the JSON automatically
 * changes the mega menu without a second menu configuration to maintain.
 */
export function getCurriculumMegaMenuData(): MegaMenuCountry[] {
  return content.countries.map((country) => ({
    ...country,
    levels: country.levels.map((label) => ({
      label,
      slug: slugifyCurriculumLevel(label),
      subjects: (country.levelSubjects?.[label]
        ?.map((subjectSlug) => curriculumSubjects.find((subject) => subject.slug === subjectSlug))
        .filter((subject): subject is CurriculumSubject => Boolean(subject)) ?? curriculumSubjects
      ).map(({ slug, title }) => ({ slug, title })),
    })),
  }));
}
