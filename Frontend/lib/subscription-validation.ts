/**
 * Reusable validation for the subscription onboarding flow.
 * Pure functions only — no React, no side effects.
 */

import { SUBSCRIPTION_PLANS } from "./subscription-plans";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateFullName(raw: string): string | null {
  const v = raw.trim();
  if (!v) return "Please enter your full name.";
  if (v.length < 2) return "Name should have at least 2 characters.";
  if (v.length > 80) return "Name should be under 80 characters.";
  if (!/^[A-Za-z][A-Za-z.'\- ]*$/.test(v))
    return "Name should contain letters and basic punctuation only.";
  return null;
}

export function validateEmail(raw: string): string | null {
  const v = raw.trim();
  if (!v) return "Please enter your email address.";
  if (v.length > 254) return "Email address looks too long.";
  if (!EMAIL_RE.test(v)) return "Enter a valid email address.";
  return null;
}

export function validateEmailOptional(raw: string): string | null {
  const v = raw.trim();
  if (!v) return null;
  if (v.length > 254) return "Email address looks too long.";
  if (!EMAIL_RE.test(v)) return "Enter a valid email address.";
  return null;
}

/** Strip spaces/dashes and leading +91 / 91 / 0. */
export function normaliseIndianMobile(input: string): string {
  let d = input.replace(/[^\d+]/g, "");
  d = d.replace(/^\+/, "");
  if (d.startsWith("91") && d.length === 12) d = d.slice(2);
  else if (d.startsWith("0") && d.length === 11) d = d.slice(1);
  return d;
}

export function validateIndianMobile(raw: string): string | null {
  const v = raw.trim();
  if (!v) return "Please enter your mobile number.";
  const digits = normaliseIndianMobile(v);
  if (!/^\d+$/.test(digits))
    return "Mobile number should contain digits only (you may include +91).";
  if (digits.length !== 10)
    return "Enter a valid 10-digit Indian mobile number.";
  if (!/^[6-9]/.test(digits))
    return "Indian mobile numbers start with 6, 7, 8, or 9.";
  return null;
}

export function validateIndianMobileOptional(raw: string): string | null {
  if (!raw.trim()) return null;
  return validateIndianMobile(raw);
}

export function validatePassword(raw: string): string | null {
  if (!raw) return "Please enter a password.";
  if (raw.length < 8) return "Password must be at least 8 characters.";
  if (!/[A-Za-z]/.test(raw) || !/\d/.test(raw))
    return "Password must include at least one letter and one number.";
  return null;
}

export function validateConfirmPassword(
  password: string,
  confirm: string,
): string | null {
  if (!confirm) return "Please confirm your password.";
  if (confirm !== password) return "Passwords do not match.";
  return null;
}

export function validatePlan(planId: string | null): string | null {
  if (!planId) return "Please select a subscription plan.";
  if (!SUBSCRIPTION_PLANS.some((p) => p.id === planId))
    return "Please select a valid subscription plan.";
  return null;
}

export function validateClass(
  planId: string | null,
  classValue: string | null,
): string | null {
  const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId);
  if (!plan) return "Please select a plan first.";
  if (plan.classOptions.length === 0) return null;
  if (!classValue) return "Please select your class.";
  if (!plan.classOptions.includes(classValue))
    return "Please select a valid class for this plan.";
  return null;
}

export function validateStream(
  planId: string | null,
  stream: string | null,
): string | null {
  const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId);
  if (!plan) return "Please select a plan first.";
  if (plan.streamOptions.length === 0) return null;
  if (!stream) return "Please select your stream.";
  if (!plan.streamOptions.includes(stream))
    return "Please select a valid stream.";
  return null;
}

export function validateExamination(
  planId: string | null,
  examination: string | null,
): string | null {
  const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId);
  if (!plan) return "Please select a plan first.";
  if (plan.examinationOptions.length === 0) return null;
  if (!examination) return "Please select your examination.";
  if (!plan.examinationOptions.includes(examination))
    return "Please select a valid examination option.";
  return null;
}

export function validateTerms(accepted: boolean): string | null {
  if (!accepted) return "Please accept the Terms and Privacy Policy.";
  return null;
}

export interface AcademicSelection {
  planId: string | null;
  classValue: string | null;
  stream: string | null;
  examination: string | null;
}

export function validateAcademicSelection(sel: AcademicSelection): {
  plan?: string;
  classValue?: string;
  stream?: string;
  examination?: string;
} {
  const errors: {
    plan?: string;
    classValue?: string;
    stream?: string;
    examination?: string;
  } = {};
  const p = validatePlan(sel.planId);
  if (p) {
    errors.plan = p;
    return errors;
  }
  const c = validateClass(sel.planId, sel.classValue);
  if (c) errors.classValue = c;
  const s = validateStream(sel.planId, sel.stream);
  if (s) errors.stream = s;
  const e = validateExamination(sel.planId, sel.examination);
  if (e) errors.examination = e;
  return errors;
}
