import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CourseDirectory from "../../components/CourseDirectory";
import { classHubDirectoryItems } from "../../components/class-courses";
import Reveal from "../../components/Reveal";
import { SectionHeading } from "../../components/typography";

const FEATURES = [
  {
    title: "Organised Study Material",
    text: "Everything you need to study, neatly organised in one place. Access notes, NCERT solutions, worksheets, PYQs and more.",
  },
  {
    title: "Extended Question Bank",
    text: "No need to buy expensive reference books. Practise hundreds of important questions with solutions to strengthen your concepts.",
  },
  {
    title: "Weekly Assignments",
    text: "Stay consistent with weekly practice assignments designed to reinforce learning and keep you on track.",
  },
  {
    title: "Sample Papers",
    text: "No need to purchase separate sample paper books. Get exam-oriented sample papers with solutions, ready to download as PDFs.",
  },
  {
    title: "Drill Mode",
    text: "Test your knowledge with timed practice sessions. Improve your speed, accuracy and confidence with every drill.",
  },
];

export default function PopularCourses() {
  return (
    <section
      aria-labelledby="popular-courses-heading"
      className="border-b border-border"
    >
      <div className="relative mx-auto w-full max-w-[var(--container-wide)] px-4 pt-16 pb-12 md:px-6 md:pt-10 md:pb-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <Reveal variant="left">
            <SectionHeading
              titleId="popular-courses-heading"
              title="Popular Courses"
              sub="Batches by class"
              subTone="secondary"
              description="Explore our learning programmes designed to help students build strong concepts, improve academic performance, and prepare confidently for examinations. Choose your class to discover structured lessons, expert guidance, and learning support aligned with your academic needs."
            />
          </Reveal>
          <Reveal variant="up">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-secondary underline-offset-4 hover:text-text-primary hover:underline"
            >
              View all courses
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-0 xl:grid-cols-[minmax(0,1fr)_380px]">
          {/* Course directory (left) */}
          <div className="min-w-0 lg:border-r lg:border-border lg:pr-10 xl:pr-12">
            <Reveal variant="up" delay={120}>
              <CourseDirectory
                items={classHubDirectoryItems()}
                ariaLabel="Popular courses by class"
              />
            </Reveal>
          </div>

          {/* Feature list (right), starting level with the directory */}
          <aside
            aria-label="The Hustle Advantage"
            className="border-t border-border pt-8 lg:border-t-0 lg:pt-0 lg:pl-10 xl:pl-12"
          >
            <Reveal variant="up" delay={120}>
              <div className="flex flex-col divide-y divide-border">
                {FEATURES.map((feature, i) => (
                  <div
                    key={feature.title}
                    className={i === 0 ? "pb-5" : "py-5 last:pb-0"}
                  >
                    <h3 className="text-[15px] font-bold tracking-tight text-text-primary">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                      {feature.text}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}
