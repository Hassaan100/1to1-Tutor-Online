import AboutMain from "@/components/main/AboutMain";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | 1to1 Online Tutor",
  description:
    "Learn how 1TO1 Online Tutor delivers personalised one-to-one online tutoring with experienced teachers and flexible lessons.",
};

export default function Home() {
  return <AboutMain />;
}
