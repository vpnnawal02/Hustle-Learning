import Link from "next/link";

/**
 * Left course rail for study lesson pages (Odyssey-style three-column
 * layout): back link, course title, and the full chapter list with the
 * current chapter highlighted. Server-rendered; the mobile drawer in
 * StudyShell reuses this markup.
 */
export interface StudyCourseNavItem {
  href: string;
  /** Registry chapter number (1-based), shown as a muted "Ch N" marker. */
  number?: number;
  title: string;
  active: boolean;
  /** Draft chapters render muted with a "Soon" pill (page = coming soon). */
  published: boolean;
}

export default function StudyCourseNav({
  backHref,
  backLabel,
  courseTitle,
  courseMeta,
  items,
}: {
  backHref: string;
  backLabel: string;
  courseTitle: string;
  courseMeta?: string;
  items: StudyCourseNavItem[];
}) {
  return (
    <nav aria-label="Course contents" className="flex flex-col gap-5">
      <div>
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-secondary underline-offset-4 hover:text-text-primary hover:underline"
        >
          <span aria-hidden="true">←</span> Back to {backLabel}
        </Link>
        <p className="mt-3 text-xl leading-tight font-bold text-balance text-text-primary">
          {courseTitle}
        </p>
        {courseMeta && (
          <p className="mt-1 text-[13px] text-text-muted">{courseMeta}</p>
        )}
      </div>
      <ol className="flex flex-col gap-0.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              aria-disabled={!item.published && !item.active ? true : undefined}
              className={`group flex items-start gap-2.5 rounded-md px-3 py-2 text-sm transition-colors ${
                item.active
                  ? "border-l-2 border-accent bg-surface-muted font-semibold text-text-primary"
                  : "border-l-2 border-transparent font-medium text-text-secondary hover:bg-surface-muted hover:text-text-primary"
              } ${item.published ? "" : "opacity-70"}`}
            >
              {item.number !== undefined && (
                <span
                  aria-hidden="true"
                  className={`mt-px w-9 shrink-0 text-[13px] tabular-nums ${
                    item.active
                      ? "font-bold text-text-primary"
                      : "text-text-muted"
                  }`}
                >
                  Ch {item.number}
                </span>
              )}
              <span className="min-w-0 flex-1 leading-snug">
                {item.title}
                {!item.published && (
                  <span className="ml-2 inline-block rounded bg-badge-grey px-1.5 py-px align-middle text-[11px] font-bold text-text-muted">
                    Soon
                  </span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
