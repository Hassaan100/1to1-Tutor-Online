import HomePage from "@/components/home/HomePage";
import { getCountryHomepageData, getCountryMetadata } from "@/lib/country-routing";
import type { Metadata } from "next";

export const metadata: Metadata = getCountryMetadata("uk");

export default function Home() {
  const ukData = getCountryHomepageData("uk");
  return <HomePage countryData={ukData} />;
}
