/**
 * Subscription page family — catalogue shared by the hub page
 * (/subscription) and the three tier pages. Prices and plan copy
 * are exactly as specified for these pages.
 */
export interface TierPlan {
  slug: string;
  href: string;
  /** Card title, e.g. "Classes 6–10". */
  classesLabel: string;
  price: number;
  blurb: string;
  /** Full label used in hero/pricing cards, e.g. "Hustle Learning Classes 6–10 subscription". */
  planLabel: string;
  ctaLabel: string;
}

export const TIER_PLANS: TierPlan[] = [
  {
    slug: "classes-6-10",
    href: "/subscription/classes-6-10",
    classesLabel: "Classes 6–10",
    price: 99,
    blurb:
      "Build strong academic foundations with organised study materials, chapter-wise questions, practice resources and assignments.",
    planLabel: "Hustle Learning Classes 6–10 subscription",
    ctaLabel: "Explore Classes 6–10 Plan",
  },
  {
    slug: "classes-11-12",
    href: "/subscription/classes-11-12",
    classesLabel: "Classes 11–12",
    price: 149,
    blurb:
      "Strengthen subject knowledge, practise important questions and prepare confidently for your board examinations.",
    planLabel: "Hustle Learning Classes 11–12 subscription",
    ctaLabel: "Explore Classes 11–12 Plan",
  },
  {
    slug: "jee-neet",
    href: "/subscription/jee-neet",
    classesLabel: "JEE & NEET",
    price: 199,
    blurb:
      "Improve your competitive examination preparation with subject-wise practice, question banks and focused learning resources.",
    planLabel: "Hustle Learning JEE/NEET subscription",
    ctaLabel: "Explore JEE/NEET Plan",
  },
];

export function tierPlan(slug: string): TierPlan {
  const plan = TIER_PLANS.find((p) => p.slug === slug);
  if (!plan) throw new Error(`Unknown subscription tier: ${slug}`);
  return plan;
}
