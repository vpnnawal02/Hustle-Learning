import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "../../components/Reveal";
import { PageTitle, SectionHeading } from "../../components/typography";
import { PlanCard } from "../../components/PlanCard";
import { PLANS } from "../../components/subscription";
import IncludedCards from "../../components/subscription-pages/IncludedCards";
import Faq from "../../components/resources/Faq";
import {
  FinalCta,
  containerClass,
  primaryCtaClass,
} from "../../components/subscription-pages/SubscriptionSections";

const FAQS = [
  {
    question: "What subscription plans does Hustle Learning offer?",
    answer:
      "Hustle Learning offers three subscription categories: Classes 6–10 at ₹99 per month, Classes 11–12 at ₹149 per month, and JEE/NEET at ₹199 per month.",
  },
  {
    question: "Are the subscription charges monthly?",
    answer: "Yes. All listed subscription prices are monthly charges.",
  },
  {
    question: "What is included in a Hustle Learning subscription?",
    answer:
      "Depending on your selected plan, you can access study materials, question banks, Drill Mode, weekly assignments, detailed test reports and performance history.",
  },
  {
    question: "Can I access study materials chapter-wise?",
    answer:
      "Yes. Study resources are organised to help students find relevant material according to their class, subject and chapter.",
  },
  {
    question: "Is Hustle Learning suitable for CBSE students?",
    answer:
      "Hustle Learning provides educational resources designed to support school students, including those following the CBSE curriculum.",
  },
  {
    question: "Which subscription should I choose?",
    answer:
      "Choose the Classes 6–10 plan for middle and secondary school, Classes 11–12 for senior secondary education, or the JEE/NEET plan for competitive examination preparation.",
  },
];

export default function SubscriptionHubPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <main className="flex flex-1 flex-col">
        <div className={`${containerClass} pb-10 md:pb-14`}>
          {/* Page heading preserved for semantics/SEO; the visible hero section is removed */}
          <PageTitle id="subscription-heading" className="sr-only">
            Learn Better. Practise Smarter. Achieve More.
          </PageTitle>

          {/* ---------- Included ---------- */}
          {/* Full-bleed navy band: escapes the padded container edge to edge */}
          <section
            aria-labelledby="included-heading"
            className="relative left-1/2 w-screen -translate-x-1/2 scroll-mt-28 bg-brand-navy py-10 sm:py-12"
          >
            <div className="mx-auto w-full max-w-[var(--container-wide)] px-4 md:px-6">
              <Reveal>
                <h2
                  id="included-heading"
                  className="max-w-[24ch] text-4xl leading-[1.05] text-balance text-white sm:text-5xl"
                >
                  More Than Just Study Material
                </h2>
                <p className="mt-3 max-w-[68ch] text-base leading-[1.6] text-white/70">
                  Hustle Learning combines essential learning resources and
                  practice tools to make your preparation more organised and
                  effective.
                </p>
              </Reveal>
              <div className="mt-10">
                <IncludedCards />
              </div>
              <div className="mt-10 text-center">
                <Link href="/subscribe" className={primaryCtaClass}>
                  Subscribe
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>

          <hr aria-hidden="true" className="mt-14 border-border" />

          {/* ---------- Plans ---------- */}
          <section
            aria-labelledby="plans-heading"
            id="plans"
            className="mt-14 scroll-mt-28"
          >
            <Reveal>
              <SectionHeading
                titleId="plans-heading"
                title="Affordable Learning Plans for Every Student"
                description="Every student has different academic goals. Choose a subscription designed around your class and learning requirements."
              />
            </Reveal>
            <div className="mx-auto mt-8 grid max-w-[1120px] gap-5 md:grid-cols-3">
              {PLANS.map((plan, i) => (
                <Reveal key={plan.id} delay={i * 80} className="h-full">
                  <PlanCard plan={plan} />
                </Reveal>
              ))}
            </div>
          </section>

          {/* ---------- FAQs ---------- */}
          <div className="mt-14">
            <Reveal>
              <Faq faqs={FAQS} heading="FAQs" structured />
            </Reveal>
          </div>
        </div>

        <FinalCta
          headingId="subscription-cta-heading"
          title="Your Learning Journey Starts Here"
          text="Choose the right plan, build a consistent study routine and make every study session count."
          ctaLabel="Explore Plans"
          ctaHref="#plans"
          ctaAriaLabel="Explore Hustle Learning subscription plans"
        />
      </main>
    </div>
  );
}
