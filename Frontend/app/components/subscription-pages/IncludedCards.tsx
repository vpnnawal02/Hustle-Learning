import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import organisedImg from "../../assets/images/organised-study-material.png";
import extendedImg from "../../assets/images/extended-question-bank.png";
import weeklyAssignmentsImg from "../../assets/images/weekly-assignments.png";
import samplePapersImg from "../../assets/images/sample-papers.png";
import drillModeImg from "../../assets/images/drill-mode.png";

interface IncludedCardData {
  title: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
  /** Highlighted card (amber border + badge); title links out when `href` is set. */
  highlight?: boolean;
  href?: string;
}

const CARDS: IncludedCardData[] = [
  {
    title: "Organised Study Material",
    description:
      "Everything you need to study, neatly organised in one place. Access notes, NCERT solutions, worksheets, PYQs and more.",
    image: organisedImg,
    imageAlt: "Books and a study document with a graduation cap",
  },
  {
    title: "Extended Question Bank",
    description:
      "No need to buy expensive reference books. Practise hundreds of important questions with solutions to strengthen your concepts.",
    image: extendedImg,
    imageAlt: "Question bank screen with 1000+ questions and reference books",
  },
  {
    title: "Weekly Assignments",
    description:
      "Stay consistent with weekly practice assignments designed to reinforce learning and keep you on track.",
    image: weeklyAssignmentsImg,
    imageAlt: "Weekly assignment calendar with ticked-off days and an alarm clock",
  },
  {
    title: "Sample Papers",
    description:
      "No need to purchase separate sample paper books. Get exam-oriented sample papers with solutions, ready to download as PDFs.",
    image: samplePapersImg,
    imageAlt: "CBSE sample paper with questions and a pen",
  },
  {
    title: "Drill Mode",
    description:
      "Test your knowledge with timed practice sessions. Improve your speed, accuracy and confidence with every drill.",
    image: drillModeImg,
    imageAlt: "Timed Drill Mode question screen with a stopwatch",
    highlight: true,
    href: "/drill-mode",
  },
];

function IncludedCard({ card }: { card: IncludedCardData }) {
  return (
    <article
      className={`relative flex h-full w-full flex-col overflow-hidden rounded-md bg-white p-5 md:mx-auto md:max-w-[280px] ${
        card.highlight
          ? "border-2 border-accent shadow-[0_16px_36px_-16px_rgba(240,162,0,0.55)]"
          : "border border-border shadow-[0_2px_12px_rgba(20,33,61,0.06)]"
      }`}
    >
      {card.highlight && (
        <span className="absolute top-3 right-3 z-10 rounded-md bg-accent px-2 py-0.5 text-[11px] font-bold text-on-accent shadow">
          Timed Practice
        </span>
      )}
      {/* Small icon tile beside the title — icons occupy minimal space */}
      <div className="flex items-center gap-3.5">
        <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-border bg-white md:h-20 md:w-20 lg:h-24 lg:w-24">
          <Image
            src={card.image}
            alt={card.imageAlt}
            fill
            sizes="72px"
            loading="lazy"
            className="object-contain"
          />
        </span>
        <h3 className="text-lg font-bold tracking-tight text-text-primary">
          {card.highlight && card.href ? (
            <Link
              href={card.href}
              className="transition-colors hover:text-accent-700 hover:underline hover:decoration-accent hover:underline-offset-4"
            >
              {card.title}
            </Link>
          ) : (
            card.title
          )}
        </h3>
      </div>
      <p className="mt-3.5 text-sm leading-relaxed text-text-secondary">
        {card.description}
      </p>
      {card.highlight && card.href && (
        <Link
          href={card.href}
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-accent-700 transition-colors hover:text-accent hover:underline hover:decoration-accent hover:underline-offset-4"
        >
          Start a drill
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}

/**
 * "What is included" cards: a single row of five on desktop
 * (3 + 2 on small laptops, 2 columns on tablet), stacked column
 * on mobile.
 */
export default function IncludedCards() {
  return (
    <>
      {/* Desktop / tablet grid: 2 columns on tablet, 3 + 2 on small
          laptops, single row of five on desktop */}
      <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {CARDS.map((card) => (
          <IncludedCard key={card.title} card={card} />
        ))}
      </div>

      {/* Mobile: simple stacked column */}
      <div className="mx-auto grid w-full max-w-[420px] grid-cols-1 gap-6 md:hidden">
        {CARDS.map((card) => (
          <IncludedCard key={card.title} card={card} />
        ))}
      </div>
    </>
  );
}
