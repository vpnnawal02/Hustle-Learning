import Link from "next/link";
import { urls } from "@/lib/urls";

export interface ClassPillSubject {
  slug: string;
  name: string;
  href: string;
}

export interface ClassPill {
  slug: string;
  label: string;
  shortLabel: string;
  /** Optional supporting line, e.g. a published-chapter count. */
  meta?: string;
  /** Link target — defaults to the class page. */
  href?: string;
  /** Subjects listed inside this class's dropdown (class page). */
  subjects?: ClassPillSubject[];
}

function ChevronDown({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/**
 * Class selector. Mobile keeps the pill grid exactly as before.
 * On desktop it becomes a minimal pastel-amber panel where each
 * class is a native dropdown listing that class's subjects.
 */
export default function ClassPills({
  classes,
  currentSlug,
}: {
  classes: ClassPill[];
  currentSlug: string;
}) {
  return (
    <>
      {/* Mobile: unchanged pill grid. */}
      <nav aria-label="Switch class" className="lg:hidden">
        <ul className="grid grid-cols-4 md:grid-cols-3 gap-2 lg:border border-border rounded-sm bg-surface p-1">
          {classes.map((cls) => {
            const current = cls.slug === currentSlug;
            return (
              <li key={cls.slug}>
                {current ? (
                  <span
                    aria-current="page"
                    className="inline-flex min-h-[44px] w-full items-center gap-2 rounded-sm bg-accent px-4 text-sm font-semibold whitespace-nowrap text-on-accent"
                  >
                    <span>Class {cls.shortLabel}</span>
                    {cls.meta && (
                      <span className="text-[13px] font-medium text-on-accent/75">
                        {cls.meta}
                      </span>
                    )}
                  </span>
                ) : (
                  <Link
                    href={cls.href ?? urls.classPage(cls.slug)}
                    aria-label={`Open ${cls.label} study material${cls.meta ? ` — ${cls.meta}` : ""}`}
                    className="inline-flex min-h-[44px] w-full items-center gap-2 rounded-sm border border-border bg-surface px-4 text-sm font-medium whitespace-nowrap text-text-secondary transition-colors duration-[var(--motion-quick)] ease-out hover:border-text-muted hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
                  >
                    <span className="font-semibold text-text-primary">
                      Class {cls.shortLabel}
                    </span>
                    {cls.meta && (
                      <span className="text-[13px] text-text-muted">
                        {cls.meta}
                      </span>
                    )}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Desktop: minimal dropdown list. Transparent panel with a light
          border; the selected class gets the pastel amber fill.
          No `dark:` variants: hardcoded amber + dark text matches the
          resources hero and never shifts with the OS theme. */}
      <nav
        aria-label="Switch class"
        className="hidden rounded-md border border-border p-2 lg:block"
      >
        <ul className="flex flex-col divide-y divide-border">
          {classes.map((cls) => {
            const current = cls.slug === currentSlug;
            const href = cls.href ?? urls.classPage(cls.slug);
            if (!cls.subjects || cls.subjects.length === 0) {
              return (
                <li key={cls.slug}>
                  <Link
                    href={href}
                    aria-current={current ? "page" : undefined}
                    aria-label={`Open ${cls.label} study material${cls.meta ? ` — ${cls.meta}` : ""}`}
                    className={`flex items-center justify-between gap-2 px-3 py-2.5 text-sm transition-colors ${
                      current
                        ? "bg-[#ffe6b3] font-semibold text-[#141B2D]"
                        : "font-medium text-text-primary hover:bg-surface-muted"
                    }`}
                  >
                    <span>
                      Class {cls.shortLabel}
                      {cls.meta && (
                        <span className="ml-2 text-[13px] font-normal opacity-75">
                          {cls.meta}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            }
            return (
              <li key={cls.slug}>
                <details
                  open={current || undefined}
                  name="class-switcher"
                  className="group"
                >
                  <summary
                    aria-current={current ? "page" : undefined}
                    className={`flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 text-sm transition-colors [&::-webkit-details-marker]:hidden ${
                      current
                        ? "bg-[#ffe6b3] font-semibold text-[#141B2D]"
                        : "font-medium text-text-primary hover:bg-surface-muted"
                    }`}
                  >
                    <span>
                      Class {cls.shortLabel}
                      {current && (
                        <span className="sr-only"> (current class)</span>
                      )}
                    </span>
                    <ChevronDown className="h-4 w-4 shrink-0 opacity-70 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" />
                  </summary>
                  <ul className="flex flex-col gap-0.5 px-1 pt-1 pb-2">
                    {cls.subjects.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={s.href}
                          className="block px-3 py-2 text-sm font-normal text-text-secondary transition-colors hover:text-text-primary hover:underline hover:underline-offset-4"
                        >
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
