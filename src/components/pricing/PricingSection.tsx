"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCountry } from "@/context/CountryContext";
import { useCustomContext } from "@/context/context";
import { FaCheck, FaArrowRightLong } from "react-icons/fa6";
import clsx from "clsx";
import { useMemo } from "react";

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
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 30, effectivePerClass: 25, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 58, effectivePerClass: 24, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 86, effectivePerClass: 22.6, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 138, effectivePerClass: 21, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "us",
    name: "United States",
    flagImage: "https://flagcdn.com/w80/us.png",
    currency: "USD",
    currencyPrefix: "$",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 34, effectivePerClass: 35, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 66, effectivePerClass: 33, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 97, effectivePerClass: 30, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 156, effectivePerClass: 28, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "ae",
    name: "United Arab Emirates",
    flagImage: "https://flagcdn.com/w80/ae.png",
    currency: "AED",
    currencyPrefix: "AED ",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 90, effectivePerClass: 75, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 175, effectivePerClass: 70, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 257, effectivePerClass: 65, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 414, effectivePerClass: 62, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "nz",
    name: "New Zealand",
    flagImage: "https://flagcdn.com/w80/nz.png",
    currency: "NZD",
    currencyPrefix: "NZD ",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 51, effectivePerClass: 40, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 99, effectivePerClass: 37.5, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 145, effectivePerClass: 35, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 235, effectivePerClass: 33, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "au",
    name: "Australia",
    flagImage: "https://flagcdn.com/w80/au.png",
    currency: "AUD",
    currencyPrefix: "AUD ",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 43, effectivePerClass: 45, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 83, effectivePerClass: 42.5, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 123, effectivePerClass: 38.3, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 198, effectivePerClass: 36, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "qa",
    name: "Qatar",
    flagImage: "https://flagcdn.com/w80/qa.png",
    currency: "QAR",
    currencyPrefix: "QAR ",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 90, effectivePerClass: 130, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 175, effectivePerClass: 120, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 257, effectivePerClass: 110, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 414, effectivePerClass: 102, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "ca",
    name: "Canada",
    flagImage: "https://flagcdn.com/w80/ca.png",
    currency: "CAD",
    currencyPrefix: "CAD $",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 47, effectivePerClass: 40, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 91, effectivePerClass: 38, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 134, effectivePerClass: 35, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 216, effectivePerClass: 33, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "ie",
    name: "Ireland",
    flagImage: "https://flagcdn.com/w80/ie.png",
    currency: "EUR",
    currencyPrefix: "€",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 35, effectivePerClass: 30, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 68, effectivePerClass: 29, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 100, effectivePerClass: 27.3, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 161, effectivePerClass: 25, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "sa",
    name: "Saudi Arabia",
    flagImage: "https://flagcdn.com/w80/sa.png",
    currency: "SAR",
    currencyPrefix: "SAR ",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 92, effectivePerClass: 80, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 179, effectivePerClass: 75, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 262, effectivePerClass: 70, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 423, effectivePerClass: 66, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
];

interface Props {
  variant?: boolean;
}

const PricingSection = ({ variant }: Props) => {
  const { activeCountry } = useCountry();
  const { openAssessmentModal } = useCustomContext();

  // Selected country pricing strictly matches activeCountry from top header / detected IP (default UK)
  const selectedPricing: CountryPricing = useMemo(() => {
    const code = activeCountry?.code?.toLowerCase() || "gb";
    const match = pricingData.find((c) => c.code.toLowerCase() === code);
    return match || pricingData[0]!; // Default to UK (pricingData[0])
  }, [activeCountry?.code]);

  return (
    <div className="bg-[#f7f9fb]">
      <section className={clsx("relative overflow-hidden pt-12 sm:pt-12! pb-30", { "pt-16": variant })}>
        {/* Subtle background accent */}
        <div className="pointer-events-none absolute inset-0 bg-[url('/assets/img/banner/2/banner-bg2.webp')] bg-cover bg-center opacity-[0.04]" />

        <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section heading */}
          <div className="mx-auto mb-10 max-w-2xl text-center">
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
            <h2 className="ff-heading text-3xl font-extrabold sm:text-4xl text-[#0B1B3F]">
              Choose Your <span className="text-[var(--clr-theme-secondary)] font-[DM Sans]!">Learning Plan</span>
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-slate-500 max-w-xl mx-auto">
              Transparent one-to-one tutoring plans with no hidden fees and flexible scheduling.
            </p>

            {/* Selected Country Badge */}
            {/* <div className="mt-6 flex items-center justify-center">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-xs">
                <img
                  src={selectedPricing.flagImage}
                  alt={selectedPricing.name}
                  className="h-4.5 w-6 rounded-xs object-cover ring-1 ring-black/5"
                />
                <span className="text-[13.5px] sm:text-[14px] font-bold text-[#10386D]">
                  Pricing for {selectedPricing.name} ({selectedPricing.currency})
                </span>
              </div>
            </div> */}
          </div>

          {/* Pricing Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedPricing.code}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="mx-auto pt-20 grid max-w-[1200px]! grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4"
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
                      /Month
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

                  <button
                    type="button"
                    onClick={() => {
                      openAssessmentModal({
                        country: selectedPricing.name,
                        pricingPlan: `${plan.name} Plan (${plan.classesPerWeek} ${plan.classesPerWeek === 1 ? "class" : "classes"}/week - ${selectedPricing.currencyPrefix}${plan.pricePerWeek}/month)`,
                      });
                    }}
                    className={clsx(
                      "mt-4 w-full cursor-pointer py-3! text-sm!",
                      plan.isPopular ? "btn-secondary" : "btn-primary"
                    )}
                  >
                    <span>{plan.isPopular ? "Get Started" : "Choose Plan"}</span>
                    <FaArrowRightLong />
                  </button>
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