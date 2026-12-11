import Link from "next/link";
import type { ChapterMeta, ChapterResourceItem } from "@/types/content";

/**
 * Chapter navigation as structured text-link rows (no cards):
 * chapter number + title + arrow affordance. Only chapters with
 * published content are listed — anything still in preparation stays
 * hidden until it is verified and published.
 */
export function ChapterList({
  chapters,
  hrefFor,
  publishedSlugs,
  updatedAtFor,
}: {
  chapters: ChapterMeta[];
  hrefFor: (chapterSlug: string) => string;
  publishedSlugs?: Set<string>;
  updatedAtFor?: (chapterSlug: string) => string | undefined;
}) {
  const visible = chapters.filter(
    (c) => publishedSlugs?.has(c.slug) ?? c.status === "published",
  );
  if (visible.length === 0) return null;
  return (
    <ol className="border-t border-border">
      {visible.map((chapter) => (
        <li key={chapter.slug} id={chapter.slug} className="scroll-mt-24">
          <Link
            href={hrefFor(chapter.slug)}
            aria-label={`Chapter ${chapter.number}: ${chapter.title}`}
            className="group flex min-h-[56px] items-center gap-3 border-b border-border py-3 transition-colors hover:bg-surface-muted/50"
          >
            <span
              aria-hidden="true"
              className="w-16 shrink-0 text-sm font-bold text-text-muted"
            >
              Ch. {chapter.number}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-text-primary group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4">
                {chapter.title}
              </span>
              {updatedAtFor?.(chapter.slug) && (
                <span className="mt-0.5 block text-[13px] text-text-muted">
                  Updated {updatedAtFor(chapter.slug)}
                </span>
              )}
            </span>
            <span className="shrink-0 text-sm font-semibold text-navy-700 group-hover:underline group-hover:underline-offset-4">
              Open
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** Props helper: map resource items to the chapter list. */
export function itemsToPublishedSets(items: ChapterResourceItem[]): {
  slugs: Set<string>;
  updatedAt: Map<string, string>;
} {
  const slugs = new Set<string>();
  const updatedAt = new Map<string, string>();
  for (const item of items) {
    if (item.status !== "published") continue;
    slugs.add(item.chapterSlug);
    updatedAt.set(item.chapterSlug, item.updatedAt);
  }
  return { slugs, updatedAt };
}
