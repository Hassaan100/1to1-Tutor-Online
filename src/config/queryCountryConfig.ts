export type SupportedSubject =
  | "Biology"
  | "Chemistry"
  | "English"
  | "General Science"
  | "mathematics"
  | "Physics";

export const QUERY_SUBJECTS: SupportedSubject[] = [
  "Biology",
  "Chemistry",
  "English",
  "General Science",
  "mathematics",
  "Physics",
];

export type SupportedCountryCode =
  | "UK"
  | "USA"
  | "CA"
  | "IE"
  | "UAE"
  | "KSA"
  | "AU"
  | "QA"
  | "NZ";

export interface CountryQueryConfig {
  code: SupportedCountryCode;
  name: string;
  flag: string;
  label: string; // "Year" | "Grade" | "Class / Year"
}

export const SUPPORTED_QUERY_COUNTRIES: Record<SupportedCountryCode, CountryQueryConfig> = {
  UK: {
    code: "UK",
    name: "United Kingdom",
    flag: "/images/flags/gb.svg",
    label: "Year",
  },
  USA: {
    code: "USA",
    name: "United States",
    flag: "/images/flags/us.svg",
    label: "Grade",
  },
  CA: {
    code: "CA",
    name: "Canada",
    flag: "/images/flags/ca.svg",
    label: "Grade",
  },
  IE: {
    code: "IE",
    name: "Ireland",
    flag: "/images/flags/ie.svg",
    label: "Class / Year",
  },
  UAE: {
    code: "UAE",
    name: "United Arab Emirates",
    flag: "/images/flags/ae.svg",
    label: "Grade",
  },
  KSA: {
    code: "KSA",
    name: "Saudi Arabia",
    flag: "/images/flags/sa.svg",
    label: "Grade",
  },
  AU: {
    code: "AU",
    name: "Australia",
    flag: "/images/flags/au.svg",
    label: "Year",
  },
  QA: {
    code: "QA",
    name: "Qatar",
    flag: "/images/flags/qa.svg",
    label: "Grade",
  },
  NZ: {
    code: "NZ",
    name: "New Zealand",
    flag: "/images/flags/nz.svg",
    label: "Year",
  },
};

export const QUERY_COUNTRIES_LIST: CountryQueryConfig[] = [
  SUPPORTED_QUERY_COUNTRIES.UK,
  SUPPORTED_QUERY_COUNTRIES.USA,
  SUPPORTED_QUERY_COUNTRIES.CA,
  SUPPORTED_QUERY_COUNTRIES.IE,
  SUPPORTED_QUERY_COUNTRIES.UAE,
  SUPPORTED_QUERY_COUNTRIES.KSA,
  SUPPORTED_QUERY_COUNTRIES.AU,
  SUPPORTED_QUERY_COUNTRIES.QA,
  SUPPORTED_QUERY_COUNTRIES.NZ,
];

function getOrdinalSuffix(n: number): string {
  if (n === 1) return "st";
  if (n === 2) return "nd";
  if (n === 3) return "rd";
  return "th";
}

/**
 * Subject Grade Ranges:
 * Canada:
 *   Biology: 9-12
 *   Chemistry: 9-12
 *   English: 1-12
 *   General Science: 1-12
 *   mathematics: 1-12
 *   Physics: 9-12
 *
 * All other 8 countries (UK, USA, IE, UAE, KSA, AU, QA, NZ):
 *   Biology: 9-12
 *   Chemistry: 9-12
 *   English: 1-12
 *   General Science: 1-9
 *   mathematics: 1-12
 *   Physics: 9-12
 */
export function getSubjectGradeOptions(
  countryCode: SupportedCountryCode,
  subject: SupportedSubject
): string[] {
  const country = SUPPORTED_QUERY_COUNTRIES[countryCode];
  if (!country) return [];

  // Determine numeric range [start, end]
  let start = 9;
  let end = 12;

  if (subject === "English" || subject === "mathematics") {
    start = 1;
    end = 12;
  } else if (subject === "General Science") {
    start = 1;
    end = countryCode === "CA" || countryCode === "USA" ? 12 : 9;
  } else if (
    subject === "Biology" ||
    subject === "Chemistry" ||
    subject === "Physics"
  ) {
    start = 9;
    end = 12;
  }

  // Generate options based on country label convention
  if (countryCode === "IE") {
    // Ireland: Class (1 to 6) / Year (1 to 6)
    // 1-6 = 1st Class to 6th Class
    // 7-12 = 1st Year to 6th Year (Secondary)
    const options: string[] = [];
    for (let i = start; i <= end; i++) {
      if (i <= 6) {
        options.push(`${i}${getOrdinalSuffix(i)} Class`);
      } else {
        const yr = i - 6;
        options.push(`${yr}${getOrdinalSuffix(yr)} Year`);
      }
    }
    return options;
  }

  // For UK, AU, NZ: "Year X"
  // For USA, CA, UAE, KSA, QA: "Grade X"
  const labelPrefix = country.label; // "Year" or "Grade"
  const options: string[] = [];
  for (let i = start; i <= end; i++) {
    options.push(`${labelPrefix} ${i}`);
  }
  return options;
}
