"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ACCOUNT_NAV_GROUPS, isNavActive } from "./AccountSidebar";

/**
 * Compact account navigation for mobile/tablet (< lg): horizontally
 * scrollable link chips only (no brand/identity header, matching the
 * desktop sidebar). Replaces the sidebar so every account section stays
 * reachable without consuming screen space.
 */
export default function AccountMobileNav() {
  const pathname = usePathname() ?? "/account";
  const items = ACCOUNT_NAV_GROUPS.flatMap((g) => g.items);

  return (
    <div className="mb-6 lg:hidden">
      <nav aria-label="Account">
        <ul className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:-mx-6 md:px-6">
          {items.map((item) => {
            const active = isNavActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2 text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-accent ${
                    active
                      ? "border-transparent bg-brand-navy/[0.08] font-semibold text-text-primary"
                      : "border-border bg-surface font-medium text-text-secondary hover:text-text-primary"
                  }`}
                >
                  <Icon size={15} aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
