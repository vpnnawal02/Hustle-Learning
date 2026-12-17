"use client";

import type { ReactNode } from "react";
import SubscriptionProgress from "../subscribe/SubscriptionProgress";
import EnrollSummaryMobile, { EnrollSummaryDesktop } from "./EnrollSummary";
import type { EnrollStep } from "./EnrollContext";

export default function EnrollLayout({
  step,
  onStepClick,
  form,
}: {
  step: EnrollStep;
  onStepClick: (s: EnrollStep) => void;
  form: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-[1050px] px-4 py-8 md:px-6 md:py-10">
      <SubscriptionProgress
        step={step}
        onStepClick={onStepClick}
        labels={["Course", "Details", "Account", "Review"]}
        ariaLabel="Enrolment progress"
      />
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col lg:h-full">
          <div className="mb-5 lg:hidden">
            <EnrollSummaryMobile />
          </div>
          <div className="flex-1 rounded-md border border-border bg-surface p-5 sm:p-6">
            {form}
          </div>
        </div>
        <div className="min-w-0 lg:h-full">
          <div className="lg:flex lg:h-full lg:flex-col">
            <EnrollSummaryDesktop />
          </div>
        </div>
      </div>
    </div>
  );
}
