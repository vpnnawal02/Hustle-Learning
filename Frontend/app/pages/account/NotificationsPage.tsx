"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import AccountPageHeader from "../../components/account/AccountPageHeader";
import AccountSectionHeading from "../../components/account/AccountSectionHeading";
import ToggleSwitch from "../../components/account/ToggleSwitch";
import { SuccessNotice } from "../../components/account/FormField";

interface PrefItem {
  key: string;
  label: string;
  description: string;
  essential?: boolean;
}

const SECTIONS: { heading: string; note?: string; items: PrefItem[] }[] = [
  {
    heading: "Learning Notifications",
    items: [
      { key: "newStudyMaterial", label: "New Study Material", description: "When new notes, papers or resources are added for your class." },
      { key: "weeklyAssignments", label: "Weekly Assignments", description: "Reminders for new weekly assignments." },
      { key: "learningReminders", label: "Learning Reminders", description: "Gentle nudges to keep your study routine." },
      { key: "drillUpdates", label: "Drill Mode Updates", description: "New drills and Drill Mode improvements." },
    ],
  },
  {
    heading: "Subscription & Account",
    note: "Payment and security alerts are essential and always on — they protect your account and billing.",
    items: [
      { key: "subscriptionUpdates", label: "Subscription Updates", description: "Renewals, plan changes and subscription notices." },
      { key: "paymentNotifications", label: "Payment Notifications", description: "Payment confirmations and failures.", essential: true },
      { key: "securityAlerts", label: "Account Security Alerts", description: "Sign-in and security-related alerts.", essential: true },
    ],
  },
  {
    heading: "Promotional Notifications",
    note: "Optional marketing updates. You can turn these off at any time — essential account messages are unaffected.",
    items: [
      { key: "newFeatures", label: "New Features", description: "Announcements about new Hustle Learning features." },
      { key: "announcements", label: "Announcements", description: "News and announcements from Hustle Learning." },
      { key: "promotionalEmails", label: "Promotional Emails", description: "Offers and promotional email updates." },
    ],
  },
];

const INITIAL_PREFS: Record<string, boolean> = {
  newStudyMaterial: true,
  weeklyAssignments: true,
  learningReminders: true,
  drillUpdates: false,
  subscriptionUpdates: true,
  paymentNotifications: true,
  securityAlerts: true,
  newFeatures: true,
  announcements: false,
  promotionalEmails: false,
};

export default function NotificationsPage() {
  const [prefs, setPrefs] = useState<Record<string, boolean>>(INITIAL_PREFS);
  const [success, setSuccess] = useState<string | null>(null);

  function toggle(key: string, next: boolean) {
    setPrefs((p) => ({ ...p, [key]: next }));
    setSuccess(null);
  }

  return (
    <div className="flex flex-col gap-8">
      <AccountPageHeader
        title="Notification Preferences"
        description="Choose which updates and reminders you want to receive."
      />

      <SuccessNotice message={success} />

      {SECTIONS.map((section) => (
        <section key={section.heading} aria-labelledby={`notif-${section.heading}`} className="max-w-[860px] rounded-md border border-border bg-surface p-5 sm:p-6">
          <AccountSectionHeading id={`notif-${section.heading}`} title={section.heading} />
          {section.note && (
            <p className="mt-2 max-w-[68ch] text-[13px] leading-relaxed text-text-secondary">
              {section.note}
            </p>
          )}
          <ul className="mt-3 divide-y divide-dashed divide-border">
            {section.items.map((item) => (
              <li
                key={item.key}
                className="flex min-h-[56px] items-center justify-between gap-4 py-3.5"
              >
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-text-primary">
                    {item.label}
                    {item.essential && (
                      <span className="inline-flex items-center gap-1 text-[12px] font-bold text-text-muted">
                        <Lock size={12} aria-hidden="true" />
                        Essential · Always on
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-[13px] leading-snug text-text-secondary">
                    {item.description}
                  </p>
                </div>
                <ToggleSwitch
                  id={`notif-${item.key}`}
                  label={item.label}
                  checked={item.essential ? true : Boolean(prefs[item.key])}
                  disabled={item.essential}
                  onChange={(next) => toggle(item.key, next)}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div>
        <button
          type="button"
          onClick={() =>
            setSuccess("Notification preferences saved. (Demo only — nothing was sent to a server.)")
          }
          className="inline-flex h-12 items-center justify-center rounded-md bg-brand-navy px-8 text-sm font-bold text-brand-white transition-colors hover:bg-[#24365c] active:bg-[#0e1828]"
        >
          Save Preferences
        </button>
      </div>
    </div>
  );
}
