import Link from "next/link";
import { Children } from "react";
import {
  ArrowRight,
  Check,
  type LucideIcon,
} from "lucide-react";
import Reveal from "../Reveal";
import { SectionHeading } from "../typography";
import { TIER_PLANS } from "./content";

/**
 * Shared building blocks for the /subscription page family.
 * Visual language follows the existing marketing pages (Pricing,
 * Drill Mode): amber hero panel, navy/amber tokens, SectionHeading
 * rhythm, Reveal entrances, flat surfaces with border separation.
 *
 * CardRail implements the mobile pattern used on Drill Mode:
 * more than 3 cards become a snap-scrolling rail on phone/tablet
 * (peek of the next card, no visible scrollbar) and a grid on
 * desktop. Three or fewer cards stay a simple responsive grid.
 */

/** Subscribe form destination — plan selection, student details and checkout. */
export const SUBSCRIBE_HREF = "/subscribe";

export const containerClass =
  "mx-auto w-full max-w-[var(--container-wide)] px-4 md:px-6";

export const primaryCtaClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-accent px-7 text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover active:bg-accent-pressed";

export const outlineOnAmberClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#14213D]/25 px-7 text-sm font-bold text-[#14213D] transition-colors hover:border-[#14213D]";

/* ------------------------------------------------------------------ */
/* Card rail / grid                                                    */
/* ------------------------------------------------------------------ */

export function CardRail({
  children,
  label,
  gridCols = "lg:grid-cols-3",
}: {
  children: React.ReactNode;
  /** Accessible name for the scroll region when >3 cards. */
  label: string;
  /** Desktop grid classes, e.g. "lg:grid-cols-3" (rail) or "md:grid-cols-3" (≤3 grid). */
  gridCols?: string;
}) {
  const items = Children.toArray(children);
  const rail = items.length > 3;

  return (
    <div
      role={rail ? "region" : undefined}
      aria-label={rail ? label : undefined}
      tabIndex={rail ? 0 : undefined}
      className={
        rail
          ? `no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pt-1 pb-2 md:-mx-6 md:px-6 lg:mx-0 lg:grid lg:overflow-visible lg:px-0 lg:pb-0 ${gridCols}`
          : `mt-8 grid gap-4 md:gap-5 ${gridCols}`
      }
    >
      {items.map((child, i) => (
        <div
          key={i}
          className={
            rail ? "w-[82%] shrink-0 snap-start sm:w-[52%] lg:w-auto" : "min-w-0"
          }
        >
          <Reveal delay={i * 60} className="h-full">
            {child}
          </Reveal>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Feature card                                                        */
/* ------------------------------------------------------------------ */

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  text: string;
  href?: string;
  hrefLabel?: string;
}

/**
 * Single feature card. Pages map their feature arrays to elements
 * so CardRail can count the real number of cards (>3 → rail).
 */
export function FeatureCard({ item }: { item: FeatureItem }) {
  const Icon = item.icon;
  return (
    <article className="lift flex h-full flex-col rounded-md border border-border bg-surface p-5 sm:p-6">
      <span
        aria-hidden="true"
        className="flex h-11 w-11 items-center justify-center rounded-md bg-accent/15 text-brand-navy"
      >
        <Icon size={20} strokeWidth={2} />
      </span>
      <h3 className="mt-4 text-lg leading-snug font-bold tracking-tight text-text-primary">
        {item.title}
      </h3>
      <p className="mt-2 text-[15px] leading-[1.6] text-text-secondary">
        {item.text}
      </p>
      {item.href && (
        <Link
          href={item.href}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-text-secondary"
        >
          {item.hrefLabel ?? "Learn more"}
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Numbered steps                                                      */
/* ------------------------------------------------------------------ */

export function Steps({
  items,
  label,
}: {
  items: { title: string; text: string }[];
  label: string;
}) {
  const rail = items.length > 3;
  return (
    <ol
      role={rail ? "region" : undefined}
      aria-label={rail ? label : undefined}
      tabIndex={rail ? 0 : undefined}
      className={
        rail
          ? "no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pt-1 pb-2 md:-mx-6 md:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0"
          : "mt-8 grid gap-4 sm:grid-cols-3 md:gap-5"
      }
    >
      {items.map((step, i) => (
        <li
          key={step.title}
          className={
            rail
              ? "w-[82%] shrink-0 snap-start sm:w-[52%] lg:w-auto"
              : "min-w-0"
          }
        >
          <article className="lift flex h-full flex-col rounded-md border border-border bg-surface p-5 sm:p-6">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-base font-extrabold text-on-accent"
            >
              {i + 1}
            </span>
            <h3 className="mt-4 text-lg leading-snug font-bold tracking-tight text-text-primary">
              {step.title}
            </h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-text-secondary">
              {step.text}
            </p>
          </article>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Hero price card (tier pages)                                        */
/* ------------------------------------------------------------------ */

export function HeroPriceCard({
  planLabel,
  price,
  includes,
  ctaLabel,
}: {
  planLabel: string;
  price: number;
  includes: string[];
  ctaLabel: string;
}) {
  return (
    <article className="mx-auto w-full max-w-[440px] rounded-md border border-[#14213D]/10 bg-surface p-6 sm:p-7">
      <p className="text-base font-bold text-text-primary">{planLabel}</p>
      <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
        <span className="text-5xl font-extrabold tracking-tight text-text-primary">
          ₹{price}
        </span>
        <span className="text-sm font-semibold text-text-secondary">/ month</span>
      </p>
      <p className="mt-1.5 text-sm text-text-secondary">Billed monthly</p>
      <ul className="mt-5 flex flex-col gap-2.5 border-t border-border pt-5">
        {includes.map((item) => (
          <li key={item} className="flex gap-2.5">
            <Check
              aria-hidden="true"
              size={18}
              strokeWidth={2.5}
              className="mt-0.5 shrink-0 text-brand-navy"
            />
            <span className="text-sm leading-[1.6] text-text-secondary">{item}</span>
          </li>
        ))}
      </ul>
      <Link
        href={SUBSCRIBE_HREF}
        aria-label={`${ctaLabel} — ${planLabel} subscription at ₹${price} per month`}
        className={`${primaryCtaClass} mt-6 w-full`}
      >
        {ctaLabel}
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Pricing panel (Section: Pricing on tier pages)                      */
/* ------------------------------------------------------------------ */

export function PricingPanel({
  titleId,
  heading,
  text,
  price,
  includes,
  ctaLabel,
}: {
  titleId: string;
  heading: string;
  text: string;
  price: number;
  includes: string[];
  ctaLabel: string;
}) {
  return (
    <div className="rounded-md bg-surface-muted px-5 py-8 sm:px-8 sm:py-10">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <h2
            id={titleId}
            className="max-w-[24ch] text-3xl leading-[1.1] text-balance text-text-primary sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-3 max-w-[58ch] text-base leading-[1.6] text-text-secondary">
            {text}
          </p>
          <ul className="mt-5 flex flex-col gap-2.5">
            {includes.map((item) => (
              <li key={item} className="flex gap-2.5">
                <Check
                  aria-hidden="true"
                  size={18}
                  strokeWidth={2.5}
                  className="mt-0.5 shrink-0 text-brand-navy"
                />
                <span className="text-sm leading-[1.6] text-text-secondary">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <article className="mx-auto w-full max-w-[420px] rounded-md border border-border bg-surface p-6 text-center sm:p-8">
          <p className="text-sm font-bold text-text-primary">Monthly subscription</p>
          <p className="mt-3 flex flex-wrap items-baseline justify-center gap-x-2">
            <span className="text-5xl font-extrabold tracking-tight text-text-primary">
              ₹{price}
            </span>
            <span className="text-sm font-semibold text-text-secondary">/ month</span>
          </p>
          <p className="mt-1.5 text-sm text-text-secondary">
            One month access, billed monthly
          </p>
          <Link
            href={SUBSCRIBE_HREF}
            aria-label={`${ctaLabel} at ₹${price} per month`}
            className={`${primaryCtaClass} mt-6 w-full`}
          >
            {ctaLabel}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </article>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pill chips (classes covered, drill durations)                       */
/* ------------------------------------------------------------------ */

export function PillList({
  items,
  label,
}: {
  items: string[];
  label: string;
}) {
  return (
    <ul aria-label={label} className="mt-6 flex flex-wrap gap-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex h-11 items-center rounded-full border border-border bg-surface px-5 text-sm font-bold text-text-primary"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Tier plan card (hub plans + "other plans" links on tier pages)      */
/* ------------------------------------------------------------------ */

export function TierPlanCard({
  classesLabel,
  price,
  blurb,
  href,
  ctaLabel,
}: {
  classesLabel: string;
  price: number;
  blurb: string;
  href: string;
  ctaLabel: string;
}) {
  return (
    <article className="lift flex h-full flex-col rounded-md border border-border bg-surface p-5 sm:p-6">
      <h3 className="text-xl leading-tight font-extrabold tracking-tight text-text-primary">
        {classesLabel}
      </h3>
      <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
        <span className="text-4xl font-extrabold tracking-tight text-text-primary">
          ₹{price}
        </span>
        <span className="text-sm font-semibold text-text-secondary">/ month</span>
      </p>
      <p className="mt-1.5 text-[13px] font-medium text-text-secondary">
        Billed monthly
      </p>
      <p className="mt-4 flex-1 text-[15px] leading-[1.6] text-text-secondary">
        {blurb}
      </p>
      <Link
        href={href}
        aria-label={`${ctaLabel} at ₹${price} per month`}
        className={`${primaryCtaClass} mt-6 w-full`}
      >
        {ctaLabel}
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Other subscription plans (internal links between tier pages)        */
/* ------------------------------------------------------------------ */

export function OtherPlans({ currentSlug }: { currentSlug: string }) {
  const others = TIER_PLANS.filter((p) => p.slug !== currentSlug);
  return (
    <section aria-labelledby="other-plans-heading" className="mt-14">
      <Reveal>
        <SectionHeading
          titleId="other-plans-heading"
          title="Explore the Other Subscription Plans"
          description="Compare the remaining Hustle Learning subscriptions, or view every plan together."
        />
      </Reveal>
      <CardRail label="Other subscription plans" gridCols="md:grid-cols-3">
        {others.map((plan) => (
          <TierPlanCard
            key={plan.slug}
            classesLabel={plan.classesLabel}
            price={plan.price}
            blurb={plan.blurb}
            href={plan.href}
            ctaLabel={plan.ctaLabel}
          />
        ))}
        <article className="flex h-full flex-col rounded-md border border-border bg-surface-muted p-5 sm:p-6">
          <h3 className="text-xl leading-tight font-extrabold tracking-tight text-text-primary">
            All Subscription Plans
          </h3>
          <p className="mt-4 flex-1 text-[15px] leading-[1.6] text-text-secondary">
            See Classes 6–10, Classes 11–12 and JEE &amp; NEET subscriptions
            side by side, with everything each plan includes.
          </p>
          <Link
            href="/subscription"
            aria-label="View the Hustle Learning subscription plans overview page"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-text-secondary"
          >
            View all subscription plans
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </article>
      </CardRail>
      <p className="mt-5 text-sm text-text-secondary">
        Browse free resources first in the{" "}
        <Link
          href="/resources"
          className="font-semibold text-text-primary underline underline-offset-4"
        >
          Hustle Learning study material library
        </Link>
        .
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Final CTA band (amber, full-bleed — mirrors Drill Mode closing)     */
/* ------------------------------------------------------------------ */

export function FinalCta({
  headingId,
  title,
  text,
  ctaLabel,
  ctaHref,
  ctaAriaLabel,
}: {
  headingId: string;
  title: string;
  text: string;
  ctaLabel: string;
  ctaHref: string;
  ctaAriaLabel?: string;
}) {
  return (
    <section aria-labelledby={headingId} className="bg-[#ffe6b3]">
      <div
        className={`${containerClass} flex flex-col items-start gap-6 py-12 md:py-16 lg:flex-row lg:items-center lg:justify-between`}
      >
        <Reveal variant="up">
          <h2
            id={headingId}
            className="max-w-[26ch] text-3xl leading-[1.1] text-balance text-brand-navy sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-3 max-w-[58ch] text-base leading-[1.6] text-brand-navy/80">
            {text}
          </p>
        </Reveal>
        <Reveal variant="right" delay={120} className="shrink-0">
          <Link
            href={ctaHref}
            aria-label={ctaAriaLabel}
            className="hl-directional inline-flex h-12 items-center justify-center gap-2 rounded-md bg-brand-navy px-7 text-sm font-bold text-brand-white transition-all duration-200 hover:bg-[#24365c] active:scale-[0.98] active:bg-[#0e1828]"
          >
            {ctaLabel}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
