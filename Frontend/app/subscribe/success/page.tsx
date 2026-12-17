import type { Metadata } from "next";
import SuccessClient from "./SuccessClient";
import { absoluteUrl } from "@/lib/site";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Subscription Received — Hustle Learning",
  description:
    "Your Hustle Learning subscription request has been received. This is a frontend placeholder — activation requires verified payment.",
  alternates: { canonical: canonical("/subscribe/success") },
  openGraph: {
    title: "Subscription Received — Hustle Learning",
    description:
      "Frontend placeholder confirmation. No payment was processed.",
    url: absoluteUrl("/subscribe/success"),
    type: "website",
  },
  robots: { index: false, follow: false },
};

export default function SubscribeSuccessRoute() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <main className="mx-auto flex w-full max-w-[1050px] flex-1 flex-col justify-center px-4 py-10 md:px-6">
        <SuccessClient />
      </main>
    </div>
  );
}
