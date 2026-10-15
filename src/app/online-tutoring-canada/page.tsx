import HomePage from "@/components/home/HomePage";
import { getCountryHomepageData, getCountryMetadata } from "@/lib/country-routing";
import type { Metadata } from "next";

export const metadata: Metadata = getCountryMetadata("canada");

export default function CanadaPage() {
  const canadaData = getCountryHomepageData("canada");
  return <HomePage countryData={canadaData} />;
}
