"use client";

import Link from "next/link";
import { useState } from "react";
import { LOGIN_HREF, MEGA_MENU, MORE_MENU, SIGNUP_HREF } from "./navbar-data";
import { useIsActivePath } from "./useActivePath";
import { ChevronDown, CloseIcon } from "./icons";
import Logo from "./Logo";

interface Props {
  open: boolean;
  onNavigate: () => void;
}

/**
 * Full-screen mobile/tablet menu (minimal list style).
 *
 * Plain large primary links (expandables carry a chevron), a divider,
 * then a small two-column grid of secondary links, and a pinned footer
 * with the primary action button over a text login link. Content sits
 * in a centered column (max 640px) so it never stretches on tablets.
 */
function PrimaryRow({
  href,
  label,
  onNavigate,
  delay = 0,
}: {
  href: string;
  label: string;
  onNavigate: () => void;
  delay?: number;
}) {
  const isActivePath = useIsActivePath();
  const active = isActivePath(href);
  return (
    <div className="menu-item-in" style={{ animationDelay: `${delay}ms` }}>
      <Link
        href={href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={`flex min-h-[52px] w-full items-center px-1 py-3 text-[17px] text-text-primary transition-colors hover:text-accent-700 ${
          active ? "font-semibold" : "font-medium"
        }`}
      >
        {label}
      </Link>
    </div>
  );
}

/** Expandable primary row, e.g. Study Material / Courses */
function ExpandableRow({
  id,
  title,
  expanded,
  onToggle,
  delay = 0,
  children,
}: {
  id: string;
  title: string;
  expanded: boolean;
  onToggle: () => void;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <div className="menu-item-in" style={{ animationDelay: `${delay}ms` }}>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={onToggle}
        className="flex min-h-[52px] w-full items-center justify-between px-1 py-3 text-left"
      >
        <span className="text-[17px] font-medium text-text-primary">
          {title}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-text-muted transition-transform ${expanded ? "rotate-180" : ""}`}
        />
      </button>
      {expanded && (
        <div id={id} className="pt-1 pr-1 pb-4 pl-3">
          {children}
        </div>
      )}
    </div>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="px-2 pt-4 pb-1 text-[11px] font-bold tracking-[0.14em] text-text-muted uppercase">
      {children}
    </p>
  );
}

function SubLink({
  href,
  onNavigate,
  children,
}: {
  href: string;
  onNavigate: () => void;
  children: React.ReactNode;
}) {
  const isActivePath = useIsActivePath();
  const active = isActivePath(href);
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`block px-2 py-2.5 text-[15px] transition-colors hover:text-text-primary ${
        active
          ? "font-semibold text-text-primary"
          : "font-medium text-text-secondary"
      }`}
    >
      {children}
    </Link>
  );
}

export default function MobileMenu({ open, onNavigate }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const { school, resources, exams } = MEGA_MENU;

  if (!open) return null;

  const toggle = (key: string) =>
    setExpanded((prev) => (prev === key ? null : key));

  const coursesLinks =
    MORE_MENU.find((group) => group.heading === "Courses & Practice")
      ?.links ?? [];
  const exploreLinks =
    MORE_MENU.find((group) => group.heading === "Explore")?.links ?? [];
  const tutoringLinks =
    MORE_MENU.find((group) => group.heading === "Tutoring")?.links ?? [];
  const plansLinks =
    MORE_MENU.find((group) => group.heading === "Plans & Account")?.links ??
    [];
  // Secondary links (formerly the desktop "More" groups), shown as a
  // flat two-column grid under the divider, Untitled-UI style.
  const secondaryLinks = [...tutoringLinks, ...plansLinks, ...exploreLinks];

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="mobile-menu-drop fixed inset-0 z-[60] flex min-h-dvh flex-col bg-surface min-[1200px]:hidden"
      style={{
        boxShadow: "0 24px 48px rgba(20,33,61,0.16)",
        paddingTop: "env(safe-area-inset-top)",
      }}
    >
      {/* Top bar — logo left, plain close right, aligned with the column */}
      <div className="mx-auto flex h-16 w-full max-w-[640px] shrink-0 items-center justify-between px-5">
        <Logo />
        <button
          type="button"
          onClick={onNavigate}
          aria-label="Close menu"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-text-primary transition-colors hover:bg-surface-muted"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Scrollable nav — centered column */}
      <nav aria-label="Mobile" className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-[640px] px-5 py-4">
          <ExpandableRow
            id="mobile-study"
            title="Study Material"
            expanded={expanded === "study"}
            onToggle={() => toggle("study")}
            delay={40}
          >
            <SubLink href={school.hubHref} onNavigate={onNavigate}>
              All Study Material
            </SubLink>
            <div className="grid gap-x-4 sm:grid-cols-2">
              <div>
                <SubHeading>{school.heading} · Classes 6–10</SubHeading>
                {school.classes.map((c) => (
                  <SubLink key={c.slug} href={c.href} onNavigate={onNavigate}>
                    {c.label}
                  </SubLink>
                ))}
              </div>
              <div>
                <SubHeading>{resources.heading}</SubHeading>
                {resources.links.map((link) => (
                  <SubLink key={link.slug} href={link.href} onNavigate={onNavigate}>
                    {link.label}
                  </SubLink>
                ))}
              </div>
              <div>
                <SubHeading>{exams.heading}</SubHeading>
                {exams.cards.map((exam) => (
                  <SubLink key={exam.slug} href={exam.href} onNavigate={onNavigate}>
                    {exam.label}
                  </SubLink>
                ))}
              </div>
            </div>
          </ExpandableRow>

          <ExpandableRow
            id="mobile-courses"
            title="Courses"
            expanded={expanded === "courses"}
            onToggle={() => toggle("courses")}
            delay={80}
          >
            <SubLink href="/courses" onNavigate={onNavigate}>
              All Courses
            </SubLink>
            <div className="grid gap-x-4 sm:grid-cols-2">
              {coursesLinks.map((link) => (
                <SubLink
                  key={link.href}
                  href={link.href}
                  onNavigate={onNavigate}
                >
                  {link.label}
                </SubLink>
              ))}
            </div>
          </ExpandableRow>

          <PrimaryRow
            href="/home-tuitions"
            label="Home Tuitions"
            onNavigate={onNavigate}
            delay={120}
          />
          <PrimaryRow
            href="/pricing"
            label="Pricing"
            onNavigate={onNavigate}
            delay={160}
          />

          <div
            className="menu-item-in mt-4 border-t border-border pt-4"
            style={{ animationDelay: "200ms" }}
          >
            <div className="grid grid-cols-2 gap-x-6">
              {secondaryLinks.map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  onClick={onNavigate}
                  className="block py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Pinned footer — primary button over a text login link */}
      <div
        className="shrink-0"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div
          className="menu-item-in mx-auto w-full max-w-[640px] px-5 pt-3 pb-4"
          style={{ animationDelay: "240ms" }}
        >
          <Link
            href={SIGNUP_HREF}
            onClick={onNavigate}
            className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-accent px-4 text-base font-semibold text-on-accent transition-colors hover:bg-accent-hover active:bg-accent-pressed"
          >
            Sign Up
          </Link>
          <Link
            href={LOGIN_HREF}
            onClick={onNavigate}
            className="block py-2.5 text-center text-[15px] font-medium text-text-primary transition-colors hover:text-accent-700"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
