import type { Metadata } from "next";
import MyCoursesPage from "../../pages/account/MyCoursesPage";

export const metadata: Metadata = {
  title: "My Courses — Hustle Learning",
  description:
    "View your enrolled Hustle Learning live batch courses and learning progress.",
  robots: { index: false, follow: false },
};

export default function MyCoursesRoute() {
  return <MyCoursesPage />;
}
