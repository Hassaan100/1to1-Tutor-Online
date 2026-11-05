"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import HomeHero from "@/components/home/HomeHero";
import CategorySection2 from "@/components/category/CategorySection2";
import CounterSection from "@/components/counter/CounterSection";
import CountriesWeServe from "@/components/curriculum/CountriesWeServe";
import StudentEnrolmentProcess from "@/components/getting-started/StudentEnrolmentProcess";
import HassleFreeRelationship from "@/components/getting-started/HassleFreeRelationship";
import HomeTestimonialSection from "@/components/testimony/HomeTestimonialSection";
import ParentVideoReviews from "@/components/testimony/ParentVideoReviews";
import HomeLearningPlans from "@/components/education/HomeLearningPlans";
import HomeFaqSection from "@/components/faq/HomeFaqSection";
import CtaSection2 from "@/components/cta/CtaSection2";
import { useCountry } from "@/context/CountryContext";
import {
  CountryHomepageData,
  defaultUkData,
  ISO_TO_COUNTRY_KEY,
  COUNTRY_COOKIE_NAME,
  getCountrySlug,
} from "@/lib/country-routing";

interface HomePageProps {
  countryData?: CountryHomepageData;
}

/**
 * Client-side auto-redirect for first-time visitors on root '/' without a saved preference.
 * Only triggers if hosting environment doesn't provide server-side geo headers.
 */
function CountryAutoRedirect({ currentKey }: { currentKey: string }) {
  const router = useRouter();

  useEffect(() => {
    // Only attempt redirection if visitor is at the UK root '/'
    if (currentKey !== "uk") return;

    // If manual preference cookie or localStorage is already saved, do not redirect
    const hasCookie = document.cookie
      .split("; ")
      .some((row) => row.startsWith(`${COUNTRY_COOKIE_NAME}=`));
    const hasLocalStorage = localStorage.getItem(COUNTRY_COOKIE_NAME);
    if (hasCookie || hasLocalStorage) return;

    // Prevent re-checking within the same browser session
    if (sessionStorage.getItem("ip_country_redirect_checked") === "true") return;
    sessionStorage.setItem("ip_country_redirect_checked", "true");

    const detectAndRedirect = async () => {
      try {
        const res = await fetch("https://ipapi.co/json/");
        if (!res.ok) return;
        const data = await res.json();
        const code = data.country_code?.toLowerCase();
        if (!code) return;

        const targetKey = ISO_TO_COUNTRY_KEY[code];
        // If detected country is a non-UK supported country, redirect
        if (targetKey && targetKey !== "uk") {
          const targetUrl = getCountrySlug(targetKey);
          // Set cookie to remember first-time detection without loop
          document.cookie = `${COUNTRY_COOKIE_NAME}=${targetKey}; path=/; max-age=31536000; SameSite=Lax`;
          localStorage.setItem(COUNTRY_COOKIE_NAME, targetKey);
          router.replace(targetUrl);
        }
      } catch (err) {
        // Fallback quietly to UK default root '/'
      }
    };

    detectAndRedirect();
  }, [currentKey, router]);

  return null;
}

export default function HomePage({ countryData }: HomePageProps) {
  const data: CountryHomepageData = countryData || defaultUkData;
  const { setCountry, activeCountry } = useCountry();

  // Sync CountryContext activeCountry with current homepage data if mismatched
  useEffect(() => {
    if (data.countryCode && activeCountry?.code !== data.countryCode) {
      setCountry(data.countryCode);
    }
  }, [data.countryCode, activeCountry?.code, setCountry]);

  return (
    <>
      <CountryAutoRedirect currentKey={data.key} />
      <main>
        <HomeHero heroData={data.hero} countryName={data.countryName} />
        <CategorySection2 />
        <CounterSection style="py-[50px]" />
        <CountriesWeServe />
        {/* <HowItWork /> */}
        <StudentEnrolmentProcess countryName={data.countryName} />
        <HassleFreeRelationship />
        <HomeTestimonialSection
          countryKey={data.key}
          countryName={data.countryName}
        />
        {/* <ParentVideoReviews /> */}
        <HomeLearningPlans />
        <HomeFaqSection />
        <CtaSection2 countryName={data.countryName} countryCode={data.countryCode} />
      </main>
    </>
  );
}
