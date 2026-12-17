import type { Metadata } from "next";
import PaymentHistoryPage from "../../pages/account/PaymentHistoryPage";

export const metadata: Metadata = {
  title: "Payment History — Hustle Learning",
  description:
    "View your Hustle Learning subscription payments and transaction records.",
  robots: { index: false, follow: false },
};

export default function PaymentHistoryRoute() {
  return <PaymentHistoryPage />;
}
