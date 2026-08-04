"use client";
import Link from "next/link";
import { pricingPlans } from "@/data";
import Image from "next/image";
import BreadcrumbSection from "../breadcrumb/BreadcrumbSection";
import { useState } from "react";
interface Props {
  variant?: boolean;
}
const PricingSection = ({ variant }: Props) => {
  const countries = [
    {
      code: "uk",
      flagImage: "https://flagcdn.com/w80/gb.png",
      name: "United Kingdom",
      flag: "🇬🇧",
      currency: "£",
      prices: [18, 25, 49],
    },
    {
      code: "usa",
      flagImage: "https://flagcdn.com/w80/us.png",
      name: "United States",
      flag: "🇺🇸",
      currency: "$",
      prices: [22, 28, 56],
    },
    {
      code: "uae",
      flagImage: "https://flagcdn.com/w80/ae.png",
      name: "United Arab Emirates",
      flag: "🇦🇪",
      currency: "AED ",
      prices: [80, 105, 205],
    },
    {
      code: "nz",
      flagImage: "https://flagcdn.com/w80/nz.png",
      name: "New Zealand",
      flag: "🇵🇰",
      currency: "NZD ",
      prices: [38, 52, 98],
    },
    {
      code: "au",
      flagImage: "https://flagcdn.com/w80/au.png",
      name: "Australia",
      flag: "🇸🇦",
      currency: "AUD ",
      prices: [40, 55, 105],
    },
    {
      code: "qa",
      flagImage: "https://flagcdn.com/w80/qa.png",
      name: "Qatar",
      flag: "🇶🇦",
      currency: "QAR ",
      prices: [85, 120, 225],
    },
  ];
  const [selectedCountry, setSelectedCountry] = useState(countries[1]!);
  return (
    <div>
      <BreadcrumbSection title="Pricing" />

      <section
        className={`${
          variant ? "innerPage_price-area pt-30" : "h2_price-area pt-27.5"
        } pb-22.5`}
      >
        <div className="container">
          {!variant && (
            <div className="flex flex-wrap justify-center">
              <div className="w-full md:w-10/12 lg:w-7/12 xl:w-1/2">
                <div className="section-area-2 mb-50 text-center">
                  <h2 className="section-title mb-30">
                    Examining the Costs and Benefits of{" "}
                    <span>
                      Education{" "}
                      <Image
                        width={214}
                        height={11}
                        src="/assets/img/banner/2/line.png"
                        alt="img"
                      />
                    </span>
                  </h2>
                </div>
              </div>
            </div>
          )}
          <div
            className="pricing-country-tabs"
            role="tablist"
            aria-label="Choose your country"
          >
            {countries.map((country) => (
              <button
                type="button"
                role="tab"
                aria-selected={selectedCountry.code === country.code}
                className={
                  selectedCountry.code === country.code ? "active" : ""
                }
                key={country.code}
                onClick={() => setSelectedCountry(country)}
              >
                <span><img src={country.flagImage} alt={`${country.name} flag`} className="h-auto w-8 rounded-sm" /></span>
                <small>{country.name}</small>
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {pricingPlans.map((plan, index) => (
              <div className="w-full " key={plan.id}>
                <div className="h2_price-item mb-30">
                  {plan.isPopular && (
                    <div className="h2_price-popular-tag">
                      <span>Most Popular</span>
                    </div>
                  )}
                  <div className="h2_price-item-title">
                    <h5>{plan.title}</h5>
                  </div>
                  <div className="h2_price-amount">
                    <del>
                      {selectedCountry.currency}
                      {Math.round(selectedCountry.prices[index]! * 1.12)}
                    </del>
                    <div className="h2_price-amount-info">
                      <h2>
                        {selectedCountry.currency}
                        {selectedCountry.prices[index]!}
                      </h2>
                      <p>
                        <span>Per</span>
                        <span>Month</span>
                      </p>
                    </div>
                  </div>
                  <div className="h2_price-middle-info">
                    <p className="h2_price-middle-info-1">
                      Discounted Price For {selectedCountry.name}
                    </p>
                    <p className="h2_price-middle-info-2">
                      Per User, billed annually
                    </p>
                  </div>
                  <div className="h2_price-button">
                    <Link href="/sign-up">Enroll Now</Link>
                  </div>
                  <div className={plan.priceContentClass}>
                    <div className="h2_price-content-top">
                      <Link href="/sign-up">Choose 2 - year plan</Link>
                      <span>{plan.saveText}</span>
                    </div>
                    <div className="h2_price-content-list">
                      <ul>
                        <li>Facilizes sed odic morbid quiz.</li>
                        <li>Design nexus et malasadas fames brand.</li>
                        <li>Artistic mind will be great for creation.</li>
                        <li>Roadmap for business agency arborator.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingSection;
