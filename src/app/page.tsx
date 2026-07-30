import HomeOneMain from "@/components/main/HomeOneMain";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Home One | Eduan - School, University & Online Education Next.js Template",
  description: "Eduan is a modern Next.js template for schools, universities, online courses, and eLearning platforms.",
};

export default function Home() {
  return <HomeOneMain />;
}
