import type { Metadata } from "next";
import NotificationsPage from "../../pages/account/NotificationsPage";

export const metadata: Metadata = {
  title: "Notification Preferences — Hustle Learning",
  description:
    "Choose which Hustle Learning updates and reminders you want to receive.",
  robots: { index: false, follow: false },
};

export default function NotificationsRoute() {
  return <NotificationsPage />;
}
