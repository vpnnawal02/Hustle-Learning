"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CircleUserRound } from "lucide-react";
import Logo, { LogoMark } from "./Logo";
import MobileMenu from "./MobileMenu";
import StudyMaterialMenu from "./StudyMaterialMenu";
import MoreMenu from "./MoreMenu";
import { CloseIcon, MenuIcon, PhoneIcon } from "./icons";
import { CONTACT, LOGIN_HREF, MORE_MENU, SIGNUP_HREF } from "./navbar-data";
import { ActiveBar, useIsActivePath } from "./useActivePath";

type OpenMenu = "study" | "more" | null;

/**
 * Demo login flag (no real session yet): set by LoginPage on successful
 * login/register, cleared on logout. The shared key lives here and in
 * LoginPage / account logout handlers — keep them in sync.
 */
export const AUTH_DEMO_STORAGE_KEY = "hl-auth-demo";

function subscribeAuthDemo(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function getAuthDemoSnapshot() {
  try {
    return window.localStorage.getItem(AUTH_DEMO_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function getAuthDemoServerSnapshot() {
  return false;
}

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const studyTriggerRef = useRef<HTMLButtonElement>(null);
  const moreTriggerRef = useRef<HTMLButtonElement>(null);

  const closeDesktop = useCallback((restoreFocus = false) => {
    setOpenMenu(null);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
      });
    }
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // On study routes the navbar hides while scrolling down and returns
  // on scroll up, freeing reading space. It always stays visible while
  // a menu is open or near the top of the page.
  const isActivePath = useIsActivePath();
  const pathname = usePathname() ?? "/";
  // Re-read the demo login flag on navigation + cross-tab storage changes.
  const subscribeAuth = useCallback(
    (onStoreChange: () => void) => subscribeAuthDemo(onStoreChange),
    // pathname is an intentional resubscribe trigger (re-reads the flag on navigation)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pathname],
  );
  const isLoggedIn = useSyncExternalStore(
    subscribeAuth,
    getAuthDemoSnapshot,
    getAuthDemoServerSnapshot,
  );
  const isCourses = isActivePath("/courses");
  const isHomeTuitions = isActivePath("/home-tuitions");
  const isPricing = isActivePath("/pricing");
  // Study section covers the whole resource platform: hub, class pages,
  // subject/resource/chapter pages, and the JEE/NEET tracks.
  const isStudy =
    isActivePath("/resources") ||
    isActivePath("/jee") ||
    isActivePath("/neet") ||
    pathname.startsWith("/class-");
  // "More" is active when the current route is one of its grouped links.
  const isMore = MORE_MENU.some((group) =>
    group.links.some((link) => isActivePath(link.href)),
  );
  // The navbar always stays visible while scrolling (home-page
  // behaviour everywhere) — no auto-hide on study pages.

  // Frosted at the very top, solid once content scrolls underneath.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Outside-click dismissal + Escape for desktop dropdowns
  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        if (openMenu === "study") studyTriggerRef.current?.focus();
        if (openMenu === "more") moreTriggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  // Escape closes mobile menu; lock scroll while open
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const prevBody = document.body.style.overflow;
    const prevRoot = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevRoot;
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-50 border-b border-border backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none ${scrolled
          ? "bg-surface/85 shadow-[0_8px_24px_rgba(20,33,61,0.08)]"
          : "bg-surface/70"
          }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[var(--container-wide)] items-center justify-between gap-3 px-4 sm:gap-6 sm:px-5 md:px-6 min-[1200px]:h-20 min-[1280px]:gap-10">
          {/* Desktop brand (wordmark). Mobile bar below shows mark only. */}
          <div className="hidden min-[1200px]:block">
            <Logo />
          </div>

          {/* Desktop nav — single row, no wrap */}
          <nav
            aria-label="Primary"
            className="hidden min-w-0 flex-1 items-center justify-center gap-1 min-[1200px]:flex min-[1280px]:gap-2"
          >
            <StudyMaterialMenu
              open={openMenu === "study"}
              onOpen={() => setOpenMenu("study")}
              onClose={() => closeDesktop()}
              triggerRef={studyTriggerRef}
              routeActive={isStudy}
            />
            <Link
              href="/courses"
              aria-current={isCourses ? "page" : undefined}
              className={`relative flex h-10 shrink-0 items-center rounded px-2.5 text-sm font-medium transition-colors hover:bg-surface-muted hover:text-text-primary active:bg-surface-subtle ${isCourses ? "text-text-primary" : "text-text-secondary"
                }`}
            >
              Courses
              {isCourses && <ActiveBar />}
            </Link>
            <Link
              href="/home-tuitions"
              aria-current={isHomeTuitions ? "page" : undefined}
              className={`relative flex h-10 shrink-0 items-center rounded px-2.5 text-sm font-medium whitespace-nowrap transition-colors hover:bg-surface-muted hover:text-text-primary active:bg-surface-subtle ${isHomeTuitions ? "text-text-primary" : "text-text-secondary"
                }`}
            >
              Home Tuitions
              {isHomeTuitions && <ActiveBar />}
            </Link>
            <Link
              href="/pricing"
              aria-current={isPricing ? "page" : undefined}
              className={`relative flex h-10 shrink-0 items-center rounded px-2.5 text-sm font-medium transition-colors hover:bg-surface-muted hover:text-text-primary active:bg-surface-subtle ${isPricing ? "text-text-primary" : "text-text-secondary"
                }`}
            >
              Pricing
              {isPricing && <ActiveBar />}
            </Link>
            <MoreMenu
              open={openMenu === "more"}
              onOpen={() => setOpenMenu("more")}
              onClose={() => closeDesktop()}
              triggerRef={moreTriggerRef}
              routeActive={isMore}
            />
          </nav>

          {/* Desktop right cluster */}
          <div className="hidden shrink-0 items-center gap-4 min-[1200px]:flex min-[1280px]:gap-5">
            <a
              href={CONTACT.telHref}
              title={`${CONTACT.label} — ${CONTACT.phoneDisplay}`}
              className="flex items-center gap-2 rounded px-2 py-1 text-left transition-colors hover:bg-surface-muted"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded bg-green-500 text-white"
              >
                <PhoneIcon className="h-4 w-4" />
              </span>
              <span className="leading-tight">
                <span className="block whitespace-nowrap text-[13px] font-semibold text-text-primary">
                  {CONTACT.label}
                </span>
                <span className="block whitespace-nowrap text-xs font-medium text-text-secondary">
                  {CONTACT.phoneDisplay}
                </span>
              </span>
            </a>
            <span aria-hidden="true" className="h-8 w-px bg-border" />
            <span className="flex items-center gap-2">
              <Link
                href={LOGIN_HREF}
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-brand-navy px-5 text-sm font-bold text-brand-white transition-colors hover:bg-navy-700 active:bg-[#0e1828]"
              >
                Login
              </Link>
              <Link
                href={SIGNUP_HREF}
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-accent px-6 text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover active:bg-accent-pressed"
              >
                Sign Up
              </Link>
            </span>
          </div>

          {/* Mobile / tablet bar: menu (left) · logo mark only (centre) ·
              person (right → login/signup, or profile when "logged in") */}
          <div className="flex w-full items-center justify-between min-[1200px]:hidden">
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-text-primary transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-accent"
            >
              {mobileOpen ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
            </button>
            <LogoMark className="h-12" />
            <Link
              href={isLoggedIn ? "/account" : LOGIN_HREF}
              aria-label={isLoggedIn ? "Your account" : "Log in or sign up"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-text-primary transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-accent"
            >
              <CircleUserRound size={26} strokeWidth={1.4} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* Spacer: the fixed header is out of flow — this reserves its exact
          height (h-16 on mobile, h-20 on desktop) so page content never
          slides underneath it. */}
      <div aria-hidden="true" className="h-16 shrink-0 min-[1200px]:h-20" />
      {/* Full-screen menu lives outside the header: the header's backdrop
          blur would otherwise trap its fixed positioning. */}
      <MobileMenu open={mobileOpen} onNavigate={closeMobile} />
    </>
  );
}
