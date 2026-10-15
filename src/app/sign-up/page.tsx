import SignUpMain from "@/components/main/SignUpMain";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up | 1to1 Tutor Online",
  description: "Create an account on 1to1 Tutor Online.",
};
export default function Home() {
  return <SignUpMain />;
}
