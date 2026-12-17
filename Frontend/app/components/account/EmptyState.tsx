import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Shared empty state for account lists/tables.
 */
export default function EmptyState({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="rounded-md border border-dashed border-border bg-surface-muted/50 px-5 py-10 text-center">
      <p className="text-base font-bold text-text-primary">{title}</p>
      {description && (
        <p className="mx-auto mt-2 max-w-[46ch] text-sm leading-relaxed text-text-secondary">
          {description}
        </p>
      )}
      {children && (
        <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {children}
        </div>
      )}
    </div>
  );
}

export function EmptyStateLink({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
}) {
  return primary ? (
    <Link
      href={href}
      className="inline-flex h-11 items-center justify-center rounded-md bg-brand-navy px-6 text-sm font-bold text-brand-white transition-colors hover:bg-[#24365c]"
    >
      {children}
    </Link>
  ) : (
    <Link
      href={href}
      className="inline-flex h-11 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy"
    >
      {children}
    </Link>
  );
}
