import HomePage from "@/components/home/HomePage";
import { getCountryHomepageData, getCountryMetadata } from "@/lib/country-routing";
import type { Metadata } from "next";

export const metadata: Metadata = getCountryMetadata("australia");

export default function AustraliaPage() {
  const australiaData = getCountryHomepageData("australia");
  return <HomePage countryData={australiaData} />;
}
