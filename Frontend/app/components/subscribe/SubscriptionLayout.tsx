"use client";

import type { ReactNode } from "react";
import SubscriptionProgress from "./SubscriptionProgress";
import {
  SubscriptionSummaryDesktop,
  default as SubscriptionSummaryMobile,
} from "./SubscriptionSummary";
import type { SubscribeStep } from "./SubscriptionContext";

export default function SubscriptionLayout({
  step,
  onStepClick,
  form,
}: {
  step: SubscribeStep;
  onStepClick: (s: SubscribeStep) => void;
  form: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-[1050px] px-4 py-8 md:px-6 md:py-10">
      <SubscriptionProgress step={step} onStepClick={onStepClick} />
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col lg:h-full">
          {/* Mobile summary collapsible above the form */}
          <div className="mb-5 lg:hidden">
            <SubscriptionSummaryMobile />
          </div>
          <div className="flex-1 rounded-md border border-border bg-surface p-5 sm:p-6">
            {form}
          </div>
        </div>
        <div className="min-w-0 lg:h-full">
          <div className="lg:flex lg:h-full lg:flex-col">
            <SubscriptionSummaryDesktop />
          </div>
        </div>
      </div>
    </div>
  );
}
