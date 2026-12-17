"use client";

import { usePathname } from "next/navigation";
import { ChevronRight, CircleUserRound } from "lucide-react";

const LABELS: Record<string, string> = {
  "/account": "Profile",
  "/account/my-courses": "My Courses",
  "/account/academic-profile": "Academic Profile",
  "/account/learning-activity": "Learning Activity",
  "/account/subscription": "My Subscription",
  "/account/payment-history": "Payment History",
  "/account/personal-information": "Personal Information",
  "/account/security": "Security",
  "/account/notifications": "Notifications",
  "/account/help": "Help & Support",
};

/**
 * Breadcrumb bar at the top of the account content column
 * ("My Account / Profile"), matching the reference settings layout.
 */
export default function AccountTopBar() {
  const pathname = usePathname() ?? "/account";
  const label = LABELS[pathname] ?? "Profile";

  return (
    <div className="sticky top-16 z-30 border-b border-border bg-surface min-[1200px]:top-20">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 px-4 py-3 text-sm md:px-6"
      >
        <span className="font-medium text-text-secondary">My Account</span>
        <ChevronRight size={14} aria-hidden="true" className="text-text-muted" />
        <span
          aria-current="page"
          className="inline-flex items-center gap-1.5 font-semibold text-text-primary"
        >
          <CircleUserRound size={16} aria-hidden="true" className="text-text-secondary" />
          {label}
        </span>
      </nav>
    </div>
  );
}
