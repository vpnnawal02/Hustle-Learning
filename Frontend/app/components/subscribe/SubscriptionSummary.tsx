"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useSubscription } from "./SubscriptionContext";
import {
  SUBSCRIPTION_BENEFITS,
  formatPrice,
  getPlanById,
} from "@/lib/subscription-plans";

function SummaryBody() {
  const { state, price } = useSubscription();
  const plan = getPlanById(state.planId);

  return (
    <div className="flex flex-1 flex-col gap-5">
      <div>
        {plan ? (
          <div>
            <p className="text-base font-bold text-text-primary">
              {plan.name}{" "}
              <span className="text-sm font-semibold text-text-secondary">
                ({plan.category})
              </span>
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              {plan.billingLabel} · {formatPrice(plan.price)}/month
            </p>
            {(state.academic.classValue ||
              state.academic.stream ||
              state.academic.examination) && (
              <dl className="mt-3 space-y-1.5 border-t border-border pt-3 text-sm">
                {state.academic.classValue && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-text-secondary">Class</dt>
                    <dd className="font-semibold text-text-primary">
                      {state.academic.classValue}
                    </dd>
                  </div>
                )}
                {state.academic.stream && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-text-secondary">Stream</dt>
                    <dd className="text-right font-semibold text-text-primary">
                      {state.academic.stream}
                    </dd>
                  </div>
                )}
                {state.academic.examination && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-text-secondary">Examination</dt>
                    <dd className="text-right font-semibold text-text-primary">
                      {state.academic.examination}
                    </dd>
                  </div>
                )}
              </dl>
            )}
          </div>
        ) : (
          <p className="text-sm text-text-secondary">
            No plan selected yet.
          </p>
        )}
      </div>

      <div className="border-t border-border pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm font-bold text-text-primary">Total payable</p>
          <p className="text-xl font-extrabold text-text-primary">
            {price !== null ? formatPrice(price) : "—"}
          </p>
        </div>
      </div>

      <div className="mt-auto border-t border-border pt-4">
        <p className="text-xs font-bold tracking-[0.08em] text-text-muted uppercase">
          Included in every plan
        </p>
        <ul className="mt-2.5 flex flex-col gap-1.5">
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
      </div>
    </div>
  );
}

export default function SubscriptionSummary() {
  const [open, setOpen] = useState(false);
  const { price } = useSubscription();

  return (
    <aside
      aria-label="Order summary"
      className="overflow-hidden rounded-md border border-border bg-surface lg:hidden"
    >
      {/* Mobile collapsible header */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
      >
        <span className="text-sm font-bold text-text-primary">
          Order summary
          <span className="ml-2 text-sm font-extrabold text-brand-navy">
            {price !== null ? formatPrice(price) : ""}
            {price !== null && (
              <span className="font-medium text-text-muted">/month</span>
            )}
          </span>
        </span>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`shrink-0 text-text-muted transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div className={`px-5 pb-5 ${open ? "block" : "hidden"}`}>
        <div className="mt-1">
          <SummaryBody />
        </div>
      </div>
    </aside>
  );
}

export function SubscriptionSummaryDesktop() {
  return (
    <aside
      aria-label="Order summary"
      className="hidden rounded-md border border-border bg-surface p-5 lg:flex lg:h-full lg:flex-col"
    >
      <h2 className="text-base font-bold text-text-primary">Order summary</h2>
      <div className="mt-3 flex flex-1 flex-col">
        <SummaryBody />
      </div>
    </aside>
  );
}
