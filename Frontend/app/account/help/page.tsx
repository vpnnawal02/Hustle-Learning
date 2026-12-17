import type { Metadata } from "next";
import HelpSupportPage from "../../pages/account/HelpSupportPage";

export const metadata: Metadata = {
  title: "Help & Support — Hustle Learning",
  description:
    "Find answers in the Hustle Learning FAQs or contact our support team.",
  robots: { index: false, follow: false },
};

export default function HelpRoute() {
  return <HelpSupportPage />;
}
