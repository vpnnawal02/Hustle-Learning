import type { Metadata } from "next";
import { Suspense } from "react";
import RouteSkeleton from "@/app/components/RouteSkeleton";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import { PageTitle } from "@/app/components/typography";
import ContentRenderer from "@/app/components/resources/ContentRenderer";
import Faq from "@/app/components/resources/Faq";
import { PrevNextNav } from "@/app/components/resources/Navigation";
import StudyCourseNav from "@/app/components/resources/StudyCourseNav";
import StudyShell from "@/app/components/resources/StudyShell";
import TableOfContents from "@/app/components/resources/TableOfContents";
import { ComingSoon } from "@/app/components/resources/Navigation";
import JsonLd from "@/app/components/seo/JsonLd";
import {
  CLASS_SLUGS,
  getChapterItem,
  getClass,
  getResourceCategories,
  getResourceCategory,
  getResourceFile,
  getSubject,
} from "@/lib/data/school";
import { isSchoolResourceSlug, publishedItems } from "@/lib/data/helpers";
import { getOfferedResources } from "@/lib/data/availability";
import { displayCategory } from "@/lib/data/display-names";
import { urls } from "@/lib/urls";
import {
  splitWorksheets,
  worksheetDisplayNumber,
} from "@/lib/content/worksheets";
import { articleJsonLd, buildMetadata, canonical } from "@/lib/seo";
import { tocEntries } from "@/lib/content/toc";
import { chapterCrumbs, classMaterialSubjectCrumbs } from "@/lib/breadcrumbs";

export async function generateStaticParams() {
  const out: {
    classSlug: string;
    subject: string;
    resource: string;
    chapter: string;
  }[] = [];
  const categories = await getResourceCategories();
  for (const classSlug of CLASS_SLUGS) {
    const cls = await getClass(classSlug);
    if (!cls) continue;
    for (const subject of cls.subjects) {
      if (subject.status === "archived") continue;
      for (const cat of categories) {
        const file = await getResourceFile(cls.slug, subject.slug, cat.slug);
        for (const item of file?.items ?? []) {
          if (item.status === "archived") continue;
          out.push({
            classSlug,
            subject: subject.slug,
            resource: cat.slug,
            chapter: item.chapterSlug,
          });
          // Workflow B (class-first) alias: /:class/:material/:subject/:chapter.
          out.push({
            classSlug,
            subject: cat.slug,
            resource: subject.slug,
            chapter: item.chapterSlug,
          });
        }
      }
    }
  }
  return out;
}

type Params = {
  classSlug: string;
  subject: string;
  resource: string;
  chapter: string;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { classSlug, subject: subjectSlug, resource, chapter } = await params;
  // Workflow B alias: /:class/:material/:subject/:chapter resolves the
  // same chapter as /:class/:subject/:material/:chapter (canonical).
  const subjectFound = await getSubject(classSlug, subjectSlug);
  const materialMode =
    !subjectFound && isSchoolResourceSlug(subjectSlug);
  const effSubjectSlug = materialMode ? resource : subjectSlug;
  const effResourceSlug = materialMode ? subjectSlug : resource;
  const [found, cat, entry] = await Promise.all([
    getSubject(classSlug, effSubjectSlug),
    getResourceCategory(effResourceSlug),
    getChapterItem(classSlug, effSubjectSlug, effResourceSlug, chapter),
  ]);
  if (!found || !cat || !entry) return {};
  const { item } = entry;
  const path = urls.chapterPage(classSlug, effSubjectSlug, effResourceSlug, chapter);
  return buildMetadata({
    title: `${item.title} | Hustle Learning`,
    description: item.description,
    canonical: canonical(path),
    // Only genuinely published content is indexable.
    noindex: item.status !== "published" || item.blocks.length === 0,
  });
}

export default function ChapterPage({
  params,
}: {
  params: Promise<Params>;
}) {
  return (
    <Suspense fallback={<RouteSkeleton />}>
      <ChapterPageContent params={params} />
    </Suspense>
  );
}

async function ChapterPageContent({
  params,
}: {
  params: Promise<Params>;
}) {
  const { classSlug, subject: subjectSlug, resource, chapter } = await params;
  // Workflow B alias — see generateMetadata above.
  const subjectFound = await getSubject(classSlug, subjectSlug);
  const materialMode =
    !subjectFound && isSchoolResourceSlug(subjectSlug);
  const effSubjectSlug = materialMode ? resource : subjectSlug;
  const effResourceSlug = materialMode ? subjectSlug : resource;
  if (!isSchoolResourceSlug(effResourceSlug)) notFound();
  const [found, cat, entry] = await Promise.all([
    getSubject(classSlug, effSubjectSlug),
    getResourceCategory(effResourceSlug),
    getChapterItem(classSlug, effSubjectSlug, effResourceSlug, chapter),
  ]);
  if (!found || !cat || !entry) notFound();
  const { cls, subject } = found;
  const { item } = entry;
  const displayCat = displayCategory(effSubjectSlug, cat);

  const chapterMeta = subject.chapters.find((c) => c.slug === chapter);
  const chapterTitle = chapterMeta?.title ?? item.title;
  const path = urls.chapterPage(classSlug, effSubjectSlug, effResourceSlug, chapter);
  // Chapters with `## Worksheet N` sections become a clean hub of square
  // worksheet cards — no questions or extra panels, just the picker.
  const worksheets = splitWorksheets(item.blocks);
  const isWorksheetHub = worksheets.length > 0;
  const crumbs = materialMode
    ? [
      ...classMaterialSubjectCrumbs(
        cls.label,
        cls.slug,
        displayCat.title,
        cat.slug,
        subject.name,
      ),
      { label: chapterTitle },
    ]
    : chapterCrumbs(
      cls.label,
      cls.slug,
      subject.name,
      subject.slug,
      displayCat.title,
      cat.slug,
      chapterTitle,
    );

  // Left course rail: chapters with published content in this
  // class/subject/resource, in registry order, with the current
  // chapter highlighted. Anything still in preparation stays out.
  const chapterHref = (slug: string) =>
    urls.chapterPage(classSlug, effSubjectSlug, effResourceSlug, slug);
  const sidebarItems = entry.file.items
    .filter((i) => i.status === "published")
    .map((i) => {
      const meta = subject.chapters.find((c) => c.slug === i.chapterSlug);
      return {
        href: chapterHref(i.chapterSlug),
        number: meta?.number,
        title: meta?.title ?? i.title,
        active: i.chapterSlug === chapter,
      };
    });
  const sidebar = (
    <StudyCourseNav
      backHref={urls.resourcePage(
        classSlug,
        effSubjectSlug,
        effResourceSlug,
      )}
      backLabel={displayCat.title}
      courseTitle={`${cls.label} ${subject.name}`}
      courseMeta={`${displayCat.title} · ${sidebarItems.length} chapters`}
      items={sidebarItems}
    />
  );

  // Draft items render a friendly coming-soon state (noindex via metadata).
  if (item.status !== "published" || item.blocks.length === 0) {
    return (
      <div className="mx-auto w-full max-w-[var(--container-wide)] flex-1 px-4 py-10 md:px-6 md:py-14">
        <Breadcrumbs items={crumbs} />
        <StudyShell sidebar={sidebar}>
          <ComingSoon
            title={`${chapterTitle} — ${displayCat.title} coming soon`}
            description={`Our academic team is verifying this material. Published ${displayCat.shortTitle.toLowerCase()} for ${cls.label} ${subject.name} will appear here automatically.`}
            backHref={urls.resourcePage(classSlug, effSubjectSlug, effResourceSlug)}
            backLabel={`Back to ${displayCat.title}`}
          />
        </StudyShell>
      </div>
    );
  }

  // Other resource tabs for the same chapter (matrix-offered only,
  // with per-subject display labels, e.g. English "Chapter Summary").
  const offered = new Set(await getOfferedResources(effSubjectSlug));
  const categories = (await getResourceCategories())
    .filter((c) => offered.has(c.slug))
    .map((c) => displayCategory(effSubjectSlug, c));
  const tabs: { label: string; href: string; active: boolean }[] = [];
  for (const c of categories) {
    if (c.slug === effResourceSlug) {
      tabs.push({ label: c.shortTitle, href: path, active: true });
      continue;
    }
    const other = await getResourceFile(classSlug, effSubjectSlug, c.slug);
    const has = publishedItems(other).some(
      (i) => i.chapterSlug === chapter,
    );
    if (has) {
      tabs.push({
        label: c.shortTitle,
        href: urls.chapterPage(classSlug, effSubjectSlug, c.slug, chapter),
        active: false,
      });
    }
  }

  // Previous / next chapter within the same class/subject/resource
  // (published chapters only, in registry order).
  const publishedHere = publishedItems(entry.file);
  const hereIndex = publishedHere.findIndex(
    (i) => i.chapterSlug === chapter,
  );
  const neighbor = (idx: number) => {
    const n = publishedHere[idx];
    if (!n) return undefined;
    const meta = subject.chapters.find((c) => c.slug === n.chapterSlug);
    return {
      title: meta?.title ?? n.title,
      href: chapterHref(n.chapterSlug),
    };
  };
  const prevChapter = hereIndex > 0 ? neighbor(hereIndex - 1) : undefined;
  const nextChapter =
    hereIndex >= 0 && hereIndex < publishedHere.length - 1
      ? neighbor(hereIndex + 1)
      : undefined;
  const toc =
    !isWorksheetHub && tocEntries(item.blocks).length >= 2 ? (
      <TableOfContents blocks={item.blocks} />
    ) : undefined;

  return (
    <div className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-10 md:px-6 md:py-14">
      <JsonLd
        data={articleJsonLd({
          headline: item.title,
          description: item.description,
          url: path,
          updatedAt: item.updatedAt,
        })}
      />
      <Breadcrumbs items={crumbs} />

      <StudyShell sidebar={sidebar} toc={toc}>
        <article className="min-w-0 max-w-[1080px]">
          <p className="text-sm leading-[1.6] text-text-secondary">
            {cls.label} · {subject.name} · {cat.title}
            {chapterMeta ? ` · Chapter ${chapterMeta.number}` : ""}
          </p>
          <PageTitle className="mt-2 max-w-[26ch]">
            {item.title}
          </PageTitle>
          {isWorksheetHub ? (
            <p className="mt-3 max-w-[68ch] text-base leading-[1.6] text-text-secondary">
              {item.description}
            </p>
          ) : (
            <p className="mt-3 text-sm text-text-muted">
              Last updated {item.updatedAt}
            </p>
          )}

          {tabs.length > 1 && (
            <nav aria-label="Resource tabs" className="mt-5">
              <ul className="flex flex-wrap gap-2">
                {tabs.map((tab) => (
                  <li key={tab.label}>
                    {tab.active ? (
                      <span
                        aria-current="page"
                        className="inline-flex h-10 items-center rounded bg-brand-navy px-4 text-sm font-semibold text-white"
                      >
                        {tab.label}
                      </span>
                    ) : (
                      <Link
                        href={tab.href}
                        className="inline-flex h-10 items-center rounded border border-border bg-surface px-4 text-sm font-medium text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
                      >
                        {tab.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {isWorksheetHub ? (
            <div
              className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3"
              role="list"
              aria-label="Worksheets"
            >
              {worksheets.map((ws) => (
                <Link
                  key={ws.slug}
                  role="listitem"
                  href={urls.worksheetPage(
                    classSlug,
                    effSubjectSlug,
                    effResourceSlug,
                    chapter,
                    ws.slug,
                  )}
                  className="group flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border border-border bg-surface p-4 text-center transition-all duration-200 hover:-translate-y-1 hover:border-accent/60 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span
                    aria-hidden="true"
                    className="text-4xl font-extrabold tracking-tight text-text-primary transition-colors duration-200 group-hover:text-accent sm:text-5xl"
                  >
                    {worksheetDisplayNumber(ws.slug)}
                  </span>
                  <span className="mt-1 font-bold text-text-primary">
                    {ws.title}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-6">
              <ContentRenderer blocks={item.blocks} wide />
            </div>
          )}

          {!isWorksheetHub && (
            <Faq faqs={item.faqs ?? []} structured={(item.faqs ?? []).length > 0} plain wide />
          )}
          <PrevNextNav prev={prevChapter} next={nextChapter} />
        </article>
      </StudyShell>
    </div>
  );
}
