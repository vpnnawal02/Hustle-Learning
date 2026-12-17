"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { MORE_MENU } from "./navbar-data";
import { SITE_TAGLINE } from "@/lib/site";
import { ActiveBar, useIsActivePath } from "./useActivePath";
import { ChevronDown } from "./icons";

interface Props {
  open: boolean;
  onOpen: () => void;
  onClose: (restoreFocus?: boolean) => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  routeActive?: boolean;
}

/**
 * "More" dropdown — every top-level page that is not a primary nav link,
 * grouped by purpose. Opens on hover (desktop) and on click, closes on
 * Escape / outside click (handled by Navbar). Mirrors StudyMaterialMenu.
 */
export default function MoreMenu({
  open,
  onOpen,
  onClose,
  triggerRef,
  routeActive = false,
}: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const isActivePath = useIsActivePath();

  const focusTrigger = useCallback(() => {
    triggerRef.current?.focus();
  }, [triggerRef]);

  const onTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!open) onOpen();
      requestAnimationFrame(() =>
        panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus(),
      );
    }
  };

  const onPanelKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose(false);
      focusTrigger();
    }
  };

  const closeTimer = useRef<number | null>(null);

  // Close shortly after the cursor leaves, so moving away dismisses the
  // menu — but traversing the gap between trigger and panel doesn't.
  const scheduleClose = useCallback(() => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => onClose(false), 150);
  }, [onClose]);

  const cancelClose = useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  useEffect(
    () => () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  return (
    <div
      className="relative"
      data-dropdown="more"
      onMouseEnter={() => {
        cancelClose();
        onOpen();
      }}
      onMouseLeave={scheduleClose}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          cancelClose();
          onClose(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="more-panel"
        onClick={() => (open ? onClose(false) : onOpen())}
        onKeyDown={onTriggerKeyDown}
        className={`relative flex h-10 items-center gap-1.5 rounded px-2.5 text-sm font-medium whitespace-nowrap transition-colors hover:bg-surface-muted hover:text-text-primary active:bg-surface-subtle ${open
          ? "bg-surface-muted text-text-primary"
          : routeActive
            ? "text-text-primary"
            : "text-text-secondary"
          }`}
      >
        More
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
        {routeActive && !open && <ActiveBar />}
      </button>

      {open && (
        <div
          ref={panelRef}
          id="more-panel"
          role="menu"
          aria-label="More pages"
          onKeyDown={onPanelKeyDown}
          className="hl-dropdown-panel fixed top-20 left-1/2 z-50 max-h-[calc(100dvh-8rem)] w-[min(1060px,calc(100vw-2rem))] -translate-x-1/2 overflow-y-auto rounded-md border border-border bg-surface"
          style={{ boxShadow: "0 24px 48px rgba(20,33,61,0.12)" }}
        >
          <div className="grid grid-cols-2 gap-x-8 gap-y-9 px-6 py-7 sm:px-8 xl:grid-cols-4">
            {MORE_MENU.map((group) => (
              <div key={group.heading}>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-text-muted uppercase">
                  {group.heading}
                </p>
                <ul className="mt-3.5 flex flex-col gap-2.5">
                  {group.links.map((link) => {
                    const active = isActivePath(link.href);
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          role="menuitem"
                          aria-current={active ? "page" : undefined}
                          onClick={() => onClose(false)}
                          className={`text-sm font-medium text-text-primary transition-colors hover:text-accent hover:underline hover:decoration-accent hover:underline-offset-4 ${active
                            ? "font-semibold underline decoration-accent decoration-2 underline-offset-4"
                            : ""
                            }`}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border px-6 py-4 sm:px-8">
            <p className="text-sm text-text-secondary">
              <span className="font-semibold text-text-primary">
                Hustle Learning
              </span>
              {" — "}
              {SITE_TAGLINE}
            </p>
            <Link
              href="/resources"
              role="menuitem"
              onClick={() => onClose(false)}
              className="text-sm font-semibold text-text-primary transition-colors hover:text-accent hover:underline hover:decoration-accent hover:underline-offset-4"
            >
              Explore free resources →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
