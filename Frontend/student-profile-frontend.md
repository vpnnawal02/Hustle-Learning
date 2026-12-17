# Hustle Learning — Student Profile & Account Management (Frontend)

> Permanent technical documentation for the `/account` section.
> Frontend-only: UI, mock data and local state. No APIs, no auth logic,
> no payment processing. Update this file whenever the account section changes.

---

## 1. Overall account page architecture

- **Framework:** Next.js 16.5 (App Router) + React 19 + TypeScript, Tailwind CSS v4 (CSS-first tokens in `app/globals.css`). No new dependencies.
- **Routing convention (existing project pattern):** thin server route files in `app/account/**/page.tsx` (metadata only) rendering client page components from `app/pages/account/*.tsx` — same pattern as `/login`, `/pricing`, `/subscription`.
- **Shared shell:** `app/account/layout.tsx` (the project's first nested layout) wraps every account page, in the reference settings style:
  - Desktop (≥1024px): flat white 280px sidebar (`AccountSidebar`, border-right only, sticky under the fixed site navbar) + light-grey (`bg-surface-muted/40`) content canvas; sticky breadcrumb top bar (`AccountTopBar`: “My Account / ‹Page›”) at the top of the content column.
  - Mobile/tablet (<1024px): compact identity row + horizontally scrollable chip navigation (`AccountMobileNav`, soft navy-tint active chip).
  - Root `app/layout.tsx` navbar/footer are unchanged and wrap the account layout.
- **Design system:** existing tokens only — navy `#14213D`, amber `#FFCD45`, white/surface, `border-border`, `rounded-md`, GT Walsheim `h1/h2` + Inter body via `globals.css`. No new colours, gradients, shadows (beyond the modal), or chart libraries. Reference-style details: sentence-case section headings (semibold, not uppercase), white `AccountCard` sections on the light canvas, label/value rows with dashed separators (`DetailRow`), sidebar active item = soft grey pill (no accent bar), profile hero = large round avatar + name with amber `BadgeCheck` + muted email.
- **Reused primitives:** form controls (`TextField`, `SelectField`, `PasswordInput`, buttons, `inputCls`/`errCls`) are re-exported from `app/components/subscribe/FormFields.tsx` via `app/components/account/FormField.tsx`; validators from `lib/subscription-validation.ts`; logo mark from `app/assets/logo/`; support contacts from `app/components/navbar/navbar-data.ts` (`CONTACT`).
- **Auth state:** none. The account section assumes a signed-in demo student (mock). There is no guard/redirect — `/account/*` is directly reachable, like the rest of the frontend-only site. Real session gating belongs to the future Supabase phase (§9).
- **Login integration:** normal login/register success (no subscribe `?redirect=`) now routes to `/account` (`USER_PROFILE_PATH` in `app/pages/LoginPage.tsx`, previously the `/profile` placeholder). Subscribe Step 02 origin still returns to Review (04) via the sanitized `?redirect=/subscribe?step=review`.

---

## 2. All routes created or modified

Created (all `robots: noindex, follow: false`):

| Route | Route file | Page component |
|---|---|---|
| `/account` | `app/account/page.tsx` | `AccountOverviewPage` |
| `/account/my-courses` | `app/account/my-courses/page.tsx` | `MyCoursesPage` (enrolled live-batch courses; demo records) |
| `/account/academic-profile` | `app/account/academic-profile/page.tsx` | `AcademicProfilePage` |
| `/account/learning-activity` | `app/account/learning-activity/page.tsx` | `LearningActivityPage` |
| `/account/subscription` | `app/account/subscription/page.tsx` | `SubscriptionPage` |
| `/account/payment-history` | `app/account/payment-history/page.tsx` | `PaymentHistoryPage` |
| `/account/personal-information` | `app/account/personal-information/page.tsx` | `PersonalInformationPage` |
| `/account/security` | `app/account/security/page.tsx` | `SecurityPage` |
| `/account/notifications` | `app/account/notifications/page.tsx` | `NotificationsPage` |
| `/account/help` | `app/account/help/page.tsx` | `HelpSupportPage` |

Shared: `app/account/layout.tsx` → `AccountSidebar` + `AccountMobileNav`.

Modified:
- `app/pages/LoginPage.tsx` — normal login/register success now redirects to `/account` (was the `/profile` placeholder). No other login behaviour changed.
- `subscription.md` — profile-redirect references updated to `/account`.

Not modified: navbar, footer, `/subscribe` flow, `/subscription`, `/pricing`, APIs, Supabase schema (none exists in code), existing auth endpoint.

Sitemap: account routes are intentionally **not** added to `app/sitemap.ts` (private, `noindex`).

---

## 3. Component structure

### Shared components — `app/components/account/`

| Component | Responsibility |
|---|---|
| `AccountSidebar.tsx` | Desktop sidebar: brand mark, MY ACCOUNT label, avatar/name/class·board header (mock), grouped nav (ACCOUNT / SUBSCRIPTION / SETTINGS / SUPPORT) with active-route highlighting (`usePathname`, exact `/account` vs prefix for children), active = navy tint + amber inset bar, Log Out button (confirm modal → `/login` demo). Exports `ACCOUNT_NAV_GROUPS`, `isNavActive`, `StudentAvatar` (initials fallback) for reuse. |
| `AccountMobileNav.tsx` | <1024px identity row + horizontally scrollable nav chips (same `ACCOUNT_NAV_GROUPS`), active chip = navy fill. |
| `AccountPageHeader.tsx` | Standard `h1` + description block for every account page. |
| `AccountSectionHeading.tsx` | Small uppercase section label (e.g. “MY ACADEMIC PROFILE”). |
| `StatusBadge.tsx` | Text pills for subscription/payment/assignment/verification statuses (colour + label, never colour alone). |
| `EmptyState.tsx` (+ `EmptyStateLink`) | Dashed-border empty state with optional CTA links/buttons (learning activity, payment history). |
| `ConfirmationModal.tsx` | Accessible dialog: labelled title/description, Escape + backdrop close, body scroll lock, initial focus on Cancel, `danger` variant. Used for cancel subscription, logout (sidebar + security), delete account, transaction preview. |
| `ToggleSwitch.tsx` | `role="switch"` button with `aria-checked`; disabled locked state for essential notifications. |
| `FormField.tsx` | Re-exports subscribe `FormFields` controls + `SuccessNotice`/`ErrorNotice` banners (account pages add no duplicate field markup). |

### Page components — `app/pages/account/`

`AccountOverviewPage`, `AcademicProfilePage`, `LearningActivityPage`, `SubscriptionPage`, `PaymentHistoryPage`, `PersonalInformationPage`, `SecurityPage`, `NotificationsPage`, `HelpSupportPage` (see §4).

### Data — `lib/account-mock-data.ts`

Single centralized mock source (see §5). Subscription prices/plans are **not** duplicated there — they come from `lib/subscription-plans.ts` (`SUBSCRIPTION_PLANS`, `getPlanById`, `formatPrice`).

---

## 4. Page-wise functionality

### 4.1 Account Overview — `/account`

- **Profile overview:** initials avatar, name, email, phone, class, board, member-since, email verification badge, **Edit Profile →** (`/account/personal-information`).
- **Academic summary** (“MY ACADEMIC PROFILE”): class, board, session, subjects, school + **Edit Academic Profile →**.
- **Learning summary** (“MY LEARNING ACTIVITY”): 4 compact stats (Questions Attempted 1,240 · Drills Completed 38 · Assignments Completed 12 · Average Accuracy 82%) + **View Learning Activity →**.
- **Subscription overview** (“MY SUBSCRIPTION”): current plan name/category, `₹99 / month` (from central config), Active status badge, applicable class, start date, next renewal (only when set), billing cycle + **Manage Subscription →**. No-plan fallback links to `/subscribe`.
- **Recent activity:** latest 4 activities (title, type, status/accuracy, date) + **View All Activity →**.
- **Quick navigation:** text links (Academic Profile, My Subscription, Payment History, Security Settings) — no card grid.

### 4.2 Academic Profile — `/account/academic-profile`

Fields: Student Name, Current Class (Class 6–12, JEE, NEET), Education Board (CBSE/ICSE/State Board/Other), Academic Session (generated dynamically around the current year, ±2 years), School Name, Stream (only Classes 11–12: Science/Commerce/Humanities), Subjects (checkboxes).

- Subjects depend on class/stream via `getSubjectsFor()`: 6–10 (English, Hindi, Mathematics, Science, Social Science); 11–12 by stream (Science: Physics/Chemistry/Maths/Biology; Commerce: Accountancy/Business Studies/Economics/Maths; Humanities: History/Political Science/Economics/Geography/English); JEE (Physics/Chemistry/Maths); NEET (Physics/Chemistry/Biology). Changing class/stream prunes now-invalid subjects.
- Prepopulated from mock; **Save Changes** validates + success notice (demo); **Cancel** restores the last-saved snapshot; dirty state shows an inline unsaved-changes warning and registers a `beforeunload` prompt.
- Copy explicitly separates this from subscription: changing academic info does not change the plan.

### 4.3 Learning Activity — `/account/learning-activity`

- Performance summary: same 4 stats as Overview.
- **Drill History** table: Drill Name, Subject, Chapter, Questions Attempted, Accuracy, Completion Date, Action (→ `/drill-mode`). Accuracy/date/questions headers sort (toggle asc/desc, `aria-label` announces state).
- **Assignment History** table: Assignment Name, Subject, Assigned Date, Submission Date (`—` if none), Status badge (Pending/Submitted/Evaluated/Overdue).
- **Filters:** Subject (derived from data), Activity Type (All/Drill/Assignment), From/To dates (apply to drill completion / assignment assigned dates). Clear-filters control appears when active.
- **Empty state:** when filters exclude everything — “Your learning journey starts here. Complete your first drill or assignment to see your progress here.” + CTAs to Drill Mode / Study Material + Clear Filters. (Stats remain the mock totals; the empty state is filter-driven in this demo — see §10.)

### 4.4 My Subscription — `/account/subscription`

- Current plan block: name/category, applicable class, monthly price, status badge, purchase/start/renewal dates (renewal only when applicable), billing cycle (monthly + central billing label).
- **Status UI states supported:** Active, Pending Payment, Payment Failed, Expired, Cancelled, Pending Cancellation (mock student is Active; other states render their branches — e.g. Pending Payment/Payment Failed → “Complete Subscription” → `/subscribe`; Expired → “Renew Subscription”).
- **Actions (status-dependent):** Upgrade Plan (Active only → `/subscribe`), View Payment History (`/account/payment-history`), Cancel Subscription (Active only → confirmation modal → status becomes **Pending Cancellation** + notice; demo only, no billing change). Pending Payment/Payment Failed → “Complete Subscription”, Expired → “Renew Subscription” (both → `/subscribe`).
- **Available plans:** section removed by request — this page shows only the current plan. Plan comparison/selection remains on `/subscribe` (and the marketing pricing pages). No payment processing anywhere on this page.
- **Pricing note:** the brief’s table (₹99/₹149/₹199) conflicts with the site’s current central pricing (₹99/₹129/₹149, per the approved pricing cards). Per “do not change existing subscription pricing”, the existing central config wins and is reused verbatim.

### 4.5 Payment History — `/account/payment-history`

- Summary: Total Successful Payments (derived), Current Subscription (plan + price), Last Payment Date (derived).
- Banner: “Demonstration records only.”
- **Transaction table:** Transaction ID, Plan Name, Amount, Payment Date, Payment Method, Status badge (Successful/Pending/Failed/Refunded), Invoice/Receipt actions.
- **Filters:** Status, Plan (derived), From/To dates + Clear filters.
- **View Transaction:** modal with full record details.
- **Download Invoice:** generates a clearly-labelled sample `.txt` invoice in-browser (`Blob` download) for Successful rows only; other statuses show `—`.
- Empty state when filters exclude all rows.

### 4.6 Personal Information — `/account/personal-information`

- Profile picture: upload via file input → object-URL preview, Replace/Remove; initials avatar fallback. Preview is local-only (labelled as such).
- Fields: Full Name, Email, Phone with existing validators; Email/Phone verification badges (mock: email verified, phone not) labelled as demonstration states; **Verify** buttons show a demo notice (no real verification).
- **Save Changes** validates + success notice (demo); **Cancel Changes** restores last-saved values incl. avatar.

### 4.7 Security — `/account/security`

- **Password Management:** Current / New / Confirm fields using shared `PasswordInput` (show/hide; strength meter on New). Validation: current required, new ≥8 chars with letter+number, confirm matches. **Change Password** → success notice + fields cleared (demo; nothing sent/stored).
- **Account Security:** email/phone verification badges, Last Login, Account Creation Date (mock labels).
- **Session Management:** **Log Out from All Devices** → confirmation modal → demo notice (no session revocation).
- **Account Management:** **Delete Account** → serious confirmation modal (consequences listed, danger styling) → demo notice (nothing deleted).

### 4.8 Notifications — `/account/notifications`

- Sections: Learning (New Study Material, Weekly Assignments, Learning Reminders, Drill Mode Updates); Subscription & Account (Subscription Updates; **Payment Notifications + Account Security Alerts locked “Essential · Always on”** disabled switches); Promotional (New Features, Announcements, Promotional Emails — with “optional, can turn off anytime” note).
- Accessible toggles (`role="switch"`, `aria-checked`); **Save Preferences** → success notice (demo).

### 4.9 Help & Support — `/account/help`

- **FAQ accordion** by category (Account & Registration, Subscriptions, Payments, Study Material, Drill Mode, Technical Issues) from `MOCK_HELP_FAQS`; single-open, `aria-expanded`/`aria-controls`. Content is generic guidance only — no invented policies; plan prices match the central config.
- **Contact Support:** real configured email/WhatsApp from `CONTACT` (`mailto:` + `wa.me` links, `noopener noreferrer`) + jump link to the report form.
- **Report a Problem:** Issue Category, Subject, Description, optional Attachment (filename shown; not uploaded). Validation + demo success feedback; no ticket is submitted.

---

### 4.10 My Courses — `/account/my-courses`

- Lists enrolled live-batch courses (`MOCK_ENROLLED_COURSES`, resolved against the course catalogue in `app/components/class-courses.ts`): course title, class/subject, billing plan + price (`₹499/month` or `₹5,000/year` from catalogue), status badge, enrolled date, demonstration progress bar, Continue Learning (`/courses/<class>`) and Study Material (`/<class>`) links, plus **Enroll in a Course** → `/enroll`.
- Summary strip: enrolled count, active count, monthly total (derived).
- Empty state when no enrolments (demo data currently has two Active Class 10 courses).
- The Account Overview also carries a compact **My Courses** card (enrolled list + View My Courses / Enroll links) between the Academic Profile and Learning Activity cards. Enrolment itself happens in the multi-step `/enroll` flow — see `course-enrolment.md`. Sidebar nav (Account group) and breadcrumb (`AccountTopBar`) include My Courses.

---

## 5. Mock data structure (`lib/account-mock-data.ts`)

API-shaped exports (replace with fetches later; pages import only from here + `lib/subscription-plans.ts`):

- `MOCK_STUDENT: MockStudent` — fullName, email, phone, classLevel, board, session, schoolName, stream, subjects[], avatarUrl, emailVerified, phoneVerified, memberSince/lastLogin/accountCreated labels. Demo student: Vipin Sharma, Class 10 · CBSE, 2026–27, `vipin@example.com`.
- `MOCK_LEARNING_STATS: LearningStats` — questionsAttempted 1240, drillsCompleted 38, assignmentsCompleted 12, averageAccuracy 82.
- `MOCK_RECENT_ACTIVITY: RecentActivityItem[]` — title/type/dateLabel/status? (Overview “Recent Activity”).
- `MOCK_DRILLS: DrillRecord[]` — name/subject/chapter/questionsAttempted/accuracy/completionDate(ISO).
- `MOCK_ASSIGNMENTS: AssignmentRecord[]` — name/subject/assignedDate/submissionDate|null/status.
- `MOCK_SUBSCRIPTION: MockSubscription` — planId (→ central config), classCategoryLabel, status, purchase/start/renewal(noneable) labels, billingCycleLabel.
- `MOCK_PAYMENTS: PaymentRecord[]` — transactionId/planName/amount/paymentDate(ISO)/method/status.
- `MOCK_ENROLLED_COURSES: EnrolledCourse[]` — courseId (catalogue id in `class-courses.ts`)/billingPlan/status/enrolledDateLabel/progressPercent (demo). Prices/titles are resolved from the catalogue at render, never duplicated here.
- Constants/helpers: `ACADEMIC_CLASS_OPTIONS`, `BOARD_OPTIONS`, `STREAM_OPTIONS_11_12`, `getSubjectsFor(class, stream)`, `needsStream(class)`, `getAcademicSessionOptions()` (dynamic ±2y window), `MOCK_HELP_FAQS`, `formatDateLabel(iso)`, `formatCount(n)` (en-IN).
- **Not in mock data:** prices/plan names — always `SUBSCRIPTION_PLANS`/`getPlanById`/`formatPrice` from `lib/subscription-plans.ts`.

---

## 6. Form validation rules

Reuse `lib/subscription-validation.ts` where applicable:

| Page | Rules |
|---|---|
| Academic Profile | Full name (required, 2–80 chars, letters/punctuation); Class required ∈ options; Board required ∈ options; Session required; Stream required iff Class 11/12; ≥1 subject selected. Errors inline (`role="alert"`, `aria-invalid/describedby` via shared fields). |
| Personal Information | Full name (as above); Email required + format (≤254); Phone required Indian 10-digit (normalized +91/0, starts 6–9). |
| Security (change password) | Current required; New ≥8 chars with ≥1 letter + ≥1 number; Confirm must match. Strength meter is advisory UX only. |
| Report a Problem | Category required; Subject ≥3 chars; Description ≥10 chars; attachment optional (type restricted in picker, never uploaded). |
| Filters (Learning/Payments) | No required fields; date inputs compare ISO strings lexicographically; empty result → empty state, never an error. |

All validation is client-side UX only; a backend must re-validate (§9).

---

## 7. Responsive behaviour

- **≥1024px (desktop/laptop):** 280px sticky sidebar (full available height, internal nav scroll if needed) + content column inside the site container (`--container-wide`); tables full-width with aligned columns.
- **768–1023px (tablet):** sidebar hidden; mobile identity row + scrollable chips; forms 2-col where sensible; tables scroll within their bordered containers.
- **≤768px (mobile):** single column; full-width fields/buttons stack (`flex-col-reverse` footer actions); stats 2-col; profile header stacks; chips row scrolls horizontally (`no-scrollbar`, edge-to-edge bleed) — no page-level horizontal overflow (`overflow-x: clip` globally).
- Touch targets ≥44px (`min-h-[44px]` nav rows/buttons, `h-11/h-12` controls, 44px switches hit area via row padding).
- Tested breakpoints by construction: 1440/1280/1024 (sidebar layout), 768 (tablet stacking), 425/375 (single-column, chip nav, table scroll containers).

---

## 8. Interactive features (all functional in-demo)

- Sidebar + mobile chip navigation with active-route highlighting on every page; Log Out (sidebar) confirms → `/login`.
- Overview edit/quick links navigate to the relevant account pages; subscription “no plan” fallback → `/subscribe`.
- Academic: editing with dirty tracking, subject pruning on class/stream change, Save (validates, snapshots, success notice), Cancel (restores), unsaved-changes warning + `beforeunload` prompt.
- Learning: subject/type/date filters, drill sorting (accuracy/date/questions, asc/desc), clear filters, per-section and global empty states with CTAs.
- Subscription: status-dependent actions, smooth-scroll to plans, plan select → `/subscribe`, cancel confirmation modal → Pending Cancellation state + notice.
- Payments: status/plan/date filters, transaction preview modal, sample-invoice `.txt` download (Successful only), empty state.
- Personal: avatar upload preview/replace/remove (object URLs), verify-button demo notices, save/cancel with validation.
- Security: password show/hide + strength + matching validation, change-password demo success, logout-all-devices modal, delete-account danger modal.
- Notifications: working toggles, locked essential switches, save success notice.
- Help: FAQ accordion, mailto/WhatsApp contact links, report form validation + demo submission feedback, attachment filename display.
- Modals: Escape/backdrop close, scroll lock, initial focus, labelled dialogs. Every button either navigates, toggles local state, opens a modal, downloads a sample file, or shows an explicit demo notice — none is a dead control.

---

## 9. Features requiring future backend integration

1. **Auth guard/session (Supabase Auth):** protect `/account/*`, current-user fetch; replace mock student with the session profile; wire Log Out (sidebar + “all devices”) to real sign-out/revocation; password change to `supabase.auth.updateUser`.
2. **Profile persistence (Supabase `profiles` table + RLS):** Personal Information + Academic Profile reads/writes (incl. avatar storage bucket); email/phone verification flows (replace demo badges/buttons). Suggested columns mirror `MockStudent`.
3. **Learning data APIs:** stats, drills, assignments, recent activity endpoints (replace `MOCK_*` arrays; keep shapes).
4. **Subscription backend:** plan entitlements from the central plan table (server-side price lookup), status lifecycle (Active/Pending Payment/Payment Failed/Expired/Cancelled/Pending Cancellation), upgrade/cancel endpoints + renewal handling. Cancellation/access-until-period-end must be enforced server-side.
5. **Payments:** Razorpay order creation + signature verification + webhooks (see `subscription.md` §11); real `payments`/`invoices` records to replace mock transactions and sample downloads (or signed invoice URLs).
6. **Notifications:** persisted preferences table + delivery pipeline (email/push); essential-message policy enforced server-side.
7. **Support tickets:** report-a-problem endpoint + attachment upload (currently demo-only, nothing stored).
8. **Delete account:** server-side deletion/anonymisation flow behind the existing confirmation UX.

Integration seam: pages import data only from `lib/account-mock-data.ts` and plan config from `lib/subscription-plans.ts`; forms keep local draft state with explicit Save/Cancel. Swap the mock exports for API calls and the UI stays intact.

---

## 10. Assumptions & incomplete functionality

- **Mock signed-in student:** Vipin Sharma (Class 10 · CBSE · 2026–27) with an Active Foundation subscription, 4 sample payments (3 Successful, 1 Failed), filtered-empty states stand in for “no activity/no transactions”; stats are never zeroed by filters (they are account totals in this demo).
- **Pricing discrepancy resolved in favour of the existing site:** brief table ₹99/₹149/₹199 vs current central config ₹99/₹129/₹149 (approved pricing cards). Restriction “do not change existing subscription pricing” wins; account pages read `lib/subscription-plans.ts` directly. Reconcile the brief/site mismatch separately if prices change.
- **No route guard:** `/account/*` renders without login (frontend-only). Normal login success redirects to `/account`; subscribe-origin login still returns to Review (04). Hardening (guards, RLS) is Phase-2 backend work.
- **Demo-only actions** (labelled in UI): avatar upload preview, verify-email/phone buttons, password change, logout-all-devices, delete account, invoice downloads, notification saves, report-a-problem submission, subscription cancellation (→ Pending Cancellation state only).
- **Dates/labels** in mock data are display strings (e.g. member-since, last login); table dates are ISO and formatted with `en-IN`.
- **Accessibility:** semantic landmarks (`nav`/`main`/`aside`), labelled controls, `aria-current="page"`, switch/dialog/accordion ARIA, visible focus rings (global), text labels on all statuses. A full WCAG 2.2 AA audit (contrast in both themes, screen-reader pass) is still pending — the site is currently forced light-theme.
- **Not built:** user-profile page at `/profile` (superseded by `/account` overview — login redirect updated accordingly), charts/graphs (intentionally omitted per brief), edit-email-to-new-address flow (email is editable in the demo form only).

---

## 11. Testing

- `npm run lint` — pass.
- `npm run build` — pass; routes generated: `/account` + 8 sub-routes (plus existing `/login`, `/subscribe`).
- Manual route/interaction checks (code-traced): sidebar active states per route, academic save/cancel/dirty + subject pruning, learning filters/sort/empty state, subscription cancel modal → Pending Cancellation, payment filters/modal/sample-invoice download, avatar preview/remove, password validation + strength, locked notification toggles, FAQ accordion, report-form validation, mobile chip nav at small widths. Live browser QA against a running dev server is recommended before release.

---

## 12. Design refresh — 2026-12-17 (reference settings layout)

Restyled all account screens to the reference “settings/profile” design (flat sidebar, breadcrumb top bar, white detail cards) without changing routes, data, or behaviour:

- `app/account/layout.tsx` — flat white sidebar (border-right, sticky full-height) on a light-grey canvas; `AccountTopBar` breadcrumb (“My Account / ‹Page›”, sticky under the site navbar).
- `AccountSidebar` — sentence-case group headings, outline icons, active item = soft grey pill (`bg-surface-muted`). No brand/identity header in the sidebar (site navbar carries the logo; student identity lives in page content). `AccountMobileNav` likewise chips-only, active chip softened to match.
- `AccountSectionHeading` — sentence-case semibold (was uppercase micro-labels).
- New `AccountCard` + `DetailRow` (`app/components/account/AccountCard.tsx`) — white cards with heading/action row and dashed label/value rows.
- Overview (`AccountOverviewPage`) — large avatar hero with amber `BadgeCheck` + email, then Personal details / Academic / Learning / Subscription / Recent Activity / Quick Navigation as stacked cards. The “My Account” heading + description were removed from this page in the same refresh (breadcrumb top bar only; hero name is the page `h1`).
- Remaining pages card-ified consistently: Academic + Personal forms, Security sections (hr separators removed), Learning/Payment filters + tables, Subscription current-plan card, Notifications section cards, Help contact/report cards. Mobile behaviour and all interactions unchanged.
- My Courses added to the account section (`/account/my-courses` + Overview card + sidebar/breadcrumb nav); enrolment handled by the multi-step `/enroll` flow (`course-enrolment.md`). Sidebar brand/identity header and Overview “My Account” heading/description removed; mobile pills and all status badges use `rounded-md`; sidebar Log Out is red-bordered/tinted; Available Plans section removed from My Subscription.
