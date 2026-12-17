"use client";

/**
 * Account form primitives. Field controls are re-exported from the
 * subscribe flow's shared FormFields (same styling system as /login);
 * this module adds account-level feedback notices so pages do not
 * duplicate success/error banner markup.
 */
export {
  TextField,
  SelectField,
  PasswordInput,
  inputCls,
  errCls,
  labelCls,
  RequiredMark,
  PrimaryButton,
  SecondaryButton,
  AccentButton,
} from "../subscribe/FormFields";

export function SuccessNotice({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p
      role="status"
      className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800"
    >
      {message}
    </p>
  );
}

export function ErrorNotice({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
    >
      {message}
    </p>
  );
}
