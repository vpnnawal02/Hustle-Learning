"use client";

import { useMemo, useState } from "react";
import AccountPageHeader from "../../components/account/AccountPageHeader";
import AccountSectionHeading from "../../components/account/AccountSectionHeading";
import ConfirmationModal from "../../components/account/ConfirmationModal";
import EmptyState from "../../components/account/EmptyState";
import StatusBadge from "../../components/account/StatusBadge";
import { SelectField, TextField } from "../../components/account/FormField";
import {
  MOCK_PAYMENTS,
  MOCK_SUBSCRIPTION,
  formatDateLabel,
  type PaymentRecord,
} from "@/lib/account-mock-data";
import { formatPrice, getPlanById } from "@/lib/subscription-plans";

const thCls =
  "px-4 py-3 text-left text-[11px] font-bold tracking-[0.08em] text-text-muted uppercase whitespace-nowrap";
const tdCls = "px-4 py-3.5 text-sm text-text-secondary whitespace-nowrap";

function downloadSampleInvoice(p: PaymentRecord) {
  const plan = getPlanById(MOCK_SUBSCRIPTION.planId);
  const lines = [
    "Hustle Learning — Sample Invoice (Frontend Demo)",
    "This is a demonstration invoice generated in the browser. It is not a real tax invoice or payment record.",
    "",
    `Transaction ID: ${p.transactionId}`,
    `Plan: ${p.planName}`,
    `Amount: ${formatPrice(p.amount)}`,
    `Payment Date: ${formatDateLabel(p.paymentDate)}`,
    `Payment Method: ${p.method}`,
    `Status: ${p.status}`,
    plan ? `Billing: ${plan.billingLabel}` : "",
    "",
    "Learn Smart. Hustle Hard.",
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `hustle-learning-invoice-${p.transactionId}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function PaymentHistoryPage() {
  const [status, setStatus] = useState("");
  const [planFilter, setPlanFilter] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [viewing, setViewing] = useState<PaymentRecord | null>(null);

  const plan = getPlanById(MOCK_SUBSCRIPTION.planId);
  const successful = MOCK_PAYMENTS.filter((p) => p.status === "Successful");
  const lastPaymentDate = successful.length
    ? formatDateLabel(
        [...successful].sort((a, b) => b.paymentDate.localeCompare(a.paymentDate))[0]
          .paymentDate,
      )
    : "—";

  const summary = [
    { label: "Total Successful Payments", value: String(successful.length) },
    {
      label: "Current Subscription",
      value: plan ? `${plan.name} · ${formatPrice(plan.price)}/month` : "None",
    },
    { label: "Last Payment Date", value: lastPaymentDate },
  ];

  const planOptions = useMemo(
    () => Array.from(new Set(MOCK_PAYMENTS.map((p) => p.planName))),
    [],
  );

  const payments = MOCK_PAYMENTS.filter(
    (p) =>
      (!status || p.status === status) &&
      (!planFilter || p.planName === planFilter) &&
      (!from || p.paymentDate >= from) &&
      (!to || p.paymentDate <= to),
  );

  function clearFilters() {
    setStatus("");
    setPlanFilter("");
    setFrom("");
    setTo("");
  }

  return (
    <div className="flex flex-col gap-8">
      <AccountPageHeader
        title="Payment History"
        description="View your subscription payments and transaction records."
      />

      <p className="rounded-md border border-border bg-surface-muted px-4 py-3 text-[13px] leading-snug text-text-secondary">
        Demonstration records only — these are sample transactions, not real
        payments. Invoice downloads generate a sample file in your browser.
      </p>

      {/* A. Summary */}
      <dl className="grid gap-x-6 gap-y-5 rounded-md border border-border bg-surface p-5 sm:grid-cols-3 sm:p-6">
        {summary.map((s) => (
          <div key={s.label}>
            <dt className="text-sm text-text-secondary">
              {s.label}
            </dt>
            <dd className="mt-1 text-base font-semibold text-text-primary">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* C. Filters */}
      <section aria-labelledby="payment-filters" className="rounded-md border border-border bg-surface p-5 sm:p-6">
        <AccountSectionHeading id="payment-filters" title="Filters" />
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SelectField
            id="pay-status"
            label="Payment Status"
            value={status}
            placeholder="All statuses"
            options={["Successful", "Pending", "Failed", "Refunded"]}
            onChangeValue={setStatus}
          />
          <SelectField
            id="pay-plan"
            label="Plan"
            value={planFilter}
            placeholder="All plans"
            options={planOptions}
            onChangeValue={setPlanFilter}
          />
          <TextField id="pay-from" label="From Date" type="date" value={from} onChangeValue={setFrom} />
          <TextField id="pay-to" label="To Date" type="date" value={to} onChangeValue={setTo} />
        </div>
        {(status || planFilter || from || to) && (
          <button
            type="button"
            onClick={clearFilters}
            className="mt-3 text-sm font-bold text-text-primary underline underline-offset-2 hover:text-brand-navy"
          >
            Clear filters
          </button>
        )}
      </section>

      {/* B. Transaction table */}
      {payments.length === 0 ? (
        <EmptyState
          title="No transactions found"
          description="No payments match the current filters. Try clearing them to see your payment history."
        >
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex h-11 items-center justify-center rounded-md bg-brand-navy px-6 text-sm font-bold text-brand-white transition-colors hover:bg-[#24365c]"
          >
            Clear Filters
          </button>
        </EmptyState>
      ) : (
        <div className="overflow-x-auto rounded-md border border-border">
          <table className="hl-table w-full min-w-[760px] border-collapse bg-surface">
            <thead>
              <tr className="border-b border-border bg-surface-muted/60">
                <th scope="col" className={thCls}>Transaction ID</th>
                <th scope="col" className={thCls}>Plan Name</th>
                <th scope="col" className={thCls}>Amount</th>
                <th scope="col" className={thCls}>Payment Date</th>
                <th scope="col" className={thCls}>Payment Method</th>
                <th scope="col" className={thCls}>Status</th>
                <th scope="col" className={thCls}>Invoice / Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {payments.map((p) => (
                <tr key={p.id}>
                  <td className={`${tdCls} font-semibold text-text-primary`}>
                    {p.transactionId}
                  </td>
                  <td className={tdCls}>{p.planName}</td>
                  <td className={`${tdCls} font-semibold text-text-primary`}>
                    {formatPrice(p.amount)}
                  </td>
                  <td className={tdCls}>{formatDateLabel(p.paymentDate)}</td>
                  <td className={tdCls}>{p.method}</td>
                  <td className={tdCls}>
                    <StatusBadge status={p.status} />
                  </td>
                  <td className={tdCls}>
                    <span className="inline-flex flex-wrap gap-x-3 gap-y-1">
                      <button
                        type="button"
                        onClick={() => setViewing(p)}
                        className="font-bold text-text-primary underline underline-offset-2 hover:text-brand-navy"
                      >
                        View Transaction
                      </button>
                      {p.status === "Successful" ? (
                        <button
                          type="button"
                          onClick={() => downloadSampleInvoice(p)}
                          className="font-bold text-text-primary underline underline-offset-2 hover:text-brand-navy"
                        >
                          Download Invoice
                        </button>
                      ) : (
                        <span className="text-text-muted">—</span>
                      )}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Transaction preview (demo) */}
      <ConfirmationModal
        open={viewing !== null}
        title="Transaction details"
        description="Demonstration record — not a real payment."
        confirmLabel={
          viewing?.status === "Successful" ? "Download Sample Invoice" : "Close"
        }
        cancelLabel="Close"
        onCancel={() => setViewing(null)}
        onConfirm={() => {
          if (viewing?.status === "Successful") downloadSampleInvoice(viewing);
          setViewing(null);
        }}
      >
        {viewing && (
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-text-secondary">Transaction ID</dt>
              <dd className="font-semibold text-text-primary">{viewing.transactionId}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-text-secondary">Plan</dt>
              <dd className="text-right font-semibold text-text-primary">{viewing.planName}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-text-secondary">Amount</dt>
              <dd className="font-semibold text-text-primary">{formatPrice(viewing.amount)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-text-secondary">Date</dt>
              <dd className="font-semibold text-text-primary">{formatDateLabel(viewing.paymentDate)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-text-secondary">Method</dt>
              <dd className="font-semibold text-text-primary">{viewing.method}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-text-secondary">Status</dt>
              <dd>
                <StatusBadge status={viewing.status} />
              </dd>
            </div>
          </dl>
        )}
      </ConfirmationModal>
    </div>
  );
}
