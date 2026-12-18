# Hustle Learning — Interaction System

> Single reference for hover, focus, active and motion behaviour across the
> website. Implemented centrally in `app/globals.css` (tokens + utilities)
> with component-level variants. Inspiration: Linear/Stripe/Notion polish —
> subtle, predictable, purpose-driven. **This is an interaction layer, not a
> redesign**: layout, content, typography, colours and functionality are unchanged.

---

## 1. Design philosophy

- Minimal and elegant; the user should feel quality without noticing animation.
- Smooth (150–300ms), predictable, consistent everywhere.
- No movement without meaning. Non-interactive elements never move.
- Accessible by default: visible focus, `prefers-reduced-motion` respected,
  nothing depends on hover alone. Touch gets pressed states, never sticky hover.

## 2. Global animation tokens

Defined in `:root` in `app/globals.css` (alongside the design tokens):

| Token | Value | Use |
|---|---|---|
| `--motion-fast` (`--motion-quick` alias) | 150ms | Row tints, small colour changes |
| `--motion-normal` | 200ms | Links, buttons, dropdowns, inputs |
| `--motion-card` | 250ms | Standalone card lift, modal entrance |
| `--motion-slow` | 300ms | Image zoom, larger transitions |
| `--ease-out` | `cubic-bezier(0,0,0.2,1)` | Default easing |

Movement scale: standalone card lift **−2px**, directional arrows **+3px**,
image zoom **1.02** (max), button press **0.98**. Never `transition-all` by
default — transition only the properties that change (the global base rule
transitions background/border/color/box-shadow only; components add
`transform` explicitly where movement is intended).

Base rule (`globals.css`): links/buttons/inputs/selects/textareas/summary/
switches get 200ms ease-out colour transitions unless a Tailwind transition
utility overrides them. Disabled buttons show `not-allowed` cursor and keep
their existing disabled styling/opacity.

## 3. Navbar interactions

- **Links:** colour/background transitions only on hover — **no hover
  underline**. The amber underline (`ActiveBar`) appears **only on the
  active route** (primary links + Study Material/More triggers when their
  route is active).
- **Dropdowns** (Study Material mega-menu, More menu): shared
  `hl-dropdown-panel` entrance — fade + 4px rise, 200ms. Keyframes animate
  only `translateY`: horizontal centering is Tailwind v4’s `-translate-x-1/2`
  (`translate` property), which composes with `transform` — including
  `-50%` in the keyframe double-applies it and makes panels jump in from
  the left. Chevron rotates 180° when open
  (existing). Hover-open with close-delay bridge and click/keyboard support
  are unchanged — menus never vanish while traversing trigger→panel.
- **Mobile menu:** full-screen panel sliding in from the left edge (`hl-drawer-panel`, 250ms) over a fading backdrop, and sliding back out to the left on close (`hl-drawer-panel-out`, kept mounted until the exit finishes); content/items keep their existing stagger.
- **Mobile bar (<1200px):** custom bold three-bar menu icon (short middle bar, left), logo mark only centred (no wordmark on mobile — desktop keeps the full wordmark), and a person icon on the right routing to `/login` when signed out or `/account` when the demo login flag (`hl-auth-demo` in `localStorage`, set by LoginPage on success) is present.

## 4. Button interaction rules

| Variant | Hover | Active | Notes |
|---|---|---|---|
| Primary (navy) | Slight bg shift (`#24365c`) + subtle shadow | `scale(0.98)`, shadow reduces | Arrow links also nudge arrow +3px (`hl-directional`) |
| Accent (amber `#FFCD45`) | Same amber (flat token) + soft amber shadow `rgba(255,205,69,.45)` | `scale(0.98)`–`0.99` settle | e.g. PlanCard Subscribe, Enrol now |
| Secondary (white + navy border) | Border/text emphasis, faint tint | `scale(0.98)` where applied | Keep text colour stable |
| Icon buttons | Background tint + colour transition | — | Focus ring from global `:focus-visible` |
| Disabled | **No hover animation** | No pointer response | `disabled:opacity-50` + `not-allowed` cursor |

Directional arrows inside buttons/links: `hl-directional` class → trailing
SVG translates +3px on hover (200ms). Existing patterns (Toolkit, CourseDirectory,
ResourceListing arrows) already use equivalent `group-hover:translate-x` utilities.

## 5. Link interaction rules

- Regular text links: smooth colour transition (global base rule); navbar
  links show no underline on hover (active-only underline, §3).
- Inline content links keep underlines for readability; colour/underline
  transitions only — no movement.
- Directional links (`hl-directional`): arrow +3px, colour transition.
- External links (WhatsApp etc.): existing `ArrowUpRight`/icon colour
  transitions; no diagonal jump.

## 6. Card classification rules

Classify before styling any card:

1. **Contains buttons/independent controls** (course cards with Enrol/Explore,
   subscription/pricing cards, toolkit cards with Get Access, assignment/
   dashboard cards with actions) → **card stays perfectly still on hover**;
   only the controls animate (§7).
2. **Standalone clickable card** (the whole card is one link) → may lift
   −2px, strengthen border slightly, deepen shadow subtly, zoom contained
   image to 1.02, nudge its arrow +3px.
3. **Non-interactive informational card** → stationary. No hover motion.
4. **Statistics** → values never animate on hover.

## 7. Strict card-hover restrictions (highest priority)

For class-1 cards, DO NOT apply: translateY, scale, hover shadow growth,
animated border, or whole-card background transitions. Hovering a nested
button must never animate its parent.

Enforcement:
- Shared `.lift` / `.ww-card` hovers are gated centrally in `globals.css`
  with `:not(:has(a, button, [role="button"]))` — any card containing a
  nested link/button is automatically excluded, while standalone clickable
  `.lift`/`.ww-card` cards keep the gentle −2px lift (250ms) and 1.02 image zoom.
- Inline Tailwind hover-lift utilities were removed from button-bearing
  cards (PlanCard, ToolkitCard, Drill Mode cards) and normalised to −2px
  (`hover:-translate-y-0.5`) on remaining standalone/informational cards.
- Never make a multi-action card a single clickable element (`<Link>` wrapping
  buttons/links is forbidden); keep controls as siblings with independent
  focus/active states.

## 8. Form interactions

- Inputs (shared `FormFields`/login styles): neutral border → border-colour
  transition on hover/focus, navy/amber focus ring (global `:focus-visible`
  plus field `focus:ring`), error = red border + message below, success =
  existing green notices. Heights/padding unchanged.
- Selects: same border/transition system; native dropdown behaviour retained.
- Checkboxes/radios: `accent-*` colour with the global 200ms transition.
- Toggles (`ToggleSwitch`): thumb translates 200ms ease-out, track colour
  transitions; no bounce. Locked essential toggles are disabled.

## 9. Dashboard (account) interactions

- Sidebar items: background/text/icon colour transitions; active = soft grey
  pill (`/account` restyle) — items never translate.
- Mobile chips: `rounded-md`, soft active tint; all account pills/badges
  (`StatusBadge`) are `rounded-md`.
- Profile avatar: static (hover = none; upload preview only on Personal Information).
- History/table rows (`hl-table`): background tint only (see §10).
- Progress bars, performance stats: no hover animation.
- Cards with actions (subscription, courses): stationary per §7; buttons
  respond independently (incl. red Log Out button: red border/tint).
- Subject shortcuts/cards without buttons: −2px lift only where standalone.

## 10. Table and list interactions

- Opt-in `.hl-table`: `tbody tr` background tint 150ms on hover; no scaling,
  no movement, no layout shift. Applied to Learning Activity (drills +
  assignments) and Payment History tables.
- Row action links/buttons keep independent hover states.
- Lists (recent activity, notifications): background tint on interactive
  rows via existing utilities; directional chevrons may nudge +3px.

## 11. Icon interactions

| Icon | Behaviour |
|---|---|
| Directional arrow (→) | +3px right on hover (`hl-directional` or `group-hover:translate-x-1`) |
| Dropdown chevron | Rotates 180° when open (`transition-transform`) |
| Search / profile / bell | Colour/background transition only; bell never animates continuously |
| Download | May nudge down 1–2px in its own button (no global rule) |
| External link (↗) | Subtle colour transition; no jump |
| Plus / expand | Rotate on toggle only |
| Sparkles/decorative | Static (no spin/pulse/bounce anywhere) |

Spinning loaders are the only continuous animation (existing `animate-spin`
on submit buttons). No new icon libraries — Lucide via `lucide-react` only.

## 12. Modal and dropdown animations

- **Modals** (account `ConfirmationModal`): `hl-modal-panel` — fade + scale
  0.98→1 + 4px rise, 250ms (`--motion-card`), backdrop fade via existing
  overlay. Escape/backdrop close, focus-to-Cancel, scroll lock unchanged.
- **Dropdowns**: `hl-dropdown-panel` — fade + 4px rise, 200ms (§3).
- **Tooltips/toasts:** none introduced site-wide yet; when added, use
  150–250ms fade(+4px) per §15 of the brief and document here.
- All entrances are covered by the global reduced-motion rule (durations → ~0).

## 13. Responsive behaviour

- Hover effects are desktop-pointer enhancements: `.lift`/`.ww-card` hovers
  live under `@media (hover: hover)`; Tailwind `hover:` utilities should be
  paired with clear `active:` pressed states on touch.
- No functionality depends on hover (menus also open on click/keyboard;
  touch targets ≥44px retained).
- Layouts, breakpoints and dimensions are unchanged by this system.

## 14. Accessibility requirements

- Global `:focus-visible` ring (navy outline + amber glow) on every
  interactive element; status never conveyed by colour alone (badges carry text).
- `prefers-reduced-motion: reduce`: existing global rule collapses all
  transitions/animations to ~0ms and disables reveal transforms — new
  utilities inherit this automatically.
- Disabled controls: reduced opacity (existing utilities) + `not-allowed`
  cursor + no hover motion.
- Keyboard: dropdowns (ArrowDown/Enter/Space/Escape), accordions, toggles
  (`role="switch"`), and dialogs remain fully keyboard-operable.

## 15. Instructions for future developers

1. **Start from tokens**: use `--motion-*`/`--ease-out` (CSS) or Tailwind
   `duration-150/200/250/300 ease-out` — never magic durations or `transition-all` without cause.
2. **Classify every card first** (§6). If it contains a button/link/control,
   it must be hover-static — use `.lift` only when the card has no nested
   interactive elements (the `:has()` gate enforces this), and never add
   `hover:-translate-y-*`/`hover:shadow-*` to button-bearing cards.
3. **Buttons**: colour transition always; arrow nudge via `hl-directional`;
   press feedback via `active:scale-[0.98]` on primary CTAs only.
4. **Links**: top-nav links get colour transitions only — underline is
   active-route-only (`ActiveBar`); inline links keep static underlines +
   colour transition.
5. **Menus/modals**: reuse `hl-dropdown-panel` / `hl-modal-panel`; centred
   panels must keep the translateX(-50%) keyframe pairing.
6. **Tables**: add `hl-table` for row tint; never animate row position.
7. **Icons**: arrow +3px, chevron rotate, everything else colour-only.
8. **Check**: keyboard focus visible? Touch (no sticky hover)? Reduced
   motion? Card-with-button still? If any answer is wrong, fix before shipping.
9. Update this file when adding new interaction patterns.

---

## Change log

| Date | Change |
|---|---|
| 2026-12-17 | Initial website-wide interaction system: motion tokens + base colour transitions, `hl-dropdown-panel`/`hl-modal-panel` entrances, `hl-directional` arrow nudge, `hl-table` row tint; `.lift`/`.ww-card` hover gated by `:not(:has(a,button,[role=button]))` to −2px/1.02 and removed from button-bearing cards (PlanCard, ToolkitCard, Drill Mode cards); remaining standalone lifts normalised to −2px; navbar/dropdown/CTA/modal/account applications. Brand amber `#FFCD45`, CTA sections pastel `#ffe6b3`, footer navy (prior changes) retained. |
| 2026-12-17 | Nav hover underline removed per design decision: `.hl-nav-link` utility deleted from `globals.css` and navbar usages; amber underline (`ActiveBar`) now appears only on the active route. |
| 2026-12-18 | Mobile navbar rebuilt: bold three-bar menu icon (short middle bar) at left, logo mark only (no wordmark) centred, person icon at right → `/login` signed-out / `/account` signed-in (demo `hl-auth-demo` flag; desktop navbar unchanged). |
