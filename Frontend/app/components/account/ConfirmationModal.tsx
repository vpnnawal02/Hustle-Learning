"use client";

import { useEffect, useRef } from "react";

/**
 * Accessible confirmation dialog (Escape/backdrop close, initial focus
 * on Cancel, labelled title/description). Used for cancel-subscription,
 * logout-all-devices, delete-account and transaction previews.
 */
export default function ConfirmationModal({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  danger = false,
  onCancel,
  onConfirm,
  children,
}: {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel: string;
  cancelLabel?: string;
  danger?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  children?: React.ReactNode;
}) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    cancelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center"
      role="presentation"
    >
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onCancel}
        className="absolute inset-0 cursor-default bg-brand-navy/50"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-modal-title"
        aria-describedby={description ? "account-modal-desc" : undefined}
        className="hl-modal-panel relative w-full max-w-[480px] rounded-md border border-border bg-surface p-6 shadow-[0_24px_48px_-16px_rgba(20,33,61,0.35)]"
      >
        <h2
          id="account-modal-title"
          className="text-lg font-bold text-text-primary"
        >
          {title}
        </h2>
        {description && (
          <p
            id="account-modal-desc"
            className="mt-2 text-sm leading-relaxed text-text-secondary"
          >
            {description}
          </p>
        )}
        {children}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            className="inline-flex h-11 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-5 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`inline-flex h-11 items-center justify-center rounded-md px-5 text-sm font-bold text-brand-white transition-colors ${
              danger
                ? "bg-red-600 hover:bg-red-700"
                : "bg-brand-navy hover:bg-[#24365c]"
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
