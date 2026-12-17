# Hustle Learning — Subscription System (Frontend)

> Permanent technical documentation for the subscription onboarding frontend.
> This file must be updated whenever the subscription system changes so it
> always reflects the actual implementation.

---

## 1. Project Overview

### Purpose

Provide a complete, production-quality, frontend-only subscription onboarding
experience at `/subscribe` where a student can:

1. Select a subscription plan (SELECT PLAN),
2. Enter student + optional guardian details (STUDENT DETAILS),
3. Log in or register on the existing `/login` page (ACCOUNT — step 03, external; there is no Step 03 page inside `/subscribe`),
4. Review the order and initiate payment (REVIEW & CHECKOUT).

### Target users

- School students (Classes 6–10) and their parents/guardians.
- Senior secondary students (Classes 11–12) across PCM, PCB, Commerce, Humanities.
- JEE and NEET aspirants.

### Scope of implementation

- Multi-step onboarding UI with progress indicator and full-height order summary.
- Centralized plan configuration and reusable validation.
- React Context state with `sessionStorage` persistence for non-sensitive data.
- Payment UI placeholders only (no gateway, no order API, no verification).
- Success (`/subscribe/success`) and failure (`/subscribe/failed`) placeholder pages.

### Frontend-only limitations

- No Supabase Auth integration (login/register are UI-only; no session is created).
- No backend order creation, no Razorpay checkout, no payment verification.
- No subscription activation — a success screen never activates access.
- No passwords stored in `localStorage` / `sessionStorage`, no passwords logged.
- Client-side validation is UX only; server validation will be required later.

---

## 2. Subscription Plans

Managed centrally in `lib/subscription-plans.ts`. Never hardcode prices in components.

| Plan ID | Plan name | Category | Price | Billing | Class options | Stream options | Examination options |
|---|---|---|---:|---|---|---|---|
| `foundation` | Foundation | Classes 6–10 | ₹99 | monthly | Class 6, 7, 8, 9, 10 | — | — |
| `advanced` | Advanced | Classes 11–12 | ₹129 | monthly | Class 11, 12 | Science (PCM), Science (PCB), Commerce, Humanities | — |
| `aspirant` | Aspirant | JEE & NEET | ₹149 | monthly | — | — | JEE Main, JEE Advanced, Both, NEET UG |

Prices align with the site-wide marketing catalogue (`app/components/subscription.ts` `PLANS`, as shown on the pricing cards).

Billing cycle for all plans: `monthly` (`BILLING_LABEL = "Billed monthly"`).

### Included benefits (all plans)

Defined as `SUBSCRIPTION_BENEFITS` in `lib/subscription-plans.ts`:

1. Organised Study Material
2. Extended Question Banks
3. Weekly Assignments
4. CBSE Sample Papers, where applicable
5. Drill Mode
6. Performance Analysis
7. Performance History

No other benefits are claimed. `includesCbseSamplePapers` is `true` for
`foundation` and `advanced`, `false` for `aspirant`.

### Renewal

`RENEWAL_CONFIG` in `lib/subscription-plans.ts`:

- Headline: “Monthly subscription”.
- Body: monthly subscription, manual renewal in this version, no automatic charges, no stored payment method.
- The UI must not claim automatic renewal.

---

## 3. User Journey

Four steps, designed to complete in ~2 minutes.

```mermaid
flowchart TD
    A[SELECT PLAN<br/>/subscribe step 01] -->|plan + class/stream/exam valid| B[STUDENT DETAILS<br/>/subscribe step 02]
    B -->|name + email + mobile valid<br/>Continue to Account| L{Login or Register<br/>on existing /login — step 03, external}
    L -->|successful login or register<br/>redirect back| D[REVIEW & CHECKOUT<br/>/subscribe step 04]
    D -->|Proceed to Payment| E{Payment placeholder}
    E -->|demo link| S[/subscribe/success<br/>placeholder/]
    E -->|demo link| F[/subscribe/failed<br/>placeholder/]
    F -->|Retry Payment| D
    S -->|Back to Subscription| A
    B -.->|Back| A
    D -.->|Back| B
```

Step navigation:

- Forward only after current-step validation passes.
- Backward navigation always allowed; all entered data is preserved.
- Progress steps `< step` are clickable (except Account/03, which is external on `/login` and has no in-flow page); steps `> step` are not.
- There is **no Step 03 page**: internal index 2 (Account) is never rendered. `goNext` skips Details (1) → Review (3); `goBack` from Review returns to Details. A legacy restored step 2 is normalized to Details (1) on hydration.
- Refresh restores non-sensitive state from `sessionStorage`; passwords are never restored.

---

## 4. Form Fields

### 4.1 Academic information (Step 01)

| Field | Type | Required | Validation | Purpose |
|---|---|---|---|---|
| `planId` | enum `foundation`/`advanced`/`aspirant` | Yes | must match a configured plan | determines price + follow-up fields |
| `classValue` | enum per plan | Yes for `foundation`, `advanced`; N/A otherwise | must be in `plan.classOptions` | class personalization |
| `stream` | enum | Yes for `advanced`; N/A otherwise | must be in `plan.streamOptions` | stream personalization |
| `examination` | enum | Yes for `aspirant`; N/A otherwise | must be in `plan.examinationOptions` (`JEE Main`/`JEE Advanced`/`Both`/`NEET UG`) | exam personalization |

### 4.2 Student information (Step 02)

| Field | Type | Required | Validation | Placeholder |
|---|---|---|---|---|
| `student.fullName` | string | Yes | 2–80 chars, letters + basic punctuation | “Enter your full name” |
| `student.email` | email string | Yes | RFC-style `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$`, ≤254 chars | “student@example.com” |
| `student.mobile` | tel string | Yes | Indian 10-digit, normalized (+91/0 stripped), starts 6–9 | “Enter 10-digit mobile number” |
| `student.institution` | string | No | none (trimmed) | “Enter your school name (optional)” |
| `student.city` | string | No | none (trimmed) | “Enter your city (optional)” |

Not collected: address, DOB, government IDs, other demographics.

### 4.3 Guardian information (Step 02, collapsible optional)

| Field | Type | Required | Validation |
|---|---|---|---|
| `guardian.name` | string | No | if non-empty, same as full name |
| `guardian.mobile` | tel string | No | if non-empty, Indian mobile |
| `guardian.email` | email string | No | if non-empty, email format |

### 4.4 Account information (no Step 03 page — Step 02 redirects to existing `/login`)

There is **no Step 03 page/component** in `/subscribe`. Validating Step 02 and clicking **Continue to Account** routes directly to the existing login page (`app/pages/LoginPage.tsx`, login tab; its Register tab serves new users):

- `/login?redirect=/subscribe?step=review[&email=…]` (email from Step 02, used as prefill)

On `/login`, credentials are collected by the existing forms (login: email + password; register: name, class, board, email, mobile, password, confirm, terms consent linking `/terms` + `/privacy`), with the email prefilled from Step 02 (`?email=`, format-validated before use).

Return behaviour (`LoginPage.tsx`):

- `?redirect=` is sanitized to same-origin `/subscribe*` or `/enroll*` paths only (the `/enroll` course flow reuses this return plumbing — see `course-enrolment.md`) — external targets are ignored.
- **Destination is read fresh from the URL at submit time** (`getRedirectTarget()` in `LoginPage.tsx`), never cached in mount state — soft-navigating from `/login?redirect=…` to a plain `/login` (e.g. navbar Login) while the page stays mounted must not keep sending normal logins to Review.
- **From Step 02** (`?redirect=/subscribe?step=review` present): on API success (`res.ok`) the user is routed back to Review (04). Errors stay on `/login` with the existing inline status.
- **Normal login/register** (no `?redirect=` param — navbar/direct `/login`): on API success (`res.ok`) the user is redirected to the account overview `USER_PROFILE_PATH = "/account"` (see `student-profile-frontend.md`).
- **Login gate:** the current endpoint answers HTTP 200 with a “pending / opening soon” notice (no credential store yet), so a completed login submission currently counts as success for either destination; this gate must be replaced with a real Supabase session check when auth lands (see §12). No session/token is created either way.
- On return, `/subscribe?step=review` is consumed in `SubscriptionContext` hydration: step jumps to Review (04) only when restored state has a plan + student email. The target step is persisted synchronously (`persistSubscriptionState`) during hydration, and `?step=review` is stripped via `history.replaceState` only in a separate effect once Review is the active, persisted step — stripping it during hydration races with StrictMode effect re-runs and previously landed users back on Details (02). Step 02 likewise persists synchronously before redirecting to `/login`. Subscription data survives the same-tab round trip via `sessionStorage`.

| Field | Type | Required | Validation | Notes |
|---|---|---|---|---|
| `account.mode` | enum | No (default `register`) | — | set to `login` by the Step 02 Continue-to-Account redirect; preserved in state |
| email (on `/login`) | email | Yes | email format; prefilled from Step 02 via `?email=` | not synced back — Step 02 email remains source of truth |

Passwords: never collected by `/subscribe`, never in its Context/`sessionStorage`, never logged, and not sent by the existing `/login` register/login payloads.

---

## 5. Component Architecture

All subscription flow components live in `app/components/subscribe/`.
Routes live in `app/subscribe/`. Shared config/validation live in `lib/`.

| Component / module | Responsibility | Inputs → Outputs | Relationships |
|---|---|---|---|
| `lib/subscription-plans.ts` | Central plan config, benefits, renewal, `getPlanById`, `formatPrice` | imports: none → exports `SUBSCRIPTION_PLANS`, `SUBSCRIPTION_BENEFITS`, `RENEWAL_CONFIG` | imported by Context, PlanSelection, Summary, Review, success/failed clients |
| `lib/subscription-validation.ts` | Pure validators for name/email/mobile/password/plan/class/stream/exam/terms | inputs: raw strings → `string \| null` error | used by all step forms |
| `app/components/subscribe/SubscriptionContext.tsx` | `SubscriptionProvider`, `useSubscription`, step navigation, `sessionStorage` persistence | provides `state`, `step`, updaters, `price` | wraps `SubscribeFlow`; consumed by every step + summary |
| `app/components/subscribe/SubscribeFlow.tsx` | Step router inside provider — renders steps 0 (Plan), 1 (Details), 3 (Review); index 2 (Account) is external on `/login` and never rendered | — → renders current step in `SubscriptionLayout` | composes Layout + PlanSelection/StudentDetailsForm/CheckoutReview |
| `app/components/subscribe/SubscriptionLayout.tsx` | 2-col desktop (form box + full-height summary box of equal height), 1-col mobile with collapsible summary | `step`, `onStepClick`, `form` | hosts `SubscriptionProgress` + `SubscriptionSummary` |
| `app/components/subscribe/SubscriptionProgress.tsx` | Numbered counter (1 Plan · 2 Details · 3 Account · 4 Review) on a horizontal line, circles on the line with labels below — like the reference stepper | `step`, `onStepClick` | completed = filled navy circle; current = white circle, navy border + amber ring; upcoming = grey outline; navy fill advances along the track to the current step; Account (03) is external (`/login`) and never clickable |
| `app/components/subscribe/PlanSelection.tsx` | Single-column strip list of radio plans (name + category + price per strip, no descriptions; background changes on hover) + conditional class/stream/exam selects | reads/writes Context → `onValidNext` | validates via `validateAcademicSelection` |
| `app/components/subscribe/StudentDetailsForm.tsx` | Student required fields + optional institution/city + collapsible guardian; **Continue to Account** validates then redirects to existing `/login` (`redirect=/subscribe?step=review`, `email` prefill) — there is no Step 03 page | reads/writes Context → `onBack` | validators from `lib/subscription-validation`; return handled by `LoginPage` redirect + `SubscriptionContext` `?step=review` consumption |
| `app/components/subscribe/CheckoutReview.tsx` | Student + subscription recap, benefits, renewal note, payment placeholder CTA | reads Context → routes to `/subscribe/success?demo=review` (placeholder) | uses `PaymentStatusBadge` states internally |
| `app/components/subscribe/SubscriptionSummary.tsx` | Full-height desktop (same height as the form box; “Included in every plan” pinned to the bottom via `mt-auto`) + collapsible mobile order summary (plan name/category, billed-monthly line, academic details, Total payable only, benefits; no “Selected plan” label, no Subscription amount row, no renewal description paragraph) | reads Context | rendered by Layout on every step |
| `app/components/subscribe/FormFields.tsx` | Shared `TextField`, `SelectField`, `PasswordInput` (show/hide + strength), buttons, `inputCls`/`errCls`/`labelCls` | props → accessible labeled controls | used by all forms; matches LoginPage styling |
| `app/components/subscribe/PaymentStates.tsx` | `PaymentStatusBadge`, `PaymentSuccessCard`, `PaymentFailedCard`, `PaymentProcessingNote` | props (plan, amount, names) | used by success/failed routes; success never activates |
| `app/subscribe/page.tsx` | Route metadata + `<SubscribeFlow />` | — | canonical `/subscribe` |
| `app/subscribe/success/page.tsx` + `SuccessClient.tsx` | Placeholder success screen, restores non-sensitive snapshot from `sessionStorage` | — | links: Dashboard `/`, Back `/subscribe` |
| `app/subscribe/failed/page.tsx` + `FailedClient.tsx` | Placeholder failure screen, preserves snapshot for retry | — | links: Retry `/subscribe`, Return `/subscription` |

No existing components were duplicated unnecessarily; `FormFields` styling
follows `app/pages/LoginPage.tsx` (`h-11`, `rounded-md`, focus rings).

---

## 6. State Management

### Structure

```ts
{
  planId: "foundation" | "advanced" | "aspirant" | null,
  academic: { classValue: string | null, stream: string | null, examination: string | null },
  student: { fullName: "", email: "", mobile: "", institution: "", city: "" },
  guardian: { name: "", mobile: "", email: "" },
  account: { mode: "register" },   // "register" | "login"
  payment: { status: "not_started", method: null }
  // step (0–3) stored alongside, not inside state
}
```

Example after Step 01 (Class 10):

```ts
{
  planId: "foundation",
  academic: { classValue: "Class 10", stream: null, examination: null },
  student: { fullName: "", email: "", mobile: "", institution: "", city: "" },
  guardian: { name: "", mobile: "", email: "" },
  account: { mode: "register" },
  payment: { status: "not_started", method: null }
}
```

### Mechanisms

- `SubscriptionContext.tsx` with `useState` + `useSubscription()` hook (no global store; scoped to `/subscribe`).
- `updatePlan` clears `academic` when the plan changes (stale class/stream/exam cannot persist across plans).
- `price` derived via `getPlanById(state.planId)?.price` — never stored separately.
- Step navigation: `setStep`, `goNext`, `goBack`; backward only via progress clicks.
- Duplicate-submit guard: `busy` flags disable payment CTA while “processing”.
- Errors clear on correction (`setErrors` per field on change).
- Browser refresh: `sessionStorage["hl-subscribe-state-v1"]` restores everything except passwords (passwords are not in state at all).
- Browser back/forward: in-flow Back buttons restore from Context; native navigation remounts and rehydrates from `sessionStorage`.

### Sensitive handling

- `/subscribe` collects no passwords (Step 02 Continue-to-Account redirects to the existing `/login` page, whose payloads exclude passwords today); nothing credential-shaped ever enters subscribe Context/`sessionStorage`.
- Persisted payload excludes any credential; only `planId`, `academic`, `student`, `guardian`, `account.mode`, `payment.status/method`, `step`.

---

## 7. Pricing Logic

1. User selects `planId` → `getPlanById(planId)` looks up `SUBSCRIPTION_PLANS`.
2. `price = plan.price` (Foundation ₹99 / Advanced ₹129 / Aspirant ₹149).
3. `SubscriptionSummary` and `CheckoutReview` render `formatPrice(price)` (`₹99` etc.).
4. CTA text is dynamic: `` `Proceed to Payment – ${formatPrice(price)}` ``.
5. No taxes, discounts, platform fees — totals equal the plan price by design.
6. Renewal copy comes from `RENEWAL_CONFIG`, not hardcoded strings.

To change pricing, edit `lib/subscription-plans.ts` only.

---

## 8. Validation Rules

Implemented in `lib/subscription-validation.ts`; enforced before each `onValidNext`.

| Rule | Implementation |
|---|---|
| Full name | required, 2–80 chars, `/^[A-Za-z][A-Za-z.'\- ]*$/` |
| Email | required, ≤254 chars, `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` |
| Indian mobile | required, strip `+91`/`91`/`0`, exactly 10 digits, starts 6–9 |
| Guardian mobile/email | optional — validated only if non-empty |
| Password | required, ≥8 chars, ≥1 letter + ≥1 number |
| Confirm password | required, must equal password |
| Plan | must be one of 4 configured IDs |
| Class | required if `plan.classOptions` non-empty; must be listed |
| Stream | required if `plan.streamOptions` non-empty (Advanced) |
| Examination | required if `plan.examinationOptions` non-empty (JEE/NEET) |
| Terms | checkbox must be true (register mode) |

Errors render inline under fields (`role="alert"`); no `alert()` dialogs.
Step 01 uses `validateAcademicSelection` (plan → class → stream → exam).

---

## 9. Routing

| Route | File | Behaviour |
|---|---|---|
| `/subscribe` | `app/subscribe/page.tsx` | Multi-step flow rendering steps 01/02/04 in one page (03 Account is external on `/login`; state in Context). One consumed URL param: `?step=review` on return from `/login` jumps to Review (04) when restored state has plan + email, then is cleaned from the URL. SEO-indexable landing for onboarding. |
| `/subscribe/success` | `app/subscribe/success/page.tsx` | Placeholder confirmation. `noindex`. Reads `sessionStorage` snapshot; generic fallback if empty. “Continue to Dashboard” → `/`. Explicitly does not activate. |
| `/subscribe/failed` | `app/subscribe/failed/page.tsx` | Placeholder failure. `noindex`. Preserves snapshot; “Retry Payment” → `/subscribe` (step 3 restored), “Return to Subscription” → `/subscription`. |
| `/login` | `app/login/page.tsx` → `app/pages/LoginPage.tsx` | Existing auth page with origin-aware post-auth routing: reads `?tab=register` (existing) and `?email=` prefill; the sanitized same-origin `/subscribe*` (or `/enroll*`) `?redirect=` is read **fresh at submit time** — present (came from subscribe Step 02) routes to Review (04) on success; absent (normal navbar/direct login/register) routes to `/account` on success. |
| `/account` (+ 8 sub-routes) | `app/account/**` | Student Profile / My Account section (frontend-only, mock data). See `student-profile-frontend.md`. Normal login/register success redirects here. |
| Existing `/subscription`, `/subscription/*`, `/pricing` | untouched | Marketing pages unchanged. |

Sitemap: only marketing pages are listed; `/subscribe*` onboarding and API routes are intentionally not in `sitemap.ts` (transient flow + `noindex` on result pages).

---

## 10. UI/UX Guidelines

- **Palette:** Navy `#14213D` (primary/buttons/progress current), Amber `#FFCD45` (CTA accent, completed-step highlight), White `#FFFFFF` (surfaces), Black `#000000` (high contrast only). Semantic vars: `bg-background`, `text-text-primary/secondary/muted`, `border-border`, `bg-surface`, `bg-surface-muted`. No new brand colours.
- **Typography:** GT Walsheim for `h1`/`h2` (via global `globals.css`), Inter for body/labels/buttons. No eyebrow labels above headings.
- **Buttons:** Primary = navy bg + white text; Accent/payment = amber bg + navy (`on-accent`) text; Secondary = white bg + navy border/text; Disabled = `opacity-50` + `cursor-not-allowed`. Height `h-12` (desktop) / `min-h-[44px]` touch targets.
- **Inputs:** `h-11`, `rounded-md`, `border-border`, `px-3.5`, focus `ring-accent/30`, error `border-red-500` + `ring-red-500/25`. Labels `text-sm font-semibold` with red `*` for required. Placeholders per spec.
- **Plan strips:** one bordered strip list (`divide-y`, `rounded-md`); each strip is a full-width radio row (radio indicator + name/category left, price right) with no description text. Background changes on hover (`hover:bg-surface-muted/70`, selected `hover:bg-brand-navy/[0.09]`); selected strip = navy tint + inset navy left bar + filled radio check.
- **Radius:** `rounded-sm`/`rounded-md` only (pill only for step dots/badges).
- **Layout:** centered `max-w-[1050px]`; desktop 2-col (form + 320px summary, both boxes equal height via grid stretch + `h-full` flex chains; “Included in every plan” pinned to the summary bottom with `mt-auto`); mobile 1-col, collapsible summary, full-width fields, no horizontal scroll (`overflow-x: clip` globally).
- **Progress:** Numbered stepper on a horizontal line (reference style): 32px circles centered on a 2px track (`left-[12.5%]` → `right-[12.5%]`), labels below each circle. Completed = filled navy with white number; current = white surface, navy border + amber ring (`ring-accent/25`); upcoming = grey border/text. Navy fill width = `step / 3` of the track, animated. Backward clicks allowed, forward blocked.
- **Loading/error:** `Loader2` spin on payment CTA while busy; inline `role="alert"` errors; `aria-invalid` + `aria-describedby` on fields; `aria-current="step"` on progress.

---

## 11. Payment Integration Readiness

Current status: **frontend placeholder only**.

- `CheckoutReview` CTA simulates `initiated → processing` with timeouts, then routes to a placeholder — no gateway SDK, no `fetch` to an orders API, no card/UPI/CVV collection.
- `PaymentStates.tsx` models all six statuses: `not_started`, `initiated`, `processing`, `successful`, `failed`, `cancelled` via `PaymentStatusBadge`.
- Razorpay roadmap (future):
  1. **Frontend initiation:** load Razorpay checkout.js, call `POST /api/subscription/orders` with `{ planId, academic, student }` (never price from client as truth).
  2. **Backend order creation:** server creates Razorpay order with server-side price lookup from the same plan table; returns `orderId`, `amount`, `currency`.
  3. **Checkout:** `new Razorpay({ key, order_id, prefill: { name, email, contact } })`.
  4. **Verification:** Razorpay returns `razorpay_payment_id/order_id/signature` → `POST /api/subscription/verify` → HMAC check with secret.
  5. **Activation:** only on verified success does the backend create `subscription` + `payment` rows and grant entitlements.
- Rule: frontend `successful` UI is never proof; activation depends on backend-verified status.

---

## 12. Supabase Integration Readiness

Not implemented. Preparation done:

- Step 02’s Continue to Account already delegates to the existing `/login` page (no in-flow Step 03). The seam is there: replace the `res.ok` redirect gates in `LoginPage.handleLogin`/`handleRegister` with `supabase.auth.signInWithPassword` / `signUp` session checks, keeping the sanitized `redirect` plumbing unchanged.
- On login success, fetch existing student profile (`fullName`, `mobile`, `institution`, `city`, `guardian`) from `profiles` table and merge into Context (currently simulated by keeping Context data).
- Future tables (not created): `profiles` (user_id FK, full_name, mobile, institution, city, guardian_*), `subscriptions` (user_id, plan_id, class, stream, examination, status, current_period_end), `payments` (subscription_id, razorpay_order_id, payment_id, amount, currency, status, verified_at).
- Auth boundary: no fake session today — no token is minted or stored anywhere. Post-login routing is origin-aware (fresh-read `?redirect=`): Step 02 origin returns to Review (04); normal login/register redirects to `/account`. Both currently gate on the endpoint’s HTTP 200 “pending” response until a real session check (`onAuthStateChange`, RLS) replaces the `res.ok` gate with Supabase.
- Do not claim Supabase is integrated.

---

## 13. Security Considerations

- **Passwords:** `/subscribe` collects none. On `/login` they stay in local component state; the existing register/login payloads exclude passwords. Never in subscribe Context, `sessionStorage`, `localStorage`, or logs.
- **Sensitive data:** no address, DOB, government IDs collected. Guardian data optional. `sessionStorage` holds only non-sensitive onboarding data and is origin-scoped + tab-scoped.
- **Auth boundaries:** no fake sessions, no tokens minted, no privileged UI gated as “logged in”. “Continue to Account” only navigates to `/login`; returning to Review (`?step=review`) requires restored plan + email state and creates no session.
- **Payment security:** no PAN/CVV/UPI PIN/password fields exist; no iframe to a gateway; no client-side “success” that grants access.
- **Client validation limits:** all validators are UX aids; backend must re-validate email/mobile/plan/academic/price and verify payment signatures.
- **XSS/hardening:** React escaping by default; no `dangerouslySetInnerHTML` in subscribe code; external links (`WhatsApp`) use `noopener noreferrer` where present.

---

## 14. Current Implementation Status

- [x] Centralized plan config (`lib/subscription-plans.ts`, 3 tiers — Foundation ₹99 / Advanced ₹129 / Aspirant ₹149, benefits, renewal)
- [x] Reusable validation (`lib/subscription-validation.ts`)
- [x] Subscription Context + persistence (`SubscriptionContext.tsx`)
- [x] Progress indicator (backward-only navigation)
- [x] Step 01 plan selection + dynamic class/stream/exam + validation
- [x] Step 02 student form (required/optional) + collapsible guardian form
- [x] No Step 03 page: Step 02 “Continue to Account” redirects to existing `/login` (login + Register tab, email prefill, sanitized return) and resumes at Review (04) after successful login/register
- [x] Step 04 review (student, subscription, totals, benefits, renewal) + dynamic payment CTA
- [x] Full-height desktop summary (equal to form box, Included pinned at bottom) + collapsible mobile summary
- [x] Payment state UI (6 statuses) + success/failed placeholder pages preserving data
- [x] Responsive layouts (desktop 2-col, mobile 1-col, no overflow)
- [x] `subscription.md` documentation
- [x] Build passes, no new dependencies
- [ ] Supabase Auth integration
- [ ] Student profile fetch/persist
- [ ] Razorpay checkout + backend order/verify
- [ ] Backend subscription activation + webhooks
- [ ] Subscription management (renew/cancel/history)

---

## 15. Known Limitations

1. Subscribe-page prices now align with the marketing `PLANS` table in `app/components/subscription.ts` (Foundation ₹99 / Advanced ₹129 / Aspirant ₹149). Note `app/components/subscription-pages/content.ts` (used by the `/subscription/*` tier pages) still lists ₹99/₹149/₹199 — left untouched as out of scope for `/subscribe`; reconcile separately if needed.
2. `/subscribe` flow state lives in memory + `sessionStorage`; opening in a new tab starts fresh (by design, to avoid leaking PII across tabs).
3. Success page with `?demo=review` is reachable directly — it shows generic fallback data and never implies activation.
4. No analytics, no error monitoring, no rate limiting on the frontend flow.
5. Accessibility: keyboard + screen-reader labels implemented; full WCAG 2.2 AA audit still pending.
6. Sitemap does not list `/subscribe*` (intentional for a transient flow).
7. Normal login/register success redirects to `/account` (Student Profile section, frontend-only mock data — see `student-profile-frontend.md`); real profile persistence/auth gating is future backend work.

---

## 16. Future Integration Roadmap

### Phase 1 — Frontend subscription experience
Status: **done** (this implementation).

### Phase 2 — Supabase authentication and student profiles
- `supabase.auth.signUp/signIn`, email verification, password reset.
- `profiles` table + RLS; prefill on login; persist student/guardian on register.

### Phase 3 — Razorpay payment integration
- Backend `POST /api/subscription/orders` (server-side price), Razorpay checkout, `POST /api/subscription/verify` (HMAC).

### Phase 4 — Backend payment verification and subscription activation
- Verified webhook (`payment.captured`), idempotent `subscriptions` + `payments` writes, entitlement grants, success page driven by verified API (not `sessionStorage`).

### Phase 5 — Subscription management, renewal, cancellation, payment history
- Dashboard: current plan, period end, renew/cancel, invoices; dunning + renewal reminders; audit log.

---

## 17. Change Log

| Date | Change |
|---|---|
| 2026-12-16 | Initial frontend-only subscription system: `lib/subscription-plans.ts`, `lib/subscription-validation.ts`, `app/components/subscribe/*` (Context, Layout, Progress, Summary, PlanSelection, StudentDetailsForm, AccountCreationForm, CheckoutReview, PaymentStates, FormFields, SubscribeFlow), routes `app/subscribe/page.tsx`, `app/subscribe/success/*`, `app/subscribe/failed/*`, and this `subscription.md`. Build verified. No backend, auth, or payment processing implemented. |
| 2026-12-17 | Progress counter restyled to the reference stepper: horizontal line with numbered circles (1–4) and labels below; completed = filled navy, current = outlined navy with amber ring, upcoming = grey. `SubscriptionProgress.tsx` only — navigation logic unchanged. |
| 2026-12-17 | Pricing fixed to match the pricing cards: four plans (₹99/₹149/₹199/₹199) replaced by three tiers — Foundation (Classes 6–10) ₹99, Advanced (Classes 11–12) ₹129, Aspirant (JEE & NEET) ₹149 — in `lib/subscription-plans.ts` (single source; summary/checkout derive automatically). Aspirant examination options: JEE Main / JEE Advanced / Both / NEET UG. Legacy plan ids in `sessionStorage` are migrated in `SubscriptionContext.tsx`. |
| 2026-12-17 | Plan selection restyled from cards to a single strip list: descriptions removed from the UI, each plan is a full-width radio strip with hover background change; selected strip shows navy tint, inset left bar, and filled radio check. `PlanSelection.tsx` only — pricing/validation unchanged. |
| 2026-12-17 | Order summary decluttered (`SubscriptionSummary.tsx`): removed the “Selected plan” label, the duplicate “Subscription amount” row (Total payable remains), and the renewal description paragraph under the total. Renewal copy still shown on the review step. |
| 2026-12-17 | Desktop order summary now fills the full column height (equal to the form box, replacing the short sticky box): `SubscriptionLayout.tsx` + `SubscriptionSummary.tsx` flex/`h-full` chains, form card `flex-1`; “Included in every plan” pinned to the bottom with `mt-auto`. Mobile summary unchanged. |
| 2026-12-17 | Removed “Pricing updates immediately.” from the Step 01 subtitle in `PlanSelection.tsx`. |
| 2026-12-17 | Removed the Step 02 subtitle (“Tell us who this subscription is for. Only essential information is collected.”) in `StudentDetailsForm.tsx`. |
| 2026-12-17 | Step 03 account creation replaced with a redirect to the existing `/login` page: `AccountCreationForm.tsx` now links to `/login` (login) and `/login?tab=register` (register) with a same-origin-sanitized `redirect=/subscribe?step=review` and `?email=` prefill; `LoginPage.tsx` routes back on successful register / completed login submission; `SubscriptionContext.tsx` consumes `?step=review` (plan + email required) and cleans the URL. Inline credential fields removed from `/subscribe`. |
| 2026-12-17 | Step 03 page completely removed: `AccountCreationForm.tsx` deleted; Step 02 “Continue to Account” now redirects directly to existing `/login` (`redirect=/subscribe?step=review`, email prefill) and returns to Review (04). Internal step index 2 is never rendered — `goNext`/`goBack` skip it, legacy restored step 2 normalizes to Details, and the Account progress node is non-clickable. |
| 2026-12-17 | Fixed post-login return landing on Details (02) instead of Review (04): `SubscriptionContext` no longer strips `?step=review` during hydration (StrictMode re-run race); the resolved step is persisted synchronously on hydration and the URL is cleaned only after Review is active/persisted. Step 02 also persists synchronously (`persistSubscriptionState`) before redirecting to `/login`. |
| 2026-12-17 | Post-login routing made origin-aware in `LoginPage.tsx`: the subscribe return target is read fresh from the URL at submit time (`getRedirectTarget()`), fixing stale mount state that sent normal logins to Review. Step 02 origin (`?redirect=/subscribe?step=review`) returns to Review (04); normal login/register (no `redirect` param) now redirects to the placeholder `/profile` (`USER_PROFILE_PATH`) — no profile page created. |
| 2026-12-17 | Student Profile / My Account section built at `/account` (+8 sub-routes, frontend-only mock data — see `student-profile-frontend.md`). Normal login/register redirect updated from `/profile` placeholder to `/account` (`USER_PROFILE_PATH`). |
| 2026-12-17 | Course enrolment flow built at `/enroll` reusing this login-return plumbing; `LoginPage.sanitizeRedirect` now also allows same-origin `/enroll*` (see `course-enrolment.md`). Subscription behaviour unchanged. |

---

*Maintenance rule: every subscription change must update both the code and this file in the same commit.*
