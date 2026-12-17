import type { ReactNode } from "react";

/**
 * White section card used across account screens (reference style):
 * optional heading row (title left, action right) with content below.
 */
export default function AccountCard({
  title,
  titleId,
  action,
  children,
  className = "",
}: {
  title?: string;
  titleId?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      aria-labelledby={title ? titleId : undefined}
      className={`overflow-hidden rounded-md border border-border bg-surface ${className}`}
    >
      {(title || action) && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 sm:px-6">
          {title ? (
            <h2
              id={titleId}
              className="text-base font-semibold text-text-primary"
            >
              {title}
            </h2>
          ) : (
            <span />
          )}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

/**
 * Label/value row for detail lists inside account cards.
 * Pair with `divide-y divide-dashed divide-border` on the parent <dl>
 * for the dotted separators in the reference design.
 */
export function DetailRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[128px_minmax(0,1fr)] gap-4 px-5 py-3.5 sm:grid-cols-[220px_minmax(0,1fr)] sm:px-6">
      <dt className="text-sm text-text-secondary">{label}</dt>
      <dd className="min-w-0 text-sm font-medium text-text-primary">{children}</dd>
    </div>
  );
}
