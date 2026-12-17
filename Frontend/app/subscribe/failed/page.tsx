import type { Metadata } from "next";
import FailedClient from "./FailedClient";
import { absoluteUrl } from "@/lib/site";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Payment Unsuccessful — Hustle Learning",
  description:
    "Your Hustle Learning payment was not successful. Your subscription details have been preserved — retry or return to the subscription flow.",
  alternates: { canonical: canonical("/subscribe/failed") },
  openGraph: {
    title: "Payment Unsuccessful — Hustle Learning",
    description: "Frontend placeholder. Selections are preserved for retry.",
    url: absoluteUrl("/subscribe/failed"),
    type: "website",
  },
  robots: { index: false, follow: false },
};

export default function SubscribeFailedRoute() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <main className="mx-auto flex w-full max-w-[1050px] flex-1 flex-col justify-center px-4 py-10 md:px-6">
        <FailedClient />
      </main>
    </div>
  );
}
