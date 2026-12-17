"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { useSubscription } from "./SubscriptionContext";
import {
  SUBSCRIPTION_PLANS,
  formatPrice,
  type PlanId,
} from "@/lib/subscription-plans";
import { SelectField, errCls } from "./FormFields";
import {
  validateAcademicSelection,
} from "@/lib/subscription-validation";

export default function PlanSelection({ onValidNext }: { onValidNext: () => void }) {
  const { state, updatePlan, updateAcademic } = useSubscription();
  const [errors, setErrors] = useState<{
    plan?: string;
    classValue?: string;
    stream?: string;
    examination?: string;
  }>({});

  const selectedPlan = SUBSCRIPTION_PLANS.find((p) => p.id === state.planId) ?? null;

  function handleContinue() {
    const errs = validateAcademicSelection({
      planId: state.planId,
      classValue: state.academic.classValue,
      stream: state.academic.stream,
      examination: state.academic.examination,
    });
    setErrors(errs);
    if (Object.keys(errs).length === 0) onValidNext();
  }

  return (
    <div>
      <h1 className="text-2xl leading-tight text-text-primary sm:text-[28px]">
        Select your plan
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
        Choose the subscription that matches your class or entrance goal.
      </p>

      <div
        role="radiogroup"
        aria-label="Subscription plans"
        className="mt-5 divide-y divide-border overflow-hidden rounded-md border border-border bg-white"
      >
        {SUBSCRIPTION_PLANS.map((plan) => {
          const selected = state.planId === plan.id;
          return (
            <button
              key={plan.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => {
                updatePlan(plan.id as PlanId);
                setErrors((e) => ({ ...e, plan: undefined }));
              }}
              className={`group flex min-h-[56px] w-full items-center gap-3 px-4 py-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset sm:px-5 ${
                selected
                  ? "bg-brand-navy/[0.06] shadow-[inset_3px_0_0_#14213D] hover:bg-brand-navy/[0.09]"
                  : "bg-white hover:bg-surface-muted/70"
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                  selected
                    ? "border-brand-navy bg-brand-navy"
                    : "border-border bg-white group-hover:border-text-muted"
                }`}
              >
                {selected && (
                  <Check
                    size={12}
                    strokeWidth={3.5}
                    className="text-brand-white"
                  />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-[15px] font-bold text-text-primary">
                    {plan.name}
                  </span>
                  <span className="text-[12px] font-semibold tracking-wide text-text-muted uppercase">
                    {plan.category}
                  </span>
                </span>
              </span>
              <span className="shrink-0 text-right">
                <span className="flex items-baseline justify-end gap-1.5">
                  <span className="text-lg font-extrabold text-text-primary">
                    {formatPrice(plan.price)}
                  </span>
                  <span className="text-[12px] font-medium text-text-secondary">
                    / month
                  </span>
                </span>
                <span className="mt-0.5 hidden text-[11px] text-text-muted sm:block">
                  {plan.billingLabel} · Cancel anytime
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {errors.plan && (
        <p role="alert" className={`${errCls} mt-2`}>
          {errors.plan}
        </p>
      )}

      {selectedPlan && (
        <div className="mt-6 border-t border-border pt-5">
          <h2 className="text-base font-bold text-text-primary">
            {selectedPlan.id === "foundation" && "Choose your class"}
            {selectedPlan.id === "advanced" && "Choose class and stream"}
            {selectedPlan.id === "aspirant" && "Choose your examination"}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {selectedPlan.classOptions.length > 0 && (
              <SelectField
                id="subscribe-class"
                label="Class"
                required
                value={state.academic.classValue ?? ""}
                placeholder="Select class"
                options={selectedPlan.classOptions}
                error={errors.classValue}
                onChangeValue={(v) => {
                  updateAcademic({ classValue: v || null });
                  setErrors((e) => ({ ...e, classValue: undefined }));
                }}
              />
            )}
            {selectedPlan.streamOptions.length > 0 && (
              <SelectField
                id="subscribe-stream"
                label="Stream"
                required
                value={state.academic.stream ?? ""}
                placeholder="Select stream"
                options={selectedPlan.streamOptions}
                error={errors.stream}
                onChangeValue={(v) => {
                  updateAcademic({ stream: v || null });
                  setErrors((e) => ({ ...e, stream: undefined }));
                }}
              />
            )}
            {selectedPlan.examinationOptions.length > 0 && (
              <SelectField
                id="subscribe-exam"
                label="Examination"
                required
                value={state.academic.examination ?? ""}
                placeholder="Select examination"
                options={selectedPlan.examinationOptions}
                error={errors.examination}
                onChangeValue={(v) => {
                  updateAcademic({ examination: v || null });
                  setErrors((e) => ({ ...e, examination: undefined }));
                }}
              />
            )}
          </div>
          {selectedPlan.id === "aspirant" && (
            <p className="mt-3 text-[13px] text-text-secondary">
              Aspirant covers JEE and NEET preparation — choose the
              examination you are preparing for.
            </p>
          )}
        </div>
      )}

      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={handleContinue}
          className="inline-flex h-12 w-full items-center justify-center rounded-md bg-brand-navy px-8 text-sm font-bold text-brand-white transition-colors hover:bg-[#24365c] active:bg-[#0e1828] sm:w-auto"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
