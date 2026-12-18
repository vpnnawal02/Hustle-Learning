"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LOGIN_HREF, MEGA_MENU, MORE_MENU, SIGNUP_HREF } from "./navbar-data";
import { useIsActivePath } from "./useActivePath";
import { ChevronDown, CloseIcon } from "./icons";
import { LogoMark } from "./Logo";

interface Props {
  open: boolean;
  onNavigate: () => void;
}

/**
 * Full-screen mobile/tablet menu (slides in from the left edge;
 * tap backdrop or Close to dismiss).
 *
 * The four main links (Study Material, Courses, Home Tuitions, Pricing)
 * sit at the top; secondary links are pinned to the bottom above a
 * footer with amber Sign Up and navy Login buttons.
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
        className={`flex min-h-[52px] w-full items-center rounded-md bg-surface-muted px-3.5 py-3 text-[17px] text-text-primary transition-all duration-200 hover:text-accent-700 ${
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
        className="flex min-h-[52px] w-full items-center justify-between rounded-md bg-surface-muted px-3.5 py-3 text-left transition-colors duration-200"
      >
        <span className="text-[17px] font-medium text-text-primary">
          {title}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-text-muted transition-transform ${expanded ? "rotate-180" : ""}`}
        />
      </button>
      {expanded && (
        <div id={id} className="flex flex-col gap-1 pt-1 pr-1 pb-4 pl-3">
          {children}
        </div>
      )}
    </div>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-5 mb-1.5 rounded-md bg-surface-muted px-2.5 py-2 text-[12px] font-bold tracking-[0.12em] text-brand-navy uppercase">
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
      className={`block rounded-md px-3 py-2.5 text-[15px] transition-all duration-200 hover:text-text-primary ${
        active
          ? "bg-surface-muted font-semibold text-text-primary"
          : "bg-surface-muted font-medium text-text-secondary"
      }`}
    >
      {children}
    </Link>
  );
}

export default function MobileMenu({ open, onNavigate }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const { school, resources, exams } = MEGA_MENU;

  // Keep the drawer mounted through its slide-out animation, then unmount.
  const [rendered, setRendered] = useState(open);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync drawer visibility with the open prop
      setRendered(true);
      setClosing(false);
      return;
    }
    if (!rendered) return;
    setClosing(true);
    const t = window.setTimeout(() => {
      setRendered(false);
      setClosing(false);
    }, 250);
    return () => window.clearTimeout(t);
  }, [open, rendered]);

  if (!rendered) return null;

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
    <div id="mobile-menu" className="fixed inset-0 z-[60] min-[1200px]:hidden">
      <div
        aria-hidden="true"
        onClick={onNavigate}
        className={`absolute inset-0 bg-brand-navy/40 ${closing ? "hl-backdrop-out" : "hl-backdrop-in"}`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={closing || undefined}
        className={`${closing ? "hl-drawer-panel-out pointer-events-none" : "hl-drawer-panel"} absolute inset-0 flex flex-col bg-surface`}
        style={{
          paddingTop: "env(safe-area-inset-top)",
        }}
      >
      {/* Top bar — logo left, plain close right */}
      <div className="mx-auto flex h-16 w-full max-w-[640px] shrink-0 items-center justify-between border-b border-border px-5">
        <span className="flex items-center gap-2.5">
          <LogoMark className="h-12" />
          <span
            aria-hidden="true"
            className="text-xl leading-none font-bold tracking-tight whitespace-nowrap"
          >
            <span className="text-text-primary">Hustle</span>{" "}
            <span className="text-brand-amber">Learning</span>
          </span>
        </span>
        <button
          type="button"
          onClick={onNavigate}
          aria-label="Close menu"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-text-primary transition-colors hover:bg-surface-muted"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Scrollable nav — main links at top, secondary links pinned to the bottom */}
      <nav aria-label="Mobile" className="flex flex-1 flex-col overflow-y-auto">
        <div className="mx-auto flex w-full max-w-[640px] flex-col gap-2 px-5 py-4">
          <ExpandableRow
            id="mobile-study"
            title="Study Material"
            expanded={expanded === "study"}
            onToggle={() => toggle("study")}
            delay={40}
          >
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <SubHeading>{school.heading} · Classes 6–10</SubHeading>
                {school.classes.map((c) => (
                  <SubLink key={c.slug} href={c.href} onNavigate={onNavigate}>
                    {c.label}
                  </SubLink>
                ))}
              </div>
              <div className="flex flex-col gap-1">
                <SubHeading>{resources.heading}</SubHeading>
                {resources.links.map((link) => (
                  <SubLink key={link.slug} href={link.href} onNavigate={onNavigate}>
                    {link.label}
                  </SubLink>
                ))}
              </div>
              <div className="flex flex-col gap-1">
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
            <div className="grid gap-2 sm:grid-cols-2">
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

        </div>
        <div
          className="menu-item-in mt-auto border-t border-border px-5 py-3"
          style={{ animationDelay: "200ms" }}
        >
          <div className="mx-auto grid w-full max-w-[640px] grid-cols-2 gap-x-6 gap-y-0.5">
            {secondaryLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                onClick={onNavigate}
                className="block py-1 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
              >
                {link.label}
              </Link>
            ))}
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
            className="inline-flex h-12 w-full items-center justify-center rounded-md bg-accent px-4 text-base font-semibold text-on-accent transition-colors hover:bg-accent-hover active:bg-accent-pressed"
          >
            Sign Up
          </Link>
          <Link
            href={LOGIN_HREF}
            onClick={onNavigate}
            className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-md bg-brand-navy px-4 text-base font-semibold text-brand-white transition-all duration-200 hover:bg-[#24365c] active:scale-[0.98] active:bg-[#0e1828]"
          >
            Login
          </Link>
        </div>
      </div>
      </div>
    </div>
  );
}
