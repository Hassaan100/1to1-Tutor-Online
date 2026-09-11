import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CurriculumWorkspace from "@/components/curriculum/CurriculumWorkspace";
import {
  countries,
  curriculumSubjects,
  getCountryCurriculum,
  getCurriculumLevelBySlug,
  getCurriculumSubject,
  slugifyCurriculumLevel,
} from "@/components/curriculum/countries";

export function generateStaticParams() {
  return countries.flatMap((country) =>
    curriculumSubjects.flatMap((subject) =>
      country.levels.map((level) => ({
        country: country.code,
        subject: subject.slug,
        level: slugifyCurriculumLevel(level),
      })),
    ),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; subject: string; level: string }>;
}): Promise<Metadata> {
  const { country: countryCode, subject: subjectSlug, level: levelSlug } = await params;
  const country = getCountryCurriculum(countryCode);
  const subject = getCurriculumSubject(subjectSlug);
  const level = country ? getCurriculumLevelBySlug(country, levelSlug) : null;

  return {
    title: country && subject && level
      ? `${level} ${subject.title} Curriculum | ${country.name}`
      : "Curriculum | 1to1 Tutor Online",
  };
}

export default async function WorksheetLevelDetailPage({
  params,
}: {
  params: Promise<{ country: string; subject: string; level: string }>;
}) {
  const { country: countryCode, subject: subjectSlug, level: levelSlug } = await params;
  const country = getCountryCurriculum(countryCode);
  const subject = getCurriculumSubject(subjectSlug);
  const level = country ? getCurriculumLevelBySlug(country, levelSlug) : null;

  if (!country || !subject || !level) notFound();

  return <CurriculumWorkspace country={country} subject={subject} level={level} />;
}
