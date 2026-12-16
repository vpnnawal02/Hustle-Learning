import Link from "next/link";
import {
  ArrowRight,
  Atom,
  BookOpen,
  ChartColumn,
  Clock,
  Layers,
  Sparkles,
  Stethoscope,
  Target,
  TrendingUp,
} from "lucide-react";
import Reveal from "../../components/Reveal";
import { SectionHeading } from "../../components/typography";
import Breadcrumbs from "../../components/layout/Breadcrumbs";
import Faq from "../../components/resources/Faq";
import {
  CardRail,
  FeatureCard,
  HeroPriceCard,
  OtherPlans,
  PillList,
  PricingPanel,
  Steps,
  FinalCta,
  SUBSCRIBE_HREF,
  containerClass,
  outlineOnAmberClass,
  primaryCtaClass,
  type FeatureItem,
} from "../../components/subscription-pages/SubscriptionSections";
import { tierPlan } from "../../components/subscription-pages/content";

const plan = tierPlan("jee-neet");

const RESOURCES: FeatureItem[] = [
  {
    icon: BookOpen,
    title: "Study Material",
    text: "Access organised educational resources to support your understanding and revision of important concepts.",
  },
  {
    icon: Layers,
    title: "Chapter-wise Question Banks",
    text: "Practise questions organised by subject and chapter to strengthen your conceptual understanding.",
  },
  {
    icon: Target,
    title: "Important Questions",
    text: "Focus on important concepts and practise relevant questions as part of your examination preparation.",
  },
  {
    icon: Sparkles,
    title: "Extended Question Banks",
    text: "Go beyond basic practice with additional questions to improve your problem-solving skills.",
  },
];

const TRACKING: FeatureItem[] = [
  {
    icon: ChartColumn,
    title: "Detailed Test Reports",
    text: "Review the number of questions attempted, correct answers and incorrect answers.",
  },
  {
    icon: TrendingUp,
    title: "Performance History",
    text: "Keep track of previous performance and monitor your progress.",
  },
  {
    icon: Clock,
    title: "Consistent Practice",
    text: "Use question banks and Drill Mode to maintain a regular practice routine.",
  },
];

const FAQS = [
  {
    question: "What is the price of the JEE/NEET subscription?",
    answer: "The Hustle Learning JEE/NEET subscription costs ₹199 per month.",
  },
  {
    question: "Does the subscription cover both JEE and NEET?",
    answer:
      "Hustle Learning provides a dedicated subscription category for JEE and NEET preparation. Students can select their relevant examination category.",
  },
  {
    question: "Does Hustle Learning offer chapter-wise practice questions?",
    answer:
      "Yes. Chapter-wise question banks and Drill Mode provide opportunities for focused question practice.",
  },
  {
    question: "What is Drill Mode?",
    answer:
      "Drill Mode is a focused practice feature that allows students to select a subject, chapter and time duration before attempting questions.",
  },
  {
    question: "Can I track my performance?",
    answer:
      "Yes. The available performance features include detailed test reports and performance history.",
  },
  {
    question: "Is this subscription suitable for competitive examination preparation?",
    answer:
      "Hustle Learning provides supplementary study resources and practice tools to support JEE and NEET preparation. Students should also follow the official examination syllabus and use appropriate standard reference materials.",
  },
];

export default function JeeNeetPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <main className="flex flex-1 flex-col">
        <div className={`${containerClass} py-10 md:py-14`}>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Subscription", href: "/subscription" },
              { label: "JEE & NEET" },
            ]}
          />

          {/* ---------- Hero ---------- */}
          <section
            aria-labelledby="jee-neet-heading"
            className="rounded-md bg-amber-100 px-5 py-8 sm:px-8 sm:py-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <Reveal variant="left">
                <h1
                  id="jee-neet-heading"
                  className="max-w-[26ch] text-3xl leading-[1.1] text-balance text-[#141B2D] sm:text-4xl lg:text-[44px]"
                >
                  Prepare Smarter for JEE &amp; NEET
                </h1>
                <p className="mt-4 max-w-[60ch] text-base leading-[1.6] text-[#4A5568]">
                  Competitive examinations demand consistent practice,
                  conceptual clarity and effective revision.
                </p>
                <p className="mt-3 max-w-[60ch] text-base leading-[1.6] text-[#4A5568]">
                  This{" "}
                  <span className="font-semibold text-[#141B2D]">
                    JEE and NEET study material subscription
                  </span>{" "}
                  provides organised study resources and practice tools to
                  support your preparation. Strengthen your understanding,
                  practise chapter-wise questions and make your preparation
                  more structured — without expensive subscription plans.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link href={SUBSCRIBE_HREF} className={primaryCtaClass}>
                    Get Started — ₹{plan.price}/Month
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  <Link href="#drill-mode" className={outlineOnAmberClass}>
                    Explore Drill Mode
                  </Link>
                </div>
              </Reveal>
              <Reveal variant="right" delay={120}>
                <HeroPriceCard
                  planLabel={plan.planLabel}
                  price={plan.price}
                  includes={[
                    "Chapter-wise question banks for JEE & NEET",
                    "Important and extended question banks",
                    "Drill Mode with timed practice sessions",
                    "Detailed test reports and performance history",
                  ]}
                  ctaLabel={`Subscribe for ₹${plan.price}/Month`}
                />
              </Reveal>
            </div>
          </section>

          {/* ---------- Resources ---------- */}
          <hr aria-hidden="true" className="mt-14 border-border" />
          <section aria-labelledby="resources-heading" className="mt-14">
            <Reveal>
              <SectionHeading
                titleId="resources-heading"
                title="Essential Resources for Competitive Exam Preparation"
                description="Make your preparation more organised with resources designed to support regular learning and practice."
              />
            </Reveal>
            <CardRail
              label="JEE and NEET preparation resources"
              gridCols="lg:grid-cols-4"
            >
              {RESOURCES.map((item) => (
                <FeatureCard key={item.title} item={item} />
              ))}
            </CardRail>
          </section>

          {/* ---------- Drill Mode ---------- */}
          <section
            aria-labelledby="drill-heading"
            id="drill-mode"
            className="mt-14 scroll-mt-28 rounded-md bg-surface-muted px-5 py-8 sm:px-8 sm:py-10"
          >
            <Reveal>
              <SectionHeading
                titleId="drill-heading"
                title="Practise with Purpose. Improve with Every Drill."
                description="Regular question practice is essential for competitive examination preparation. Drill Mode helps you practise through focused sessions based on your selected subject and chapter."
              />
            </Reveal>
            <Reveal delay={100}>
              <Steps
                label="How Drill Mode works for JEE and NEET"
                items={[
                  {
                    title: "Select your examination",
                    text: "Choose your examination category — JEE or NEET.",
                  },
                  {
                    title: "Choose your subject",
                    text: "Pick the subject you want to practise.",
                  },
                  {
                    title: "Select a chapter",
                    text: "Focus your drill on one chapter at a time.",
                  },
                  {
                    title: "Set your duration",
                    text: "Choose how long you want to practise.",
                  },
                  {
                    title: "Start your drill",
                    text: "Attempt the questions and review your results.",
                  },
                ]}
              />
              <p className="mt-6 text-sm font-bold text-text-primary">
                Available durations
              </p>
              <PillList
                label="Drill Mode durations"
                items={[
                  "5 minutes",
                  "10 minutes",
                  "15 minutes",
                  "20 minutes",
                  "30 minutes",
                ]}
              />
              <p className="mt-5 max-w-[68ch] text-[15px] leading-[1.6] text-text-secondary">
                Practise within a defined time limit and review your results
                after completing each session in{" "}
                <Link
                  href="/drill-mode"
                  className="font-semibold text-text-primary underline underline-offset-4"
                >
                  Drill Mode
                </Link>
                .
              </p>
            </Reveal>
          </section>

          {/* ---------- Tracking ---------- */}
          <section aria-labelledby="tracking-heading" className="mt-14">
            <Reveal>
              <SectionHeading
                titleId="tracking-heading"
                title="Understand Your Strengths and Improve Your Weak Areas"
                description="Preparation becomes more effective when you understand your performance."
              />
            </Reveal>
            <CardRail
              label="Performance tracking tools"
              gridCols="md:grid-cols-3"
            >
              {TRACKING.map((item) => (
                <FeatureCard key={item.title} item={item} />
              ))}
            </CardRail>
          </section>

          {/* ---------- JEE / NEET tracks ---------- */}
          <section aria-labelledby="tracks-heading" className="mt-14">
            <Reveal>
              <SectionHeading
                titleId="tracks-heading"
                title="One Platform. Two Preparation Goals."
                description="Whether you are preparing for engineering entrance examinations or medical entrance examinations, Hustle Learning provides a dedicated subscription category for your preparation."
              />
            </Reveal>
            <CardRail
              label="JEE and NEET preparation tracks"
              gridCols="md:grid-cols-2"
            >
              <article className="lift flex h-full flex-col rounded-md border border-border bg-surface p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-md bg-accent/15 text-brand-navy"
                >
                  <Atom size={20} strokeWidth={2} />
                </span>
                <h3 className="mt-4 text-lg leading-snug font-bold tracking-tight text-text-primary">
                  JEE Preparation
                </h3>
                <p className="mt-2 flex-1 text-[15px] leading-[1.6] text-text-secondary">
                  Access learning resources and practice tools to support
                  your preparation for engineering entrance examinations.
                </p>
                <Link
                  href="/jee"
                  aria-label="Explore JEE preparation resources on Hustle Learning"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-text-secondary"
                >
                  Explore JEE preparation
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
              <article className="lift flex h-full flex-col rounded-md border border-border bg-surface p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-md bg-accent/15 text-brand-navy"
                >
                  <Stethoscope size={20} strokeWidth={2} />
                </span>
                <h3 className="mt-4 text-lg leading-snug font-bold tracking-tight text-text-primary">
                  NEET Preparation
                </h3>
                <p className="mt-2 flex-1 text-[15px] leading-[1.6] text-text-secondary">
                  Use organised study resources and practice questions to
                  support your medical entrance examination preparation.
                </p>
                <Link
                  href="/neet"
                  aria-label="Explore NEET preparation resources on Hustle Learning"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-text-secondary"
                >
                  Explore NEET preparation
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            </CardRail>
          </section>

          {/* ---------- Pricing ---------- */}
          <section aria-labelledby="pricing-heading" className="mt-14">
            <Reveal>
              <PricingPanel
                titleId="pricing-heading"
                heading="Affordable JEE & NEET Learning Resources"
                text={`Prepare with Hustle Learning at an affordable monthly subscription price. Get access to the resources and features included in the JEE/NEET subscription for ₹${plan.price} per month.`}
                price={plan.price}
                includes={[
                  "Chapter-wise question banks for JEE & NEET",
                  "Drill Mode with timed practice sessions",
                  "Detailed test reports and performance history",
                ]}
                ctaLabel="Subscribe Now"
              />
            </Reveal>
          </section>

          <OtherPlans currentSlug={plan.slug} />

          {/* ---------- FAQs ---------- */}
          <div className="mt-14">
            <Reveal>
              <Faq faqs={FAQS} heading="FAQs" structured />
            </Reveal>
          </div>
        </div>

        <FinalCta
          headingId="jee-neet-cta-heading"
          title="Your Preparation Deserves Consistency"
          text="Build a regular practice routine, strengthen your understanding and work towards your competitive examination goals."
          ctaLabel={`Subscribe for ₹${plan.price}/Month`}
          ctaHref={SUBSCRIBE_HREF}
          ctaAriaLabel={`Subscribe to the JEE and NEET plan at ₹${plan.price} per month`}
        />
      </main>
    </div>
  );
}
