# Hustle Learning — Course Enrolment Flow (Frontend)

> Technical documentation for the multi-step live-batch enrolment at `/enroll`.
> Mirrors the subscription flow (`subscription.md`); account/profile side is in
> `student-profile-frontend.md`. Update this file with every enrolment change.

---

## 1. Purpose & scope

- `/enroll` is a four-step enrolment experience for live online batch courses (Classes 6–10 catalogue in `app/components/class-courses.ts`): **01 Course → 02 Details → 03 Account (external `/login`) → 04 Review & Confirm**.
- Frontend UX + existing lead submission only. **No payment is taken** (payment integration is coming soon, as on the previous enrolment page): confirming submits an enquiry lead via the existing `submitLead()` service (`app/pages/Home/hero/lead-service.ts` → `/api/leads`, unchanged) and our counsellor confirms the batch on WhatsApp.
- No backend APIs created; no Supabase; no passwords collected or stored by `/enroll`.

## 2. Routes & deep links

| Route | Behaviour |
|---|---|
| `/enroll` | Multi-step flow (steps rendered in one page; internal index 2 = Account is external and never rendered). |
| `/enroll?class=class-10&course=class-10-mathematics&plan=yearly|monthly` | Preselects class/course/billing from course pages (`SubjectCourseCard`, course-class pages). URL values win over saved state; invalid ids are ignored. |
| `/enroll?step=review` | Return from `/login` after Step 02 → jumps to Review (04) when a course + student email are restored; param stripped only after Review is persisted (same StrictMode-safe pattern as `/subscribe`). |
| `/login?redirect=/enroll?step=review&email=…` | Step 02 “Continue to Account” target. `LoginPage.sanitizeRedirect` now allows same-origin `/subscribe*` **and** `/enroll*`; normal logins (no param) still go to `/account`. |

## 3. Steps

1. **Select course (`CourseSelection`)** — Class select (Class 6–10 groups), course radio **strips** for that class (subject + class, monthly/yearly prices, hover background, selected = navy tint + inset bar + check), Billing plan strips (**Monthly ₹499/month**, **Yearly ₹5,000/academic year** — prices from the course catalogue entry, currently uniform). Continue blocked until class + course chosen (inline errors).
2. **Student details (`EnrollStudentDetailsForm`)** — Full Name*, Email*, Mobile* (Indian 10-digit, reused validators), School/Institution and City optional, collapsible optional Parent/Guardian (name/mobile/email, validated only if filled). **Continue to Account** validates, persists synchronously, redirects to `/login` (see §2). **Back** → Step 01 with values preserved.
3. **Account (external)** — no in-flow page. Existing `/login` (login/register tabs, email prefill) returns to `/enroll?step=review` on success.
4. **Review & Confirm (`EnrollReview`)** — Student summary, Course summary (title, class, billing plan, **Total payable** from catalogue price), “Included in every batch” features (existing pricing-page batch copy), consent checkbox (contact on WhatsApp/call + Terms/Privacy links, required), CTA **“Confirm Enrolment – ₹499/-”** (dynamic). Confirm calls `submitLead({ name, whatsapp: mobile, email, classLevel, service: "online-classes", slideId: courseId, source: "enroll:<courseId>:<monthly|yearly>" })`. Success → confirmation view (course/amount recap, **View My Courses** → `/account/my-courses`, Browse Courses) and persisted enrolment state is cleared. Failure → inline error, retry without losing entries. Copy states payment is coming soon and no payment is taken now.

Progress: shared numbered stepper (`SubscriptionProgress` with enrolment labels Course/Details/Account/Review, `ariaLabel="Enrolment progress"`); backward clicks only (Account node non-clickable); forward only via validated Continue.

## 4. State (`app/components/enroll/EnrollContext.tsx`)

```ts
{
  classSlug: string | null,          // "class-6"…"class-10"
  courseId: string | null,           // catalogue id, e.g. "class-10-mathematics"
  billingPlan: "monthly" | "yearly", // default "monthly"
  student: { fullName, email, mobile, institution, city },
  guardian: { name, mobile, email },
  account: { mode: "login" | "register" },
  submission: { status: "not_started" | "submitting" | "submitted" | "failed" },
  step: 0 | 1 | 2 | 3,               // 2 = external Account, never rendered
}
```

- `selectedCourse`/`price` are derived from the catalogue (`getAllClassCourses()`), never stored separately. Changing class clears an out-of-class course; choosing a course sets its class.
- Persistence: `sessionStorage["hl-enroll-state-v1"]` (non-sensitive only; passwords never enter this state). Exported `persistEnrollState(state, step)` writes synchronously before the Step 02 login redirect and during hydration; refresh restores step 01/02 (legacy step 2 normalizes to Details).
- URL preselect (§2) is applied over restored state on mount.

## 5. Summary panel & layout

`EnrollLayout` mirrors the subscription layout: centered 1050px, desktop two columns (form + full-height summary card with “Included in every batch” pinned at the bottom), mobile single column with collapsible summary. Summary shows selected course, billing plan, subject, total payable, and the alternate-billing hint.

## 6. Profile integration

- **`/account` Overview** — “My Courses” card lists enrolled courses (demo) with billing/price/progress + View My Courses / Enroll links.
- **`/account/my-courses`** — enrolled courses detail page (demo records from `MOCK_ENROLLED_COURSES` in `lib/account-mock-data.ts`, resolved against the catalogue): status, billing, enrolled date, progress bar, Continue Learning / Study Material links, Enroll CTA.
- New enrolments confirmed here are lead submissions only — they do **not** yet write into the mock enrolled list (future backend: create enrolment row on verified lead/payment and render it here).

## 7. Validation

Reuses `lib/subscription-validation.ts`: full name (required, 2–80 chars), email (required, format), Indian mobile (required, normalized, 6–9 start); guardian fields validated only when filled. Course step: class + course required. Review: consent required before submit. Errors inline (`role="alert"`); no generic alerts.

## 8. Limitations & future work

- Payment: none taken; confirmation = lead submission to the existing `/api/leads` sink (503 surfaces an inline “storage not connected” error, as before).
- Auth: relies on the existing `/login` pending behaviour (see `subscription.md` §12); enrolment records are not tied to a real user yet.
- Enrolled-courses profile data is mock (`MOCK_ENROLLED_COURSES`); wire to enrolment/subscription backend records later.
- Roadmap: Supabase Auth session gate → persist enrolment on confirm → Razorpay order/verify (existing course prices server-side) → enrolled list from DB.

## 9. Change log

| Date | Change |
|---|---|
| 2026-12-17 | `/enroll` redesigned from single-page lead form to the subscription-style multi-step flow (Course → Details → external `/login` → Review & Confirm), preserving `?class=&course=&plan=` preselects and the existing `submitLead` backend call on confirm. Added Enrolled Courses to the student profile (`/account/my-courses` + Overview card). `LoginPage` redirect sanitizer extended to `/enroll*`. |
