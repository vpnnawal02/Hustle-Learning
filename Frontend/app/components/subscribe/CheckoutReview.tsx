"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Loader2 } from "lucide-react";
import { useSubscription } from "./SubscriptionContext";
import {
  RENEWAL_CONFIG,
  SUBSCRIPTION_BENEFITS,
  formatPrice,
  getPlanById,
} from "@/lib/subscription-plans";

export default function CheckoutReview({ onBack }: { onBack: () => void }) {
  const { state, price, setPayment } = useSubscription();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const plan = getPlanById(state.planId);

  if (!plan || price === null) {
    return (
      <div>
        <h1 className="text-2xl text-text-primary">Review your subscription</h1>
        <p className="mt-2 text-sm text-text-secondary">
          No plan selected. Please go back and choose a plan first.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-6 inline-flex h-12 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy"
        >
          Back to plans
        </button>
      </div>
    );
  }

  const academicLabel = [
    state.academic.classValue,
    state.academic.stream,
    state.academic.examination,
  ]
    .filter(Boolean)
    .join(" · ");

  async function handleProceed() {
    setError(null);
    setBusy(true);
    // Frontend-only payment initiation placeholder.
    // Real flow: create order on backend → open Razorpay checkout →
    // verify signature server-side → activate subscription.
    setPayment({ status: "initiated", method: null });
    // Simulate brief initiation, then route to a clearly-labelled
    // placeholder state (not a verified transaction).
    await new Promise((r) => setTimeout(r, 600));
    setPayment({ status: "processing", method: null });
    await new Promise((r) => setTimeout(r, 600));
    setBusy(false);
    // Route to failure/success placeholders via explicit user choice below?
    // Default primary action goes to a neutral "processing" notice that
    // links to both placeholder outcomes for QA without faking payment.
    // For simplicity: stay on page and show next-step options.
    setPayment({ status: "not_started", method: null });
    router.push("/subscribe/success?demo=review");
  }

  return (
    <div>
      <h1 className="text-2xl leading-tight text-text-primary sm:text-[28px]">
        Review & checkout
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
        Check your details before payment. Nothing is charged yet.
      </p>

      {/* Student */}
      <section
        aria-labelledby="review-student"
        className="mt-5 rounded-md border border-border p-4"
      >
        <h2 id="review-student" className="text-sm font-bold text-text-primary">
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

      {/* Subscription */}
      <section
        aria-labelledby="review-sub"
        className="mt-4 rounded-md border border-border p-4"
      >
        <h2 id="review-sub" className="text-sm font-bold text-text-primary">
          Subscription
        </h2>
        <dl className="mt-3 space-y-1.5 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-text-secondary">Plan</dt>
            <dd className="text-right font-semibold text-text-primary">
              {plan.name}
            </dd>
          </div>
          {academicLabel && (
            <div className="flex justify-between gap-3">
              <dt className="text-text-secondary">Class / Examination</dt>
              <dd className="text-right font-semibold text-text-primary">
                {academicLabel}
              </dd>
            </div>
          )}
          <div className="flex justify-between gap-3">
            <dt className="text-text-secondary">Billing cycle</dt>
            <dd className="text-right font-semibold text-text-primary">
              Monthly
            </dd>
          </div>
          <div className="flex justify-between gap-3 border-t border-border pt-2.5">
            <dt className="font-semibold text-text-secondary">
              Subscription amount
            </dt>
            <dd className="font-extrabold text-text-primary">
              {formatPrice(price)}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="font-bold text-text-primary">Total payable</dt>
            <dd className="text-lg font-extrabold text-text-primary">
              {formatPrice(price)}
            </dd>
          </div>
        </dl>
      </section>

      {/* Included */}
      <section aria-labelledby="review-included" className="mt-4">
        <h2
          id="review-included"
          className="text-xs font-bold tracking-[0.08em] text-text-muted uppercase"
        >
          Included features
        </h2>
        <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
          {SUBSCRIPTION_BENEFITS.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <Check
                size={15}
                strokeWidth={2.5}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-brand-navy"
              />
              <span className="text-[13px] leading-snug text-text-secondary">
                {b}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[13px] leading-snug text-text-secondary">
          {RENEWAL_CONFIG.headline}. {RENEWAL_CONFIG.body}
        </p>
      </section>

      {/* Payment placeholder */}
      <section
        aria-labelledby="review-pay"
        className="mt-5 rounded-md border border-border bg-surface-muted/60 p-4"
      >
        <h2 id="review-pay" className="text-sm font-bold text-text-primary">
          Payment
        </h2>
        <p className="mt-1.5 text-[13px] leading-relaxed text-text-secondary">
          Payment processing is not implemented in this frontend-only version.
          No card, UPI, CVV or banking details are collected here. Razorpay
          integration will be added via a backend order + verification step.
        </p>
        {error && (
          <p role="alert" className="mt-2 text-[13px] font-medium text-red-600">
            {error}
          </p>
        )}
        <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            disabled={busy}
            onClick={handleProceed}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-md bg-accent px-6 text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover active:bg-accent-pressed disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy && <Loader2 size={16} aria-hidden="true" className="animate-spin" />}
            {busy ? "Preparing checkout…" : `Proceed to Payment – ${formatPrice(price)}`}
          </button>
        </div>
        <p className="mt-2 text-[12px] text-text-muted">
          Demo helpers:{" "}
          <Link href="/subscribe/success" className="underline underline-offset-2">
            success placeholder
          </Link>{" "}
          ·{" "}
          <Link href="/subscribe/failed" className="underline underline-offset-2">
            failure placeholder
          </Link>
        </p>
      </section>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-12 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy"
        >
          Back
        </button>
        <p className="self-center text-[12px] text-text-muted">
          Amount is generated from the selected plan — no extra charges.
        </p>
      </div>
    </div>
  );
}
