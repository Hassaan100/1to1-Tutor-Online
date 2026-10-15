import HomePage from "@/components/home/HomePage";
import { getCountryHomepageData, getCountryMetadata } from "@/lib/country-routing";
import type { Metadata } from "next";

export const metadata: Metadata = getCountryMetadata("new-zealand");

export default function NewZealandPage() {
  const nzData = getCountryHomepageData("new-zealand");
  return <HomePage countryData={nzData} />;
}
