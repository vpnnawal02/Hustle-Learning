"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import {
  persistSubscriptionState,
  useSubscription,
} from "./SubscriptionContext";
import { TextField, errCls, labelCls } from "./FormFields";
import {
  validateEmail,
  validateFullName,
  validateIndianMobile,
  validateIndianMobileOptional,
  validateEmailOptional,
} from "@/lib/subscription-validation";

interface Errors {
  fullName?: string;
  email?: string;
  mobile?: string;
  guardianName?: string;
  guardianMobile?: string;
  guardianEmail?: string;
}

export default function StudentDetailsForm({
  onBack,
}: {
  onBack: () => void;
}) {
  const router = useRouter();
  const { state, updateStudent, updateGuardian, setAccountMode } =
    useSubscription();
  const [errors, setErrors] = useState<Errors>({});
  const [guardianOpen, setGuardianOpen] = useState(
    Boolean(state.guardian.name || state.guardian.mobile || state.guardian.email),
  );

  function handleContinue() {
    const errs: Errors = {};
    const n = validateFullName(state.student.fullName);
    if (n) errs.fullName = n;
    const e = validateEmail(state.student.email);
    if (e) errs.email = e;
    const m = validateIndianMobile(state.student.mobile);
    if (m) errs.mobile = m;

    if (guardianOpen) {
      if (state.guardian.name.trim()) {
        const gn = validateFullName(state.guardian.name);
        if (gn) errs.guardianName = gn;
      }
      const gm = validateIndianMobileOptional(state.guardian.mobile);
      if (gm) errs.guardianMobile = gm;
      const ge = validateEmailOptional(state.guardian.email);
      if (ge) errs.guardianEmail = ge;
    }

    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      // No Step 03 page in /subscribe: hand off to the existing
      // /login page (login/register tabs), returning to Review (04).
      setAccountMode("login");
      // Write synchronously before navigating away, so the return to
      // ?step=review always restores plan + email (the persist effect
      // may not have flushed the latest keystrokes yet).
      persistSubscriptionState(
        { ...state, account: { mode: "login" } },
        1,
      );
      const params = new URLSearchParams({
        redirect: "/subscribe?step=review",
      });
      const email = state.student.email.trim();
      if (email) params.set("email", email);
      router.push(`/login?${params.toString()}`);
    }
  }

  return (
    <div>
      <h1 className="text-2xl leading-tight text-text-primary sm:text-[28px]">
        Student details
      </h1>
      <div className="mt-5 grid gap-4">
        <TextField
          id="sub-fullname"
          label="Full Name"
          required
          value={state.student.fullName}
          onChangeValue={(v) => {
            updateStudent({ fullName: v });
            setErrors((e) => ({ ...e, fullName: undefined }));
          }}
          placeholder="Enter your full name"
          autoComplete="name"
          error={errors.fullName}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            id="sub-email"
            label="Email Address"
            required
            type="email"
            value={state.student.email}
            onChangeValue={(v) => {
              updateStudent({ email: v });
              setErrors((e) => ({ ...e, email: undefined }));
            }}
            placeholder="student@example.com"
            autoComplete="email"
            error={errors.email}
          />
          <TextField
            id="sub-mobile"
            label="Mobile Number"
            required
            type="tel"
            inputMode="tel"
            value={state.student.mobile}
            onChangeValue={(v) => {
              updateStudent({ mobile: v });
              setErrors((e) => ({ ...e, mobile: undefined }));
            }}
            placeholder="Enter 10-digit mobile number"
            autoComplete="tel"
            hint="Indian mobile number starting with 6–9."
            error={errors.mobile}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            id="sub-institution"
            label="School / Institution Name"
            value={state.student.institution}
            onChangeValue={(v) => updateStudent({ institution: v })}
            placeholder="Enter your school name (optional)"
            autoComplete="organization"
          />
          <TextField
            id="sub-city"
            label="City"
            value={state.student.city}
            onChangeValue={(v) => updateStudent({ city: v })}
            placeholder="Enter your city (optional)"
            autoComplete="address-level2"
          />
        </div>
      </div>

      {/* Guardian — collapsible optional section */}
      <div className="mt-6 rounded-md border border-border">
        <button
          type="button"
          onClick={() => setGuardianOpen((v) => !v)}
          aria-expanded={guardianOpen}
          aria-controls="guardian-panel"
          className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
        >
          <span>
            <span className="block text-sm font-bold text-text-primary">
              Parent / Guardian Information{" "}
              <span className="font-medium text-text-muted">(optional)</span>
            </span>
            <span className="mt-0.5 block text-[13px] text-text-secondary">
              Recommended for school students.
            </span>
          </span>
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={`shrink-0 text-text-muted transition-transform ${guardianOpen ? "rotate-180" : ""}`}
          />
        </button>
        {guardianOpen && (
          <div id="guardian-panel" className="grid gap-4 border-t border-border px-4 py-4">
            <div>
              <label htmlFor="sub-guardian-name" className={labelCls}>
                Parent / Guardian Name
              </label>
              <input
                id="sub-guardian-name"
                type="text"
                value={state.guardian.name}
                onChange={(e) => {
                  updateGuardian({ name: e.target.value });
                  setErrors((er) => ({ ...er, guardianName: undefined }));
                }}
                placeholder="Enter guardian name (optional)"
                autoComplete="off"
                aria-invalid={!!errors.guardianName}
                className={`mt-1.5 h-11 w-full rounded-md border bg-white px-3.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:ring-2 ${
                  errors.guardianName
                    ? "border-red-500 focus:ring-red-500/25"
                    : "border-border focus:border-accent focus:ring-accent/30"
                }`}
              />
              {errors.guardianName && (
                <p role="alert" className={errCls}>
                  {errors.guardianName}
                </p>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="sub-guardian-mobile" className={labelCls}>
                  Parent / Guardian Mobile Number
                </label>
                <input
                  id="sub-guardian-mobile"
                  type="tel"
                  inputMode="tel"
                  value={state.guardian.mobile}
                  onChange={(e) => {
                    updateGuardian({ mobile: e.target.value });
                    setErrors((er) => ({ ...er, guardianMobile: undefined }));
                  }}
                  placeholder="Enter 10-digit mobile number (optional)"
                  autoComplete="off"
                  aria-invalid={!!errors.guardianMobile}
                  className={`mt-1.5 h-11 w-full rounded-md border bg-white px-3.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:ring-2 ${
                    errors.guardianMobile
                      ? "border-red-500 focus:ring-red-500/25"
                      : "border-border focus:border-accent focus:ring-accent/30"
                  }`}
                />
                {errors.guardianMobile && (
                  <p role="alert" className={errCls}>
                    {errors.guardianMobile}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="sub-guardian-email" className={labelCls}>
                  Parent / Guardian Email
                </label>
                <input
                  id="sub-guardian-email"
                  type="email"
                  value={state.guardian.email}
                  onChange={(e) => {
                    updateGuardian({ email: e.target.value });
                    setErrors((er) => ({ ...er, guardianEmail: undefined }));
                  }}
                  placeholder="guardian@example.com (optional)"
                  autoComplete="off"
                  aria-invalid={!!errors.guardianEmail}
                  className={`mt-1.5 h-11 w-full rounded-md border bg-white px-3.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:ring-2 ${
                    errors.guardianEmail
                      ? "border-red-500 focus:ring-red-500/25"
                      : "border-border focus:border-accent focus:ring-accent/30"
                  }`}
                />
                {errors.guardianEmail && (
                  <p role="alert" className={errCls}>
                    {errors.guardianEmail}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-12 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy sm:w-auto"
        >
          Back
        </button>
        <button
          type="button"
          onClick={handleContinue}
          className="inline-flex h-12 items-center justify-center rounded-md bg-brand-navy px-8 text-sm font-bold text-brand-white transition-colors hover:bg-[#24365c] active:bg-[#0e1828]"
        >
          Continue to Account
        </button>
      </div>
    </div>
  );
}
