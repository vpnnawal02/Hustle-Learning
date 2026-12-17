"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, CheckCircle2, Loader2 } from "lucide-react";
import { useEnroll } from "./EnrollContext";
import { COURSE_FEATURES } from "./EnrollSummary";
import { formatINR } from "../class-courses";
import { submitLead } from "../../pages/Home/hero/lead-service";

export default function EnrollReview({ onBack }: { onBack: () => void }) {
  const {
    state,
    selectedCourse,
    price,
    setSubmission,
    clearPersisted,
  } = useEnroll();
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submitted = state.submission.status === "submitted";

  if (submitted && selectedCourse && price !== null) {
    return (
      <div className="py-4 text-center sm:py-8">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 size={28} aria-hidden="true" className="text-green-700" />
        </span>
        <h1 className="mt-4 text-2xl text-text-primary sm:text-[28px]">
          Enrolment request received
        </h1>
        <p className="mx-auto mt-2 max-w-[52ch] text-sm leading-relaxed text-text-secondary">
          Thanks{state.student.fullName.trim() ? `, ${state.student.fullName.trim()}` : ""}!
          Our counsellor will contact you on WhatsApp shortly to confirm{" "}
          {selectedCourse.title} (
          {state.billingPlan === "monthly" ? "monthly" : "yearly"} plan,{" "}
          {formatINR(price)}).
        </p>
        <dl className="mx-auto mt-6 max-w-[420px] space-y-2 rounded-md border border-border p-4 text-left text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-text-secondary">Student</dt>
            <dd className="font-semibold text-text-primary">
              {state.student.fullName || "—"}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-text-secondary">Course</dt>
            <dd className="text-right font-semibold text-text-primary">
              {selectedCourse.title}
            </dd>
          </div>
          <div className="flex justify-between gap-3 border-t border-border pt-2">
            <dt className="font-bold text-text-primary">Amount</dt>
            <dd className="font-extrabold text-text-primary">
              {formatINR(price)}
              {state.billingPlan === "monthly" ? " / month" : " / academic year"}
            </dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/account/my-courses"
            className="inline-flex h-12 items-center justify-center rounded-md bg-brand-navy px-6 text-sm font-bold text-brand-white transition-colors hover:bg-[#24365c]"
          >
            View My Courses
          </Link>
          <Link
            href="/courses"
            className="inline-flex h-12 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy"
          >
            Browse More Courses
          </Link>
        </div>
      </div>
    );
  }

  if (!selectedCourse || price === null) {
    return (
      <div>
        <h1 className="text-2xl text-text-primary">Review your enrolment</h1>
        <p className="mt-2 text-sm text-text-secondary">
          No course selected. Please go back and choose a course first.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-6 inline-flex h-12 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy"
        >
          Back to courses
        </button>
      </div>
    );
  }

  const course = selectedCourse;

  async function handleConfirm() {
    if (!consent) {
      setConsentError("Please tick the checkbox to agree before submitting.");
      return;
    }
    setConsentError(null);
    setSubmitError(null);
    setBusy(true);
    setSubmission("submitting");
    const res = await submitLead({
      name: state.student.fullName.trim(),
      whatsapp: state.student.mobile.trim(),
      email: state.student.email.trim() || undefined,
      classLevel: course.classLabel,
      service: "online-classes",
      slideId: course.id,
      source: `enroll:${course.id}:${state.billingPlan}`,
    });
    setBusy(false);
    if (!res.ok) {
      setSubmission("failed");
      setSubmitError(res.message);
      return;
    }
    setSubmission("submitted");
    clearPersisted();
  }

  return (
    <div>
      <h1 className="text-2xl leading-tight text-text-primary sm:text-[28px]">
        Review & enrol
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
        Check your details before confirming. No payment is taken on this
        page — our counsellor will confirm your batch on WhatsApp.
      </p>

      <section
        aria-labelledby="enroll-review-student"
        className="mt-5 rounded-md border border-border p-4"
      >
        <h2 id="enroll-review-student" className="text-sm font-bold text-text-primary">
          Student information
        </h2>
        <dl className="mt-3 space-y-1.5 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-text-secondary">Full name</dt>
            <dd className="text-right font-semibold text-text-primary">
              {state.student.fullName || "—"}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-text-secondary">Email</dt>
            <dd className="break-all text-right font-semibold text-text-primary">
              {state.student.email || "—"}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-text-secondary">Mobile</dt>
            <dd className="text-right font-semibold text-text-primary">
              {state.student.mobile || "—"}
            </dd>
          </div>
          {(state.student.institution || state.student.city) && (
            <div className="flex justify-between gap-3">
              <dt className="text-text-secondary">Institution / City</dt>
              <dd className="text-right font-semibold text-text-primary">
                {[state.student.institution, state.student.city]
                  .filter(Boolean)
                  .join(", ")}
              </dd>
            </div>
          )}
        </dl>
      </section>

      <section
        aria-labelledby="enroll-review-course"
        className="mt-4 rounded-md border border-border p-4"
      >
        <h2 id="enroll-review-course" className="text-sm font-bold text-text-primary">
          Course
        </h2>
        <dl className="mt-3 space-y-1.5 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-text-secondary">Course</dt>
            <dd className="text-right font-semibold text-text-primary">
              {selectedCourse.title}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-text-secondary">Class</dt>
            <dd className="font-semibold text-text-primary">
              {selectedCourse.classLabel}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-text-secondary">Billing plan</dt>
            <dd className="font-semibold text-text-primary">
              {state.billingPlan === "monthly"
                ? "Monthly"
                : "Yearly (academic year)"}
            </dd>
          </div>
          <div className="flex justify-between gap-3 border-t border-border pt-2.5">
            <dt className="font-bold text-text-primary">Total payable</dt>
            <dd className="text-lg font-extrabold text-text-primary">
              {formatINR(price)}
            </dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="enroll-review-included" className="mt-4">
        <h2
          id="enroll-review-included"
          className="text-xs font-bold tracking-[0.08em] text-text-muted uppercase"
        >
          Included in every batch
        </h2>
        <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
          {COURSE_FEATURES.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Check
                size={15}
                strokeWidth={2.5}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-brand-navy"
              />
              <span className="text-[13px] leading-snug text-text-secondary">{f}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-5">
        <div className="flex items-start gap-2">
          <input
            id="enroll-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              setConsentError(null);
            }}
            aria-invalid={!!consentError}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#14213D]"
          />
          <label
            htmlFor="enroll-consent"
            className="text-[13px] leading-snug text-text-secondary"
          >
            I agree to be contacted by Hustle Learning on WhatsApp/call about
            this enrolment and accept the{" "}
            <Link
              href="/terms"
              className="font-semibold text-text-primary underline underline-offset-2"
            >
              Terms of Use
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="font-semibold text-text-primary underline underline-offset-2"
            >
              Privacy Policy
            </Link>
            .
          </label>
        </div>
        {consentError && (
          <p role="alert" className="mt-1 text-[13px] font-medium text-red-600">
            {consentError}
          </p>
        )}
      </div>

      {submitError && (
        <p
          role="alert"
          className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-[13px] text-red-700"
        >
          {submitError}
        </p>
      )}

      <div className="mt-5 flex flex-col gap-2.5">
        <button
          type="button"
          disabled={busy}
          onClick={handleConfirm}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-accent px-6 text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover active:bg-accent-pressed disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy && <Loader2 size={16} aria-hidden="true" className="animate-spin" />}
          {busy ? "Submitting…" : `Confirm Enrolment – ${formatINR(price)}`}
        </button>
        <p className="text-[12px] text-text-muted">
          Payment integration is coming soon — no payment is taken now.
        </p>
      </div>

      <div className="mt-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-12 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy"
        >
          Back
        </button>
      </div>
    </div>
  );
}
