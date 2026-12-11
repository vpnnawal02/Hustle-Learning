import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "../layout/Breadcrumbs";
import { PageTitle } from "../typography";
import ContentRenderer from "../resources/ContentRenderer";
import Faq from "../resources/Faq";
import ResourceCards from "../resources/ResourceCards";
import SubjectCards from "../classes/SubjectCards";
import { ResourceIcon } from "../resources/icons";
import { resourceTint } from "../resources/resource-tints";
import { ComingSoon } from "../resources/Navigation";
import JsonLd from "../seo/JsonLd";
import { getExam, getExamResourceFile } from "@/lib/data/exams";
import { publishedExamItems } from "@/lib/data/helpers";
import {
  examCrumbs,
  examResourceCrumbs,
  examSubjectCrumbs,
} from "@/lib/breadcrumbs";
import { articleJsonLd } from "@/lib/seo";
import { urls } from "@/lib/urls";

/** Reusable exam landing template — used by /jee and /neet. */
export async function ExamLanding({ examSlug }: { examSlug: string }) {
  const exam = await getExam(examSlug);
  if (!exam || exam.status !== "published") notFound();

  const subjects = exam.subjects.filter((s) => s.status === "published");

  // Only resources with published items are linked — empty material
  // stays hidden until verified.
  const resourcesBySubject = new Map<string, typeof exam.resources>();
  for (const subject of subjects) {
    const live: typeof exam.resources = [];
    for (const res of exam.resources) {
      const file = await getExamResourceFile(exam.slug, subject.slug, res.slug);
      if (publishedExamItems(file).length > 0) live.push(res);
    }
    resourcesBySubject.set(subject.slug, live);
  }

  return (
    <div className="mx-auto w-full max-w-[var(--container-wide)] flex-1 px-4 py-10 md:px-6 md:py-14">
      <Breadcrumbs items={examCrumbs(exam.name)} />
      <p className="mt-6 text-sm leading-[1.6] text-text-secondary">
        {exam.fullName} · {exam.tagline}
      </p>
      <PageTitle className="mt-2 max-w-[24ch]">
        {exam.name} Preparation
      </PageTitle>
      <p className="mt-4 max-w-[68ch] text-base leading-[1.6] text-text-secondary sm:text-lg">
        {exam.description}
      </p>

      {(exam.sections ?? []).map((section) => (
        <section key={section.heading} className="mt-8 max-w-[72ch]">
          <h2 className="text-2xl text-text-primary">
            {section.heading}
          </h2>
          {section.body.map((para, i) => (
            <p
              key={i}
              className="mt-3 text-[15px] leading-[1.65] text-text-secondary sm:text-base"
            >
              {para}
            </p>
          ))}
        </section>
      ))}

      <h2 className="mt-12 text-2xl text-text-primary">
        {exam.name} Subjects & Resources
      </h2>
      <p className="mt-2 max-w-[68ch] text-[15px] leading-[1.6] text-text-secondary">
        Open a subject for its chapters, or jump straight to notes, PYQs,
        practice sets, mocks and revision for any subject.
      </p>
      <div className="mt-4 max-w-[860px]">
        {subjects.map((subject) => {
          const liveResources = resourcesBySubject.get(subject.slug) ?? [];
          if (liveResources.length === 0) return null;
          return (
            <section key={subject.slug} aria-label={subject.name} className="mt-10 first:mt-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold tracking-tight text-text-primary">
                  <Link
                    href={urls.examSubjectPage(exam.slug, subject.slug)}
                    className="hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-4"
                  >
                    {subject.name}
                  </Link>
                </h3>
                <span className="text-[13px] font-medium text-text-muted">
                  {subject.tagline}
                </span>
              </div>
              <ResourceCards
                items={liveResources.map((res) => {
                  const tint = resourceTint(res.slug);
                  return {
                    title: res.title,
                    blurb: res.description,
                    href: urls.examResourcePage(exam.slug, subject.slug, res.slug),
                    icon: <ResourceIcon name={res.icon} size={22} />,
                    tintText: tint.text,
                    colorVar: tint.colorVar,
                  };
                })}
              />
            </section>
          );
        })}
      </div>

      <div className="max-w-[860px]">
        <Faq faqs={exam.faqs ?? []} heading={`${exam.name}: FAQs`} />
      </div>
    </div>
  );
}

/** Reusable exam subject template — /jee/physics, /neet/biology, … */
export async function ExamSubjectPage({
  examSlug,
  subjectSlug,
}: {
  examSlug: string;
  subjectSlug: string;
}) {
  const exam = await getExam(examSlug);
  const subject = exam?.subjects.find(
    (s) => s.slug === subjectSlug && s.status !== "archived",
  );
  if (!exam || !subject || subject.status !== "published") notFound();

  const resourceCounts = new Map<string, number>();
  for (const res of exam.resources) {
    const file = await getExamResourceFile(exam.slug, subject.slug, res.slug);
    resourceCounts.set(res.slug, publishedExamItems(file).length);
  }
  const siblingSubjects = exam.subjects.filter(
    (s) => s.slug !== subject.slug && s.status === "published",
  );

  return (
    <div className="mx-auto w-full max-w-[var(--container-wide)] flex-1 px-4 py-10 md:px-6 md:py-14">
      <Breadcrumbs items={examSubjectCrumbs(exam.name, exam.slug, subject.name)} />
      <p className="mt-6 text-sm leading-[1.6] text-text-secondary">
        {exam.name} · {subject.tagline}
      </p>
      <PageTitle className="mt-2 max-w-[24ch]">
        {exam.name} {subject.name}
      </PageTitle>
      <p className="mt-4 max-w-[68ch] text-base leading-[1.6] text-text-secondary sm:text-lg">
        {subject.description}
      </p>
      <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.6] text-text-secondary">
        Choose a resource type below — every card opens published material.
      </p>

      <h2 className="mt-10 text-2xl text-text-primary">
        {subject.name} Resources
      </h2>
      <div className="mt-6 max-w-[860px]">
        <ResourceCards
          items={exam.resources
            .filter((res) => (resourceCounts.get(res.slug) ?? 0) > 0)
            .map((res) => {
              const tint = resourceTint(res.slug);
              return {
                title: res.title,
                blurb: res.description,
                href: urls.examResourcePage(exam.slug, subject.slug, res.slug),
                icon: <ResourceIcon name={res.icon} size={22} />,
                tintText: tint.text,
                colorVar: tint.colorVar,
              };
            })}
        />
      </div>

      <h2 className="mt-12 text-2xl text-text-primary">
        {subject.name} Chapters
      </h2>
      <ol className="mt-4 max-w-[860px] border-t border-border">
        {subject.chapters
          .filter((chapter) => chapter.status === "published")
          .map((chapter, i) => (
            <li
              key={chapter.slug}
              className="flex min-h-[56px] items-center gap-3 border-b border-border py-3"
            >
              <span
                aria-hidden="true"
                className="w-12 shrink-0 text-sm font-bold text-text-muted"
              >
                {i + 1}
              </span>
              <span className="flex-1 font-semibold text-text-primary">
                {chapter.title}
              </span>
            </li>
          ))}
      </ol>

      {siblingSubjects.length > 0 && (
        <>
          <h2 className="mt-12 text-2xl text-text-primary">
            More {exam.name} Subjects
          </h2>
          <div className="mt-6 max-w-[860px]">
            <SubjectCards
              subjects={siblingSubjects.map((s) => ({
                slug: s.slug,
                name: s.name,
                href: urls.examSubjectPage(exam.slug, s.slug),
              }))}
            />
          </div>
        </>
      )}
    </div>
  );
}

/**
 * Reusable exam resource template — /jee/physics/notes, …
 * Items render inline (exam URLs stop at the resource level).
 */
export async function ExamResourcePage({
  examSlug,
  subjectSlug,
  resourceSlug,
}: {
  examSlug: string;
  subjectSlug: string;
  resourceSlug: string;
}) {
  const exam = await getExam(examSlug);
  const subject = exam?.subjects.find(
    (s) => s.slug === subjectSlug && s.status !== "archived",
  );
  const resource = exam?.resources.find((r) => r.slug === resourceSlug);
  if (!exam || !subject || !resource) notFound();

  const file = await getExamResourceFile(examSlug, subjectSlug, resourceSlug);
  const items = publishedExamItems(file);
  const path = urls.examResourcePage(examSlug, subjectSlug, resourceSlug);

  if (items.length === 0) {
    return (
      <div className="mx-auto w-full max-w-[var(--container-wide)] flex-1 px-4 py-10 md:px-6 md:py-14">
        <Breadcrumbs
          items={examResourceCrumbs(
            exam.name,
            exam.slug,
            subject.name,
            subject.slug,
            resource.title,
          )}
        />
        <div className="mt-8">
          <ComingSoon
            title={`${exam.name} ${subject.name} ${resource.title} — coming soon`}
            description="Our academic team is verifying this material. Published resources will appear here automatically."
            backHref={urls.examSubjectPage(examSlug, subjectSlug)}
            backLabel={`Back to ${subject.name}`}
          />
        </div>
      </div>
    );
  }

  const siblingResources: typeof exam.resources = [];
  for (const r of exam.resources) {
    if (r.slug === resourceSlug) continue;
    const file = await getExamResourceFile(examSlug, subjectSlug, r.slug);
    if (publishedExamItems(file).length > 0) siblingResources.push(r);
  }

  return (
    <div className="mx-auto w-full max-w-[var(--container-wide)] flex-1 px-4 py-10 md:px-6 md:py-14">
      <Breadcrumbs
        items={examResourceCrumbs(
          exam.name,
          exam.slug,
          subject.name,
          subject.slug,
          resource.title,
        )}
      />
      <p className="mt-6 text-sm leading-[1.6] text-text-secondary">
        {exam.name} · {subject.name}
      </p>
      <PageTitle className="mt-2 max-w-[24ch]">
        {exam.name} {subject.name} {resource.title}
      </PageTitle>
      <p className="mt-4 max-w-[68ch] text-base leading-[1.6] text-text-secondary sm:text-lg">
        {resource.description} Find every published {resource.title.toLowerCase()} section below.
      </p>

      <div className="mt-8 flex max-w-[860px] flex-col gap-10">
        {items.map((item) => (
          <article
            key={item.id}
            aria-labelledby={`${item.id}-title`}
            className="border-t border-border pt-8 first:border-t-0 first:pt-0"
          >
            <JsonLd
              data={articleJsonLd({
                headline: item.title,
                description: item.description,
                url: path,
                updatedAt: item.updatedAt,
              })}
            />
            <h2
              id={`${item.id}-title`}
              className="text-2xl text-text-primary"
            >
              {item.title}
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Last updated {item.updatedAt}
            </p>
            <div className="mt-4">
              <ContentRenderer blocks={item.blocks} />
            </div>
            <Faq faqs={item.faqs ?? []} structured={(item.faqs ?? []).length > 0} plain />
          </article>
        ))}
      </div>

      {siblingResources.length > 0 && (
        <>
          <h2 className="mt-12 text-2xl text-text-primary">
            More {subject.name} preparation
          </h2>
          <ul className="mt-4 max-w-[860px] border-t border-border">
            {siblingResources.map((r) => (
              <li key={r.slug}>
                <Link
                  href={urls.examResourcePage(exam.slug, subject.slug, r.slug)}
                  className="group flex min-h-[52px] items-center justify-between gap-3 border-b border-border py-3"
                >
                  <span>
                    <span className="block font-semibold text-text-primary group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4">
                      {subject.name} {r.title}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-text-muted">
                      {r.description}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-bold text-text-muted group-hover:text-accent"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
