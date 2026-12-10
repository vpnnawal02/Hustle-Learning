"use client";

import { useEffect, useState } from "react";
import type { ContentBlock } from "@/types/content";
import { tocEntries } from "@/lib/content/toc";

/**
 * "On this page" navigation: every entry links to its section
 * (smooth scroll with navbar offset), and the section currently in
 * view is underlined via IntersectionObserver scroll-spy.
 */
export default function TableOfContents({ blocks }: { blocks: ContentBlock[] }) {
  const entries = tocEntries(blocks);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (entries.length === 0) return;
    const observer = new IntersectionObserver(
      (updates) => {
        for (const u of updates) {
          if (u.isIntersecting) setActive(u.target.id);
        }
      },
      { rootMargin: "-15% 0px -75% 0px" },
    );
    for (const e of entries) {
      const el = document.getElementById(e.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blocks]);

  if (entries.length < 2) return null;

  return (
    <nav aria-label="On this page">
      <p className="text-[15px] font-bold text-text-primary">On this page</p>
      <ol className="mt-2 border-l border-rule">
        {entries.map((h) => {
          const isActive = h.id === active;
          return (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`block border-l-2 py-1.5 pr-2 pl-4 text-sm transition-colors ${
                  isActive
                    ? "-ml-px border-accent font-semibold text-text-primary"
                    : "-ml-px border-transparent text-text-secondary hover:border-border-strong hover:text-text-primary"
                }`}
              >
                {h.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
