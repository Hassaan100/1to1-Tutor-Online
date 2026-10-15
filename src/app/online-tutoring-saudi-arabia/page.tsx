import HomePage from "@/components/home/HomePage";
import { getCountryHomepageData, getCountryMetadata } from "@/lib/country-routing";
import type { Metadata } from "next";

export const metadata: Metadata = getCountryMetadata("ksa");

export default function KSAPage() {
  const ksaData = getCountryHomepageData("ksa");
  return <HomePage countryData={ksaData} />;
}
