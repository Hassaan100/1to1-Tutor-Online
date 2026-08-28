import type { Metadata } from "next";
import BecomeTutorMain from "@/components/main/BecomeTutorMain";

export const metadata: Metadata = {
  title: "Become a Tutor | 1to1 Online Tutor",
  description:
    "Apply to become a tutor at 1to1 Online Tutor and support students with personalised one-to-one online learning.",
};

export default function BecomeTutorPage() {
  return <BecomeTutorMain />;
}
