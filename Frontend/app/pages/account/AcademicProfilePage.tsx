"use client";

import { useEffect, useMemo, useState } from "react";
import AccountPageHeader from "../../components/account/AccountPageHeader";
import {
  SelectField,
  SuccessNotice,
  TextField,
  errCls,
  labelCls,
} from "../../components/account/FormField";
import {
  ACADEMIC_CLASS_OPTIONS,
  BOARD_OPTIONS,
  MOCK_STUDENT,
  STREAM_OPTIONS_11_12,
  getAcademicSessionOptions,
  getSubjectsFor,
  needsStream,
} from "@/lib/account-mock-data";
import { validateFullName } from "@/lib/subscription-validation";

interface AcademicFormState {
  fullName: string;
  classLevel: string;
  board: string;
  session: string;
  schoolName: string;
  stream: string;
  subjects: string[];
}

const INITIAL_FORM: AcademicFormState = {
  fullName: MOCK_STUDENT.fullName,
  classLevel: MOCK_STUDENT.classLevel,
  board: MOCK_STUDENT.board,
  session: MOCK_STUDENT.session,
  schoolName: MOCK_STUDENT.schoolName,
  stream: MOCK_STUDENT.stream ?? "",
  subjects: [...MOCK_STUDENT.subjects],
};

export default function AcademicProfilePage() {
  const [form, setForm] = useState<AcademicFormState>(INITIAL_FORM);
  const [saved, setSaved] = useState<AcademicFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<string | null>(null);

  // Session options depend on the current date — build them client-side
  // after mount (Next blocks Date reads during prerender). Start with
  // the saved session so the select is never empty.
  const [sessionOptions, setSessionOptions] = useState<string[]>([
    INITIAL_FORM.session,
  ]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only date-derived options after mount
    setSessionOptions(
      Array.from(
        new Set([...getAcademicSessionOptions(), INITIAL_FORM.session]),
      ).sort(),
    );
  }, []);

  const subjectOptions = useMemo(
    () => getSubjectsFor(form.classLevel, form.stream || null),
    [form.classLevel, form.stream],
  );

  const dirty = JSON.stringify(form) !== JSON.stringify(saved);

  // Unsaved-changes browser warning while the form is dirty.
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  function patch(next: Partial<AcademicFormState>) {
    setForm((prev) => {
      const merged = { ...prev, ...next };
      // Prune subjects that no longer apply to the new class/stream.
      const allowed = getSubjectsFor(merged.classLevel, merged.stream || null);
      merged.subjects = merged.subjects.filter((s) => allowed.includes(s));
      return merged;
    });
    setSuccess(null);
    setErrors((e) => {
      const copy = { ...e };
      Object.keys(next).forEach((k) => delete copy[k]);
      return copy;
    });
  }

  function handleSave() {
    const errs: Record<string, string> = {};
    const n = validateFullName(form.fullName);
    if (n) errs.fullName = n;
    if (!form.classLevel) errs.classLevel = "Please select your current class.";
    if (!form.board) errs.board = "Please select your education board.";
    if (!form.session) errs.session = "Please select your academic session.";
    if (needsStream(form.classLevel) && !form.stream)
      errs.stream = "Please select your stream.";
    if (form.subjects.length === 0)
      errs.subjects = "Please select at least one subject.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSaved(form);
    setSuccess("Academic profile saved. (Demo only — nothing was sent to a server.)");
  }

  function handleCancel() {
    setForm(saved);
    setErrors({});
    setSuccess(null);
  }

  return (
    <div className="flex flex-col gap-6">
      <AccountPageHeader
        title="Academic Profile"
        description="Manage your academic details to access the learning resources relevant to your studies."
      />

      <SuccessNotice message={success} />
      {dirty && (
        <p
          role="status"
          className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900"
        >
          You have unsaved changes. Save or cancel before leaving this page.
        </p>
      )}

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          handleSave();
        }}
        className="flex w-full max-w-[820px] flex-col gap-4 rounded-md border border-border bg-surface p-5 sm:p-6"
      >
        <TextField
          id="acad-name"
          label="Student Name"
          required
          value={form.fullName}
          onChangeValue={(v) => patch({ fullName: v })}
          placeholder="Enter student name"
          autoComplete="name"
          error={errors.fullName}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            id="acad-class"
            label="Current Class"
            required
            value={form.classLevel}
            placeholder="Select class"
            options={[...ACADEMIC_CLASS_OPTIONS]}
            error={errors.classLevel}
            onChangeValue={(v) =>
              patch({ classLevel: v, stream: needsStream(v) ? form.stream : "" })
            }
          />
          <SelectField
            id="acad-board"
            label="Education Board"
            required
            value={form.board}
            placeholder="Select board"
            options={[...BOARD_OPTIONS]}
            error={errors.board}
            onChangeValue={(v) => patch({ board: v })}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            id="acad-session"
            label="Academic Session"
            required
            value={form.session}
            placeholder="Select session"
            options={sessionOptions}
            error={errors.session}
            onChangeValue={(v) => patch({ session: v })}
          />
          {needsStream(form.classLevel) ? (
            <SelectField
              id="acad-stream"
              label="Stream"
              required
              value={form.stream}
              placeholder="Select stream"
              options={[...STREAM_OPTIONS_11_12]}
              error={errors.stream}
              onChangeValue={(v) => patch({ stream: v })}
            />
          ) : (
            <TextField
              id="acad-school"
              label="School Name"
              value={form.schoolName}
              onChangeValue={(v) => patch({ schoolName: v })}
              placeholder="Enter school name"
              autoComplete="organization"
            />
          )}
        </div>
        {needsStream(form.classLevel) && (
          <TextField
            id="acad-school-2"
            label="School Name"
            value={form.schoolName}
            onChangeValue={(v) => patch({ schoolName: v })}
            placeholder="Enter school name"
            autoComplete="organization"
          />
        )}

        <fieldset>
          <legend className={labelCls}>
            Subjects <span aria-hidden="true" className="text-red-500">{" *"}</span>
          </legend>
          <p className="mt-1 text-[13px] text-text-secondary">
            Subjects depend on your class
            {needsStream(form.classLevel) ? " and stream" : ""}. Select at least one.
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {subjectOptions.map((subject) => {
              const checked = form.subjects.includes(subject);
              return (
                <label
                  key={subject}
                  className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-md border border-border px-3 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface-muted"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) =>
                      patch({
                        subjects: e.target.checked
                          ? [...form.subjects, subject]
                          : form.subjects.filter((s) => s !== subject),
                      })
                    }
                    aria-invalid={!!errors.subjects}
                    className="h-4 w-4 shrink-0 accent-[#14213D]"
                  />
                  {subject}
                </label>
              );
            })}
          </div>
          {errors.subjects && (
            <p role="alert" className={errCls}>
              {errors.subjects}
            </p>
          )}
        </fieldset>

        <p className="text-[13px] leading-relaxed text-text-secondary">
          Changing your academic information does not change your subscription.
          Manage your plan separately under My Subscription.
        </p>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleCancel}
            disabled={!dirty}
            className="inline-flex h-12 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center rounded-md bg-brand-navy px-8 text-sm font-bold text-brand-white transition-colors hover:bg-[#24365c] active:bg-[#0e1828]"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
