import HomePage from "@/components/home/HomePage";
import { getCountryHomepageData, getCountryMetadata } from "@/lib/country-routing";
import type { Metadata } from "next";

export const metadata: Metadata = getCountryMetadata("usa");

export default function USAPage() {
  const usaData = getCountryHomepageData("usa");
  return <HomePage countryData={usaData} />;
}
