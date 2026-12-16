import Link from "next/link";
import {
  Archive,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  ChartColumn,
  ClipboardList,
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

const plan = tierPlan("classes-6-10");

const RESOURCES: FeatureItem[] = [
  {
    icon: BookOpen,
    title: "NCERT Solutions",
    text: "Understand textbook exercises with organised, step-by-step solutions designed to support your classroom learning.",
  },
  {
    icon: NotebookPen,
    title: "Chapter-wise Notes",
    text: "Revise important concepts with structured notes that make studying and exam preparation easier.",
  },
  {
    icon: Target,
    title: "Important Questions",
    text: "Focus your preparation with important questions covering essential concepts and topics from your syllabus.",
  },
  {
    icon: ClipboardList,
    title: "Worksheets",
    text: "Strengthen your understanding through practice worksheets designed to reinforce classroom learning.",
  },
  {
    icon: ScrollText,
    title: "Sample Papers",
    text: "Practise with sample papers to become familiar with examination patterns and improve your preparation.",
  },
  {
    icon: Archive,
    title: "Previous Year Questions",
    text: "Explore previous year questions to understand the types of questions asked in examinations.",
  },
];

const PRACTICE: FeatureItem[] = [
  {
    icon: Sparkles,
    title: "Drill Mode",
    text: "Select your class, subject, chapter and preferred duration to begin a focused question-practice session.",
    href: "/drill-mode",
    hrefLabel: "Explore Drill Mode",
  },
  {
    icon: Layers,
    title: "Extended Question Banks",
    text: "Get additional questions to practise concepts and improve your problem-solving ability.",
  },
  {
    icon: CalendarCheck,
    title: "Weekly Assignments",
    text: "Maintain a consistent learning routine with structured assignments.",
  },
  {
    icon: ChartColumn,
    title: "Detailed Test Reports",
    text: "Review your attempted, correct and incorrect answers to understand your performance.",
  },
  {
    icon: TrendingUp,
    title: "Performance History",
    text: "Monitor your previous performance and observe your progress over time.",
  },
];

const FAQS = [
  {
    question: "What is the price of the Classes 6–10 subscription?",
    answer:
      "The Hustle Learning subscription for Classes 6–10 costs ₹99 per month.",
  },
  {
    question: "Which classes are covered under this plan?",
    answer:
      "This subscription covers Classes 6, 7, 8, 9 and 10.",
  },
  {
    question: "Does the subscription include NCERT solutions?",
    answer:
      "Yes. NCERT solutions are among the study resources offered through Hustle Learning.",
  },
  {
    question: "Can I practise chapter-wise questions?",
    answer:
      "Yes. Students can access organised practice resources and use Drill Mode to practise questions based on their selected subject and chapter.",
  },
  {
    question: "Is this subscription useful for Class 10 board preparation?",
    answer:
      "Yes. Resources such as notes, NCERT solutions, important questions, sample papers and previous year questions can support Class 10 examination preparation.",
  },
  {
    question: "How long does the subscription last?",
    answer:
      "The listed subscription price covers one month. You can renew according to your learning requirements.",
  },
];

export default function Classes610Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <main className="flex flex-1 flex-col">
        <div className={`${containerClass} py-10 md:py-14`}>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Subscription", href: "/subscription" },
              { label: "Classes 6–10" },
            ]}
          />

          {/* ---------- Hero ---------- */}
          <section
            aria-labelledby="classes-610-heading"
            className="rounded-md bg-amber-100 px-5 py-8 sm:px-8 sm:py-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <Reveal variant="left">
                <h1
                  id="classes-610-heading"
                  className="max-w-[26ch] text-3xl leading-[1.1] text-balance text-[#141B2D] sm:text-4xl lg:text-[44px]"
                >
                  Everything You Need to Excel in Classes 6–10
                </h1>
                <p className="mt-4 max-w-[60ch] text-base leading-[1.6] text-[#4A5568]">
                  Build strong academic foundations with the right learning
                  resources. This{" "}
                  <span className="font-semibold text-[#141B2D]">
                    Classes 6–10 study material subscription
                  </span>{" "}
                  provides organised study materials, NCERT solutions,
                  chapter-wise practice questions and assignments to help
                  students understand concepts and prepare effectively for
                  examinations.
                </p>
                <p className="mt-3 max-w-[60ch] text-base leading-[1.6] text-[#4A5568]">
                  Make your everyday learning more structured with resources
                  designed to support your school curriculum.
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
                    "Worksheets, sample papers and PYQs",
                    "Drill Mode and question banks",
                    "Weekly assignments and test reports",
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
                title="Your Complete Study Companion for Classes 6–10"
                description="Find the resources you need to understand chapters, revise concepts and practise important questions."
              />
            </Reveal>
            <CardRail
              label="Study resources for Classes 6 to 10"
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
                title="Don't Just Read. Practise What You Learn."
                description="Understanding a concept is only the beginning. Regular practice helps you identify weak areas and improve your accuracy."
              />
            </Reveal>
            <CardRail
              label="Practice tools for Classes 6 to 10"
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
                title="Support for Every Stage of School Education"
                description="Whether you are strengthening your fundamentals in middle school or preparing for your Class 10 board examinations, Hustle Learning provides organised resources to support your academic journey."
              />
              <p className="mt-5 text-sm font-bold text-text-primary">
                Classes covered
              </p>
              <PillList
                label="Classes covered by the Classes 6 to 10 subscription"
                items={["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"]}
              />
            </Reveal>
          </section>

          {/* ---------- Pricing ---------- */}
          <section aria-labelledby="pricing-heading" className="mt-14">
            <Reveal>
              <PricingPanel
                titleId="pricing-heading"
                heading="Quality Learning at an Affordable Price"
                text={`Get access to the Hustle Learning Classes 6–10 subscription for just ₹${plan.price} per month. Your subscription includes the available learning resources, practice tools and performance features included in this plan.`}
                price={plan.price}
                includes={[
                  "Chapter-wise study material for Classes 6–10",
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
          headingId="classes-610-cta-heading"
          title="Make Every Study Session Count"
          text="Build better learning habits, practise regularly and prepare with confidence."
          ctaLabel={`Subscribe for ₹${plan.price}/Month`}
          ctaHref={SUBSCRIBE_HREF}
          ctaAriaLabel={`Subscribe to the Classes 6–10 plan at ₹${plan.price} per month`}
        />
      </main>
    </div>
  );
}
