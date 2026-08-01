import HomeTwoMain from "@/components/main/HomeTwoMain";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home | 1to1 Online Tutor",
  description: "1TO1 Online Tutor provides personalised one-to-one online tutoring with expert teachers.",
};

export default function Home() {
  return <HomeTwoMain />;
}
