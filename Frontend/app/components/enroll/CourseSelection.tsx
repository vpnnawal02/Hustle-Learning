"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { useEnroll, type BillingPlan } from "./EnrollContext";
import { SelectField, errCls } from "../subscribe/FormFields";
import {
  CLASS_COURSE_GROUPS,
  formatINR,
  getAllClassCourses,
} from "../class-courses";

function RadioStrip({
  selected,
  title,
  meta,
  rightTop,
  rightBottom,
  onSelect,
  ariaLabel,
}: {
  selected: boolean;
  title: string;
  meta?: string;
  rightTop: string;
  rightBottom?: string;
  onSelect: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={ariaLabel}
      onClick={onSelect}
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
        {selected && <Check size={12} strokeWidth={3.5} className="text-brand-white" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-[15px] font-bold text-text-primary">{title}</span>
          {meta && (
            <span className="text-[12px] font-semibold tracking-wide text-text-muted uppercase">
              {meta}
            </span>
          )}
        </span>
      </span>
      <span className="shrink-0 text-right">
        <span className="block text-base font-extrabold text-text-primary sm:text-lg">
          {rightTop}
        </span>
        {rightBottom && (
          <span className="mt-0.5 hidden text-[11px] text-text-muted sm:block">
            {rightBottom}
          </span>
        )}
      </span>
    </button>
  );
}

export default function CourseSelection({
  onValidNext,
}: {
  onValidNext: () => void;
}) {
  const { state, updateClass, updateCourse, setBillingPlan, selectedCourse } =
    useEnroll();
  const [errors, setErrors] = useState<{ classSlug?: string; course?: string }>({});

  const coursesForClass = useMemo(
    () =>
      getAllClassCourses().filter((c) =>
        state.classSlug ? c.classSlug === state.classSlug : true,
      ),
    [state.classSlug],
  );

  function handleContinue() {
    const errs: { classSlug?: string; course?: string } = {};
    if (!state.classSlug) errs.classSlug = "Please select your class.";
    if (!state.courseId) errs.course = "Please select a course.";
    setErrors(errs);
    if (Object.keys(errs).length === 0) onValidNext();
  }

  const billingOptions: {
    id: BillingPlan;
    title: string;
    meta: string;
    priceLabel: string;
    note: string;
  }[] = [
    {
      id: "monthly",
      title: "Monthly",
      meta: "per month",
      priceLabel: formatINR(selectedCourse?.monthlyPrice ?? 499),
      note: "Billed monthly",
    },
    {
      id: "yearly",
      title: "Yearly",
      meta: "per academic year",
      priceLabel: formatINR(selectedCourse?.yearlyPrice ?? 5000),
      note: "Billed yearly",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl leading-tight text-text-primary sm:text-[28px]">
        Select your course
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
        Choose your class and live batch course.
      </p>

      <div className="mt-5 max-w-[420px]">
        <SelectField
          id="enroll-class"
          label="Class"
          required
          value={state.classSlug ?? ""}
          placeholder="Select class"
          options={CLASS_COURSE_GROUPS.map((g) => g.label)}
          error={errors.classSlug}
          onChangeValue={(v) => {
            const group = CLASS_COURSE_GROUPS.find((g) => g.label === v);
            updateClass(group?.slug ?? null);
            setErrors((e) => ({ ...e, classSlug: undefined }));
          }}
        />
      </div>

      {state.classSlug && (
        <>
          <h2 className="mt-6 text-base font-bold text-text-primary">
            Choose a course
          </h2>
          <div
            role="radiogroup"
            aria-label="Courses"
            className="mt-3 divide-y divide-border overflow-hidden rounded-md border border-border bg-white"
          >
            {coursesForClass.map((course) => (
              <RadioStrip
                key={course.id}
                selected={state.courseId === course.id}
                title={course.subject}
                meta={course.classLabel}
                rightTop={formatINR(course.monthlyPrice)}
                rightBottom={`${formatINR(course.yearlyPrice)} / year`}
                ariaLabel={`${course.title}, ${formatINR(course.monthlyPrice)} per month`}
                onSelect={() => {
                  updateCourse(course.id);
                  setErrors((e) => ({ ...e, course: undefined }));
                }}
              />
            ))}
          </div>
          {errors.course && (
            <p role="alert" className={`${errCls} mt-2`}>
              {errors.course}
            </p>
          )}
        </>
      )}

      <h2 className="mt-7 text-base font-bold text-text-primary">Billing plan</h2>
      <div
        role="radiogroup"
        aria-label="Billing plan"
        className="mt-3 divide-y divide-border overflow-hidden rounded-md border border-border bg-white"
      >
        {billingOptions.map((opt) => (
          <RadioStrip
            key={opt.id}
            selected={state.billingPlan === opt.id}
            title={opt.title}
            meta={opt.meta}
            rightTop={opt.priceLabel}
            rightBottom={opt.note}
            ariaLabel={`${opt.title} plan, ${opt.priceLabel}`}
            onSelect={() => setBillingPlan(opt.id)}
          />
        ))}
      </div>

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
