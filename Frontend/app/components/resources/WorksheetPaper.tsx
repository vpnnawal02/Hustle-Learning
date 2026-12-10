import type { ContentBlock } from "@/types/content";
import {
  groupWorksheetQuestions,
  type BandQuestion,
} from "@/lib/content/worksheets";
import RichText from "./RichText";

/**
 * The exam paper itself: questions in source order with hairline rows and
 * fully visible answers. Explicit `### Section …` headings render as plain
 * subheadings; nothing invented is added.
 */
function QuestionRow({
  q,
  num,
}: {
  q: BandQuestion;
  num: number;
}) {
  const hasAnswer = q.answer.trim().length > 0;
  return (
    <div className="border-b border-border py-4 last:border-0">
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="w-7 shrink-0 pt-px text-base font-bold text-text-primary"
        >
          {num}.
        </span>
        <span className="flex-1 text-[15px] leading-[1.65] font-medium text-text-primary">
          <RichText text={q.question} />
          {q.options && q.options.length > 0 && (
            <ul className="mt-2 grid gap-x-8 gap-y-1 font-normal text-text-secondary sm:grid-cols-2">
              {q.options.map((opt, oi) => (
                <li key={oi}>
                  <RichText text={opt} />
                </li>
              ))}
            </ul>
          )}
        </span>
      </div>
      {hasAnswer && (
        <p className="mt-2 ml-10 text-[15px] leading-[1.65] text-text-secondary">
          <RichText text={q.answer} />
        </p>
      )}
    </div>
  );
}

export default function WorksheetPaper({
  blocks,
}: {
  blocks: ContentBlock[];
}) {
  const groups = groupWorksheetQuestions(blocks);
  return (
    <div className="flex flex-col gap-8">
      {groups.map((g, gi) => {
        // Continuous numbering across sections: questions before this group.
        const start = groups
          .slice(0, gi)
          .reduce((s, x) => s + x.items.length, 0);
        return (
          <section
            key={`${g.letter}-${gi}`}
            aria-label={g.explicit ? `Section ${g.letter}` : "Questions"}
          >
            {g.explicit && (
              <h2 className="font-sans text-lg font-bold text-text-primary">
                Section {g.letter} – {g.title}{" "}
                <span className="font-semibold whitespace-nowrap text-text-secondary">
                  {g.suffix}
                </span>
              </h2>
            )}
            <div className={g.explicit ? "mt-2" : undefined}>
              {g.items.map((q, qi) => (
                <QuestionRow key={start + qi + 1} q={q} num={start + qi + 1} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
