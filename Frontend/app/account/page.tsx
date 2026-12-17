import type { Metadata } from "next";
import AccountOverviewPage from "../pages/account/AccountOverviewPage";

export const metadata: Metadata = {
  title: "My Account — Hustle Learning",
  description:
    "View your Hustle Learning account overview: profile, academic summary, learning activity and subscription.",
  robots: { index: false, follow: false },
};

export default function AccountRoute() {
  return <AccountOverviewPage />;
}
