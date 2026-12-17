import Link from "next/link";
import { ArrowRight, BadgeCheck, ChevronRight } from "lucide-react";
import AccountCard, { DetailRow } from "../../components/account/AccountCard";
import StatusBadge from "../../components/account/StatusBadge";
import { StudentAvatar } from "../../components/account/AccountSidebar";
import {
  MOCK_ENROLLED_COURSES,
  MOCK_LEARNING_STATS,
  MOCK_RECENT_ACTIVITY,
  MOCK_STUDENT,
  MOCK_SUBSCRIPTION,
  formatCount,
} from "@/lib/account-mock-data";
import { formatINR, getAllClassCourses } from "../../components/class-courses";
import { formatPrice, getPlanById } from "@/lib/subscription-plans";

function CardActionLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-text-primary underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-accent"
    >
      {label}
      <ArrowRight size={15} aria-hidden="true" />
    </Link>
  );
}

export default function AccountOverviewPage() {
  const plan = getPlanById(MOCK_SUBSCRIPTION.planId);
  const stats = [
    { label: "Questions Attempted", value: formatCount(MOCK_LEARNING_STATS.questionsAttempted) },
    { label: "Drills Completed", value: formatCount(MOCK_LEARNING_STATS.drillsCompleted) },
    { label: "Assignments Completed", value: formatCount(MOCK_LEARNING_STATS.assignmentsCompleted) },
    { label: "Average Accuracy", value: `${MOCK_LEARNING_STATS.averageAccuracy}%` },
  ];
  const quickLinks = [
    { href: "/account/academic-profile", label: "Academic Profile" },
    { href: "/account/subscription", label: "My Subscription" },
    { href: "/account/payment-history", label: "Payment History" },
    { href: "/account/security", label: "Security Settings" },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Profile hero — large avatar, name + verified badge, email.
          Page heading comes from the hero name (h1); the breadcrumb
          top bar carries "My Account / Profile". */}
      <section aria-labelledby="overview-profile">
        <div className="flex flex-col items-start gap-4">
          <StudentAvatar
            name={MOCK_STUDENT.fullName}
            sizeClass="h-24 w-24 text-[26px]"
          />
          <div className="min-w-0">
            <h1
              id="overview-profile"
              className="flex flex-wrap items-center gap-2 text-[28px] leading-tight font-medium text-text-primary"
            >
              {MOCK_STUDENT.fullName}
              {MOCK_STUDENT.emailVerified && (
                <BadgeCheck
                  size={22}
                  aria-label="Email verified"
                  className="shrink-0 fill-accent text-brand-navy"
                />
              )}
            </h1>
            <p className="mt-1 text-[15px] text-text-secondary">
              {MOCK_STUDENT.email}
            </p>
          </div>
        </div>
      </section>

      {/* Personal details */}
      <AccountCard
        title="Personal details"
        titleId="overview-personal"
        action={
          <CardActionLink href="/account/personal-information" label="Edit Profile" />
        }
      >
        <dl className="mt-3 divide-y divide-dashed divide-border pb-2">
          <DetailRow label="Full name">{MOCK_STUDENT.fullName}</DetailRow>
          <DetailRow label="Email">{MOCK_STUDENT.email}</DetailRow>
          <DetailRow label="Phone number">
            +91 {MOCK_STUDENT.phone}
          </DetailRow>
          <DetailRow label="Current class">{MOCK_STUDENT.classLevel}</DetailRow>
          <DetailRow label="Education board">{MOCK_STUDENT.board}</DetailRow>
          <DetailRow label="Member since">{MOCK_STUDENT.memberSinceLabel}</DetailRow>
          <DetailRow label="Verification status">
            <StatusBadge
              status={MOCK_STUDENT.emailVerified ? "Verified" : "Not verified"}
            />
          </DetailRow>
        </dl>
      </AccountCard>

      {/* Academic summary */}
      <AccountCard
        title="My Academic Profile"
        titleId="overview-academic"
        action={
          <CardActionLink href="/account/academic-profile" label="Edit Academic Profile" />
        }
      >
        <dl className="mt-3 divide-y divide-dashed divide-border pb-2">
          <DetailRow label="Current Class">{MOCK_STUDENT.classLevel}</DetailRow>
          <DetailRow label="Education Board">{MOCK_STUDENT.board}</DetailRow>
          <DetailRow label="Academic Session">{MOCK_STUDENT.session}</DetailRow>
          <DetailRow label="Selected Subjects">
            {MOCK_STUDENT.subjects.join(", ")}
          </DetailRow>
          <DetailRow label="School Name">{MOCK_STUDENT.schoolName}</DetailRow>
        </dl>
      </AccountCard>

      {/* Enrolled courses */}
      <AccountCard
        title="My Courses"
        titleId="overview-courses"
        action={<CardActionLink href="/account/my-courses" label="View My Courses" />}
      >
        {MOCK_ENROLLED_COURSES.length === 0 ? (
          <p className="px-5 pt-3 pb-6 text-sm text-text-secondary sm:px-6">
            No enrolled courses yet.{" "}
            <Link
              href="/enroll"
              className="font-semibold text-text-primary underline underline-offset-2"
            >
              Enroll in a course
            </Link>
          </p>
        ) : (
          <>
            <ul className="mt-2 divide-y divide-dashed divide-border">
              {MOCK_ENROLLED_COURSES.map((e) => {
                const course = getAllClassCourses().find(
                  (c) => c.id === e.courseId,
                );
                if (!course) return null;
                const price =
                  e.billingPlan === "Monthly"
                    ? course.monthlyPrice
                    : course.yearlyPrice;
                return (
                  <li
                    key={e.id}
                    className="flex items-baseline justify-between gap-4 px-5 py-3.5 sm:px-6"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-text-primary">
                        {course.title}
                      </p>
                      <p className="mt-0.5 text-[13px] text-text-secondary">
                        {e.billingPlan} · {formatINR(price)}
                        {e.billingPlan === "Monthly" ? " / month" : " / year"} ·{" "}
                        {e.progressPercent}% complete
                      </p>
                    </div>
                    <StatusBadge status={e.status} />
                  </li>
                );
              })}
            </ul>
            <div className="px-5 pb-5 sm:px-6">
              <CardActionLink href="/enroll" label="Enroll in a Course" />
            </div>
          </>
        )}
      </AccountCard>

      {/* Learning activity summary */}
      <AccountCard
        title="My Learning Activity"
        titleId="overview-learning"
        action={
          <CardActionLink href="/account/learning-activity" label="View Learning Activity" />
        }
      >
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 px-5 pt-4 pb-6 sm:px-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-sm text-text-secondary">{s.label}</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight text-text-primary">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </AccountCard>

      {/* Subscription overview */}
      <AccountCard
        title="My Subscription"
        titleId="overview-subscription"
        action={
          <CardActionLink href="/account/subscription" label="Manage Subscription" />
        }
      >
        {plan ? (
          <>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 px-5 pt-3 sm:px-6">
              <span className="text-[15px] font-semibold text-text-primary">
                {plan.name} ({plan.category})
              </span>
              <span className="text-sm text-text-secondary">
                {formatPrice(plan.price)} / month
              </span>
              <StatusBadge status={MOCK_SUBSCRIPTION.status} />
            </p>
            <dl className="mt-2 divide-y divide-dashed divide-border pb-2">
              <DetailRow label="Applicable class">
                {MOCK_SUBSCRIPTION.classCategoryLabel}
              </DetailRow>
              <DetailRow label="Start date">
                {MOCK_SUBSCRIPTION.startDateLabel}
              </DetailRow>
              {MOCK_SUBSCRIPTION.renewalDateLabel && (
                <DetailRow label="Next renewal">
                  {MOCK_SUBSCRIPTION.renewalDateLabel}
                </DetailRow>
              )}
              <DetailRow label="Billing cycle">
                {MOCK_SUBSCRIPTION.billingCycleLabel}
              </DetailRow>
            </dl>
          </>
        ) : (
          <p className="px-5 pt-3 pb-6 text-sm text-text-secondary sm:px-6">
            No active subscription.{" "}
            <Link
              href="/subscribe"
              className="font-semibold text-text-primary underline underline-offset-2"
            >
              View plans
            </Link>
          </p>
        )}
      </AccountCard>

      {/* Recent activity */}
      <AccountCard title="Recent Activity" titleId="overview-recent">
        <ul className="mt-2 divide-y divide-dashed divide-border">
          {MOCK_RECENT_ACTIVITY.map((a) => (
            <li
              key={a.id}
              className="flex items-baseline justify-between gap-4 px-5 py-3.5 sm:px-6"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-text-primary">
                  {a.title}
                </p>
                <p className="mt-0.5 text-[13px] text-text-secondary">
                  {a.type}
                  {a.status ? ` · ${a.status}` : ""}
                </p>
              </div>
              <p className="shrink-0 text-[13px] text-text-muted">{a.dateLabel}</p>
            </li>
          ))}
        </ul>
        <div className="px-5 pb-5 sm:px-6">
          <CardActionLink href="/account/learning-activity" label="View All Activity" />
        </div>
      </AccountCard>

      {/* Quick navigation */}
      <AccountCard title="Quick Navigation" titleId="overview-quick">
        <ul className="mt-2 divide-y divide-dashed divide-border pb-2">
          {quickLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="flex min-h-[48px] items-center justify-between gap-3 px-5 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-surface-muted/70 focus-visible:outline-2 focus-visible:outline-accent sm:px-6"
              >
                {l.label}
                <ChevronRight size={16} aria-hidden="true" className="text-text-muted" />
              </Link>
            </li>
          ))}
        </ul>
      </AccountCard>

    </div>
  );
}
