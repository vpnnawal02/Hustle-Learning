"use client";

import { useState } from "react";
import AccountPageHeader from "../../components/account/AccountPageHeader";
import AccountSectionHeading from "../../components/account/AccountSectionHeading";
import ConfirmationModal from "../../components/account/ConfirmationModal";
import StatusBadge from "../../components/account/StatusBadge";
import {
  ErrorNotice,
  PasswordInput,
  SuccessNotice,
} from "../../components/account/FormField";
import { MOCK_STUDENT } from "@/lib/account-mock-data";
import {
  validateConfirmPassword,
  validatePassword,
} from "@/lib/subscription-validation";

function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[150px_minmax(0,1fr)] gap-4 py-3.5 sm:grid-cols-[220px_minmax(0,1fr)]">
      <dt className="text-sm text-text-secondary">{label}</dt>
      <dd className="min-w-0 text-sm font-medium text-text-primary">{children}</dd>
    </div>
  );
}

export default function SecurityPage() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [success, setSuccess] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [logoutAllOpen, setLogoutAllOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  function handleChangePassword() {
    const errs: Record<string, string> = {};
    if (!current) errs.current = "Please enter your current password.";
    const p = validatePassword(next);
    if (p) errs.next = p;
    const c = validateConfirmPassword(next, confirm);
    if (c) errs.confirm = c;
    setErrors(errs);
    setSuccess(null);
    if (Object.keys(errs).length > 0) return;
    setCurrent("");
    setNext("");
    setConfirm("");
    setSuccess("Password changed. (Demo only — no password was sent or stored.)");
  }

  return (
    <div className="flex flex-col gap-10">
      <AccountPageHeader
        title="Security & Privacy"
        description="Manage your account security and privacy settings."
      />

      <SuccessNotice message={success} />
      <ErrorNotice message={notice} />

      {/* A. Password management */}
      <section aria-labelledby="change-password" className="max-w-[820px] rounded-md border border-border bg-surface p-5 sm:p-6">
        <AccountSectionHeading id="change-password" title="Password Management" />
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            handleChangePassword();
          }}
          className="mt-4 flex flex-col gap-4"
        >
          <PasswordInput
            id="sec-current"
            label="Current Password"
            value={current}
            onChangeValue={(v) => {
              setCurrent(v);
              setErrors((e) => ({ ...e, current: undefined }));
            }}
            placeholder="Enter current password"
            autoComplete="current-password"
            error={errors.current}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <PasswordInput
              id="sec-new"
              label="New Password"
              value={next}
              onChangeValue={(v) => {
                setNext(v);
                setErrors((e) => ({ ...e, next: undefined }));
              }}
              placeholder="Min. 8 characters, letter + number"
              autoComplete="new-password"
              error={errors.next}
              showStrength
            />
            <PasswordInput
              id="sec-confirm"
              label="Confirm New Password"
              value={confirm}
              onChangeValue={(v) => {
                setConfirm(v);
                setErrors((e) => ({ ...e, confirm: undefined }));
              }}
              placeholder="Repeat new password"
              autoComplete="new-password"
              error={errors.confirm}
            />
          </div>
          <div>
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-md bg-brand-navy px-8 text-sm font-bold text-brand-white transition-colors hover:bg-[#24365c] active:bg-[#0e1828]"
            >
              Change Password
            </button>
          </div>
        </form>
      </section>

      {/* B. Account security */}
      <section aria-labelledby="account-security" className="max-w-[820px] rounded-md border border-border bg-surface p-5 sm:p-6">
        <AccountSectionHeading id="account-security" title="Account Security" />
        <dl className="mt-2 divide-y divide-dashed divide-border">
          <InfoRow label="Email Verification Status">
            <StatusBadge status={MOCK_STUDENT.emailVerified ? "Verified" : "Not verified"} />
          </InfoRow>
          <InfoRow label="Phone Verification Status">
            <StatusBadge status={MOCK_STUDENT.phoneVerified ? "Verified" : "Not verified"} />
          </InfoRow>
          <InfoRow label="Last Login">{MOCK_STUDENT.lastLoginLabel}</InfoRow>
          <InfoRow label="Account Creation Date">{MOCK_STUDENT.accountCreatedLabel}</InfoRow>
        </dl>
        <p className="mt-2 text-[13px] text-text-muted">
          Verification states are demonstration values in this frontend-only build.
        </p>
      </section>

      {/* C. Session management */}
      <section aria-labelledby="session-management" className="max-w-[820px] rounded-md border border-border bg-surface p-5 sm:p-6">
        <AccountSectionHeading id="session-management" title="Session Management" />
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          Sign out of Hustle Learning on all browsers and devices linked to this
          account.
        </p>
        <button
          type="button"
          onClick={() => setLogoutAllOpen(true)}
          className="mt-4 inline-flex h-12 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy"
        >
          Log Out from All Devices
        </button>
      </section>

      {/* D. Account management */}
      <section aria-labelledby="account-management" className="max-w-[820px] rounded-md border border-border bg-surface p-5 sm:p-6">
        <AccountSectionHeading id="account-management" title="Account Management" />
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          Permanently delete your account and personal information.
        </p>
        <button
          type="button"
          onClick={() => setDeleteOpen(true)}
          className="mt-4 inline-flex h-12 items-center justify-center rounded-md border border-red-300 bg-white px-6 text-sm font-bold text-red-600 transition-colors hover:border-red-500 hover:bg-red-600 hover:text-white"
        >
          Delete Account
        </button>
      </section>

      <ConfirmationModal
        open={logoutAllOpen}
        title="Log out from all devices?"
        description="You will be signed out everywhere this account is signed in. This frontend demo does not revoke any real session."
        confirmLabel="Log Out Everywhere"
        onCancel={() => setLogoutAllOpen(false)}
        onConfirm={() => {
          setLogoutAllOpen(false);
          try {
            window.localStorage.removeItem("hl-auth-demo");
          } catch {
            // ignore
          }
          setNotice("All-device logout requested. (Demo only — no session was revoked.)");
        }}
      />

      <ConfirmationModal
        open={deleteOpen}
        title="Delete your account?"
        description="This permanently deletes your Hustle Learning account, profile information and learning history. This cannot be undone."
        confirmLabel="Delete Account"
        danger
        onCancel={() => setDeleteOpen(false)}
        onConfirm={() => {
          setDeleteOpen(false);
          setNotice("Account deletion is disabled in this frontend demo — nothing was deleted.");
        }}
      >
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-text-secondary">
          <li>Your profile and academic information will be removed.</li>
          <li>Learning activity and payment history will no longer be accessible.</li>
          <li>Subscription access ends immediately.</li>
        </ul>
      </ConfirmationModal>
    </div>
  );
}
