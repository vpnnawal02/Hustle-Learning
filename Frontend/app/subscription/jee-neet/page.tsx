import type { Metadata } from "next";
import JeeNeetPage from "../../pages/subscription/JeeNeetPage";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import { canonical } from "@/lib/seo";

const PATH = "/subscription/jee-neet";
const TITLE =
  "JEE & NEET Study Material Subscription | ₹199/Month – Hustle Learning";
const DESCRIPTION =
  "Prepare for JEE and NEET with affordable study resources from Hustle Learning. Access practice questions, question banks and Drill Mode for ₹199/month.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "JEE study material subscription",
    "NEET study material subscription",
    "affordable JEE preparation",
    "affordable NEET preparation",
    "JEE NEET online study material",
    "JEE practice questions",
    "NEET practice questions",
    "chapter-wise MCQs",
    "JEE question banks",
    "NEET question banks",
    "competitive examination preparation",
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

export default function JeeNeetRoute() {
  return <JeeNeetPage />;
}
