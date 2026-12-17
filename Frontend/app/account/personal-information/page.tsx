import type { Metadata } from "next";
import PersonalInformationPage from "../../pages/account/PersonalInformationPage";

export const metadata: Metadata = {
  title: "Personal Information — Hustle Learning",
  description:
    "Manage your personal details and account identity on Hustle Learning.",
  robots: { index: false, follow: false },
};

export default function PersonalInformationRoute() {
  return <PersonalInformationPage />;
}
