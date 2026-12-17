/**
 * Centralized subscription configuration for Hustle Learning.
 *
 * Single source of truth for plan names, prices, billing cycles,
 * class options, streams and examination options.
 *
 * IMPORTANT: Never hardcode subscription prices inside components.
 * Always import from this module.
 */

export type PlanId = "foundation" | "advanced" | "aspirant";

export interface SubscriptionPlanConfig {
  id: PlanId;
  /** Display name, e.g. "Foundation". */
  name: string;
  /** Short marketing description shown on the plan card. */
  description: string;
  /** Category label, e.g. "Classes 6–10". */
  category: string;
  /** Monthly price in INR (no taxes, discounts or fees). */
  price: number;
  /** Machine-readable billing cycle. */
  billingCycle: "monthly";
  /** Human-readable billing label. */
  billingLabel: string;
  /** Class options required for this plan (empty when not applicable). */
  classOptions: string[];
  /** Stream options (Senior Secondary only). */
  streamOptions: string[];
  /** Examination options (JEE / NEET only). */
  examinationOptions: string[];
  /** Whether CBSE sample papers apply to this plan. */
  includesCbseSamplePapers: boolean;
}

export const BILLING_CYCLE = "monthly" as const;
export const BILLING_LABEL = "Billed monthly" as const;
export const CURRENCY_SYMBOL = "₹" as const;

/**
 * Renewal copy is configurable here so UI components never hardcode
 * claims about automatic charging.
 *
 * The current frontend does NOT implement recurring payments, so the
 * copy must not promise automatic renewal.
 */
export const RENEWAL_CONFIG = {
  headline: "Monthly subscription",
  body: "This is a monthly subscription. Renewal is managed manually in this version — no automatic charges are made and no payment method is stored.",
  cancellable: true,
  cancelNote: "Subscriptions can be cancelled anytime.",
} as const;

/**
 * Benefits included in every Hustle Learning subscription.
 * Do not invent additional benefits.
 */
export const SUBSCRIPTION_BENEFITS: string[] = [
  "Organised Study Material",
  "Extended Question Banks",
  "Weekly Assignments",
  "CBSE Sample Papers, where applicable",
  "Drill Mode",
  "Performance Analysis",
  "Performance History",
];

/**
 * Three tiers, aligned with the site-wide marketing catalogue
 * (`app/components/subscription.ts` PLANS):
 * Foundation ₹99 · Advanced ₹129 · Aspirant (JEE & NEET) ₹149.
 */
export const SUBSCRIPTION_PLANS: SubscriptionPlanConfig[] = [
  {
    id: "foundation",
    name: "Foundation",
    description:
      "Structured study material, question banks and weekly practice for Classes 6–10.",
    category: "Classes 6–10",
    price: 99,
    billingCycle: BILLING_CYCLE,
    billingLabel: BILLING_LABEL,
    classOptions: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"],
    streamOptions: [],
    examinationOptions: [],
    includesCbseSamplePapers: true,
  },
  {
    id: "advanced",
    name: "Advanced",
    description:
      "Board-focused preparation with organised material and performance tracking for Classes 11–12.",
    category: "Classes 11–12",
    price: 129,
    billingCycle: BILLING_CYCLE,
    billingLabel: BILLING_LABEL,
    classOptions: ["Class 11", "Class 12"],
    streamOptions: [
      "Science (PCM)",
      "Science (PCB)",
      "Commerce",
      "Humanities",
    ],
    examinationOptions: [],
    includesCbseSamplePapers: true,
  },
  {
    id: "aspirant",
    name: "Aspirant",
    description:
      "Entrance-focused question banks, assignments and Drill Mode for JEE and NEET aspirants.",
    category: "JEE & NEET",
    price: 149,
    billingCycle: BILLING_CYCLE,
    billingLabel: BILLING_LABEL,
    classOptions: [],
    streamOptions: [],
    examinationOptions: ["JEE Main", "JEE Advanced", "Both", "NEET UG"],
    includesCbseSamplePapers: false,
  },
];

export function getPlanById(id: PlanId | null | undefined) {
  if (!id) return null;
  return SUBSCRIPTION_PLANS.find((p) => p.id === id) ?? null;
}

export function formatPrice(amount: number): string {
  return `${CURRENCY_SYMBOL}${amount}`;
}
