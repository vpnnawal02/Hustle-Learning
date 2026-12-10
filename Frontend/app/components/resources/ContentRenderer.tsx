import type { ContentBlock, ListItem } from "@/types/content";
import type { ReactNode } from "react";
import { tocEntries } from "@/lib/content/toc";
import { isWorksheetHeading, splitMarks } from "@/lib/content/worksheets";
import RichText from "./RichText";

/** Recursive list nodes (sub-points indent under their parent point). */
function listNodes(items: ListItem[]) {
  return items.map((item, j) => (
    <li key={j}>
      <RichText text={item.text} />
      {item.children.length > 0 && (
        <ul className="mt-2 flex list-disc flex-col gap-2 pl-5">
          {listNodes(item.children)}
        </ul>
      )}
    </li>
  ));
}

/**
 * Renders structured content blocks with consistent typography.
 * Each block maps 1:1 to a future MDX component (see docs/ARCHITECTURE.md).
 * Mathematical expressions render as code-styled text until KaTeX lands.
 */
/** Block index → anchor id for h2 headings (same ids the TOC links to). */
function headingIds(blocks: ContentBlock[]): Map<number, string> {
  const entries = tocEntries(blocks);
  const ids = new Map<number, string>();
  let order = 0;
  blocks.forEach((b, bi) => {
    if (b.type === "heading" && b.level === 2) {
      const entry = entries[order];
      order += 1;
      if (entry) ids.set(bi, entry.id);
    }
  });
  return ids;
}

/** Answer body with preserved line breaks: consecutive "• "/"- " lines render
 *  as a real bullet list (PDF-style pointers), other lines as text blocks. */
function AnswerBody({ text }: { text: string }) {
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  if (lines.length <= 1) {
    return <RichText text={text} />;
  }
  const nodes: ReactNode[] = [];
  let bullets: string[] = [];
  let key = 0;
  const flushBullets = () => {
    if (bullets.length === 0) return;
    const items = bullets;
    bullets = [];
    nodes.push(
      <ul
        key={`ans-ul-${key++}`}
        className="flex list-disc flex-col gap-1.5 pl-5"
      >
        {items.map((it, j) => (
          <li key={j}>
            <RichText text={it} />
          </li>
        ))}
      </ul>,
    );
  };
  for (const ln of lines) {
    const m = ln.match(/^[•\-]\s+(.*)$/);
    if (m && m[1].trim().length > 0) {
      bullets.push(m[1].trim());
    } else {
      flushBullets();
      nodes.push(
        <span key={`ans-t-${key++}`} className="block">
          <RichText text={ln} />
        </span>,
      );
    }
  }
  flushBullets();
  return <>{nodes}</>;
}

export default function ContentRenderer({
  blocks,
  wide = false,
}: {
  blocks: ContentBlock[];
  /** Wider reading measure for lesson pages (80ch instead of 68ch). */
  wide?: boolean;
}) {
  const measure = wide ? "max-w-[80ch]" : "max-w-[68ch]";
  const ids = headingIds(blocks);
  // Block indices of h2 sections in article order (for per-section stats).
  const h2Order = blocks.flatMap((b, bi) =>
    b.type === "heading" && b.level === 2 ? [bi] : [],
  );
  // Questions + total marks in the section an h2 heading opens.
  const sectionStats = (bi: number): { count: number; marks: number } => {
    const nextH2 = h2Order.find((h) => h > bi) ?? blocks.length;
    let count = 0;
    let marks = 0;
    for (let k = bi + 1; k < nextH2; k += 1) {
      const b = blocks[k];
      if (b.type === "qa") {
        count += 1;
        marks += splitMarks(b.question).marks ?? 0;
      }
    }
    return { count, marks };
  };
  return (
    <div className="flex flex-col gap-5">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "intro":
            return (
              <p
                key={i}
                className={`${measure} text-base leading-[1.6] text-text-secondary sm:text-lg`}
              >
                <RichText text={block.text} />
              </p>
            );
          case "heading": {
            if (block.level !== 2) {
              return (
                <h3
                  key={i}
                  className="scroll-mt-24 font-sans text-xl font-bold text-text-primary"
                >
                  {block.text}
                </h3>
              );
            }
            const id = ids.get(i);
            if (!isWorksheetHeading(block.text)) {
              return (
                <h2
                  key={i}
                  id={id}
                    className="scroll-mt-24 text-2xl text-balance text-text-primary"
                >
                  {block.text}
                </h2>
              );
            }
            const stats = sectionStats(i);
            // Worksheet section header as plain document heading with its
            // question/marks stats — no boxed card, no reveal hint.
            return (
              <div key={i}>
                <h2
                  id={id}
                  className="scroll-mt-24 text-2xl text-balance text-text-primary"
                >
                  {block.text}
                </h2>
                <p className="mt-1 text-sm text-text-secondary">
                  {stats.count} question{stats.count === 1 ? "" : "s"}
                  {stats.marks > 0 &&
                    ` · ${stats.marks} mark${stats.marks === 1 ? "" : "s"}`}
                </p>
              </div>
            );
          }
          case "paragraph":
            return (
              <p
                key={i}
                className={`${measure} text-base leading-[1.6] text-text-secondary`}
              >
                <RichText text={block.text} />
              </p>
            );
          case "list":
            return block.ordered ? (
              <ol
                key={i}
                className={`flex ${measure} list-decimal flex-col gap-2 pl-6 text-base leading-[1.6] text-text-secondary`}
              >
                {listNodes(block.items)}
              </ol>
            ) : (
              <ul className={`flex ${measure} list-disc flex-col gap-2 pl-6 text-base leading-[1.6] text-text-secondary`} key={i}>
                {listNodes(block.items)}
              </ul>
            );
          case "table":
            return (
              <div
                key={i}
                className="overflow-x-auto rounded-md border border-border"
              >
                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-surface-muted">
                      {block.head.map((h, j) => (
                        <th
                          key={j}
                          scope="col"
                          className="border-b border-border px-4 py-3 font-bold text-text-primary"
                        >
                          <RichText text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r} className="border-b border-border last:border-0">
                        {row.map((cell, c) => (
                          <td key={c} className="px-4 py-3 text-text-secondary">
                            <RichText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "formula":
            return (
              <figure
                key={i}
                className="rounded-md border border-border bg-surface-muted/60 px-5 py-4"
              >
                <figcaption className="text-[13px] font-semibold text-text-secondary">
                  {block.label}
                </figcaption>
                <code className="mt-1.5 block text-base text-text-primary">
                  {block.expression}
                </code>
              </figure>
            );
          case "pre":
            return (
              <pre
                key={i}
                className="max-w-full overflow-x-auto rounded-md border border-border bg-surface-muted/60 px-5 py-4 font-mono text-[15px] leading-[1.7] text-text-primary"
              >
                {block.text}
              </pre>
            );
          case "figure":
            return (
              <figure
                key={i}
                className={`mx-auto w-full ${measure} overflow-hidden rounded-md border border-border bg-surface`}
              >
                {/* Plain img keeps arbitrary source aspect ratios faithful;
                    source diagrams must not be cropped or re-proportioned.
                    next/image offers no optimisation for SVGs and would
                    require dimensions the MDX author cannot know. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={block.src}
                  alt={block.alt}
                  loading="lazy"
                  className="h-auto w-full"
                />
                {block.caption && (
                  <figcaption className="border-t border-border px-4 py-2.5 text-[13px] leading-[1.5] text-text-muted">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          case "callout":
            return (
              <aside
                key={i}
                className={`rounded-md border px-5 py-4 text-[15px] leading-[1.6] ${
                  block.tone === "tip"
                    ? "border-accent/60 bg-accent/10 text-text-primary"
                    : block.tone === "warning"
                      ? "border-red-500/50 bg-red-500/5 text-text-primary"
                      : "border-border bg-surface-muted/60 text-text-secondary"
                }`}
              >
                <strong className="mr-2 font-bold">
                  {block.tone === "tip"
                    ? "Tip:"
                    : block.tone === "warning"
                      ? "Note:"
                      : "Note:"}
                </strong>
                <RichText text={block.text} />
              </aside>
            );
          case "qa": {
            // Document flow for every resource: the question in semibold
            // with the solution directly beneath it — no boxed cards, no
            // tap-to-reveal accordions, no number badges. Source numbering
            // (e.g. "Q1 (i)", "Question 1.") is authoritative.
            const hasAnswer = block.answer.trim().length > 0;
            return (
              <div key={i} className={measure}>
                <p className="font-semibold text-text-primary">
                  <RichText text={block.question} />
                  {block.options && block.options.length > 0 && (
                    <span className="mt-2 grid gap-1 font-normal text-text-secondary sm:grid-cols-2">
                      {block.options.map((opt, oi) => (
                        <span key={oi}>
                          <RichText text={opt} />
                        </span>
                      ))}
                    </span>
                  )}
                </p>
                {hasAnswer &&
                  (block.answer.includes("\n") ? (
                    <div className="mt-2 flex flex-col gap-2 text-[15px] leading-[1.6] text-text-secondary">
                      <AnswerBody text={block.answer} />
                    </div>
                  ) : (
                    <p className="mt-2 text-[15px] leading-[1.6] text-text-secondary">
                      <RichText text={block.answer} />
                    </p>
                  ))}
                {block.demo && (
                  <p className="mt-2 text-[13px] text-text-muted">
                    Demonstration example — illustrates the answer format.
                  </p>
                )}
              </div>
            );
          }
          case "stanza":
            return (
              <figure
                key={i}
                className="rounded-md border border-border bg-surface px-5 py-6 sm:px-8"
              >
                {block.label && (
                  <figcaption className="mb-3 text-left text-[13px] font-semibold tracking-wide text-text-muted uppercase">
                    {block.label}
                  </figcaption>
                )}
                <blockquote className="max-w-[60ch] text-left text-[17px] leading-[1.9] text-text-primary">
                  {block.lines.map((ln, j) => (
                    <span key={j} className="block italic">
                      <RichText text={ln} />
                    </span>
                  ))}
                </blockquote>
              </figure>
            );
          case "keyPoints":            return (
              <div
                key={i}
                className="rounded-md bg-brand-navy p-5 text-brand-white sm:p-6"
              >
                <p className="text-sm font-bold text-accent">
                  Key takeaways
                </p>
                <ul className="mt-2.5 flex flex-col gap-2">
                  {block.points.map((point, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2 text-[15px] leading-[1.55]"
                    >
                      <span aria-hidden="true" className="font-bold text-accent">
                        ✦
                      </span>
                      <span>
                        <RichText text={point} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
