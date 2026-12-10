"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";

/**
 * Three-column lesson shell (left course rail, center article, right
 * contents rail). Below `lg` the course rail becomes a slide-over drawer;
 * below `xl` the contents rail collapses into a disclosure above the
 * article. Theme comes entirely from site tokens (light/dark aware).
 */
export default function StudyShell({
  sidebar,
  toc,
  tocSummary = "On this page",
  children,
}: {
  sidebar: ReactNode;
  /** Right-rail contents (TableOfContents, worksheet list, …). */
  toc?: ReactNode;
  tocSummary?: string;
  children: ReactNode;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const close = useCallback(() => setDrawerOpen(false), []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [drawerOpen, close]);

  return (
    <div className="mt-6 lg:grid lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[300px_minmax(0,1fr)_260px] xl:gap-10">
      {/* Mobile course-nav trigger */}
      <div className="mb-5 flex items-center gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-haspopup="dialog"
          className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-surface px-4 text-sm font-semibold text-text-primary transition-colors hover:border-accent"
        >
          <span aria-hidden="true">☰</span> Chapters
        </button>
      </div>

      {/* Left rail: static on desktop, slide-over drawer on mobile */}
      <aside className="hidden min-w-0 self-start lg:sticky lg:top-24 lg:block lg:max-h-[calc(100svh-7rem)] lg:overflow-y-auto lg:border-r lg:border-rule lg:pr-6">
        {sidebar}
      </aside>
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Course contents"
        >
          <button
            type="button"
            aria-label="Close course contents"
            onClick={close}
            className="absolute inset-0 cursor-default bg-brand-navy/50"
          />
          <div className="absolute inset-y-0 left-0 flex w-[86vw] max-w-[340px] flex-col gap-4 overflow-y-auto border-r border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-text-primary">
                Course contents
              </p>
              <button
                type="button"
                onClick={close}
                autoFocus
                aria-label="Close"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-lg text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div onClick={close}>{sidebar}</div>
          </div>
        </div>
      )}

      {/* Center article */}
      <div className="min-w-0">{children}</div>

      {/* Right rail: static on xl, disclosure below */}
      {toc && (
        <>
          <aside className="hidden min-w-0 self-start xl:sticky xl:top-24 xl:block xl:max-h-[calc(100svh-7rem)] xl:overflow-y-auto">
            {toc}
          </aside>
          <details className="mt-8 rounded-md border border-border bg-surface p-4 xl:hidden">
            <summary className="cursor-pointer text-sm font-bold text-text-primary">
              {tocSummary}
            </summary>
            <div className="mt-3">{toc}</div>
          </details>
        </>
      )}
    </div>
  );
}
