import Link from "next/link";
import Reveal from "./Reveal";

export default function CtaBand() {
  return (
    <section aria-labelledby="cta-band-heading" className="band cta-band">
      <div className="relative mx-auto flex w-full max-w-[var(--container-wide)] flex-col items-start gap-5 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-6 md:py-14">
        <Reveal variant="up">
          <h2
            id="cta-band-heading"
            className="max-w-[24ch] text-2xl text-balance text-brand-navy sm:text-3xl"
          >
            Learn Smart. Hustle Hard.
          </h2>
          <p className="mt-2 max-w-[24ch] text-xl leading-snug font-bold text-brand-navy/85 sm:text-2xl">
            Not sure where to begin? Talk to us first.
          </p>
          <p className="mt-2 max-w-[58ch] text-[15px] leading-[1.6] text-brand-navy/75">
            Share your class and subjects — our counsellor will call you back
            on WhatsApp with the right plan for notes, classes, tuition, or
            books.
          </p>
        </Reveal>
        <Reveal variant="scale" delay={120} className="shrink-0">
          <Link
            href="/#hero-enquiry"
            className="inline-flex h-12 items-center justify-center rounded bg-brand-navy px-7 text-sm font-bold tracking-wide text-brand-white uppercase transition-all duration-200 hover:bg-[#24365c] hover:shadow-[0_10px_24px_rgba(20,33,61,0.25)] active:scale-[0.98] active:bg-[#0e1828]"
          >
            Get a free callback
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
