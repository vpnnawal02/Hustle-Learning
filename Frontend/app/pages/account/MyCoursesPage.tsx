import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AccountPageHeader from "../../components/account/AccountPageHeader";
import AccountCard from "../../components/account/AccountCard";
import EmptyState, { EmptyStateLink } from "../../components/account/EmptyState";
import StatusBadge from "../../components/account/StatusBadge";
import { getAllClassCourses, formatINR } from "../../components/class-courses";
import {
  MOCK_ENROLLED_COURSES,
  type EnrolledCourse,
} from "@/lib/account-mock-data";

function resolveCourse(enrolled: EnrolledCourse) {
  return getAllClassCourses().find((c) => c.id === enrolled.courseId) ?? null;
}

export default function MyCoursesPage() {
  const enrolled = MOCK_ENROLLED_COURSES;
  const all = getAllClassCourses();

  const summary = [
    { label: "Enrolled Courses", value: String(enrolled.length) },
    {
      label: "Active Courses",
      value: String(enrolled.filter((e) => e.status === "Active").length),
    },
    {
      label: "Monthly Total",
      value: formatINR(
        enrolled.reduce((sum, e) => {
          const c = all.find((x) => x.id === e.courseId);
          return sum + (c ? c.monthlyPrice : 0);
        }, 0),
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <AccountPageHeader
          title="My Courses"
          description="Your enrolled live batches and learning progress."
        />
        <Link
          href="/enroll"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-accent px-6 text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover active:bg-accent-pressed"
        >
          Enroll in a Course
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <p className="rounded-md border border-border bg-surface-muted px-4 py-3 text-[13px] leading-snug text-text-secondary">
        Demonstration records — enrolments shown here are sample data. New
        enrolments are confirmed by our counsellor on WhatsApp.
      </p>

      <dl className="grid gap-x-6 gap-y-5 rounded-md border border-border bg-surface p-5 sm:grid-cols-3 sm:p-6">
        {summary.map((s) => (
          <div key={s.label}>
            <dt className="text-sm text-text-secondary">{s.label}</dt>
            <dd className="mt-1 text-base font-semibold text-text-primary">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      {enrolled.length === 0 ? (
        <EmptyState
          title="No enrolled courses yet"
          description="Enroll in a live batch to see your courses and progress here."
        >
          <EmptyStateLink href="/enroll" primary>
            Enroll in a Course
          </EmptyStateLink>
          <EmptyStateLink href="/courses">Browse Courses</EmptyStateLink>
        </EmptyState>
      ) : (
        <div className="flex flex-col gap-4">
          {enrolled.map((e) => {
            const course = resolveCourse(e);
            if (!course) return null;
            const price =
              e.billingPlan === "Monthly"
                ? course.monthlyPrice
                : course.yearlyPrice;
            return (
              <AccountCard key={e.id}>
                <div className="px-5 py-5 sm:px-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-base font-semibold text-text-primary">
                        {course.title}
                      </p>
                      <p className="mt-1 text-sm text-text-secondary">
                        {course.classLabel} · {course.subject} ·{" "}
                        {e.billingPlan} · {formatINR(price)}
                        {e.billingPlan === "Monthly" ? " / month" : " / year"}
                      </p>
                    </div>
                    <StatusBadge status={e.status} />
                  </div>

                  <div className="mt-4">
                    <div className="flex items-baseline justify-between gap-3 text-[13px]">
                      <span className="text-text-secondary">
                        Progress · Enrolled {e.enrolledDateLabel}
                      </span>
                      <span className="font-semibold text-text-primary">
                        {e.progressPercent}%
                      </span>
                    </div>
                    <div
                      className="mt-2 h-2 overflow-hidden rounded-md bg-surface-muted"
                      role="progressbar"
                      aria-valuenow={e.progressPercent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${course.subject} progress`}
                    >
                      <div
                        className="h-full rounded-md bg-brand-navy"
                        style={{ width: `${e.progressPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    <Link
                      href={`/courses/${course.classSlug}`}
                      className="text-sm font-bold text-text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-brand-navy"
                    >
                      Continue Learning
                    </Link>
                    <Link
                      href={`/${course.classSlug}`}
                      className="text-sm font-semibold text-text-secondary underline underline-offset-2 hover:text-text-primary"
                    >
                      Study Material
                    </Link>
                  </div>
                </div>
              </AccountCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
