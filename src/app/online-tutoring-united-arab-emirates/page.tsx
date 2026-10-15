import HomePage from "@/components/home/HomePage";
import { getCountryHomepageData, getCountryMetadata } from "@/lib/country-routing";
import type { Metadata } from "next";

export const metadata: Metadata = getCountryMetadata("uae");

export default function UAEPage() {
  const uaeData = getCountryHomepageData("uae");
  return <HomePage countryData={uaeData} />;
}
