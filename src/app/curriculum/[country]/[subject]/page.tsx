import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCountry,
  getCurriculumSubject,
} from "@/components/curriculum/countries";
import IXLSubjectWorkspace from "@/components/curriculum/IXLSubjectWorkspace";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; subject: string }>;
}): Promise<Metadata> {
  const { country: countryCode, subject: subjectSlug } = await params;
  const country = getCountry(countryCode);
  const subject = getCurriculumSubject(subjectSlug);

  if (!country || !subject) {
    return {
      title: "Curriculum | 1to1 Tutor Online",
    };
  }

  return {
    title: `${subject.title} Curriculum in ${country.name} | 1to1 Tutor Online`,
    description: `Explore ${country.name} ${subject.title} curriculum standards, topics, and learning objectives by ${country.systemLabel.toLowerCase()}.`,
  };
}

/**
 * SubjectCurriculumPage
 *
 * Fast navigation: instantly renders without blocking on server-side database locks.
 * RTK Query client-side cache and hooks fetch data with 1-2s consistent skeleton,
 * prefetching, and fast "Coming Soon" handling.
 */
export default async function SubjectCurriculumPage({
  params,
}: {
  params: Promise<{ country: string; subject: string }>;
}) {
  const { country: countryCode, subject: subjectSlug } = await params;

  const country = getCountry(countryCode);
  const subject = getCurriculumSubject(subjectSlug);

  if (!country || !subject) {
    notFound();
  }

  return <IXLSubjectWorkspace country={country} subject={subject} />;
}
