"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getPlanById, type PlanId } from "@/lib/subscription-plans";

export type SubscribeStep = 0 | 1 | 2 | 3;

export type AccountMode = "register" | "login";

export type PaymentStatus =
  | "not_started"
  | "initiated"
  | "processing"
  | "successful"
  | "failed"
  | "cancelled";

export interface SubscriptionState {
  planId: PlanId | null;
  academic: {
    classValue: string | null;
    stream: string | null;
    examination: string | null;
  };
  student: {
    fullName: string;
    email: string;
    mobile: string;
    institution: string;
    city: string;
  };
  guardian: {
    name: string;
    mobile: string;
    email: string;
  };
  account: {
    mode: AccountMode;
  };
  payment: {
    status: PaymentStatus;
    method: string | null;
  };
}

export const INITIAL_STATE: SubscriptionState = {
  planId: null,
  academic: { classValue: null, stream: null, examination: null },
  student: { fullName: "", email: "", mobile: "", institution: "", city: "" },
  guardian: { name: "", mobile: "", email: "" },
  account: { mode: "register" },
  payment: { status: "not_started", method: null },
};

const STORAGE_KEY = "hl-subscribe-state-v1";

type PersistedState = Omit<SubscriptionState, "payment"> & {
  payment: { status: PaymentStatus; method: string | null };
  step: SubscribeStep;
};

/** Map pre-2026-12-17 four-plan ids stored in sessionStorage to the current three tiers. */
const LEGACY_PLAN_IDS: Record<string, PlanId> = {
  school: "foundation",
  "senior-secondary": "advanced",
  jee: "aspirant",
  neet: "aspirant",
};

function normalizePlanId(value: unknown): PlanId | null {
  if (typeof value !== "string") return null;
  if (value === "foundation" || value === "advanced" || value === "aspirant")
    return value;
  return LEGACY_PLAN_IDS[value] ?? null;
}

export function persistSubscriptionState(
  state: SubscriptionState,
  step: SubscribeStep,
) {
  try {
    const payload: PersistedState = {
      planId: state.planId,
      academic: state.academic,
      student: state.student,
      guardian: state.guardian,
      account: state.account,
      payment: state.payment,
      step,
    };
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Storage may be unavailable — flow still works in memory.
  }
}

function loadPersisted(): { state: SubscriptionState; step: SubscribeStep } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      state: {
        ...INITIAL_STATE,
        planId: normalizePlanId(parsed.planId),
        academic: { ...INITIAL_STATE.academic, ...(parsed.academic ?? {}) },
        student: { ...INITIAL_STATE.student, ...(parsed.student ?? {}) },
        guardian: { ...INITIAL_STATE.guardian, ...(parsed.guardian ?? {}) },
        account: { ...INITIAL_STATE.account, ...(parsed.account ?? {}) },
        // Never restore a terminal payment state as active; keep it for display only.
        payment: {
          status: parsed.payment?.status ?? "not_started",
          method: parsed.payment?.method ?? null,
        },
      },
      step: [0, 1, 2, 3].includes(parsed.step as number)
        ? (parsed.step as SubscribeStep)
        : 0,
    };
  } catch {
    return null;
  }
}

interface SubscriptionContextValue {
  state: SubscriptionState;
  step: SubscribeStep;
  setStep: (s: SubscribeStep) => void;
  goNext: () => void;
  goBack: () => void;
  updatePlan: (planId: PlanId | null) => void;
  updateAcademic: (patch: Partial<SubscriptionState["academic"]>) => void;
  updateStudent: (patch: Partial<SubscriptionState["student"]>) => void;
  updateGuardian: (patch: Partial<SubscriptionState["guardian"]>) => void;
  setAccountMode: (mode: AccountMode) => void;
  setPayment: (patch: Partial<SubscriptionState["payment"]>) => void;
  resetAfterFailure: () => void;
  clearPersisted: () => void;
  price: number | null;
}

const SubscriptionContext = createContext<SubscriptionContextValue | null>(null);

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SubscriptionState>(INITIAL_STATE);
  const [step, setStep] = useState<SubscribeStep>(0);
  const [hydrated, setHydrated] = useState(false);

  // Restore non-sensitive state on mount only (rehydration from sessionStorage).
  useEffect(() => {
    const restored = loadPersisted();
    // Return from /login: /subscribe?step=review means login/register completed.
    const params = new URLSearchParams(window.location.search);
    const wantsReview = params.get("step") === "review";
    if (restored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional post-mount rehydration
      setState(restored.state);
      const canReview = Boolean(
        restored.state.planId && restored.state.student.email.trim(),
      );
      // Legacy saved step 2 (former in-flow Step 03) normalizes to
      // Details — account creation now happens on /login, off-flow.
      const restoredStep = restored.step === 2 ? 1 : restored.step;
      const nextStep =
        wantsReview && canReview ? 3 : restoredStep;
      // Persist the target step synchronously. Do NOT strip
      // ?step=review here: in dev, StrictMode re-runs this effect,
      // and cleaning the URL before the step is stored would make
      // the re-run fall back to the saved Details step.
      persistSubscriptionState(restored.state, nextStep);
      setStep(nextStep);
    }
    setHydrated(true);
  }, []);

  // Persist non-sensitive state (never passwords — passwords are not in state).
  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: PersistedState = {
        planId: state.planId,
        academic: state.academic,
        student: state.student,
        guardian: state.guardian,
        account: state.account,
        payment: state.payment,
        step,
      };
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Storage may be unavailable — flow still works in memory.
    }
  }, [state, step, hydrated]);

  // Clean ?step=review only once Review is active and persisted, so a
  // remount/refresh/StrictMode re-run can never lose the return intent.
  useEffect(() => {
    if (!hydrated || step !== 3) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("step") === "review") {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [hydrated, step]);

  // Index 2 (Account) is external (/login) and never rendered in-flow:
  // Details (1) skips to Review (3), and Review goes back to Details.
  const goNext = useCallback(() => {
    setStep((s) =>
      s === 0 ? 1 : s === 1 ? 3 : s,
    );
  }, []);

  const goBack = useCallback(() => {
    setStep((s) => (s === 3 || s === 2 ? 1 : s <= 0 ? s : ((s - 1) as SubscribeStep)));
  }, []);

  const updatePlan = useCallback((planId: PlanId | null) => {
    setState((prev) => {
      // Changing plan clears academic selections that no longer apply.
      if (prev.planId === planId) return { ...prev, planId };
      return {
        ...prev,
        planId,
        academic: { classValue: null, stream: null, examination: null },
      };
    });
  }, []);

  const updateAcademic = useCallback(
    (patch: Partial<SubscriptionState["academic"]>) => {
      setState((prev) => ({
        ...prev,
        academic: { ...prev.academic, ...patch },
      }));
    },
    [],
  );

  const updateStudent = useCallback(
    (patch: Partial<SubscriptionState["student"]>) => {
      setState((prev) => ({
        ...prev,
        student: { ...prev.student, ...patch },
      }));
    },
    [],
  );

  const updateGuardian = useCallback(
    (patch: Partial<SubscriptionState["guardian"]>) => {
      setState((prev) => ({
        ...prev,
        guardian: { ...prev.guardian, ...patch },
      }));
    },
    [],
  );

  const setAccountMode = useCallback((mode: AccountMode) => {
    setState((prev) => ({ ...prev, account: { mode } }));
  }, []);

  const setPayment = useCallback(
    (patch: Partial<SubscriptionState["payment"]>) => {
      setState((prev) => ({
        ...prev,
        payment: { ...prev.payment, ...patch },
      }));
    },
    [],
  );

  const resetAfterFailure = useCallback(() => {
    setState((prev) => ({
      ...prev,
      payment: { status: "not_started", method: null },
    }));
    setStep(3);
  }, []);

  const clearPersisted = useCallback(() => {
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const price = useMemo(() => {
    const plan = getPlanById(state.planId);
    return plan ? plan.price : null;
  }, [state.planId]);

  const value = useMemo<SubscriptionContextValue>(
    () => ({
      state,
      step,
      setStep,
      goNext,
      goBack,
      updatePlan,
      updateAcademic,
      updateStudent,
      updateGuardian,
      setAccountMode,
      setPayment,
      resetAfterFailure,
      clearPersisted,
      price,
    }),
    [
      state,
      step,
      goNext,
      goBack,
      updatePlan,
      updateAcademic,
      updateStudent,
      updateGuardian,
      setAccountMode,
      setPayment,
      resetAfterFailure,
      clearPersisted,
      price,
    ],
  );

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription(): SubscriptionContextValue {
  const ctx = useContext(SubscriptionContext);
  if (!ctx)
    throw new Error("useSubscription must be used within SubscriptionProvider");
  return ctx;
}
