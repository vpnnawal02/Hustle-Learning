import type { Metadata } from "next";
import SubscribeFlow from "../components/subscribe/SubscribeFlow";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import { canonical } from "@/lib/seo";

const TITLE = "Subscribe — Hustle Learning";
const DESCRIPTION =
  "Choose a Hustle Learning subscription plan for Classes 6–10, Classes 11–12, JEE or NEET. Complete student details, create your account and review checkout in about 2 minutes.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonical("/subscribe") },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl("/subscribe"),
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function SubscribeRoute() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <main className="flex flex-1 flex-col">
        <SubscribeFlow />
      </main>
    </div>
  );
}
