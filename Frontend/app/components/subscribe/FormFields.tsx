"use client";

import { useState, type InputHTMLAttributes } from "react";
import { ChevronDown, Eye, EyeOff } from "lucide-react";

export const inputCls = (invalid: boolean) =>
  `h-11 w-full rounded-md border bg-white px-3.5 text-sm text-text-primary shadow-[0_1px_4px_rgba(20,33,61,0.08)] placeholder:text-text-muted/60 transition-colors focus:outline-none focus:ring-2 ${
    invalid
      ? "border-red-500 focus:ring-red-500/25"
      : "border-border focus:border-accent focus:ring-accent/30"
  }`;

export const errCls = "mt-1 text-[13px] font-medium text-red-600";
export const labelCls = "text-sm font-semibold text-text-primary";

export function RequiredMark() {
  return (
    <span aria-hidden="true" className="text-red-500">
      {" *"}
    </span>
  );
}

interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  id: string;
  label: string;
  required?: boolean;
  error?: string | null;
  hint?: string;
  onChangeValue: (v: string) => void;
}

export function TextField({
  id,
  label,
  required,
  error,
  hint,
  onChangeValue,
  ...rest
}: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
        {required && <RequiredMark />}
      </label>
      <input
        id={id}
        onChange={(e) => onChangeValue(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`${inputCls(!!error)} mt-1.5`}
        {...rest}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-[13px] text-text-secondary">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className={errCls}>
          {error}
        </p>
      )}
    </div>
  );
}

interface SelectFieldProps {
  id: string;
  label: string;
  required?: boolean;
  value: string;
  placeholder: string;
  options: string[];
  error?: string | null;
  onChangeValue: (v: string) => void;
}

export function SelectField({
  id,
  label,
  required,
  value,
  placeholder,
  options,
  error,
  onChangeValue,
}: SelectFieldProps) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
        {required && <RequiredMark />}
      </label>
      <span className="relative mt-1.5 block">
        <select
          id={id}
          value={value}
          onChange={(e) => onChangeValue(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputCls(!!error)} appearance-none pr-10 ${
            value ? "" : "text-text-muted"
          }`}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-text-muted"
        />
      </span>
      {error && (
        <p id={`${id}-error`} role="alert" className={errCls}>
          {error}
        </p>
      )}
    </div>
  );
}

export function PasswordInput({
  id,
  label,
  value,
  onChangeValue,
  placeholder,
  error,
  autoComplete,
  showStrength,
}: {
  id: string;
  label: string;
  value: string;
  onChangeValue: (v: string) => void;
  placeholder: string;
  error?: string | null;
  autoComplete: string;
  showStrength?: boolean;
}) {
  const [show, setShow] = useState(false);
  const strength = getStrength(value);

  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
        <RequiredMark />
      </label>
      <span className="relative mt-1.5 block">
        <input
          id={id}
          type={show ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChangeValue(e.target.value)}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputCls(!!error)} pr-11`}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Hide password" : "Show password"}
          aria-pressed={show}
          className="absolute top-1/2 right-1 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-text-muted transition-colors hover:text-text-primary"
        >
          {show ? (
            <EyeOff size={17} aria-hidden="true" />
          ) : (
            <Eye size={17} aria-hidden="true" />
          )}
        </button>
      </span>
      {showStrength && value.length > 0 && (
        <div className="mt-2" aria-live="polite">
          <div
            className="flex gap-1"
            role="img"
            aria-label={`Password strength: ${strength.label}`}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                aria-hidden="true"
                className={`h-1.5 flex-1 rounded-full ${
                  i < strength.level
                    ? strength.color
                    : "bg-border"
                }`}
              />
            ))}
          </div>
          <p className="mt-1 text-[12px] font-medium text-text-secondary">
            Strength: {strength.label}
          </p>
        </div>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className={errCls}>
          {error}
        </p>
      )}
    </div>
  );
}

function getStrength(v: string): {
  level: number;
  label: string;
  color: string;
} {
  let score = 0;
  if (v.length >= 8) score += 1;
  if (v.length >= 12) score += 1;
  if (/[A-Za-z]/.test(v) && /\d/.test(v)) score += 1;
  if (/[^A-Za-z0-9]/.test(v)) score += 1;
  if (score <= 1) return { level: 1, label: "Weak", color: "bg-red-500" };
  if (score === 2) return { level: 2, label: "Fair", color: "bg-amber-500" };
  return { level: 3, label: "Strong", color: "bg-green-600" };
}

export function PrimaryButton({
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...rest}
      className={`inline-flex h-12 items-center justify-center rounded-md bg-brand-navy px-6 text-sm font-bold text-brand-white transition-colors hover:bg-[#24365c] active:bg-[#0e1828] disabled:cursor-not-allowed disabled:opacity-50 ${rest.className ?? ""}`}
    >
      {children}
    </button>
  );
}

export function AccentButton({
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...rest}
      className={`inline-flex h-12 items-center justify-center rounded-md bg-accent px-6 text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover active:bg-accent-pressed disabled:cursor-not-allowed disabled:opacity-50 ${rest.className ?? ""}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...rest}
      className={`inline-flex h-12 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy hover:bg-brand-navy hover:text-white disabled:cursor-not-allowed disabled:opacity-50 ${rest.className ?? ""}`}
    >
      {children}
    </button>
  );
}
