# Course Section Redesign — Horizontal Course Directory

Date: 17 December 2026
Scope: every course/batch listing section across the Hustle Learning website.
Reference direction: minimalist editorial directory — large typography, thin
horizontal separators, column-aligned information, generous whitespace, no
individual cards/shadows/decorative elements.

## Course sections identified

| # | Section | Route(s) | Previous component |
|---|---------|----------|--------------------|
| 1 | Popular Courses ("Batches by class") | Home `/` | `ClassHubCard` slider/grid + separate "coming soon" banner |
| 2 | Courses by class (top listing) | `/courses` | `ClassHubCard` slider/grid + coming-soon banner |
| 3 | Subject courses per class | `/courses/class-6` … `/courses/class-10` (rich + fallback layouts) | `SubjectCourseCard` grids (×2 in `app/courses/[courseClass]/page.tsx`) |
| 4 | Upcoming programmes (Class 11, Class 12, JEE, NEET) | Shown inside sections 1–2 | Amber banner strip ("More classes on the way — coming soon") |

## Components and routes modified

- **New:** `app/components/CourseDirectory.tsx` — reusable horizontal directory
  (see architecture below).
- `app/components/class-courses.ts`
  - Added `UPCOMING_COURSES` (Class 11, Class 12, JEE Main/Advanced, NEET —
    coming soon, no links).
  - Added `classHubDirectoryItems()` — maps existing `CLASS_HUB` data +
    upcoming courses to directory items (no new course data invented).
  - Added `subjectCourseDirectoryItem(course)` — maps existing
    `ClassCourse` data (title, prices, enrol href) to a directory item.
- `app/pages/Home/PopularCourses.tsx` — card slider + coming-soon banner
  replaced by one `CourseDirectory` (live rows + coming-soon rows). Section
  heading and "View all courses" link unchanged.
- `app/pages/CoursesPage.tsx` — top card slider + banner replaced by the same
  `CourseDirectory`. Everything below (by-class editorial sections, subjects,
  why/steps/FAQs, aside) unchanged.
- `app/courses/[courseClass]/page.tsx` — both `SubjectCourseCard` grids
  (rich layout + fallback layout) replaced by `CourseDirectory` rows with
  price and Enroll Now actions. All other page content unchanged.
- **Deleted:** `app/components/ClassHubCard.tsx`,
  `app/components/SubjectCourseCard.tsx` (no remaining references).

## New component architecture

`CourseDirectory` (`app/components/CourseDirectory.tsx`) renders a
`<ul>` of rows separated by `border-t` hairlines (wrapper closes with
`border-b`). Each item:

| Column | Content |
|--------|---------|
| 1 | Identifier (e.g. `06`, `11`; empty for JEE/NEET), large display type |
| 2 | Title (hover turns amber-700), subjects line (plain text, no pills), description |
| 3 | Status (Live / Coming soon, amber dot + uppercase label) and/or price block |
| 4 | Action — "Explore →" / "Enroll Now →" text link with sliding arrow |

- Live/linked rows are a single `<Link>` covering the whole row
  (accessible `aria-label` preserved from the old cards); coming-soon rows
  render as plain `<div>` with no link.
- Prices (subject courses only, from existing data): monthly price bold,
  yearly price muted underneath — same values as the old cards
  (`formatINR`).
- Hover: title turns `accent-700`, arrow translates 4px right. Focus uses
  the site-wide `:focus-visible` outline. No icons/badges/shadows on rows.

## Responsive behaviour

- **Desktop (≥1280px):** four columns — identifier, title/subjects/description,
  status/price (right-aligned), action.
- **Tablet (768–1279px):** same four columns with tighter gaps; description
  wraps within its column.
- **Mobile (<768px):** identifier, title/subjects/description stack in the
  middle column; status/price move under the description; the action becomes
  an arrow-only button on the identifier line. No horizontal scrolling.

## Sections intentionally left unchanged

- **Pricing page "Online Batch Classes"** (`PricingPage.tsx`): a single
  editorial programme section (image + pricing box + link), not a listing —
  no course cards to replace.
- **Home "Personalised Learning"** (`OneOnOneClasses.tsx`): tutoring service
  cards (home/online tutors), not course/batch listings.
- **Home pillars** (`WhoWeAre.tsx`): feature/pillar cards, one of which links
  to batches — not a course listing.
- **`/courses` editorial sections** (by-class paragraphs, subjects list,
  why/steps/FAQs): text content, not cards; left as supporting content under
  the new directory.
- **JEE/NEET landing pages** (`/jee`, `/neet`): study-material tracks with no
  course cards; JEE/NEET batch availability is represented by the
  coming-soon directory rows.
- Excluded per brief: study-material cards, subscription pricing cards
  (`PlanCard` unchanged), feature cards (`FeatureCard`, toolkit, drill
  audience cards), blog/news cards, testimonials.

## Testing and build results

- `npm run lint` — pass.
- `npm run build` — pass (rerun after final edits; see session log).
- Live checks (local production server):
  - Home "Popular Courses": directory rows for Classes 6–10 (Live) followed
    by Class 11 · Class 12 · JEE · NEET (Coming soon, no links).
  - `/courses`: same directory at the top of the main column.
  - `/courses/class-6`: subject rows with ₹499/- per month pricing and
    Enroll Now links to the existing `/enroll?class=…&course=…&plan=monthly`
    destinations (unchanged).
  - Former card components confirmed unreferenced after deletion.

## Follow-up revision (same day)

Per feedback on the first directory iteration:

- The large left numeral was replaced by a small bordered **class card**
  ("CLASS" label over the class number); the redundant "Class N" heading
  above the subjects was removed (subjects are now the first line, subject
  courses keep the subject name as their title).
- Subjects are not shown in the hub rows (pills and the plain text line
  were both removed per feedback).
- **Explore/Enroll action sits at the bottom-right** of each row.
- **Live status is a red badge at the top-right** (red background, white
  text, white dot); price sits below it on subject rows.
- **Coming-soon courses removed entirely** from the directory
  (`UPCOMING_COURSES` and its rows deleted; Class 11/12, JEE and NEET no
  longer appear in Popular Courses or `/courses`).

## Follow-up revision 2

- The red LIVE badge is now pinned to the **extreme top-right corner** of
  each directory row (absolute positioning), above the bottom-right
  Explore action; price (where present) stays in its own column below it.
- Subjects are not shown in the hub rows (pills and the plain text line
  were both removed per feedback).

## Revision: Popular Courses 70:30 split (home)

- `PopularCourses` is now a two-column editorial section at `lg`+:
  course directory (left, ~70%, vertical divider) and "The Hustle
  Advantage" panel (right, ~30%).
- The panel lists the five included features (Organised Study Material,
  Extended Question Bank, Weekly Assignments, Sample Papers, Drill Mode)
  as plain typographic rows — no icons/images, no heading/eyebrow/
  description — and starts level with the first directory row (the
  Popular Courses heading now spans the full width above the split).
  An earlier iteration had a Drill Mode showcase panel here; it was
  removed per feedback so no feature is repeated in the section.
- Below `lg` the sections stack: directory first, advantage below,
  separated by a horizontal rule; no vertical divider.

## Revision: subject listings back to cards

- **Per-class subject listings reverted to cards:** `/courses/[courseClass]`
  again uses `SubjectCourseCard` grids (component restored verbatim from
  before the directory change) in both the rich and fallback layouts. The
  horizontal directory remains only for the class-hub listings (home
  Popular Courses and `/courses` top section). The
  `subjectCourseDirectoryItem` helper was removed.
