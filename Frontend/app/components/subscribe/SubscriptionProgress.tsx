"use client";

import type { SubscribeStep } from "./SubscriptionContext";

const DEFAULT_LABELS = ["Plan", "Details", "Account", "Review"] as const;

export default function SubscriptionProgress({
  step,
  onStepClick,
  labels = DEFAULT_LABELS,
  ariaLabel = "Subscription progress",
}: {
  step: SubscribeStep;
  onStepClick: (s: SubscribeStep) => void;
  labels?: readonly string[];
  ariaLabel?: string;
}) {
  const STEPS = labels.map((label, index) => ({ index, label }));
  const progressPercent = (step / (STEPS.length - 1)) * 100;

  return (
    <nav aria-label={ariaLabel}>
      <div className="relative">
        {/* Track */}
        <div
          aria-hidden="true"
          className="absolute top-[15px] right-[12.5%] left-[12.5%] h-0.5 rounded-full bg-border"
        >
          {/* Completed progress */}
          <div
            className="h-full rounded-full bg-brand-navy transition-[width] duration-300 ease-out motion-reduce:transition-none"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <ol className="relative grid grid-cols-4">
          {STEPS.map((s) => {
            const completed = s.index < step;
            const current = s.index === step;
            // Account (index 2) happens on /login — shown completed on
            // return to Review, but it has no page to navigate back to.
            const clickable = completed && s.index !== 2;

            return (
              <li key={s.index} className="flex flex-col items-center">
                <button
                  type="button"
                  disabled={!clickable}
                  onClick={() =>
                    clickable && onStepClick(s.index as SubscribeStep)
                  }
                  aria-current={current ? "step" : undefined}
                  aria-label={`Step ${s.index + 1}: ${s.label}${
                    completed
                      ? " (completed)"
                      : current
                        ? " (current step)"
                        : ""
                  }`}
                  className={`flex w-full flex-col items-center rounded-md focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 ${
                    clickable ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-[13px] font-bold transition-colors duration-200 ${
                      completed
                        ? "border-brand-navy bg-brand-navy text-brand-white"
                        : current
                          ? "border-brand-navy bg-surface text-brand-navy ring-4 ring-accent/25"
                          : "border-border bg-surface text-text-muted"
                    }`}
                  >
                    {s.index + 1}
                  </span>
                  <span
                    className={`mt-2 text-center text-[12px] leading-tight sm:mt-2.5 sm:text-[13px] ${
                      completed || current
                        ? "font-bold text-text-primary"
                        : "font-medium text-text-muted"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
