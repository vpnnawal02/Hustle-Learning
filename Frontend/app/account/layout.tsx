import type { ReactNode } from "react";
import AccountSidebar from "../components/account/AccountSidebar";
import AccountMobileNav from "../components/account/AccountMobileNav";
import AccountTopBar from "../components/account/AccountTopBar";

/**
 * Shared account shell (reference settings layout): flat white sidebar
 * on the left, light-grey content canvas with a breadcrumb top bar
 * ("My Account / Profile") and white section cards.
 * Root navbar/footer (app/layout.tsx) wrap this unchanged.
 */
export default function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-surface-muted/40 text-text-primary">
      <div className="mx-auto grid w-full max-w-[var(--container-wide)] lg:grid-cols-[280px_minmax(0,1fr)]">
        {/* Desktop sidebar — flat panel, flush with content edge */}
        <aside
          aria-label="Account sidebar"
          className="sticky top-16 hidden h-[calc(100svh-4rem)] self-start border-r border-border bg-surface min-[1200px]:top-20 min-[1200px]:h-[calc(100svh-5rem)] lg:block"
        >
          <AccountSidebar />
        </aside>

        {/* Main column */}
        <main className="min-w-0 pb-12">
          <AccountTopBar />
          <div className="px-4 py-6 md:px-6 md:py-8 lg:px-8">
            <AccountMobileNav />
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
