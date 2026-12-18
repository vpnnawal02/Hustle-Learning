import type { Metadata } from "next";
import ContactPage from "../pages/ContactPage";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import { canonical } from "@/lib/seo";

const TITLE = "Contact Us — Hustle Learning";
const DESCRIPTION =
  "Contact Hustle Learning with questions about courses, subscriptions or home tuition. Call, WhatsApp or email our team, or send an enquiry form.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonical("/contact") },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl("/contact"),
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function ContactRoute() {
  return <ContactPage />;
}
