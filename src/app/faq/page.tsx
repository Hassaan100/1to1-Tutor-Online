import FaqMain from "@/components/main/FaqMain";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ | 1to1 Tutor Online",
  description:
    "Find answers to frequently asked questions about 1to1 Tutor Online, our lessons, tutors, and personalised learning programs.",
};

export default function FaqPage() {
  return <FaqMain />;
}
