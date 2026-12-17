"use client";

import { useEffect, useState } from "react";
import { PaymentSuccessCard } from "../../components/subscribe/PaymentStates";
import { getPlanById, formatPrice } from "@/lib/subscription-plans";

interface Snapshot {
  planId: string | null;
  classValue: string | null;
  stream: string | null;
  examination: string | null;
  fullName: string;
}

export default function SuccessClient() {
  const [snap, setSnap] = useState<Snapshot | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("hl-subscribe-state-v1");
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        planId?: string | null;
        academic?: { classValue?: string | null; stream?: string | null; examination?: string | null };
        student?: { fullName?: string };
      };
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of persisted snapshot
      setSnap({
        planId: parsed.planId ?? null,
        classValue: parsed.academic?.classValue ?? null,
        stream: parsed.academic?.stream ?? null,
        examination: parsed.academic?.examination ?? null,
        fullName: parsed.student?.fullName ?? "",
      });
    } catch {
      // ignore — show generic placeholder
    }
  }, []);

  const plan = getPlanById(
    (snap?.planId as "foundation" | "advanced" | "aspirant" | null | undefined) ?? null,
  );
  const detail = [snap?.classValue, snap?.stream, snap?.examination]
    .filter(Boolean)
    .join(" · ");

  return (
    <PaymentSuccessCard
      planName={plan ? `${plan.name} (${plan.category})` : "Hustle Learning subscription"}
      detail={detail}
      amount={plan ? `${formatPrice(plan.price)}/month` : "—"}
      studentName={snap?.fullName ?? ""}
    />
  );
}
