import PricingSection from "@/components/pricing/PricingSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | 1to1 Online Tutor",
  description: "Explore flexible tutoring plans from 1TO1 Online Tutor.",
};

const page = () => {
  return (
    <div>
      <PricingSection />
    </div>
  );
};

export default page;
