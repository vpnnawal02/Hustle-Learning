/**
 * Status pills for account pages. Colour is never the only signal —
 * every badge carries its text label.
 */
const STYLES: Record<string, string> = {
  Active: "bg-green-100 text-green-800",
  Successful: "bg-green-100 text-green-800",
  Evaluated: "bg-green-100 text-green-800",
  Submitted: "bg-blue-50 text-blue-800",
  Pending: "bg-amber-100 text-amber-900",
  "Pending Payment": "bg-amber-100 text-amber-900",
  "Pending Cancellation": "bg-amber-100 text-amber-900",
  Overdue: "bg-red-100 text-red-700",
  Failed: "bg-red-100 text-red-700",
  "Payment Failed": "bg-red-100 text-red-700",
  Expired: "bg-surface-muted text-text-secondary",
  Cancelled: "bg-surface-muted text-text-secondary",
  Refunded: "bg-surface-muted text-text-secondary",
  Verified: "bg-green-100 text-green-800",
  "Not verified": "bg-surface-muted text-text-secondary",
};

export default function StatusBadge({ status }: { status: string }) {
  const cls = STYLES[status] ?? "bg-surface-muted text-text-secondary";
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-md px-2.5 py-1 text-[12px] font-bold whitespace-nowrap ${cls}`}
    >
      {status}
    </span>
  );
}
