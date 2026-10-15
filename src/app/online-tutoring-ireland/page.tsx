import HomePage from "@/components/home/HomePage";
import { getCountryHomepageData, getCountryMetadata } from "@/lib/country-routing";
import type { Metadata } from "next";

export const metadata: Metadata = getCountryMetadata("ireland");

export default function IrelandPage() {
  const irelandData = getCountryHomepageData("ireland");
  return <HomePage countryData={irelandData} />;
}
