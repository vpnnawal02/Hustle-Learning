"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useEnroll } from "./EnrollContext";
import { formatINR } from "../class-courses";

/** Live-batch features, matching the pricing page batch copy. */
export const COURSE_FEATURES = [
  "Interactive online learning sessions",
  "Structured concept-based teaching",
  "Group discussions and doubt-solving",
  "Regular academic guidance",
  "Examination-oriented preparation",
];

function SummaryBody() {
  const { state, selectedCourse, price } = useEnroll();

  return (
    <div className="flex flex-1 flex-col gap-5">
      <div>
        <p className="text-lg leading-snug font-bold text-text-primary">
          {selectedCourse ? selectedCourse.title : "No course selected yet"}
        </p>
        {selectedCourse && (
          <>
            <p className="mt-1 text-sm text-text-secondary">
              Live online batch · {selectedCourse.classLabel}
            </p>
            <dl className="mt-3 space-y-1.5 border-t border-border pt-3 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-text-secondary">Billing plan</dt>
                <dd className="font-semibold text-text-primary">
                  {state.billingPlan === "monthly"
                    ? "Monthly"
                    : "Yearly (academic year)"}
                </dd>
              </div>
              {selectedCourse && (
                <div className="flex justify-between gap-3">
                  <dt className="text-text-secondary">Subject</dt>
                  <dd className="text-right font-semibold text-text-primary">
                    {selectedCourse.subject}
                  </dd>
                </div>
              )}
            </dl>
          </>
        )}
      </div>

      <div className="border-t border-border pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm font-bold text-text-primary">Total payable</p>
          <p className="text-xl font-extrabold text-text-primary">
            {price !== null ? formatINR(price) : "—"}
          </p>
        </div>
        {selectedCourse && (
          <p className="mt-2 text-[12px] leading-snug text-text-muted">
            {state.billingPlan === "monthly"
              ? `Or ${formatINR(selectedCourse.yearlyPrice)} per academic year`
              : `Or ${formatINR(selectedCourse.monthlyPrice)} per month`}
          </p>
        )}
      </div>

      <div className="mt-auto border-t border-border pt-4">
        <p className="text-xs font-bold tracking-[0.08em] text-text-muted uppercase">
          Included in every batch
        </p>
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {COURSE_FEATURES.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Check
                size={15}
                strokeWidth={2.5}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-brand-navy"
              />
              <span className="text-[13px] leading-snug text-text-secondary">
                {f}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function EnrollSummaryMobile() {
  const [open, setOpen] = useState(false);
  const { price } = useEnroll();

  return (
    <aside
      aria-label="Enrolment summary"
      className="overflow-hidden rounded-md border border-border bg-surface lg:hidden"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
      >
        <span className="text-sm font-bold text-text-primary">
          Your selection
          <span className="ml-2 text-sm font-extrabold text-brand-navy">
            {price !== null ? formatINR(price) : ""}
          </span>
        </span>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`shrink-0 text-text-muted transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div className={`px-5 pb-5 ${open ? "block" : "hidden"}`}>
        <SummaryBody />
      </div>
    </aside>
  );
}

export function EnrollSummaryDesktop() {
  return (
    <aside
      aria-label="Enrolment summary"
      className="hidden rounded-md border border-border bg-surface p-5 lg:flex lg:h-full lg:flex-col"
    >
      <h2 className="text-base font-bold text-text-primary">Your selection</h2>
      <div className="mt-3 flex flex-1 flex-col">
        <SummaryBody />
      </div>
    </aside>
  );
}
