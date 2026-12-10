# Pilot Report — Class 9 PDF → MDX faithful conversion (3 documents)

Date: 2026-12-09. Scope: pilot only (per master-task §13). Bulk conversion NOT started.

## 1. Existing project architecture (master-task §16.1)

- **Next.js 16.4.3 (App Router) + React 19 + Tailwind CSS v4.** No MDX runtime, no KaTeX/MathJax.
- **Content source of truth:** `Frontend/directory/` — `directory/class-9/<resource>/<subject>/<chapter>.mdx`
  (8 resources incl. `poem-explanations`; 5 subjects incl. `hindi`). Custom dependency-free parser
  `lib/content/mdx.ts` supports: intro, `##`/`###`, paragraphs, ordered/unordered (+nested) lists,
  tables, ` ```formula:Label ` fences, ` ```stanza `, ` ```keys `, `Q:`/`A:` blocks (with `{demo}` and
  MCQ options), `> [!TIP|NOTE|WARNING]` callouts, `## Frequently asked questions` → page FAQs.
- **Rendering:** `app/components/resources/ContentRenderer.tsx` (+`RichText` for `**bold**`, `TableOfContents`,
  `WorksheetPaper`). Math previously rendered as code-styled text; **no image support existed**.
- **Routing:** `app/[classSlug]/[subject]/[resource]/[chapter]/` (+ worksheet sub-pages). Sitemap
  (`app/sitemap.ts`), robots (`app/robots.ts`), SEO (`lib/seo.ts`) are automatic from `directory/`.
- **Validation:** `npm run validate-content` (frontmatter, ids, slugs, availability matrix
  `directory/_availability.json`). Design system: `design.md` (navy/amber, GT Walsheim + Inter).

## 2. Pilot documents (overwrite-with-PDF-truth, as instructed)

| # | Source PDF | Target MDX (same slug/URL, overwritten) | Type coverage |
|---|---|---|---|
| 1 | `Study Material/class_9/maths/NCERT Solutions/Chapter - 1.pdf` (9 pp, text) | `directory/class-9/ncert-solutions/mathematics/orienting-yourself-the-use-of-coordinates.mdx` | Maths: coordinates, subscripts D₁R₁B₁B₂, √61, ZN², × ÷ − |
| 2 | `Study Material/class_9/science/notes/Cell.pdf` (11 pp, text) | `directory/class-9/notes/science/cell-the-building-block-of-life.mdx` | Science: hierarchy, nested lists, formula cards, μm, × |
| 3 | `Study Material/class_9/social_science/Notes/Democracy.pdf` (9 pp, text) | `directory/class-9/notes/social-science/democracy.mdx` | Text-heavy: deep hierarchy (##/###), nested lists, dates/Articles |

Page URLs (unchanged, already live slugs):

- `/class-9/mathematics/ncert-solutions/orienting-yourself-the-use-of-coordinates`
- `/class-9/science/notes/cell-the-building-block-of-life`
- `/class-9/social-science/notes/democracy`

## 3. What the pilot fixed vs the previous MDX

The pre-existing files contained the same text but with conversion damage:

- Maths: sub-questions `(i)–(iv)` were merged into single Q/A blocks; answer bullets were inlined
  (`- … - …`) instead of lists; question numbering was lost. Rewritten so **each sub-part is its own
  `Q:`/`A:` block** with original numbering preserved (`Q1 (i)`, `Q3 (ii)` …).
- Cell/Democracy: orphan line-fragments from PDF line-wrapping stood as separate paragraphs
  (e.g. `race, caste, sex or place of birth.`); hierarchy was flattened (`##` everywhere, `###` never
  used); `How to Study Cells?`, `Mitosis`/`Meiosis` were plain text. Fragments merged back into their
  bullets; true subsections demoted to `###` (Mitosis/Meiosis; Principles children; democracy Types/
  Countries/Panchayats/Challenges children).
- Fabricated intro line (`Revision-ready notes for …`) removed — not in source. `## Detailed Notes`
  removed — not in source.
- PDF text-extraction ligature errors corrected to the intended glyphs (`diƯerence`→`difference`,
  `oƯ`→`off`, `suƯicient`→`sufficient`, `post oƯice`→`post office`, `EƯect`→`Effect`, etc.).
- Defined terms given `**bold**` emphasis (the PDF's own emphasis); `• ` answer bullets used so the
  renderer outputs real `<ul>` inside answers; standalone display equations use ` ```formula: ` cards.

## 4. Verification (page-by-page, source text extracted with pdf-parse, all pages)

- Full source text of all 29 pilot pages extracted and compared section-by-section against the new MDX.
- Sequence, headings, bullets (incl. `o`-level nesting), Q/A numbering, and all numeric/math tokens
  preserved. Spot-checked tokens in rendered HTML (HTTP 200 on all 4 pages): `ZN = √61`, `D₁R₁`,
  `(0.5, −6)`, `11.5 − 8`, `Total magnification = 10X × 10X = 100X`, `5,000 μm ÷ 25 = 200 μm`,
  `Contact inhibition`, `Jethipura Gram Panchayat`, `Article 368`, `Lok Nayak`, both SVG `src`s.
- **No tables in any pilot source** (verified: no tabular data; `Table 2.1/2.2` are text references only).
- **No embedded content diagrams in any pilot source** (verified at PDF-object level: the only images
  are one 192×146 grayscale + one 192×146 RGB graphic per page = header/footer branding, not content;
  zero Form XObjects, zero JPEGs, zero vector figures). Room-layout figures (maths Fig. 1.5),
  microscope/cell diagrams and the size-scale figure are *referenced by the text but not embedded* —
  reference sentences preserved verbatim; flagged below, not silently dropped.
- Ligature scan (`Ư|ﬁ|ﬂ|�`) over `directory/class-9`: zero matches.

## 5. Renderer extension (approved code change, no design change)

- `types/content.ts`: added `{ type: "figure"; src; alt; caption? }` to `ContentBlock`.
- `lib/content/mdx.ts`: parses standalone `![alt](src)` / `![alt](src "caption")` lines.
- `app/components/resources/ContentRenderer.tsx`: renders `<figure><img loading="lazy"><figcaption?>`
  (plain `<img>` — source aspect ratios must never be cropped; SVGs gain nothing from next/image;
  eslint rule disabled with justification comment).
- `directory-structure.md`: one syntax-table row documenting the figure block.
- Assets: `public/resources/class-9/science/describing-motion-around-us/{distance-time-graph,velocity-time-graph}.svg`
  (copied byte-identical from `Study Material/.../science/notes/`), wired into
  `notes/science/describing-motion-around-us.mdx` at the matching sections — proves end-to-end image
  rendering (both SVGs verified present in rendered HTML).
- **KaTeX evaluated and deferred:** all Class-9 math in pilot sources is representable in Unicode
  (² ₁ √ × ÷ − ± ° μ); formula cards + Unicode are faithful and readable on mobile with zero new
  dependencies. KaTeX remains the documented upgrade path if complex stacked notation appears in bulk.

## 6. Known source quirks (preserved as-is, not "corrected")

- Maths PDF header says `CLASS – X` (should be IX) — page chrome, not reproduced in MDX.
- Democracy PDF header says `CHAPTER - 6`; registry number is 11 — header not reproduced.
- `social_science/Notes/Managing you Personal Finances.pdf` and `Resistance and Resillience.pdf`
  contain typos in their *filenames*; chapter mapping uses correct registry spellings.

## 7. Requires manual correction / follow-up (nothing hidden)

1. Pilot PDFs reference figures not embedded in the files (maths room layout Fig. 1.5; cell/microscope/
   size-scale diagrams; SEM leaf image). If original figure files exist elsewhere, extract → `public/`
   → `![…]` at the preserved reference points.
2. `science/Question Bank (No upload)/Chapter - 1.pdf` — source folder says "No upload"; excluded.
3. `maths/Chapter - 2/exercise 2.6 question 1 part i–v` are extension-less **PNG scans** (≈1.1–1.3 MB);
   bulk conversion needs OCR + visual verification (low math-OCR confidence expected).
4. `english/NCERT Book/iebe104–108.pdf` (3.5–4.7 MB) and `english/.../*.pdfs.pdf` (double extension,
   likely corrupt/duplicate of `Believe in yourslef.pdf`) need triage in bulk.
5. `distance-time-graph` / `velocity-time-graph` source files have no extension; renamed to `.svg`
   on copy (content verified `<svg …>`).
6. Bulk chapter mapping still required: science NCERT Ch.1–13 (old-vs-new numbering unconfirmed),
   social Important Questions Ch.1–9 old numbering → 15 registry chapters, all english/hindi titles.

## 8. Dependencies & checks

- **Zero new project dependencies.** Text extraction used `pdf-parse@1.1.1` installed in
  `C:\Users\vnnaw\AppData\Local\Temp\opencode-pdf` (outside the repo; extraction scripts + full
  source-text dumps kept there for the bulk phase).
- `npm run validate-content` ✅ (233 files, 209 published, ids unique, availability matrix OK)
- `npx tsc --noEmit` ✅ · `npx eslint` on touched files ✅ (0 errors, 0 warnings after justification)
- `npm run build` ✅ exit 0 (second attempt; first attempt was stopped by the repo's own
  Next.js **SecurityFatalError** advisory gate, a pre-existing condition unrelated to this change —
  see note below). Rendered-HTML checks ✅ (status 200, markers present, 27 real `<ul>` on maths page).

## 9. Status taxonomy (master-task §16)

- Converted + verified: **5 items** (3 pilot MDX + 2 wired SVGs).
- Converted but requiring verification: **0**.
- Failed: **0**.
- Not processed: **137** (see `manifest.json` — every item has subject/resource/target mapping or a
  concrete triage note; originals untouched).
