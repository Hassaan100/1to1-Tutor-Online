import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import Curriculum from "@/models/Curriculum";
import {
  getCountry,
  getCurriculumSubject,
} from "@/components/curriculum/countries";
import IXLSubjectWorkspace, {
  ICurriculumData,
} from "@/components/curriculum/IXLSubjectWorkspace";
import { allSeedCurriculum } from "@/data/curriculumSeedData";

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

  let curriculumData: ICurriculumData | null = null;
  let isAvailable = false;

  const cleanCountry = country.code.toLowerCase();
  const cleanSubject = subject.slug.toLowerCase();

  try {
    await connectDB();

    let doc = await Curriculum.findOne({
      countryCode: cleanCountry,
      subjectSlug: cleanSubject,
    }).lean();

    // Auto-seed from comprehensive seed data if this subject does not exist in DB yet
    if (!doc || !doc.levels || doc.levels.length === 0) {
      const seedItem = allSeedCurriculum.find(
        (item) =>
          item.countryCode.toLowerCase() === cleanCountry &&
          item.subjectSlug.toLowerCase() === cleanSubject
      );

      if (seedItem) {
        doc = await Curriculum.findOneAndUpdate(
          { countryCode: cleanCountry, subjectSlug: cleanSubject },
          { $set: seedItem },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        ).lean();
      }
    }

    if (doc && doc.levels && doc.levels.length > 0) {
      curriculumData = JSON.parse(JSON.stringify(doc));
      isAvailable = true;
    }
  } catch (error) {
    console.error("Server-side curriculum fetch failed:", error);
    // Graceful fallback to static seed data if DB connection has temporary network issue
    const seedFallback = allSeedCurriculum.find(
      (item) =>
        item.countryCode.toLowerCase() === cleanCountry &&
        item.subjectSlug.toLowerCase() === cleanSubject
    );

    if (seedFallback && seedFallback.levels?.length > 0) {
      curriculumData = JSON.parse(JSON.stringify(seedFallback));
      isAvailable = true;
    }
  }

  return (
    <IXLSubjectWorkspace
      country={country}
      subject={subject}
      initialData={
        isAvailable && curriculumData
          ? { available: true, data: curriculumData }
          : { available: false }
      }
    />
  );
}
