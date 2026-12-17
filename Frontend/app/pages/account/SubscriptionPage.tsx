"use client";

import Link from "next/link";
import { useState } from "react";
import AccountPageHeader from "../../components/account/AccountPageHeader";
import AccountSectionHeading from "../../components/account/AccountSectionHeading";
import ConfirmationModal from "../../components/account/ConfirmationModal";
import { SuccessNotice } from "../../components/account/FormField";
import StatusBadge from "../../components/account/StatusBadge";
import {
  MOCK_SUBSCRIPTION,
  type SubscriptionStatus,
} from "@/lib/account-mock-data";
import { formatPrice, getPlanById } from "@/lib/subscription-plans";

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="text-sm text-text-secondary">{label}</dt>
      <dd className="text-right text-sm font-semibold text-text-primary">{value}</dd>
    </div>
  );
}

const actionBtn =
  "inline-flex min-h-[44px] items-center justify-center rounded-md px-5 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-accent";
const primaryBtn = `${actionBtn} bg-brand-navy text-brand-white hover:bg-[#24365c]`;
const secondaryBtn = `${actionBtn} border border-brand-navy/30 bg-white text-brand-navy hover:border-brand-navy`;

export default function SubscriptionPage() {
  const plan = getPlanById(MOCK_SUBSCRIPTION.planId);
  const [status, setStatus] = useState<SubscriptionStatus>(MOCK_SUBSCRIPTION.status);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  function confirmCancel() {
    setCancelOpen(false);
    setStatus("Pending Cancellation");
    setNotice(
      "Subscription cancellation requested. (Frontend demo — no billing change was made.)",
    );
  }

  if (!plan) {
    return (
      <div className="flex flex-col gap-6">
        <AccountPageHeader
          title="My Subscription"
          description="View your current learning plan and manage your subscription."
        />
        <p className="text-sm text-text-secondary">
          No subscription plan is configured for this demo account.
        </p>
      </div>
    );
  }

  const isActive = status === "Active";
  const isPendingCancel = status === "Pending Cancellation";

  return (
    <div className="flex flex-col gap-8">
      <AccountPageHeader
        title="My Subscription"
        description="View your current learning plan and manage your subscription."
      />

      <SuccessNotice message={notice} />

      {/* A + B. Current plan & status */}
      <section aria-labelledby="current-plan" className="max-w-[860px] rounded-md border border-border bg-surface p-5 sm:p-6">
        <AccountSectionHeading id="current-plan" title="Current Plan" />
        <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="text-lg font-bold text-text-primary">
            {plan.name} ({plan.category})
          </span>
          <StatusBadge status={status} />
        </p>
        <dl className="mt-2 divide-y divide-dashed divide-border">
          <DetailRow label="Plan Name" value={`${plan.name} (${plan.category})`} />
          <DetailRow label="Applicable Class / Category" value={MOCK_SUBSCRIPTION.classCategoryLabel} />
          <DetailRow label="Monthly Price" value={`${formatPrice(plan.price)} / month`} />
          <DetailRow label="Subscription Status" value={<StatusBadge status={status} />} />
          <DetailRow label="Purchase Date" value={MOCK_SUBSCRIPTION.purchaseDateLabel} />
          <DetailRow label="Start Date" value={MOCK_SUBSCRIPTION.startDateLabel} />
          {MOCK_SUBSCRIPTION.renewalDateLabel && (
            <DetailRow label="Expiry / Renewal Date" value={MOCK_SUBSCRIPTION.renewalDateLabel} />
          )}
          <DetailRow label="Billing Cycle" value={`${MOCK_SUBSCRIPTION.billingCycleLabel} · ${plan.billingLabel}`} />
        </dl>
        {isPendingCancel && (
          <p className="mt-3 max-w-[640px] rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            Your cancellation is pending. Access continues until the end of the
            current billing period (demo state).
          </p>
        )}
      </section>

      {/* C. Actions (status-dependent) */}
      <section aria-label="Subscription actions" className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {isActive && (
          <Link href="/subscribe" className={secondaryBtn}>
            Upgrade Plan
          </Link>
        )}
        {(status === "Pending Payment" || status === "Payment Failed") && (
          <Link href="/subscribe" className={primaryBtn}>
            Complete Subscription
          </Link>
        )}
        {status === "Expired" && (
          <Link href="/subscribe" className={primaryBtn}>
            Renew Subscription
          </Link>
        )}
        <Link href="/account/payment-history" className={secondaryBtn}>
          View Payment History
        </Link>
        {isActive && (
          <button
            type="button"
            onClick={() => setCancelOpen(true)}
            className={`${actionBtn} border border-red-200 bg-white text-red-600 hover:border-red-400 hover:text-red-700`}
          >
            Cancel Subscription
          </button>
        )}
      </section>

      <ConfirmationModal
        open={cancelOpen}
        title="Cancel your subscription?"
        description="Your access will continue until the end of the current billing period, after which the subscription will not renew. This frontend demo will only mark the status as Pending Cancellation — no billing change is made."
        confirmLabel="Yes, Cancel Subscription"
        danger
        onCancel={() => setCancelOpen(false)}
        onConfirm={confirmCancel}
      />
    </div>
  );
}
