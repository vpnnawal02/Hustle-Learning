import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Minimalist horizontal course directory — one row per course with thin
 * separators, no cards/shadows/decorative chrome. Used for class hub
 * listings (home + /courses) and subject-course listings (/courses/[class]).
 */
export interface CourseDirectoryItem {
  id: string;
  /** Class number shown in the class card, e.g. "6". */
  identifier?: string;
  /** Optional heading line (subject name on per-class pages). */
  title?: string;
  /** Muted meta line under the title (subject rows). */
  meta?: string;
  description?: string;
  status?: { label: string; tone: "live" | "soon" };
  price?: { primary: string; secondary?: string };
  /** When set the whole row is a link; omit for non-linked rows. */
  href?: string;
  ctaLabel?: string;
  ariaLabel?: string;
}

function RowContent({ item }: { item: CourseDirectoryItem }) {
  return (
    <>
      {/* Live badge pinned to the extreme top-right corner of the row */}
      {item.status?.tone === "live" && (
        <span className="absolute top-3 right-2 z-10 inline-flex items-center gap-1.5 rounded-md bg-red-600 px-2 py-0.5 text-[11px] font-bold tracking-wider text-white uppercase sm:top-3.5">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white" />
          {item.status.label}
        </span>
      )}
      {/* Class card */}
      <span className="flex h-14 w-12 flex-col items-center justify-center rounded-md border border-border bg-surface-muted/60 sm:h-[72px] sm:w-16">
        <span className="text-[10px] font-bold tracking-[0.14em] text-text-muted uppercase">
          Class
        </span>
        <span className="font-display text-xl leading-none font-bold text-text-primary sm:text-[26px]">
          {item.identifier}
        </span>
      </span>

      <span className="min-w-0">
        {item.title && (
          <span className="block text-lg font-bold tracking-tight text-text-primary transition-colors group-hover:text-accent-700 sm:text-xl">
            {item.title}
          </span>
        )}
        {item.meta && (
          <span className="mt-1 block text-sm font-medium text-text-secondary">
            {item.meta}
          </span>
        )}
        {item.description && (
          <span className="mt-1.5 block max-w-[56ch] text-sm leading-relaxed text-text-secondary">
            {item.description}
          </span>
        )}
        {/* Price under the description on mobile */}
        {item.price && (
          <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 sm:hidden">
            {item.price && (
              <span className="text-sm font-bold whitespace-nowrap text-text-primary">
                {item.price.primary}
                {item.price.secondary && (
                  <span className="ml-1.5 text-xs font-medium text-text-muted">
                    {item.price.secondary}
                  </span>
                )}
              </span>
            )}
          </span>
        )}
      </span>

      {/* Price column (desktop/tablet) */}
      <span className="hidden flex-col items-end gap-1 text-right sm:flex">
        {item.price && (
          <>
            <span className="text-base font-bold whitespace-nowrap text-text-primary">
              {item.price.primary}
            </span>
            {item.price.secondary && (
              <span className="text-xs whitespace-nowrap text-text-muted">
                {item.price.secondary}
              </span>
            )}
          </>
        )}
      </span>

      {item.href && (
        <>
          <span className="hidden shrink-0 items-center gap-1.5 self-end -mb-1.5 text-xs font-medium whitespace-nowrap text-text-secondary sm:inline-flex">
            {item.ctaLabel ?? "Explore"}
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </span>
          <span
            aria-hidden="true"
            className="self-end -mb-1.5 text-text-secondary sm:hidden"
          >
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </span>
        </>
      )}
    </>
  );
}

const ROW_CLASSES =
  "group relative grid grid-cols-[52px_minmax(0,1fr)_auto] items-start gap-x-4 px-1 py-5 transition-colors duration-200 hover:bg-surface-muted sm:grid-cols-[68px_minmax(0,1fr)_150px_auto] sm:gap-x-6 sm:px-2 sm:py-6";

export default function CourseDirectory({
  items,
  ariaLabel,
}: {
  items: CourseDirectoryItem[];
  ariaLabel?: string;
}) {
  return (
    <ul aria-label={ariaLabel} className="border-b border-border">
      {items.map((item) => (
        <li key={item.id} className="border-t border-border">
          {item.href ? (
            <Link
              href={item.href}
              aria-label={
                item.ariaLabel ??
                `${item.ctaLabel ?? "Explore"} — ${item.title ?? item.identifier}`
              }
              className={ROW_CLASSES}
            >
              <RowContent item={item} />
            </Link>
          ) : (
            <div className={ROW_CLASSES}>
              <RowContent item={item} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
