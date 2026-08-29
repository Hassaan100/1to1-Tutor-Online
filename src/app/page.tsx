import HomeTwoMain from "@/components/main/HomeTwoMain";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home | 1to1 Tutor Online",
  description:
    "1TO1 Tutor Online provides personalised one-to-one Tutor Onlineing with expert teachers.",
};

export default function Home() {
  return <HomeTwoMain />;
}
