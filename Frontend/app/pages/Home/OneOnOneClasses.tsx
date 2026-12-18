"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Gift,
  House,
  MonitorSmartphone,
  type LucideIcon,
} from "lucide-react";
import Reveal from "../../components/Reveal";
import { SectionHeading } from "../../components/typography";

interface TutorPackage {
  id: "home" | "online";
  toggleLabel: string;
  heading: string;
  icon: LucideIcon;
  tint: string;
  description: string;
  meta: string;
  prices: { amount: string; unit: string }[];
  benefits: string[];
  ctaLabel: string;
  ctaHref: string;
}

const HOME_TUTOR_BENEFITS = [
  "One-to-one teaching and academic support.",
  "Lessons based on your learning requirements.",
  "Individual attention and doubt clarification.",
  "Focused concept building.",
  "Support with school curriculum and examination preparation.",
];

const ONLINE_TUTOR_BENEFITS = [
  "Personalised one-to-one teaching.",
  "Flexible online learning, from anywhere.",
  "Individual attention and doubt-solving.",
  "Concept clarification and subject-focused guidance.",
  "Learning at your own pace.",
];

const PACKAGES: TutorPackage[] = [
  {
    id: "home",
    toggleLabel: "Personal Home Tutor",
    heading: "Personal Home Tutor",
    icon: House,
    tint: "bg-[#FDEBC8]",
    description:
      "Get individual attention and personalised academic guidance from the comfort of your home.",
    meta: "All subjects · Classes 1–12 · Delhi",
    prices: [
      { amount: "₹350", unit: "/hour" },
      { amount: "₹5,000", unit: "/month" },
    ],
    benefits: HOME_TUTOR_BENEFITS,
    ctaLabel: "Find a Home Tutor",
    ctaHref: "/home-tuitions",
  },
  {
    id: "online",
    toggleLabel: "Personal Online Classes",
    heading: "Personal Online Tutor",
    icon: MonitorSmartphone,
    tint: "bg-[#E3EDFA]",
    description:
      "Learn from anywhere with dedicated one-to-one online tutoring sessions.",
    meta: "All subjects · Flexible timings",
    prices: [{ amount: "₹500", unit: "/hour" }],
    benefits: ONLINE_TUTOR_BENEFITS,
    ctaLabel: "Explore Online Tutoring",
    ctaHref: "/pricing",
  },
];

function PackageContent({ pkg }: { pkg: TutorPackage }) {
  const Icon = pkg.icon;
  return (
    <div>
      <div className="flex items-center gap-3.5">
        <span
          aria-hidden="true"
          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md ${pkg.tint}`}
        >
          <Icon size={22} strokeWidth={2} className="text-brand-navy" />
        </span>
        <h3 className="text-[22px] leading-tight font-bold text-text-primary">
          {pkg.heading}
        </h3>
      </div>
      <p className="mt-2.5 max-w-[52ch] text-[15px] leading-[1.65] text-text-secondary">
        {pkg.description}
      </p>
      <p className="mt-2.5 text-[13px] font-semibold tracking-wide text-text-primary">
        {pkg.meta}
      </p>

      <div className="mt-6 border-t border-dashed border-border pt-5">
        <p className="text-[11px] font-bold tracking-[0.12em] text-text-muted uppercase">
          Starting from
        </p>
        <div className="mt-2.5 flex flex-wrap items-baseline gap-x-7 gap-y-2">
          {pkg.prices.map((p) => (
            <p key={p.amount} className="text-text-primary">
              <span className="text-[28px] leading-none font-extrabold tracking-tight">
                {p.amount}
              </span>
              <span className="ml-1 text-sm font-medium text-text-secondary">
                {p.unit}
              </span>
            </p>
          ))}
        </div>
      </div>

      <ul className="mt-6 flex flex-col gap-3">
        {pkg.benefits.map((b) => (
          <li key={b} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100"
            >
              <Check size={12} strokeWidth={3} className="text-amber-700" />
            </span>
            <span className="text-sm leading-[1.6] text-text-secondary">{b}</span>
          </li>
        ))}
      </ul>

      <p className="mt-5 inline-flex items-center gap-2 rounded-md border border-amber-200 bg-[#FFF3D6] px-3 py-1.5 text-[13px] leading-snug font-bold text-text-primary">
        <Gift size={15} aria-hidden="true" className="shrink-0 text-amber-600" />
        FREE Hustle Learning subscription worth ₹199/month
      </p>

      <div className="mt-7 flex justify-center">
        <Link
          href={pkg.ctaHref}
          aria-label={pkg.ctaLabel}
          className="hl-directional inline-flex h-12 w-full max-w-[320px] items-center justify-center gap-2 rounded-md bg-brand-navy px-7 text-sm font-bold text-brand-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#24365c] hover:shadow-[0_12px_28px_rgba(20,33,61,0.28)] active:scale-[0.98] active:bg-[#0e1828]"
        >
          {pkg.ctaLabel}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default function OneOnOneClasses() {
  const [activeId, setActiveId] = useState<TutorPackage["id"]>("home");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIndex = PACKAGES.findIndex((p) => p.id === activeId);
  const activePackage = PACKAGES[activeIndex] ?? PACKAGES[0];

  function select(index: number, focus = false) {
    const pkg = PACKAGES[index];
    if (!pkg) return;
    setActiveId(pkg.id);
    if (focus) tabRefs.current[index]?.focus();
  }

  function onTabKeyDown(e: React.KeyboardEvent) {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (activeIndex + 1) % PACKAGES.length;
    else if (e.key === "ArrowLeft")
      next = (activeIndex - 1 + PACKAGES.length) % PACKAGES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = PACKAGES.length - 1;
    if (next !== null) {
      e.preventDefault();
      select(next, true);
    }
  }

  return (
    <section
      aria-labelledby="one-on-one-heading"
      className="border-b border-border bg-[#EAF0FA]"
    >
      <div className="relative mx-auto w-full max-w-[var(--container-wide)] px-4 py-10 md:px-6 md:py-14">
        <Reveal variant="right">
          <SectionHeading
            titleId="one-on-one-heading"
            title="Personalised Learning"
            sub="One Student. One Teacher. Undivided Attention."
            subTone="secondary"
            description="Get personalised academic support with one-on-one classes tailored to your learning needs. Choose online or offline classes, clear your doubts, strengthen concepts, and learn at your own pace."
          />
        </Reveal>

        {/* Mobile / small tablet: segmented toggle with sliding indicator */}
        <div className="md:hidden">
          <div
            role="tablist"
            aria-label="Tutoring type"
            onKeyDown={onTabKeyDown}
            className="relative mx-auto mt-9 grid w-full max-w-[540px] grid-cols-2 gap-1 rounded-md border border-border bg-surface-muted p-1"
          >
            <span
              aria-hidden="true"
              className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-md bg-brand-navy transition-transform duration-250 ease-out motion-reduce:transition-none"
              style={{
                transform:
                  activeIndex === 1 ? "translateX(100%)" : "translateX(0)",
              }}
            />
            {PACKAGES.map((pkg, i) => {
              const selected = pkg.id === activeId;
              return (
                <button
                  key={pkg.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tutor-tab-${pkg.id}`}
                  aria-selected={selected}
                  aria-controls={`tutor-panel-${pkg.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  className={`relative z-10 min-h-[48px] rounded-md px-2 py-2 text-[13px] leading-tight font-bold whitespace-normal transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent sm:text-sm ${
                    selected
                      ? "text-brand-white"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {pkg.toggleLabel}
                </button>
              );
            })}
          </div>

          <div
            key={activePackage.id}
            role="tabpanel"
            id={`tutor-panel-${activePackage.id}`}
            aria-labelledby={`tutor-tab-${activePackage.id}`}
            tabIndex={0}
            className="slide-copy-in mx-auto mt-9 w-full max-w-[540px] rounded-md border border-border bg-surface p-5 outline-none"
          >
            <PackageContent pkg={activePackage} />
          </div>
        </div>

        {/* Desktop / tablet: both packages side by side, no cards */}
        <div className="mx-auto mt-12 hidden w-full max-w-[1020px] gap-6 md:grid md:grid-cols-2 lg:gap-8">
          <article className="rounded-md border border-border bg-surface p-6 sm:p-7">
            <PackageContent pkg={PACKAGES[0]} />
          </article>
          <article className="rounded-md border border-border bg-surface p-6 sm:p-7">
            <PackageContent pkg={PACKAGES[1]} />
          </article>
        </div>

        <Reveal variant="up" delay={120}>
          <div className="mx-auto mt-6 flex w-full max-w-[1020px] flex-col gap-4 rounded-md border border-amber-200 bg-[#FFF3D6] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <p className="max-w-[62ch]">
              <span className="block text-base font-bold text-text-primary">
                Are you a tutor? Turn your teaching skills into opportunities.
              </span>
              <span className="mt-1 block text-sm leading-snug text-text-secondary">
                Free registration · First placement commission-free · Home and
                online tuition opportunities.
              </span>
            </p>
            <Link
              href="/join-as-tutor"
              aria-label="Join Hustle Learning as a tutor"
              className="hl-directional inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-brand-navy px-6 text-sm font-bold text-brand-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#24365c] hover:shadow-[0_12px_28px_rgba(20,33,61,0.28)] active:scale-[0.98]"
            >
              Join as a Tutor
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
