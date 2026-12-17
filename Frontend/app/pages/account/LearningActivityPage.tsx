"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowDownWideNarrow, ArrowUpNarrowWide } from "lucide-react";
import AccountPageHeader from "../../components/account/AccountPageHeader";
import AccountSectionHeading from "../../components/account/AccountSectionHeading";
import EmptyState, { EmptyStateLink } from "../../components/account/EmptyState";
import StatusBadge from "../../components/account/StatusBadge";
import { SelectField, TextField } from "../../components/account/FormField";
import {
  MOCK_ASSIGNMENTS,
  MOCK_DRILLS,
  MOCK_LEARNING_STATS,
  formatCount,
  formatDateLabel,
  type DrillRecord,
} from "@/lib/account-mock-data";

type ActivityTypeFilter = "All" | "Drill" | "Assignment";
type DrillSortKey = "completionDate" | "accuracy" | "questionsAttempted";

const thCls =
  "px-4 py-3 text-left text-[11px] font-bold tracking-[0.08em] text-text-muted uppercase whitespace-nowrap";
const tdCls = "px-4 py-3.5 text-sm text-text-secondary whitespace-nowrap";

function SortHeaderButton({
  label,
  active,
  sortAsc,
  onToggle,
}: {
  label: string;
  active: boolean;
  sortAsc: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Sort by ${label}${active ? (sortAsc ? ", ascending" : ", descending") : ""}`}
      className="inline-flex items-center gap-1 text-[11px] font-bold tracking-[0.08em] text-text-muted uppercase transition-colors hover:text-text-primary"
    >
      {label}
      {active &&
        (sortAsc ? (
          <ArrowUpNarrowWide size={13} aria-hidden="true" />
        ) : (
          <ArrowDownWideNarrow size={13} aria-hidden="true" />
        ))}
    </button>
  );
}

export default function LearningActivityPage() {
  const [subject, setSubject] = useState("");
  const [type, setType] = useState<ActivityTypeFilter>("All");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sortKey, setSortKey] = useState<DrillSortKey>("completionDate");
  const [sortAsc, setSortAsc] = useState(false);

  const subjectOptions = useMemo(() => {
    const set = new Set<string>();
    MOCK_DRILLS.forEach((d) => set.add(d.subject));
    MOCK_ASSIGNMENTS.forEach((a) => set.add(a.subject));
    return Array.from(set).sort();
  }, []);

  const inRange = (iso: string) =>
    (!from || iso >= from) && (!to || iso <= to);

  const drills = useMemo(() => {
    const filtered = MOCK_DRILLS.filter(
      (d) =>
        (!subject || d.subject === subject) && inRange(d.completionDate),
    );
    const sorted = [...filtered].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      const cmp =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sortAsc ? cmp : -cmp;
    });
    return sorted;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subject, from, to, sortKey, sortAsc]);

  const assignments = useMemo(
    () =>
      MOCK_ASSIGNMENTS.filter(
        (a) => (!subject || a.subject === subject) && inRange(a.assignedDate),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [subject, from, to],
  );

  const showDrills = type !== "Assignment";
  const showAssignments = type !== "Drill";
  const totalVisible =
    (showDrills ? drills.length : 0) + (showAssignments ? assignments.length : 0);

  function toggleSort(key: DrillSortKey) {
    if (key === sortKey) {
      setSortAsc((v) => !v);
    } else {
      setSortKey(key);
      setSortAsc(false);
    }
  }

  function clearFilters() {
    setSubject("");
    setType("All");
    setFrom("");
    setTo("");
  }

  const stats = [
    { label: "Questions Attempted", value: formatCount(MOCK_LEARNING_STATS.questionsAttempted) },
    { label: "Drills Completed", value: formatCount(MOCK_LEARNING_STATS.drillsCompleted) },
    { label: "Assignments Completed", value: formatCount(MOCK_LEARNING_STATS.assignmentsCompleted) },
    { label: "Average Accuracy", value: `${MOCK_LEARNING_STATS.averageAccuracy}%` },
  ];

  return (
    <div className="flex flex-col gap-8">
      <AccountPageHeader
        title="Learning Activity"
        description="Review your learning progress and recent academic activities."
      />

      {/* A. Performance summary */}
      <dl className="grid grid-cols-2 gap-x-6 gap-y-5 rounded-md border border-border bg-surface p-5 sm:p-6 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="text-sm text-text-secondary">
              {s.label}
            </dt>
            <dd className="mt-1 text-2xl font-semibold tracking-tight text-text-primary">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* D. Filters */}
      <section aria-labelledby="activity-filters" className="rounded-md border border-border bg-surface p-5 sm:p-6">
        <AccountSectionHeading id="activity-filters" title="Filters" />
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SelectField
            id="activity-subject"
            label="Subject"
            value={subject}
            placeholder="All subjects"
            options={subjectOptions}
            onChangeValue={setSubject}
          />
          <SelectField
            id="activity-type"
            label="Activity Type"
            value={type === "All" ? "" : type}
            placeholder="All activity"
            options={["Drill", "Assignment"]}
            onChangeValue={(v) => setType((v as ActivityTypeFilter) || "All")}
          />
          <TextField
            id="activity-from"
            label="From Date"
            type="date"
            value={from}
            onChangeValue={setFrom}
          />
          <TextField
            id="activity-to"
            label="To Date"
            type="date"
            value={to}
            onChangeValue={setTo}
          />
        </div>
        {(subject || type !== "All" || from || to) && (
          <button
            type="button"
            onClick={clearFilters}
            className="mt-3 text-sm font-bold text-text-primary underline underline-offset-2 hover:text-brand-navy"
          >
            Clear filters
          </button>
        )}
      </section>

      {totalVisible === 0 ? (
        <EmptyState
          title="Your learning journey starts here."
          description="Complete your first drill or assignment to see your progress here."
        >
          <EmptyStateLink href="/drill-mode" primary>
            Explore Drill Mode
          </EmptyStateLink>
          <EmptyStateLink href="/resources">Browse Study Material</EmptyStateLink>
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex h-11 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy"
          >
            Clear Filters
          </button>
        </EmptyState>
      ) : (
        <>
          {/* B. Drill history */}
          {showDrills && (
            <section aria-labelledby="drill-history" className="rounded-md border border-border bg-surface p-5 sm:p-6">
              <AccountSectionHeading id="drill-history" title="Drill History" />
              {drills.length === 0 ? (
                <p className="mt-3 text-sm text-text-secondary">
                  No drills match the current filters.
                </p>
              ) : (
                <div className="mt-3 overflow-x-auto rounded-md border border-border">
                  <table className="hl-table w-full min-w-[720px] border-collapse bg-surface">
                    <thead>
                      <tr className="border-b border-border bg-surface-muted/60">
                        <th scope="col" className={thCls}>Drill Name</th>
                        <th scope="col" className={thCls}>Subject</th>
                        <th scope="col" className={thCls}>Chapter</th>
                        <th scope="col" className={thCls}>
                          <SortHeaderButton label="Questions" active={sortKey === "questionsAttempted"} sortAsc={sortAsc} onToggle={() => toggleSort("questionsAttempted")} />
                        </th>
                        <th scope="col" className={thCls}>
                          <SortHeaderButton label="Accuracy" active={sortKey === "accuracy"} sortAsc={sortAsc} onToggle={() => toggleSort("accuracy")} />
                        </th>
                        <th scope="col" className={thCls}>
                          <SortHeaderButton label="Completed" active={sortKey === "completionDate"} sortAsc={sortAsc} onToggle={() => toggleSort("completionDate")} />
                        </th>
                        <th scope="col" className={thCls}>Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {drills.map((d: DrillRecord) => (
                        <tr key={d.id}>
                          <td className={`${tdCls} font-semibold text-text-primary`}>
                            {d.name}
                          </td>
                          <td className={tdCls}>{d.subject}</td>
                          <td className={tdCls}>{d.chapter}</td>
                          <td className={tdCls}>{d.questionsAttempted}</td>
                          <td className={tdCls}>{d.accuracy}%</td>
                          <td className={tdCls}>{formatDateLabel(d.completionDate)}</td>
                          <td className={tdCls}>
                            <Link
                              href="/drill-mode"
                              className="font-bold text-text-primary underline underline-offset-2 hover:text-brand-navy"
                            >
                              Practice Again
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {/* C. Assignment history */}
          {showAssignments && (
            <section aria-labelledby="assignment-history" className="rounded-md border border-border bg-surface p-5 sm:p-6">
              <AccountSectionHeading id="assignment-history" title="Assignment History" />
              {assignments.length === 0 ? (
                <p className="mt-3 text-sm text-text-secondary">
                  No assignments match the current filters.
                </p>
              ) : (
                <div className="mt-3 overflow-x-auto rounded-md border border-border">
                  <table className="hl-table w-full min-w-[640px] border-collapse bg-surface">
                    <thead>
                      <tr className="border-b border-border bg-surface-muted/60">
                        <th scope="col" className={thCls}>Assignment Name</th>
                        <th scope="col" className={thCls}>Subject</th>
                        <th scope="col" className={thCls}>Assigned Date</th>
                        <th scope="col" className={thCls}>Submission Date</th>
                        <th scope="col" className={thCls}>Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {assignments.map((a) => (
                        <tr key={a.id}>
                          <td className={`${tdCls} font-semibold text-text-primary`}>
                            {a.name}
                          </td>
                          <td className={tdCls}>{a.subject}</td>
                          <td className={tdCls}>{formatDateLabel(a.assignedDate)}</td>
                          <td className={tdCls}>
                            {a.submissionDate ? formatDateLabel(a.submissionDate) : "—"}
                          </td>
                          <td className={tdCls}>
                            <StatusBadge status={a.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
}
