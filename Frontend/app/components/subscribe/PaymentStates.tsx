"use client";

import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  XCircle,
} from "lucide-react";
import type { PaymentStatus } from "./SubscriptionContext";

/**
 * Visual states for the six frontend payment statuses.
 * These are UI placeholders only — none of them proves a transaction.
 */
export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const map: Record<PaymentStatus, { label: string; cls: string }> = {
    not_started: { label: "Payment not started", cls: "bg-surface-muted text-text-secondary" },
    initiated: { label: "Payment initiated", cls: "bg-accent/15 text-text-primary" },
    processing: { label: "Payment processing", cls: "bg-accent/20 text-text-primary" },
    successful: { label: "Payment successful", cls: "bg-green-100 text-green-800" },
    failed: { label: "Payment failed", cls: "bg-red-100 text-red-700" },
    cancelled: { label: "Payment cancelled", cls: "bg-surface-muted text-text-secondary" },
  };
  const m = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-bold ${m.cls}`}
    >
      {status === "processing" && (
        <Loader2 size={13} aria-hidden="true" className="animate-spin" />
      )}
      {m.label}
    </span>
  );
}

export function PaymentSuccessCard({
  planName,
  detail,
  amount,
  studentName,
}: {
  planName: string;
  detail: string;
  amount: string;
  studentName: string;
}) {
  return (
    <div className="mx-auto w-full max-w-[680px] rounded-md border border-border bg-surface p-6 text-center sm:p-8">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
        <CheckCircle2 size={28} aria-hidden="true" className="text-green-700" />
      </span>
      <h1 className="mt-4 text-2xl text-text-primary sm:text-[28px]">
        Subscription request received
      </h1>
      <p className="mx-auto mt-2 max-w-[52ch] text-sm leading-relaxed text-text-secondary">
        This is a frontend placeholder. No payment was processed and no
        subscription was activated. Activation will require verified payment
        status from the backend.
      </p>
      <dl className="mx-auto mt-6 max-w-[420px] space-y-2 rounded-md border border-border p-4 text-left text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-text-secondary">Student</dt>
          <dd className="font-semibold text-text-primary">{studentName || "—"}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-text-secondary">Plan</dt>
          <dd className="text-right font-semibold text-text-primary">{planName}</dd>
        </div>
        {detail && (
          <div className="flex justify-between gap-3">
            <dt className="text-text-secondary">Details</dt>
            <dd className="text-right font-semibold text-text-primary">{detail}</dd>
          </div>
        )}
        <div className="flex justify-between gap-3 border-t border-border pt-2">
          <dt className="font-bold text-text-primary">Amount</dt>
          <dd className="font-extrabold text-text-primary">{amount}</dd>
        </div>
      </dl>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center rounded-md bg-brand-navy px-6 text-sm font-bold text-brand-white"
        >
          Continue to Dashboard
        </Link>
        <Link
          href="/subscribe"
          className="inline-flex h-12 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy"
        >
          Back to Subscription
        </Link>
      </div>
    </div>
  );
}

export function PaymentFailedCard({
  planName,
  amount,
}: {
  planName: string;
  amount: string;
}) {
  return (
    <div className="mx-auto w-full max-w-[680px] rounded-md border border-border bg-surface p-6 text-center sm:p-8">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
        <XCircle size={28} aria-hidden="true" className="text-red-600" />
      </span>
      <h1 className="mt-4 text-2xl text-text-primary sm:text-[28px]">
        Payment was not successful
      </h1>
      <p className="mx-auto mt-2 max-w-[52ch] text-sm leading-relaxed text-text-secondary">
        {planName
          ? `Your ${planName} selection (${amount}) has been kept. You can retry payment or return to the subscription flow — no need to fill the form again.`
          : "Your selections have been kept. You can retry payment or return to the subscription flow."}
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/subscribe"
          className="inline-flex h-12 items-center justify-center rounded-md bg-accent px-6 text-sm font-bold text-on-accent"
        >
          Retry Payment
        </Link>
        <Link
          href="/subscription"
          className="inline-flex h-12 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy"
        >
          Return to Subscription
        </Link>
      </div>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-[12px] text-text-muted">
        <AlertCircle size={13} aria-hidden="true" />
        Frontend placeholder — no transaction was attempted.
      </p>
    </div>
  );
}

export function PaymentProcessingNote() {
  return (
    <p className="flex items-center gap-2 text-[13px] text-text-secondary">
      <Clock size={14} aria-hidden="true" />
      Payment states (initiated → processing → successful / failed /
      cancelled) will be driven by Razorpay + backend verification.
    </p>
  );
}
