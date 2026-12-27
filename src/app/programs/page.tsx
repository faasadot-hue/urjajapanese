import type { Metadata } from "next";
import ProgramsHubClient from "./ProgramsHubClient";

export const metadata: Metadata = {
  title: "Japanese Language & Professional Programs | URJA India",
  description: "JLPT coaching, Business Japanese, conversation courses, corporate training. Find the program that fits your goal.",
  openGraph: {
    title: "Japanese Language & Professional Programs | URJA India",
    description: "JLPT coaching, Business Japanese, conversation courses, corporate training. Find the program that fits your goal.",
    type: "website",
    url: "/programs",
  },
  alternates: {
    canonical: "/programs",
  }
};

export default function ProgramsHubPage() {
  return <ProgramsHubClient />;
}
