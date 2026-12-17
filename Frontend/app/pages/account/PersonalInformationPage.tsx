"use client";

import { useRef, useState } from "react";
import AccountPageHeader from "../../components/account/AccountPageHeader";
import StatusBadge from "../../components/account/StatusBadge";
import { StudentAvatar } from "../../components/account/AccountSidebar";
import {
  SuccessNotice,
  TextField,
  labelCls,
} from "../../components/account/FormField";
import { MOCK_STUDENT } from "@/lib/account-mock-data";
import {
  validateEmail,
  validateFullName,
  validateIndianMobile,
} from "@/lib/subscription-validation";

interface PersonalForm {
  fullName: string;
  email: string;
  phone: string;
}

const INITIAL: PersonalForm = {
  fullName: MOCK_STUDENT.fullName,
  email: MOCK_STUDENT.email,
  phone: MOCK_STUDENT.phone,
};

export default function PersonalInformationPage() {
  const [form, setForm] = useState<PersonalForm>(INITIAL);
  const [saved, setSaved] = useState<PersonalForm>(INITIAL);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(MOCK_STUDENT.avatarUrl);
  const [savedAvatarUrl, setSavedAvatarUrl] = useState<string | null>(
    MOCK_STUDENT.avatarUrl,
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function patch(next: Partial<PersonalForm>) {
    setForm((p) => ({ ...p, ...next }));
    setSuccess(null);
    setErrors((e) => {
      const copy = { ...e };
      Object.keys(next).forEach((k) => delete copy[k]);
      return copy;
    });
  }

  function onPickFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (avatarUrl?.startsWith("blob:")) URL.revokeObjectURL(avatarUrl);
    setAvatarUrl(URL.createObjectURL(file));
    setSuccess(null);
    e.target.value = "";
  }

  function removeAvatar() {
    if (avatarUrl?.startsWith("blob:")) URL.revokeObjectURL(avatarUrl);
    setAvatarUrl(null);
    setSuccess(null);
  }

  function handleSave() {
    const errs: Record<string, string> = {};
    const n = validateFullName(form.fullName);
    if (n) errs.fullName = n;
    const em = validateEmail(form.email);
    if (em) errs.email = em;
    const ph = validateIndianMobile(form.phone);
    if (ph) errs.phone = ph;
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSaved(form);
    setSavedAvatarUrl(avatarUrl);
    setSuccess("Personal information saved. (Demo only — nothing was sent to a server.)");
  }

  function handleCancel() {
    setForm(saved);
    if (avatarUrl?.startsWith("blob:") && avatarUrl !== savedAvatarUrl) {
      URL.revokeObjectURL(avatarUrl);
    }
    setAvatarUrl(savedAvatarUrl);
    setErrors({});
    setSuccess(null);
  }

  return (
    <div className="flex flex-col gap-6">
      <AccountPageHeader
        title="Personal Information"
        description="Manage your personal details and account identity."
      />

      <SuccessNotice message={success} />
      {notice && (
        <p
          role="status"
          className="rounded-md border border-border bg-surface-muted px-4 py-3 text-sm text-text-secondary"
        >
          {notice}
        </p>
      )}

      {/* Profile picture */}
      <section aria-labelledby="profile-picture" className="max-w-[820px] rounded-md border border-border bg-surface p-5 sm:p-6">
        <h2 id="profile-picture" className={labelCls}>
          Profile Picture
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          {avatarUrl ? (
            // Preview of a user-selected local file (object URL).
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt="Profile picture preview"
              className="h-16 w-16 rounded-full border border-border object-cover"
            />
          ) : (
            <StudentAvatar name={form.fullName || MOCK_STUDENT.fullName} sizeClass="h-16 w-16 text-lg" />
          )}
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex h-11 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-5 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy"
            >
              {avatarUrl ? "Replace Photo" : "Upload Photo"}
            </button>
            {avatarUrl && (
              <button
                type="button"
                onClick={removeAvatar}
                className="inline-flex h-11 items-center justify-center rounded-md px-5 text-sm font-bold text-red-600 transition-colors hover:bg-red-50"
              >
                Remove Photo
              </button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            aria-label="Upload profile picture"
            onChange={onPickFile}
            className="sr-only"
          />
        </div>
        <p className="mt-2 text-[13px] text-text-muted">
          Preview only — the image stays in this browser tab in this demo.
        </p>
      </section>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          handleSave();
        }}
        className="flex w-full max-w-[820px] flex-col gap-4 rounded-md border border-border bg-surface p-5 sm:p-6"
      >
        <TextField
          id="personal-name"
          label="Full Name"
          required
          value={form.fullName}
          onChangeValue={(v) => patch({ fullName: v })}
          placeholder="Enter your full name"
          autoComplete="name"
          error={errors.fullName}
        />
        <div>
          <TextField
            id="personal-email"
            label="Email Address"
            required
            type="email"
            value={form.email}
            onChangeValue={(v) => patch({ email: v })}
            placeholder="student@example.com"
            autoComplete="email"
            error={errors.email}
          />
          <p className="mt-1.5 flex flex-wrap items-center gap-2 text-[13px] text-text-secondary">
            <StatusBadge status={MOCK_STUDENT.emailVerified ? "Verified" : "Not verified"} />
            <span>Demonstration verification state.</span>
            {!MOCK_STUDENT.emailVerified && (
              <button
                type="button"
                onClick={() =>
                  setNotice("Email verification is not implemented in this frontend demo.")
                }
                className="font-bold text-text-primary underline underline-offset-2"
              >
                Verify Email
              </button>
            )}
          </p>
        </div>
        <div>
          <TextField
            id="personal-phone"
            label="Phone Number"
            required
            type="tel"
            inputMode="tel"
            value={form.phone}
            onChangeValue={(v) => patch({ phone: v })}
            placeholder="Enter 10-digit mobile number"
            autoComplete="tel"
            hint="Indian mobile number starting with 6–9."
            error={errors.phone}
          />
          <p className="mt-1.5 flex flex-wrap items-center gap-2 text-[13px] text-text-secondary">
            <StatusBadge status={MOCK_STUDENT.phoneVerified ? "Verified" : "Not verified"} />
            <span>Demonstration verification state.</span>
            {!MOCK_STUDENT.phoneVerified && (
              <button
                type="button"
                onClick={() =>
                  setNotice("Phone verification is not implemented in this frontend demo.")
                }
                className="font-bold text-text-primary underline underline-offset-2"
              >
                Verify Phone
              </button>
            )}
          </p>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleCancel}
            className="inline-flex h-12 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy"
          >
            Cancel Changes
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
