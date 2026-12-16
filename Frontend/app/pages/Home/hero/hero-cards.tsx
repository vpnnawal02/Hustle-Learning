"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Info } from "lucide-react";
import homeTuitionsImg from "../../../assets/images/personal-home-tutor.png";
import freeResourcesImg from "../../../assets/images/hero-section-images/free-resources.png";
import liveClassesImg from "../../../assets/images/hero-section-images/live-classes.png";
import onlineLearningImg from "../../../assets/images/hero-section-images/online-learning.png";

export type HeroCardAction =
  | { type: "link"; href: string }
  | { type: "enquiry" };

export interface HeroCard {
  id: string;
  title: ReactNode;
  description: string;
  /** Accessible name for the whole-card link shown on desktop. */
  ariaLabel: string;
  action: HeroCardAction;
  image: StaticImageData;
  imageAlt: string;
  cardClass: string;
  /** Visible bottom link label + arrow (affordance only; the whole card is the control). */
  ctaLabel: string;
  /** Optional "i" icon text shown in a tooltip at the card's top-right corner on hover. */
  infoText?: string;
}

export const HERO_CARDS: HeroCard[] = [
  {
    id: "free-resources",
    title: "Free Resources",
    description:
      "Find free notes, NCERT solutions, worksheets and sample papers to help you with your studies.",
    ariaLabel: "Explore free resources",
    ctaLabel: "Explore resources",
    action: { type: "link", href: "/resources" },
    image: freeResourcesImg,
    imageAlt: "Folder with downloadable PDF notes and practice worksheets",
    cardClass: "bg-[#EAE6FB]",
  },
  {
    id: "live-classes",
    title: "Live Online Classes",
    description:
      "Join online classes, understand difficult topics and get your doubts cleared by teachers.",
    ariaLabel: "Join live online classes",
    ctaLabel: "Join live classes",
    action: { type: "link", href: "/courses" },
    image: liveClassesImg,
    imageAlt: "Teacher taking a live online class on a laptop",
    cardClass: "bg-[#E6F0FD]",
  },
  {
    id: "subscription",
    title: "Subscription",
    description:
      "Get extra questions, weekly assignments, test reports and Drill Mode to practise what you learn.",
    ariaLabel: "Subscribe to Hustle Learning",
    ctaLabel: "Subscribe now",
    infoText: "Plans from ₹99/month",
    action: { type: "link", href: "/subscription" },
    image: onlineLearningImg,
    imageAlt: "Tablet with recorded lessons stacked on study books",
    cardClass: "bg-[#FBF3E1]",
  },
  {
    id: "home-tuitions",
    title: "Home Tuitions",
    description:
      "Find a home tutor in Delhi for one-to-one classes and personal attention.",
    ariaLabel: "Explore home tuitions in Delhi",
    ctaLabel: "Find a tutor",
    action: { type: "link", href: "/home-tuitions" },
    image: homeTuitionsImg,
    imageAlt: "Home tutor teaching a student one-to-one",
    cardClass: "bg-[#E7F4EC]",
  },
];

interface HeroCardItemProps {
  card: HeroCard;
  onEnquire: () => void;
  priority?: boolean;
  className?: string;
}

export function HeroCardItem({
  card,
  onEnquire,
  priority = false,
  className = "",
}: HeroCardItemProps) {
  // The whole card is the control on every breakpoint. The text-style cue
  // below (label + arrow) is a visual affordance only — never a nested link.
  const cardClass = `group relative block aspect-square w-full shrink-0 cursor-pointer overflow-hidden rounded-md border border-black/5 p-4 text-left shadow-[0_18px_40px_-24px_rgba(20,33,61,0.25)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-20px_rgba(20,33,61,0.4)] active:scale-[0.99] sm:p-5 ${card.cardClass} ${className}`;
  const content = (
    <>
      {/* Decorative graphic: soft glow blob */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-white/50 blur-2xl transition-transform duration-500 group-hover:scale-125"
      />
      {card.infoText && (
        <span
          className="group/info absolute top-3 right-3 z-10 cursor-help"
          tabIndex={0}
          role="img"
          aria-label={card.infoText}
        >
          <Info size={17} aria-hidden="true" className="text-[#46536A]" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-full right-0 mt-1.5 w-max max-w-[170px] rounded-md bg-[#14213D] px-2.5 py-1.5 text-xs leading-snug font-semibold whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover/info:opacity-100 group-focus-within/info:opacity-100"
          >
            {card.infoText}
          </span>
        </span>
      )}
      <span className="relative flex h-full flex-col items-center text-center">
        {/* Illustration, centred on top */}
        <span className="relative block min-h-16 w-full max-w-[170px] shrink-0 flex-1 md:max-w-[120px] xl:max-w-[170px]">
          <Image
            src={card.image}
            alt={card.imageAlt}
            fill
            sizes="(max-width: 1024px) 160px, 240px"
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-[1.07] group-hover:-rotate-1"
          />
        </span>
        {/* Title */}
        <span className="mt-4 block w-full text-xl leading-tight font-extrabold tracking-tight text-[#141B2D] xl:text-[22px]">
          {card.title}
        </span>
        {/* Description */}
        <span className="mt-2 block w-full text-sm leading-snug text-[#4A5568] xl:text-[15px]">
          {card.description}
        </span>
        {/* Bottom link cue, anchored to the card foot so CTAs line up across the row */}
        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-medium text-text-muted">
          {card.ctaLabel}
          <ArrowRight
            size={13}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </span>
    </>
  );

  if (card.action.type === "link") {
    return (
      <Link href={card.action.href} aria-label={card.ariaLabel} className={cardClass}>
        {content}
      </Link>
    );
  }
  return (
    <button
      type="button"
      onClick={onEnquire}
      aria-haspopup="dialog"
      aria-label={card.ariaLabel}
      className={cardClass}
    >
      {content}
    </button>
  );
}

/**
 * Mobile rail: one card visible, auto-advances one card every ~3s,
 * pausing while hovered/touched or when the enquiry popup is open.
 * Dot indicators below track the visible card and jump to it on tap.
 */
export function MobileCardRail({
  onEnquire,
  paused,
}: {
  onEnquire: () => void;
  paused: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  const hoveringRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  function cardStep(el: HTMLElement): number {
    const card = el.querySelector<HTMLElement>("[data-rail-card]");
    if (!card) return 0;
    return (
      card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "16")
    );
  }

  function handleScroll() {
    const el = trackRef.current;
    if (!el) return;
    const step = cardStep(el);
    if (step === 0) return;
    const index = Math.min(
      HERO_CARDS.length - 1,
      Math.max(0, Math.round(el.scrollLeft / step)),
    );
    setActiveIndex((prev) => (prev === index ? prev : index));
  }

  function scrollToCard(index: number) {
    const el = trackRef.current;
    if (!el) return;
    const step = cardStep(el);
    el.scrollTo({
      left: Math.min(index * step, el.scrollWidth - el.clientWidth),
      behavior: "smooth",
    });
    setActiveIndex(index);
  }

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    const id = window.setInterval(() => {
      if (document.hidden || pausedRef.current || hoveringRef.current) return;
      const cards = el.querySelectorAll<HTMLElement>("[data-rail-card]");
      if (cards.length === 0) return;
      index += 1;
      if (index >= cards.length) {
        index = 0;
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const step =
          cards[0].offsetWidth +
          parseFloat(getComputedStyle(el).columnGap || "16");
        el.scrollTo({
          left: Math.min(index * step, el.scrollWidth - el.clientWidth),
          behavior: "smooth",
        });
      }
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onMouseEnter={() => (hoveringRef.current = true)}
        onMouseLeave={() => (hoveringRef.current = false)}
        onTouchStart={() => (hoveringRef.current = true)}
        onTouchEnd={() => {
          window.setTimeout(() => (hoveringRef.current = false), 4000);
        }}
        className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto pb-1 xl:hidden"
      >
        {HERO_CARDS.map((c, i) => (
          <span
            key={c.id}
            data-rail-card
            className="block w-[270px] shrink-0 snap-start sm:w-[320px] lg:w-[280px]"
          >
            <HeroCardItem
              card={c}
              onEnquire={onEnquire}
              priority={i === 0}
            />
          </span>
        ))}
      </div>

      {/* Dot indicators: active dot stretches into a pill; tapping jumps to that card */}
      <div className="mt-2 flex items-center justify-center gap-1">
        {HERO_CARDS.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => scrollToCard(i)}
            aria-label={`Show card ${i + 1} of ${HERO_CARDS.length}`}
            aria-current={i === activeIndex ? "true" : undefined}
            className="flex h-5 items-center justify-center px-0.5"
          >
            <span
              aria-hidden="true"
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "w-4 bg-text-primary"
                  : "w-1.5 bg-border-strong"
              }`}
            />
          </button>
        ))}
      </div>
    </>
  );
}
