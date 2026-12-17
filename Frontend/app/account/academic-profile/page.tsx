import type { Metadata } from "next";
import AcademicProfilePage from "../../pages/account/AcademicProfilePage";

export const metadata: Metadata = {
  title: "Academic Profile — Hustle Learning",
  description:
    "Manage your academic details such as class, board, session, stream and subjects.",
  robots: { index: false, follow: false },
};

export default function AcademicProfileRoute() {
  return <AcademicProfilePage />;
}
