import curriculumCountryContent from "@/data/curriculum-country-content.json";

export type ResourceKind = "worksheets" | "learningPlans";

export interface CurriculumSubject {
  slug: string;
  title: string;
  description: string;
  worksheetTopics: string[];
  learningPlanFocus: string[];
}

export interface CountryCurriculum {
  name: string;
  code: string;
  flagImage: string;
  description: string;
  curriculum: string;
  systemLabel: string;
  levels: string[];
}

export interface Country extends CountryCurriculum {
  subjects: string[];
}

interface CurriculumCountryContent {
  subjects: CurriculumSubject[];
  countries: CountryCurriculum[];
}

const content = curriculumCountryContent as CurriculumCountryContent;

export const curriculumSubjects = content.subjects;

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
