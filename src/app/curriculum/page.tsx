import CountriesWeServe from "@/components/curriculum/CountriesWeServe";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Curriculum | 1to1 Online Tutor",
  description: "Explore curriculum-focused tutoring support available across the countries we serve.",
};

export default function CurriculumPage() {
  return <CountriesWeServe standalone />;
}
