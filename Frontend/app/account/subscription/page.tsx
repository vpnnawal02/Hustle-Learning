import type { Metadata } from "next";
import SubscriptionPage from "../../pages/account/SubscriptionPage";

export const metadata: Metadata = {
  title: "My Subscription — Hustle Learning",
  description:
    "View your current Hustle Learning subscription plan and manage available plans.",
  robots: { index: false, follow: false },
};

export default function AccountSubscriptionRoute() {
  return <SubscriptionPage />;
}
