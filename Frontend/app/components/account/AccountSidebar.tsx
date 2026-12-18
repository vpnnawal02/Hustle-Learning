"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Activity,
  Bell,
  BookOpen,
  GraduationCap,
  Home,
  LifeBuoy,
  LogOut,
  Receipt,
  Repeat,
  ShieldCheck,
  User,
  type LucideIcon,
} from "lucide-react";
import ConfirmationModal from "./ConfirmationModal";

export interface AccountNavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export interface AccountNavGroup {
  heading: string;
  items: AccountNavItem[];
}

export const ACCOUNT_NAV_GROUPS: AccountNavGroup[] = [
  {
    heading: "Account",
    items: [
      { href: "/account", label: "Overview", icon: Home },
      { href: "/account/my-courses", label: "My Courses", icon: BookOpen },
      { href: "/account/academic-profile", label: "Academic Profile", icon: GraduationCap },
      { href: "/account/learning-activity", label: "Learning Activity", icon: Activity },
    ],
  },
  {
    heading: "Subscription",
    items: [
      { href: "/account/subscription", label: "My Subscription", icon: Repeat },
      { href: "/account/payment-history", label: "Payment History", icon: Receipt },
    ],
  },
  {
    heading: "Settings",
    items: [
      { href: "/account/personal-information", label: "Personal Information", icon: User },
      { href: "/account/security", label: "Security", icon: ShieldCheck },
      { href: "/account/notifications", label: "Notifications", icon: Bell },
    ],
  },
  {
    heading: "Support",
    items: [{ href: "/account/help", label: "Help & Support", icon: LifeBuoy }],
  },
];

export function isNavActive(pathname: string, href: string): boolean {
  if (href === "/account") return pathname === "/account";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function StudentAvatar({
  name,
  sizeClass = "h-11 w-11 text-sm",
}: {
  name: string;
  sizeClass?: string;
}) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-brand-navy font-bold text-brand-white ${sizeClass}`}
    >
      {initials}
    </span>
  );
}

export default function AccountSidebar() {
  const pathname = usePathname() ?? "/account";
  const router = useRouter();
  const [logoutOpen, setLogoutOpen] = useState(false);

  return (
    <div className="flex h-full flex-col bg-surface">
      {/* Navigation only — no brand/identity header (site navbar carries the logo) */}
      <nav aria-label="Account" className="flex-1 overflow-y-auto px-4 pt-6 pb-4">
        {ACCOUNT_NAV_GROUPS.map((group) => (
          <div key={group.heading} className="mb-6 last:mb-0">
            <p className="px-2 text-sm font-medium text-text-secondary">
              {group.heading}
            </p>
            <ul className="mt-2 flex flex-col gap-0.5">
              {group.items.map((item) => {
                const active = isNavActive(pathname, item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-[40px] items-center gap-2.5 rounded-md px-2.5 py-2 text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-accent ${
                        active
                          ? "bg-surface-muted font-medium text-text-primary"
                          : "font-normal text-text-secondary hover:bg-surface-muted/70 hover:text-text-primary"
                      }`}
                    >
                      <Icon
                        size={18}
                        aria-hidden="true"
                        strokeWidth={active ? 2.2 : 1.8}
                        className="shrink-0 text-text-secondary"
                      />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom: logout (demo — no session to clear yet) */}
      <div className="px-4 py-3">
        <button
          type="button"
          onClick={() => setLogoutOpen(true)}
          className="flex min-h-[40px] w-full items-center gap-2.5 rounded-md border border-red-300 bg-red-50 px-2.5 py-2 text-[15px] font-medium text-red-700 transition-colors hover:border-red-400 hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-accent"
        >
          <LogOut size={18} aria-hidden="true" strokeWidth={1.8} className="shrink-0 text-red-600" />
          Log Out
        </button>
      </div>

      <ConfirmationModal
        open={logoutOpen}
        title="Log out of Hustle Learning?"
        description="This frontend demo has no signed-in session to clear. Confirming will take you to the Login page."
        confirmLabel="Log Out"
        onCancel={() => setLogoutOpen(false)}
        onConfirm={() => {
          setLogoutOpen(false);
          try {
            window.localStorage.removeItem("hl-auth-demo");
          } catch {
            // ignore
          }
          router.push("/login");
        }}
      />
    </div>
  );
}
