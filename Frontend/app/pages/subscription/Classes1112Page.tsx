import Link from "next/link";
import {
  Archive,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  ChartColumn,
  Layers,
  ScrollText,
  Sparkles,
  Target,
  TrendingUp,
  NotebookPen,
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
  FinalCta,
  SUBSCRIBE_HREF,
  containerClass,
  outlineOnAmberClass,
  primaryCtaClass,
  type FeatureItem,
} from "../../components/subscription-pages/SubscriptionSections";
import { tierPlan } from "../../components/subscription-pages/content";

const plan = tierPlan("classes-11-12");

const RESOURCES: FeatureItem[] = [
  {
    icon: BookOpen,
    title: "NCERT Solutions",
    text: "Work through textbook exercises with structured solutions that help you understand concepts and approach questions effectively.",
  },
  {
    icon: NotebookPen,
    title: "Chapter-wise Notes",
    text: "Revise important concepts and organise your preparation with structured notes for your subjects.",
  },
  {
    icon: Target,
    title: "Important Questions",
    text: "Identify important topics and practise questions that help reinforce your understanding of the syllabus.",
  },
  {
    icon: Layers,
    title: "Question Banks",
    text: "Strengthen your preparation with additional practice questions across different chapters and subjects.",
  },
  {
    icon: ScrollText,
    title: "Sample Papers",
    text: "Test your preparation and become familiar with examination-style questions through sample papers.",
  },
  {
    icon: Archive,
    title: "Previous Year Questions",
    text: "Understand examination trends and practise questions from previous years.",
  },
];

const PRACTICE: FeatureItem[] = [
  {
    icon: Sparkles,
    title: "Drill Mode",
    text: "Choose a subject, chapter and time limit to practise questions through focused learning sessions.",
    href: "/drill-mode",
    hrefLabel: "Explore Drill Mode",
  },
  {
    icon: Layers,
    title: "Extended Question Banks",
    text: "Get additional practice opportunities to strengthen your understanding of important concepts.",
  },
  {
    icon: CalendarCheck,
    title: "Weekly Assignments",
    text: "Stay on track with structured assignments that encourage regular revision and practice.",
  },
  {
    icon: ChartColumn,
    title: "Detailed Test Reports",
    text: "Review your answers and understand your performance through detailed reports.",
  },
  {
    icon: TrendingUp,
    title: "Performance History",
    text: "Track your previous performance and identify areas that require additional attention.",
  },
];

const FAQS = [
  {
    question: "What is the subscription price for Classes 11 and 12?",
    answer:
      "The Hustle Learning subscription for Classes 11 and 12 costs ₹149 per month.",
  },
  {
    question: "Which classes are included?",
    answer: "The plan covers both Class 11 and Class 12.",
  },
  {
    question:
      "Does Hustle Learning provide NCERT solutions for Classes 11 and 12?",
    answer:
      "Yes. NCERT solutions are included among the available educational resources.",
  },
  {
    question: "Can I use Hustle Learning for board examination preparation?",
    answer:
      "Yes. Notes, important questions, sample papers, previous year questions and other study resources can help students prepare for their examinations.",
  },
  {
    question: "Does the subscription include practice questions?",
    answer:
      "Yes. Students can access question banks and Drill Mode for additional practice.",
  },
  {
    question: "Is the subscription billed monthly?",
    answer: "Yes. The listed price of ₹149 is for one month.",
  },
];

export default function Classes1112Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <main className="flex flex-1 flex-col">
        <div className={`${containerClass} py-10 md:py-14`}>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Subscription", href: "/subscription" },
              { label: "Classes 11–12" },
            ]}
          />

          {/* ---------- Hero ---------- */}
          <section
            aria-labelledby="classes-1112-heading"
            className="rounded-md bg-amber-100 px-5 py-8 sm:px-8 sm:py-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <Reveal variant="left">
                <h1
                  id="classes-1112-heading"
                  className="max-w-[26ch] text-3xl leading-[1.1] text-balance text-[#141B2D] sm:text-4xl lg:text-[44px]"
                >
                  Build Strong Concepts. Prepare for Better Results.
                </h1>
                <p className="mt-4 max-w-[60ch] text-base leading-[1.6] text-[#4A5568]">
                  Classes 11 and 12 are important stages in your academic
                  journey. Strong conceptual understanding, regular revision
                  and consistent practice can make a significant difference
                  in your preparation.
                </p>
                <p className="mt-3 max-w-[60ch] text-base leading-[1.6] text-[#4A5568]">
                  This{" "}
                  <span className="font-semibold text-[#141B2D]">
                    Class 11 and 12 study material subscription
                  </span>{" "}
                  brings together organised study materials, chapter-wise
                  resources, important questions and practice tools to help
                  you stay focused throughout the academic year.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link href={SUBSCRIBE_HREF} className={primaryCtaClass}>
                    Get Started — ₹{plan.price}/Month
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  <Link href="#resources" className={outlineOnAmberClass}>
                    Explore Study Resources
                  </Link>
                </div>
              </Reveal>
              <Reveal variant="right" delay={120}>
                <HeroPriceCard
                  planLabel={plan.planLabel}
                  price={plan.price}
                  includes={[
                    "NCERT solutions and chapter-wise notes",
                    "Important questions and question banks",
                    "Sample papers and previous year questions",
                    "Drill Mode, assignments and test reports",
                  ]}
                  ctaLabel={`Subscribe for ₹${plan.price}/Month`}
                />
              </Reveal>
            </div>
          </section>

          {/* ---------- Resources ---------- */}
          <hr aria-hidden="true" className="mt-14 border-border" />
          <section
            aria-labelledby="resources-heading"
            id="resources"
            className="mt-14 scroll-mt-28"
          >
            <Reveal>
              <SectionHeading
                titleId="resources-heading"
                title="Everything You Need for Smarter Exam Preparation"
                description="Access essential learning resources to support your classroom studies, concept revision and examination preparation."
              />
            </Reveal>
            <CardRail
              label="Study resources for Classes 11 and 12"
              gridCols="lg:grid-cols-3"
            >
              {RESOURCES.map((item) => (
                <FeatureCard key={item.title} item={item} />
              ))}
            </CardRail>
          </section>

          {/* ---------- Practice ---------- */}
          <section
            aria-labelledby="practice-heading"
            className="mt-14 rounded-md bg-surface-muted px-5 py-8 sm:px-8 sm:py-10"
          >
            <Reveal>
              <SectionHeading
                titleId="practice-heading"
                title="Turn Your Preparation into Measurable Progress"
                description="Consistent practice is essential for understanding complex concepts and improving examination performance."
              />
            </Reveal>
            <CardRail
              label="Practice tools for Classes 11 and 12"
              gridCols="lg:grid-cols-3"
            >
              {PRACTICE.map((item) => (
                <FeatureCard key={item.title} item={item} />
              ))}
            </CardRail>
          </section>

          {/* ---------- Classes covered ---------- */}
          <section aria-labelledby="classes-heading" className="mt-14">
            <Reveal>
              <SectionHeading
                titleId="classes-heading"
                title="Make Classes 11 and 12 More Organised"
                description="From understanding new concepts in Class 11 to preparing for board examinations in Class 12, consistent learning and revision are essential. Hustle Learning provides organised academic resources to help students approach their syllabus systematically."
              />
              <p className="mt-5 text-sm font-bold text-text-primary">
                Classes covered
              </p>
              <PillList
                label="Classes covered by the Classes 11 to 12 subscription"
                items={["Class 11", "Class 12"]}
              />
            </Reveal>
          </section>

          {/* ---------- Pricing ---------- */}
          <section aria-labelledby="pricing-heading" className="mt-14">
            <Reveal>
              <PricingPanel
                titleId="pricing-heading"
                heading="Affordable Academic Support for Classes 11–12"
                text={`Access the Hustle Learning Classes 11–12 subscription at just ₹${plan.price} per month. Get access to the study resources and learning features included in the senior secondary subscription.`}
                price={plan.price}
                includes={[
                  "Chapter-wise study material for Classes 11–12",
                  "Drill Mode, question banks and weekly assignments",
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
          headingId="classes-1112-cta-heading"
          title="Stay Consistent. Strengthen Your Preparation."
          text="Get the resources you need to make your Class 11 and 12 academic journey more organised."
          ctaLabel={`Subscribe for ₹${plan.price}/Month`}
          ctaHref={SUBSCRIBE_HREF}
          ctaAriaLabel={`Subscribe to the Classes 11–12 plan at ₹${plan.price} per month`}
        />
      </main>
    </div>
  );
}
