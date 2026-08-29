import PricingSection from "@/components/pricing/PricingSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | 1to1 Tutor Online",
  description: "Explore flexible tutoring plans from 1TO1 Tutor Online.",
};

const page = () => {
  return (
    <div>
      <PricingSection />
    </div>
  );
};

export default page;
