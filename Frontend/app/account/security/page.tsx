import type { Metadata } from "next";
import SecurityPage from "../../pages/account/SecurityPage";

export const metadata: Metadata = {
  title: "Security & Privacy — Hustle Learning",
  description:
    "Manage your Hustle Learning account security, password and privacy settings.",
  robots: { index: false, follow: false },
};

export default function SecurityRoute() {
  return <SecurityPage />;
}
