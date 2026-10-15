import SignInMain from "@/components/main/SignInMain";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In | 1to1 Tutor Online",
  description: "Access the 1to1 Tutor Online Student & Parent learning portal.",
};
export default function Home() {
  return <SignInMain />;
}
