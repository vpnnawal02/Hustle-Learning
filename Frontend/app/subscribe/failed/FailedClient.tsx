"use client";

import { useEffect, useState } from "react";
import { PaymentFailedCard } from "../../components/subscribe/PaymentStates";
import { getPlanById, formatPrice } from "@/lib/subscription-plans";

export default function FailedClient() {
  const [planLabel, setPlanLabel] = useState("Hustle Learning subscription");
  const [amount, setAmount] = useState("—");

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("hl-subscribe-state-v1");
      if (!raw) return;
      const parsed = JSON.parse(raw) as { planId?: string | null };
      const plan = getPlanById(
        (parsed.planId as "foundation" | "advanced" | "aspirant" | null | undefined) ?? null,
      );
      if (plan) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of persisted snapshot
        setPlanLabel(`${plan.name} (${plan.category})`);
        setAmount(`${formatPrice(plan.price)}/month`);
      }
    } catch {
      // keep generic placeholder
    }
  }, []);

  return <PaymentFailedCard planName={planLabel} amount={amount} />;
}
