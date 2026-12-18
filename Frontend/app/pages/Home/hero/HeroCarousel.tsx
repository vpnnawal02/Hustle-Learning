"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import EnquiryForm from "./EnquiryForm";
import EnquiryModal from "./EnquiryModal";
import { HERO_CARDS, HeroCardItem, MobileCardRail } from "./hero-cards";
import { HERO_SLIDES } from "./hero-slides";
import type { EnquiryValues } from "./validation";

/** Hashes that historically pointed at the inline hero form. */
const ENQUIRY_HASHES = new Set(["#hero-enquiry", "#enquiry-form"]);

/** Single overview slide drives the enquiry dialog; all slides stay in the DOM for SEO. */
const LEAD_SLIDE = HERO_SLIDES[0];

export default function HeroCarousel() {
  const [modalOpen, setModalOpen] = useState(false);
  const [formBusy, setFormBusy] = useState(false);
  const [values, setValues] = useState<EnquiryValues>({
    name: "",
    whatsapp: "",
    email: "",
    classLevel: "",
  });

  const openEnquiry = useCallback(() => setModalOpen(true), []);
  const closeEnquiry = useCallback(() => {
    setModalOpen(false);
    if (
      typeof window !== "undefined" &&
      ENQUIRY_HASHES.has(window.location.hash)
    ) {
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }
  }, []);

  // Backwards compatibility: every `/#hero-enquiry` link across the site
  // (CtaBand, CourseCard, Classes, Subscribe, WhoWeAre) now opens the dialog.
  useEffect(() => {
    function checkHash() {
      if (ENQUIRY_HASHES.has(window.location.hash)) setModalOpen(true);
    }
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  const marqueePaused = formBusy || modalOpen;

  return (
    <section
      id="hero-enquiry"
      aria-label="Hustle Learning offerings"
      className="relative scroll-mt-24 overflow-clip"
    >
      {/* Faint blueprint grid (reference treatment), fading out before the cards */}
      <div aria-hidden="true" className="hero-grid-bg absolute inset-0" />

      <div className="relative mx-auto w-full max-w-[var(--container-wide)] px-4 pt-10 pb-10 sm:pt-12 md:px-6 md:pt-14 lg:pt-16">
        {/* ---- Centred copy + CTAs (reference layout) ---- */}
        <div className="hero-enter hero-enter-copy mx-auto max-w-[880px] text-center">
          <h1 className="mx-auto max-w-[24ch] text-[44px] leading-[1.05] font-bold tracking-tight text-balance text-text-primary sm:text-5xl lg:text-6xl">
            Everything Students Need to{" "}
            <span className="hero-keyword">Learn</span>, Grow &amp; Succeed.
          </h1>

          <p className="mx-auto mt-4 max-w-[560px] text-base leading-relaxed text-text-secondary">
            Free study materials, online classes, affordable subscriptions
            and home tutors — all in one place.
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={openEnquiry}
              aria-haspopup="dialog"
              className="hl-directional w-full rounded-md border border-amber-400 bg-[#FFE6B3]/60 px-7 py-3 text-base font-bold text-on-accent shadow-[0_4px_16px_-6px_rgba(255,205,69,0.55)] transition-all duration-200 hover:border-amber-500 hover:bg-[#FFE6B3]/85 hover:shadow-[0_10px_24px_rgba(255,205,69,0.45)] active:scale-[0.98] sm:w-auto"
            >
              {LEAD_SLIDE.ctaLabel}
            </button>
            <Link
              href="/resources"
              className="w-full rounded-md border border-border bg-surface px-7 py-3 text-base font-bold text-text-primary shadow-[0_2px_10px_-4px_rgb(20_33_61/0.18)] transition-all duration-200 hover:border-text-muted sm:w-auto"
            >
              Explore Free Resources
            </Link>
          </div>
        </div>

        {/* ---- Offering cards in place of the reference phone mockups:
             square cards sized to keep the whole hero on one screen —
             slider rail below xl (tablet/iPad heights can't fit a 2×2 grid),
             four-across square row on desktop ---- */}
        <div className="hero-enter-media relative mx-auto mt-14 w-full md:mt-16">
          <div className="hidden gap-8 xl:grid xl:grid-cols-4">
            {HERO_CARDS.map((c, i) => (
              <HeroCardItem
                key={c.id}
                card={c}
                onEnquire={openEnquiry}
                priority={i === 0}
              />
            ))}
          </div>
          <div className="xl:hidden">
            <MobileCardRail onEnquire={openEnquiry} paused={marqueePaused} />
          </div>
        </div>
      </div>

      {/* Enquiry dialog (opened from the CTA above and every /#hero-enquiry link) */}
      <EnquiryModal
        open={modalOpen}
        onClose={closeEnquiry}
        labelledBy="hero-enquiry-form-title"
      >
        <div className="p-5 sm:p-6">
          <EnquiryForm
            slide={LEAD_SLIDE}
            values={values}
            onChange={setValues}
            onBusyChange={setFormBusy}
            formIdPrefix="hero-enquiry-form"
          />
        </div>
      </EnquiryModal>

      {/* SEO: every offering stays in the DOM */}
      <div className="sr-only">
        {HERO_SLIDES.map((s) => (
          <div key={s.id}>
            <h2>{s.heading}</h2>
            <p>{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
