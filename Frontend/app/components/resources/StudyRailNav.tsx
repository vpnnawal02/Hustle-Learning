import Link from "next/link";

/**
 * Right-rail link list for lesson pages without section headings
 * (e.g. worksheets in this chapter). Matches the Lesson-contents rail.
 */
export default function StudyRailNav({
  title,
  items,
}: {
  title: string;
  items: { label: string; sub?: string; href: string; active: boolean }[];
}) {
  if (items.length === 0) return null;
  return (
    <nav aria-label={title}>
      <p className="text-[15px] font-bold text-text-primary">{title}</p>
      <ol className="mt-2 border-l border-rule">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`block border-l-2 py-1.5 pr-2 pl-4 text-sm transition-colors ${
                item.active
                  ? "-ml-px border-accent font-semibold text-text-primary"
                  : "-ml-px border-transparent text-text-secondary hover:border-border-strong hover:text-text-primary"
              }`}
            >
              <span className="block leading-snug">{item.label}</span>
              {item.sub && (
                <span className="mt-0.5 block text-[13px] text-text-muted">
                  {item.sub}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
