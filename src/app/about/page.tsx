import AboutMain from "@/components/main/AboutMain";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | 1to1 Tutor Online",
  description:
    "Learn how 1TO1 Tutor Online delivers personalised one-to-one Tutor Onlineing with experienced teachers and flexible lessons.",
};

export default function Home() {
  return <AboutMain />;
}
