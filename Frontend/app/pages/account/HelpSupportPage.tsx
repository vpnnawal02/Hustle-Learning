"use client";

import { useState } from "react";
import { ChevronDown, Mail, MessageCircle } from "lucide-react";
import AccountPageHeader from "../../components/account/AccountPageHeader";
import AccountSectionHeading from "../../components/account/AccountSectionHeading";
import {
  SelectField,
  SuccessNotice,
  TextField,
  errCls,
  inputCls,
  labelCls,
} from "../../components/account/FormField";
import { CONTACT } from "../../components/navbar/navbar-data";
import { MOCK_HELP_FAQS } from "@/lib/account-mock-data";

const ISSUE_CATEGORIES = [
  "Account & Registration",
  "Subscription",
  "Payment",
  "Study Material",
  "Drill Mode",
  "Technical Issue",
  "Other",
];

export default function HelpSupportPage() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [category, setCategory] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [success, setSuccess] = useState<string | null>(null);

  function handleSubmit() {
    const errs: Record<string, string> = {};
    if (!category) errs.category = "Please select an issue category.";
    if (subject.trim().length < 3)
      errs.subject = "Please enter a subject (at least 3 characters).";
    if (description.trim().length < 10)
      errs.description = "Please describe the issue (at least 10 characters).";
    setErrors(errs);
    setSuccess(null);
    if (Object.keys(errs).length > 0) return;
    setCategory("");
    setSubject("");
    setDescription("");
    setAttachmentName(null);
    setSuccess(
      "Thank you — your problem report was noted. (Demo only — no ticket was submitted.)",
    );
  }

  return (
    <div className="flex flex-col gap-10">
      <AccountPageHeader
        title="Help & Support"
        description="Need assistance? Find answers or contact our support team."
      />

      {/* A. FAQs */}
      <section aria-labelledby="help-faqs">
        <AccountSectionHeading id="help-faqs" title="Frequently Asked Questions" />
        <div className="mt-4 flex max-w-[820px] flex-col gap-6">
          {MOCK_HELP_FAQS.map((group) => (
            <div key={group.id}>
              <h3 className="text-sm font-bold text-text-primary">{group.title}</h3>
              <div className="mt-2 divide-y divide-border rounded-md border border-border bg-surface">
                {group.faqs.map((faq) => {
                  const id = `${group.id}-${faq.question}`;
                  const open = openFaq === id;
                  return (
                    <div key={id}>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`${id}-panel`}
                        onClick={() => setOpenFaq(open ? null : id)}
                        className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-muted/70 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[-2px] sm:px-5"
                      >
                        <span className="text-sm font-semibold text-text-primary">
                          {faq.question}
                        </span>
                        <ChevronDown
                          size={16}
                          aria-hidden="true"
                          className={`shrink-0 text-text-muted transition-transform ${open ? "rotate-180" : ""}`}
                        />
                      </button>
                      <div
                        id={`${id}-panel`}
                        hidden={!open}
                        className="px-4 pb-4 sm:px-5"
                      >
                        <p className="max-w-[68ch] text-sm leading-relaxed text-text-secondary">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr aria-hidden="true" className="border-border" />

      {/* B. Contact support */}
      <section aria-labelledby="contact-support" className="max-w-[820px] rounded-md border border-border bg-surface p-5 sm:p-6">
        <AccountSectionHeading id="contact-support" title="Contact Support" />
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          Email us at{" "}
          <a
            href={`mailto:${CONTACT.email}`}
            className="font-semibold break-all text-text-primary underline underline-offset-2"
          >
            {CONTACT.email}
          </a>{" "}
          or reach us on WhatsApp at {CONTACT.phoneDisplay}.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-brand-navy px-6 text-sm font-bold text-brand-white transition-colors hover:bg-[#24365c]"
          >
            <Mail size={16} aria-hidden="true" />
            Contact Support
          </a>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy"
          >
            <MessageCircle size={16} aria-hidden="true" />
            Chat on WhatsApp
          </a>
          <a
            href="#report-problem"
            className="inline-flex h-12 items-center justify-center rounded-md px-6 text-sm font-bold text-text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-brand-navy"
          >
            Report a Problem
          </a>
        </div>
      </section>

      <hr aria-hidden="true" className="border-border" />

      {/* C. Report a problem */}
      <section id="report-problem" aria-labelledby="report-a-problem" className="max-w-[820px] scroll-mt-28 rounded-md border border-border bg-surface p-5 sm:p-6">
        <AccountSectionHeading id="report-a-problem" title="Report a Problem" />
        <div className="mt-4">
          <SuccessNotice message={success} />
        </div>
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="mt-4 flex flex-col gap-4"
        >
          <SelectField
            id="help-category"
            label="Issue Category"
            required
            value={category}
            placeholder="Select category"
            options={ISSUE_CATEGORIES}
            error={errors.category}
            onChangeValue={(v) => {
              setCategory(v);
              setErrors((e) => ({ ...e, category: undefined }));
            }}
          />
          <TextField
            id="help-subject"
            label="Subject"
            required
            value={subject}
            onChangeValue={(v) => {
              setSubject(v);
              setErrors((e) => ({ ...e, subject: undefined }));
            }}
            placeholder="Brief summary of the issue"
            error={errors.subject}
          />
          <div>
            <label htmlFor="help-description" className={labelCls}>
              Description{" "}
              <span aria-hidden="true" className="text-red-500">
                {" *"}
              </span>
            </label>
            <textarea
              id="help-description"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setErrors((er) => ({ ...er, description: undefined }));
              }}
              placeholder="Describe what happened and which page you were on"
              rows={5}
              aria-invalid={!!errors.description}
              aria-describedby={errors.description ? "help-description-error" : undefined}
              className={`${inputCls(!!errors.description)} h-auto py-3`}
            />
            {errors.description && (
              <p id="help-description-error" role="alert" className={errCls}>
                {errors.description}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="help-attachment" className={labelCls}>
              Attachment{" "}
              <span className="font-medium text-text-muted">(optional)</span>
            </label>
            <input
              id="help-attachment"
              type="file"
              accept="image/*,.pdf"
              onChange={(e) =>
                setAttachmentName(e.target.files?.[0]?.name ?? null)
              }
              className={`${inputCls(false)} py-2.5 file:mr-3 file:rounded file:border-0 file:bg-surface-muted file:px-3 file:py-1 file:text-[13px] file:font-semibold`}
            />
            {attachmentName && (
              <p className="mt-1.5 text-[13px] text-text-secondary">
                Selected: {attachmentName} (demo only — not uploaded)
              </p>
            )}
          </div>
          <div>
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-md bg-brand-navy px-8 text-sm font-bold text-brand-white transition-colors hover:bg-[#24365c] active:bg-[#0e1828]"
            >
              Submit Report
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
