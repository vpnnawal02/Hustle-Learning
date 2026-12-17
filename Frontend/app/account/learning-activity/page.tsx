import type { Metadata } from "next";
import LearningActivityPage from "../../pages/account/LearningActivityPage";

export const metadata: Metadata = {
  title: "Learning Activity — Hustle Learning",
  description:
    "Review your learning progress, drill history and assignment history.",
  robots: { index: false, follow: false },
};

export default function LearningActivityRoute() {
  return <LearningActivityPage />;
}
