"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCountry } from "@/context/CountryContext";
import { FaCheck, FaArrowRightLong } from "react-icons/fa6";
import clsx from "clsx";
import { useEffect, useState } from "react";

interface PricingPlan {
  id: string;
  name: string;
  classesPerWeek: number;
  pricePerWeek: number;
  effectivePerClass: number;
  supportText: string;
  savePercentage?: number;
  isPopular?: boolean;
}

interface CountryPricing {
  code: string;
  name: string;
  flagImage: string;
  currency: string;
  currencyPrefix: string;
  plans: PricingPlan[];
}

const NAVY = "#10386D";
const TEAL = "#108E85";
const TEAL_LIGHT = "#E5F5F4";

const pricingData: CountryPricing[] = [
  {
    code: "gb",
    name: "United Kingdom",
    flagImage: "https://flagcdn.com/w80/gb.png",
    currency: "GBP",
    currencyPrefix: "£",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 25, effectivePerClass: 25, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 48, effectivePerClass: 24, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 68, effectivePerClass: 22.6, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 105, effectivePerClass: 21, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "us",
    name: "United States",
    flagImage: "https://flagcdn.com/w80/us.png",
    currency: "USD",
    currencyPrefix: "$",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 35, effectivePerClass: 35, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 66, effectivePerClass: 33, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 90, effectivePerClass: 30, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 140, effectivePerClass: 28, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "ae",
    name: "United Arab Emirates",
    flagImage: "https://flagcdn.com/w80/ae.png",
    currency: "AED",
    currencyPrefix: "AED ",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 75, effectivePerClass: 75, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 140, effectivePerClass: 70, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 195, effectivePerClass: 65, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 310, effectivePerClass: 62, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "nz",
    name: "New Zealand",
    flagImage: "https://flagcdn.com/w80/nz.png",
    currency: "NZD",
    currencyPrefix: "NZD ",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 40, effectivePerClass: 40, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 75, effectivePerClass: 37.5, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 105, effectivePerClass: 35, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 165, effectivePerClass: 33, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "au",
    name: "Australia",
    flagImage: "https://flagcdn.com/w80/au.png",
    currency: "AUD",
    currencyPrefix: "AUD ",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 45, effectivePerClass: 45, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 85, effectivePerClass: 42.5, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 115, effectivePerClass: 38.3, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 180, effectivePerClass: 36, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "qa",
    name: "Qatar",
    flagImage: "https://flagcdn.com/w80/qa.png",
    currency: "QAR",
    currencyPrefix: "QAR ",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 130, effectivePerClass: 130, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 240, effectivePerClass: 120, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 330, effectivePerClass: 110, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 510, effectivePerClass: 102, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "ca",
    name: "Canada",
    flagImage: "https://flagcdn.com/w80/ca.png",
    currency: "CAD",
    currencyPrefix: "CAD $",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 40, effectivePerClass: 40, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 76, effectivePerClass: 38, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 105, effectivePerClass: 35, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 165, effectivePerClass: 33, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
];

interface Props {
  variant?: boolean;
  hideTabs?: boolean;
}

const PricingSection = ({ variant, hideTabs }: Props) => {
  const { activeCountry: contextActiveCountry, isLoading } = useCountry();
  const [selectedPricing, setSelectedPricing] = useState<CountryPricing>(pricingData[6]!);

  useEffect(() => {
    if (!isLoading && contextActiveCountry) {
      const match = pricingData.find((c) => c.code === contextActiveCountry.code);
      if (match) setSelectedPricing(match);
    }
  }, [contextActiveCountry, isLoading]);

  return (
    <div className="bg-[#f7f9fb]">

      <section className={clsx("relative overflow-hidden py-16 sm:py-24", { "pt-30": variant })}>
        {/* Subtle background accent */}
        <div className="pointer-events-none absolute inset-0 bg-[url('/assets/img/banner/2/banner-bg2.webp')] bg-cover bg-center opacity-[0.04]" />

        <div className="container relative z-10 mx-auto max-w-7xl">
          {/* Section heading */}
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#108E85]/10 px-4 py-2 mb-4 w-fit!"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--clr-theme-secondary)]" />
              <span className="text-sm font-bold uppercase tracking-wider text-[var(--clr-theme-secondary)]!">
                Simple, Transparent Pricing

              </span>
            </motion.div>
            <h2 className="ff-heading text-3xl font-extrabold sm:text-4xl">
              Choose Your <span className="text-[var(--clr-theme-secondary)] font-[oswald]!">Learning Plan</span>
            </h2>
            <p className="mt-3 text-[15px] text-slate-500">
              Pick your country to see pricing tailored to you — no hidden fees, cancel anytime.
            </p>
          </div>

          {/* Country Tabs */}
          {!hideTabs && (
            <div className="mx-auto mb-14 flex max-w-5xl flex-wrap items-center justify-center gap-x-4 gap-y-4 sm:gap-x-6 sm:gap-y-4">
              {pricingData.map((country) => {
                const isActive = selectedPricing.code === country.code;
                return (
                  <button
                    key={country.code}
                    onClick={() => setSelectedPricing(country)}
                    className="flex w-[85%] max-w-[280px] sm:max-w-none sm:w-auto items-center justify-start sm:justify-center gap-3 sm:gap-2.5 rounded-full border px-5 sm:px-4 py-2 sm:py-1.5 transition-all duration-300"
                    style={
                      isActive
                        ? { backgroundColor: NAVY, borderColor: NAVY, color: "#fff" }
                        : { backgroundColor: "#fff", borderColor: "#e2e8f0", color: "#475569" }
                    }
                  >
                    <img
                      src={country.flagImage}
                      alt={country.name}
                      className="w-[36px] h-[26px] object-cover ring-1 ring-black/5 rounded-sm"
                    />
                    <span className={clsx("text-[14px] sm:text-[15px] ff-heading tracking-wider font-bold", isActive ? "text-white!" : "")}>
                      {country.name}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Pricing Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedPricing.code}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="mx-auto grid max-w-[1200px]! grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {selectedPricing.plans.map((plan) => (
                <div
                  key={plan.id}
                  className={clsx(
                    "relative flex flex-col  p-8 transition-all duration-300",
                    plan.isPopular
                      ? "shadow-xl lg:-translate-y-3"
                      : "border border-slate-200 bg-white shadow-[0_2px_12px_rgba(16,56,109,0.05)] hover:-translate-y-1 hover:shadow-lg"
                  )}
                  style={plan.isPopular ? { backgroundColor: NAVY } : undefined}
                >
                  {plan.isPopular && (
                    <span
                      className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-sm bg-[var(--clr-theme-secondary)]!"

                    >
                      Most Popular
                    </span>
                  )}

                  <h3
                    className={clsx("ff-heading text-black! mb-1 text-[25px]! font-bold uppercase tracking-wide", plan.isPopular ? "text-white!" : "")}
                    style={!plan.isPopular ? { color: NAVY } : undefined}
                  >
                    {plan.name}
                  </h3>
                  <p className={clsx("mb-6 text-[13px]", plan.isPopular ? "text-white" : "text-slate-500")}>
                    {plan.classesPerWeek} {plan.classesPerWeek === 1 ? "class" : "classes"} / week
                  </p>

                  <div className="mb-6 flex items-baseline gap-1">
                    <span
                      className={clsx("ff-heading text-4xl! font-extrabold leading-none", plan.isPopular ? "text-white!" : "text-[var(--clr-theme-primary)]!")}
                    >
                      {selectedPricing.currencyPrefix}
                      {plan.pricePerWeek}
                    </span>
                    <span className={clsx("text-[13px] font-medium", plan.isPopular ? "text-slate-300" : "text-slate-400")}>
                      /week
                    </span>
                  </div>

                  {
                    plan.savePercentage && (
                      <span
                        className="mb-6 inline-flex w-fit items-center rounded-md px-3 py-1 text-[11px] font-bold uppercase tracking-wide"
                        style={
                          plan.isPopular
                            ? { backgroundColor: "rgba(255,255,255,0.12)", color: "#fff" }
                            : { backgroundColor: TEAL_LIGHT, color: TEAL }
                        }
                      >
                        Save {plan.savePercentage}%
                      </span>
                    )
                  }

                  < ul className="mb-8 flex-1 space-y-3" >
                    <li className="flex items-start gap-2.5">
                      <span
                        className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full text-[9px]"
                        style={plan.isPopular ? { backgroundColor: TEAL, color: "#fff" } : { backgroundColor: TEAL_LIGHT, color: TEAL }}
                      >
                        <FaCheck />
                      </span>
                      <span className={clsx("text-[13.5px] leading-snug", plan.isPopular ? "text-slate-200" : "text-slate-600")}>
                        {plan.supportText}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span
                        className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full text-[9px]"
                        style={plan.isPopular ? { backgroundColor: TEAL, color: "#fff" } : { backgroundColor: TEAL_LIGHT, color: TEAL }}
                      >
                        <FaCheck />
                      </span>
                      <span className={clsx("text-[13.5px] leading-snug", plan.isPopular ? "text-slate-200" : "text-slate-600")}>
                        {selectedPricing.currencyPrefix}
                        {plan.effectivePerClass.toFixed(2)} effective per class
                      </span>
                    </li>
                  </ul>

                  <Link href="/contact?trial=true" className="w-full">
                    <motion.button
                      initial="initial"
                      whileHover="hover"
                      variants={{
                        initial: { scale: 1 },
                        hover: { scale: 1.03 },
                      }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className={clsx(
                        "mt-4 group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden px-6 py-2 text-[13px] font-bold uppercase tracking-wider text-white! shadow-lg",
                        plan.isPopular ? "bg-[var(--clr-theme-secondary)]! shadow-[#108E85]/20" : "bg-[var(--clr-theme-primary)]! shadow-[#10386D]/20"
                      )}
                    >
                      {/* BEFORE */}
                      <motion.span
                        variants={{
                          initial: { scaleX: 0, transformOrigin: "left" },
                          hover: { scaleX: 1, transformOrigin: "left" },
                        }}
                        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                        className={clsx(
                          "absolute inset-0",
                          plan.isPopular ? "bg-white" : "bg-[var(--clr-theme-secondary)]!"
                        )}
                      />

                      {/* CONTENT */}
                      <span className={clsx(
                        "relative z-10 flex items-center gap-2 ff-heading text-[14px] transition-colors duration-300 text-white!",
                        plan.isPopular ? "group-hover:text-black!" : ""
                      )}>
                        {plan.isPopular ? "Get Started" : "Choose Plan"}
                        <motion.span
                          variants={{
                            initial: { x: 0 },
                            hover: { x: 5 },
                          }}
                          transition={{ duration: 0.3 }}
                          className="flex"
                        >
                          <FaArrowRightLong />
                        </motion.span>
                      </span>
                    </motion.button>
                  </Link>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div >
      </section >
    </div >
  );
};

export default PricingSection;