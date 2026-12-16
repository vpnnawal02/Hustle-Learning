import type { Metadata } from "next";
import SubscriptionHubPage from "../pages/subscription/SubscriptionHubPage";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import { canonical } from "@/lib/seo";

const TITLE =
  "Hustle Learning Subscription Plans | Affordable Online Study Material";
const DESCRIPTION =
  "Explore affordable Hustle Learning subscription plans for Classes 6–12, JEE and NEET. Access study materials, question banks, assignments and Drill Mode.";

export const metadata: Metadata = {
  // Absolute title: delivered exactly as briefed, without the
  // root-layout "| Hustle Learning" template being appended twice.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "online study material subscription",
    "affordable online learning platform",
    "CBSE study material subscription",
    "JEE and NEET preparation",
    "online study resources for students",
    "Class 10 study material",
    "Class 12 study material",
    "chapter-wise question banks",
    "online practice questions",
    "student learning platform",
  ],
  alternates: { canonical: canonical("/subscription") },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl("/subscription"),
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function SubscriptionRoute() {
  return <SubscriptionHubPage />;
}
