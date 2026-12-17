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
import {
  CLASS_COURSE_GROUPS,
  getAllClassCourses,
  type ClassCourse,
} from "../class-courses";

export type EnrollStep = 0 | 1 | 2 | 3;
export type BillingPlan = "monthly" | "yearly";
export type EnrollSubmissionStatus =
  | "not_started"
  | "submitting"
  | "submitted"
  | "failed";

export interface EnrollState {
  classSlug: string | null;
  courseId: string | null;
  billingPlan: BillingPlan;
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
    mode: "login" | "register";
  };
  submission: {
    status: EnrollSubmissionStatus;
  };
}

export const INITIAL_ENROLL_STATE: EnrollState = {
  classSlug: null,
  courseId: null,
  billingPlan: "monthly",
  student: { fullName: "", email: "", mobile: "", institution: "", city: "" },
  guardian: { name: "", mobile: "", email: "" },
  account: { mode: "login" },
  submission: { status: "not_started" },
};

const STORAGE_KEY = "hl-enroll-state-v1";

type PersistedEnrollState = EnrollState & { step: EnrollStep };

export function persistEnrollState(state: EnrollState, step: EnrollStep) {
  try {
    const payload: PersistedEnrollState = { ...state, step };
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Storage may be unavailable — flow still works in memory.
  }
}

function loadPersisted(): { state: EnrollState; step: EnrollStep } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedEnrollState>;
    return {
      state: {
        ...INITIAL_ENROLL_STATE,
        classSlug: parsed.classSlug ?? null,
        courseId: parsed.courseId ?? null,
        billingPlan: parsed.billingPlan === "yearly" ? "yearly" : "monthly",
        student: { ...INITIAL_ENROLL_STATE.student, ...(parsed.student ?? {}) },
        guardian: { ...INITIAL_ENROLL_STATE.guardian, ...(parsed.guardian ?? {}) },
        account: { ...INITIAL_ENROLL_STATE.account, ...(parsed.account ?? {}) },
        submission: { status: "not_started" },
      },
      step: [0, 1, 2, 3].includes(parsed.step as number)
        ? (parsed.step as EnrollStep)
        : 0,
    };
  } catch {
    return null;
  }
}

/** URL preselect from course pages: ?class=class-10&course=class-10-mathematics&plan=yearly */
function preselectFromUrl(): Partial<EnrollState> {
  const params = new URLSearchParams(window.location.search);
  const all = getAllClassCourses();
  const courseId = params.get("course");
  const course = courseId ? all.find((c) => c.id === courseId) : undefined;
  const classSlug = params.get("class");
  const validClass = CLASS_COURSE_GROUPS.some((g) => g.slug === classSlug)
    ? classSlug
    : null;
  const patch: Partial<EnrollState> = {};
  if (course) {
    patch.courseId = course.id;
    patch.classSlug = course.classSlug;
  } else if (validClass) {
    patch.classSlug = validClass;
  }
  if (params.get("plan") === "yearly" || params.get("plan") === "monthly") {
    patch.billingPlan = params.get("plan") as BillingPlan;
  }
  return patch;
}

interface EnrollContextValue {
  state: EnrollState;
  step: EnrollStep;
  setStep: (s: EnrollStep) => void;
  goNext: () => void;
  goBack: () => void;
  updateClass: (slug: string | null) => void;
  updateCourse: (courseId: string | null) => void;
  setBillingPlan: (plan: BillingPlan) => void;
  updateStudent: (patch: Partial<EnrollState["student"]>) => void;
  updateGuardian: (patch: Partial<EnrollState["guardian"]>) => void;
  setAccountMode: (mode: "login" | "register") => void;
  setSubmission: (status: EnrollSubmissionStatus) => void;
  clearPersisted: () => void;
  selectedCourse: ClassCourse | null;
  price: number | null;
}

const EnrollContext = createContext<EnrollContextValue | null>(null);

export function EnrollProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<EnrollState>(INITIAL_ENROLL_STATE);
  const [step, setStep] = useState<EnrollStep>(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const restored = loadPersisted();
    const params = new URLSearchParams(window.location.search);
    const wantsReview = params.get("step") === "review";
    const preselect = preselectFromUrl();
    const merged: EnrollState = {
      ...(restored?.state ?? INITIAL_ENROLL_STATE),
      ...preselect,
    };
    // Course preselect wins over a stale saved course from another class.
    if (preselect.courseId) merged.courseId = preselect.courseId;
    else if (
      merged.courseId &&
      merged.classSlug &&
      !getAllClassCourses().some(
        (c) => c.id === merged.courseId && c.classSlug === merged.classSlug,
      )
    ) {
      merged.courseId = null;
    }

    const canReview = Boolean(
      merged.courseId && merged.student.email.trim(),
    );
    const restoredStep = restored?.step === 2 ? 1 : (restored?.step ?? 0);
    const hasPreselect = Boolean(preselect.courseId || preselect.classSlug);
    const nextStep: EnrollStep =
      wantsReview && canReview ? 3 : hasPreselect ? 0 : restoredStep;

    // Persist synchronously; strip ?step=review only after Review is
    // active+persisted (see subscription flow note on StrictMode races).
    persistEnrollState(merged, nextStep);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional post-mount rehydration
    setState(merged);
    setStep(
      wantsReview && canReview ? 3 : hasPreselect ? 0 : restoredStep,
    );
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    persistEnrollState(state, step);
  }, [state, step, hydrated]);

  useEffect(() => {
    if (!hydrated || step !== 3) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("step") === "review") {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [hydrated, step]);

  // Index 2 (Account) is external (/login): Details (1) came from
  // Course (0); Review (3) goes back to Details (1). Continue from
  // Details does not use goNext (it redirects to /login).
  const goNext = useCallback(() => {
    setStep((s) => (s === 0 ? 1 : s === 1 ? 3 : s));
  }, []);

  const goBack = useCallback(() => {
    setStep((s) => (s === 3 || s === 2 ? 1 : s <= 0 ? s : ((s - 1) as EnrollStep)));
  }, []);

  const updateClass = useCallback((slug: string | null) => {
    setState((prev) => {
      const courseStillValid =
        prev.courseId &&
        getAllClassCourses().some(
          (c) => c.id === prev.courseId && c.classSlug === slug,
        );
      return {
        ...prev,
        classSlug: slug,
        courseId: courseStillValid ? prev.courseId : null,
      };
    });
  }, []);

  const updateCourse = useCallback((courseId: string | null) => {
    setState((prev) => {
      const course = courseId
        ? getAllClassCourses().find((c) => c.id === courseId)
        : undefined;
      return {
        ...prev,
        courseId,
        classSlug: course ? course.classSlug : prev.classSlug,
      };
    });
  }, []);

  const setBillingPlan = useCallback((plan: BillingPlan) => {
    setState((prev) => ({ ...prev, billingPlan: plan }));
  }, []);

  const updateStudent = useCallback(
    (patch: Partial<EnrollState["student"]>) => {
      setState((prev) => ({ ...prev, student: { ...prev.student, ...patch } }));
    },
    [],
  );

  const updateGuardian = useCallback(
    (patch: Partial<EnrollState["guardian"]>) => {
      setState((prev) => ({ ...prev, guardian: { ...prev.guardian, ...patch } }));
    },
    [],
  );

  const setAccountMode = useCallback((mode: "login" | "register") => {
    setState((prev) => ({ ...prev, account: { mode } }));
  }, []);

  const setSubmission = useCallback((status: EnrollSubmissionStatus) => {
    setState((prev) => ({ ...prev, submission: { status } }));
  }, []);

  const clearPersisted = useCallback(() => {
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const selectedCourse = useMemo(
    () =>
      state.courseId
        ? (getAllClassCourses().find((c) => c.id === state.courseId) ?? null)
        : null,
    [state.courseId],
  );

  const price = useMemo(() => {
    if (!selectedCourse) return null;
    return state.billingPlan === "monthly"
      ? selectedCourse.monthlyPrice
      : selectedCourse.yearlyPrice;
  }, [selectedCourse, state.billingPlan]);

  const value = useMemo<EnrollContextValue>(
    () => ({
      state,
      step,
      setStep,
      goNext,
      goBack,
      updateClass,
      updateCourse,
      setBillingPlan,
      updateStudent,
      updateGuardian,
      setAccountMode,
      setSubmission,
      clearPersisted,
      selectedCourse,
      price,
    }),
    [
      state,
      step,
      goNext,
      goBack,
      updateClass,
      updateCourse,
      setBillingPlan,
      updateStudent,
      updateGuardian,
      setAccountMode,
      setSubmission,
      clearPersisted,
      selectedCourse,
      price,
    ],
  );

  return <EnrollContext.Provider value={value}>{children}</EnrollContext.Provider>;
}

export function useEnroll(): EnrollContextValue {
  const ctx = useContext(EnrollContext);
  if (!ctx) throw new Error("useEnroll must be used within EnrollProvider");
  return ctx;
}
