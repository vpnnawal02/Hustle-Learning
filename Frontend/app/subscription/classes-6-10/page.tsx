import type { Metadata } from "next";
import Classes610Page from "../../pages/subscription/Classes610Page";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import { canonical } from "@/lib/seo";

const PATH = "/subscription/classes-6-10";
const TITLE =
  "Class 6 to 10 Study Material Subscription | ₹99/Month – Hustle Learning";
const DESCRIPTION =
  "Get affordable online study material for Classes 6–10 at just ₹99/month. Access NCERT solutions, notes, worksheets, question banks and Drill Mode.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "Class 6 to 10 study material",
    "online study material for Class 10",
    "CBSE study material subscription",
    "Class 9 study material",
    "Class 10 study material subscription",
    "NCERT solutions Class 6 to 10",
    "class-wise notes and worksheets",
    "CBSE important questions",
    "chapter-wise question banks",
    "online learning for school students",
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

export default function Classes610Route() {
  return <Classes610Page />;
}
