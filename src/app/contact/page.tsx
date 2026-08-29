import ContactMain from "@/components/main/ContactMain";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | 1to1 Tutor Online",
  description:
    "Contact 1TO1 Tutor Online to find the right tutor for your learning goals.",
};

export default function Home() {
  return <ContactMain />;
}
