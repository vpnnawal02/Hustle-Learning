import type { Metadata } from "next";
import Classes1112Page from "../../pages/subscription/Classes1112Page";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import { canonical } from "@/lib/seo";

const PATH = "/subscription/classes-11-12";
const TITLE =
  "Class 11 & 12 Study Material Subscription | ₹149/Month – Hustle Learning";
const DESCRIPTION =
  "Prepare smarter for Classes 11 and 12 with Hustle Learning. Access organised notes, important questions, study materials, assignments and practice tools for ₹149/month.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "Class 11 study material",
    "Class 12 study material",
    "CBSE Class 12 study material",
    "Class 11 online learning",
    "Class 12 study material subscription",
    "NCERT solutions Class 11 and 12",
    "Class 12 important questions",
    "Class 11 chapter-wise notes",
    "CBSE board examination preparation",
    "Class 12 practice questions",
  ],
  alternates: { canonical: canonical(PATH) },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl(PATH),
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function Classes1112Route() {
  return <Classes1112Page />;
}
