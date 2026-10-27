import PricingMain from "@/components/main/PricingMain";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | 1to1 Tutor Online",
  description: "Explore flexible tutoring plans from 1to1 Tutor Online.",
};

const page = () => {
  return <PricingMain />;
};

export default page;
