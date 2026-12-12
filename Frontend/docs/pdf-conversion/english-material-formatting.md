# English Material Formatting (Class 8 onwards)

Reference implementation: `Frontend/directory/class-9/{notes,important-questions,poem-explanations}/english/`
(all committed, published). This document records the exact conventions so future
English conversions (any class) follow the same shape.

## 0. Source of truth

- The original PDF is the single source of truth. Preserve wording, sequence,
  numbering, tables and verse; no summaries, rewrites or invented content.
- Render every PDF to page images first (`pdfrender/render.js`, scale 1.75) and
  transscribe **from the images**. Text extraction (`extract.js`) is a scaffold
  only — it garbles `fi`/`fl` ligatures (`diƯicult`, `oƯice`) and drops layout.
- Never modify or delete original PDFs. Record suspected source errors in the
  manifest notes; reproduce the content as-is.
- No PDF viewers/embeds/screenshots on site; native MDX only.

## 1. Chapter registry (`directory/class-N/_class.json`)

- One registry chapter per distinct textbook text. A source "Unit" containing a
  story + drama + poem becomes **three** chapters (Class 8 Unit 1 precedent:
  `the-wit-that-won-hearts`, `wit-and-wisdom-drama`, `wit-and-wisdom-poem`).
- Chapter numbers follow source UNIT order; within a unit, alphabetical by title
  (ignoring leading A/The), except an explicit textbook sequence (story → drama
  → poem) which is preserved.
- Chapters with at least one converted file are `published`; resources without a
  source PDF simply have no file (no stubs, no coming-soon text).
- Remove phantom registry chapters that have no source PDFs and no files.

## 2. Frontmatter (all three resources)

```md
---
id: c8-eng-notes-<slug>      # c8-eng-imp-<slug> / c8-eng-poem-<slug>
chapter: <slug>
title: <Title>: Chapter Summary        # : Important Questions / : Poem Explanation
description: Class 8 English <notes|important questions|poem explanation> on <Title> with exam-focused explanations and practice.
status: published
updatedAt: 2026-12-12
---
```

- `id` pattern: `c<class>-eng-<notes|imp|poem>-<slug>` (globally unique).
- Title uses a colon separator, never an em dash (`Wit and Wisdom Drama:
  Important Questions`). No `—` anywhere in registry chapter names, MDX
  frontmatter titles/descriptions, intros or `##` headings — body Q/A text and
  verse punctuation are faithful source reproductions and keep their characters
  (including the `— True` quiz verdicts and poem dashes).

## 3. Notes (`notes/english/<slug>.mdx`, from `Summary/` PDFs)

Intro line (verbatim pattern):

```md
Revision-ready notes for <Title>. Read the key ideas, then test yourself with the checkpoints.
```

Body (source structures vary — keep whichever the PDF uses):

- Numbered source sections → `## 1. Title`, `## 2. Title`, … with prose paragraphs.
- Flowing single-prose summaries → section-less prose paragraphs.
- People/character sections → `## 2. Important People` (or `Characters`) with
  `## A. Name` sub-heads and `- ` bullet points.
- Theme sections → `## 3. Important Themes` with `## Theme Name` sub-heads + paragraph.
- `Central Idea:` / `Moral:` / `Main takeaway:` closings → `## Central Idea`,
  `## Moral`, `## Main takeaway` sections.
- `` value-list bullets → `- ` bullets.
- Variants observed (do NOT normalise away): `Important Points for CBSE
  Examination` (mixed `## N.` / `1.` items — reproduce as-is),
  `Important CBSE Questions to Prepare` (`1.` list), `CBSE Exam Focus`.
- Never invent Word Meanings / Stanza Summaries the source does not have.

## 4. Important Questions (`important-questions/english/<slug>.mdx`, from `Question Answers/` PDFs)

No intro paragraph — the file starts directly with the first `##` section
(the old `Complete question bank … Tap any question …` line was removed
Dec 2026 for a clutter-free page).

Rules:

- `Q1.` → `Q: 1.` on its own line; `Answer:` → `A:` on its own line, blank line
  between blocks. Continuous numbering `1.` per file, even when the source
  restarts numbering in each section.
- Keep source section headings as `## A. Very Short Answer Questions (1 Mark)`,
  `## B. …`, etc. (with letter prefix when the source has one, without when it
  doesn't). Sections with no Q/A (`True or False`, `Word Meanings`,
  `Give Reasons`) keep their heading; True/False items stay a `1.` numbered
  list (`1. Statement — True`); `Word Meaning` two-column runs become real
  markdown tables (header + separator row required).
- Reference-to-context `(a)/(b)/(c)` sub-parts stay inside ONE `Q:`/`A:` block:
  the extract + sub-questions in `Q:` as **bare `(a)` option lines** (the parser
  captures consecutive `(a)` lines as MCQ options and the renderer stacks them
  in a grid — never prefix them with `•`, which would orphan them into a plain
  paragraph), each sub-answer as a `• (a) …` bullet line inside `A:` (the
  renderer turns consecutive `•` answer lines into a real bullet list).
- Closing `Exam preparation note:` paragraphs are kept as closing prose.
- Do NOT reproduce the class-9 `twin-melodies` artifact (`- question` +
  `Answer:` appendix lines); convert such leftovers into proper `Q:`/`A:` blocks.

## 5. Poem Explanations (`poem-explanations/english/<slug>.mdx`, from `Poem Explaination/` PDFs)

Intro line (verbatim pattern):

```md
Stanza-by-stanza explanation of <Title>: meanings, devices and exam takeaways.
```

Per stanza (both source styles map onto this one shape):

```md
## Stanza 1 [– subtitle as in source]

```stanza
<verse lines exactly as printed>
```

## Line-by-Line Explanation

**<exact line text>**

<explanation paragraph>

## Stanza Summary      (only if the source has one)

## Word Meanings        (only if the source has one)

- word - meaning
```

- Source `Line N – "quote"` / `N. line` items → `**bold line**` + paragraph
  (class-9 shape). Never invent summaries/meanings the source lacks.
- `Poet: X` header → `**Poet:** X` line after the intro.
- Closing `Central Idea` / `Moral / Message` → `##` sections. Source spelling
  `Explaination` is a header typo — not reproduced.
- ````stanza` fenced blocks are renderer-supported; verse text inside is literal.

## 6. Parser hazards (ContentRenderer / validator)

- Inside `A:` answers, lines starting with `- `, `N. ` or `N) ` break the answer
  block — use `• ` bullets and keep each `Q:` on one line.
- Standalone `- ` bullets and `1.` lists OUTSIDE answers are safe.
- Tables need a header row + `| --- |` separator row.
- Quotes/apostrophes: use the source's characters; curly quotes are fine.

## 7. After writing files

1. `Frontend/directory/class-N/_class.json`: add chapters, flip converted ones
   to `published` (subject `published` once it has live chapters).
2. `npm run validate-content` (232+ files, ids unique, availability matrix —
   english allows `notes`, `poem-explanations`, `important-questions`,
   `worksheets` in any class).
3. `npx tsc --noEmit`, `npm run lint`.
4. Production `npm run build` (retry once if the pre-existing Next.js
   SecurityFatalError advisory gate trips).
5. Rendered-HTML spot checks: HTTP 200, all Q blocks / stanzas present, bold
   answers, no stub text.
6. Update `docs/pdf-conversion/manifest.json` (mark `converted-verified` with
   chapter/target + source-error notes).

## 8. Class 8 source quirks recorded (Dec 2026, reproduced not fixed)

- `Summary/1. The wit that won hearts.pdf` header says `CLASS – X` (should be VIII).
- `Question Answers/The with that won hearts…pdf` filename typo (`with` for `wit`); content header correct.
- QA `The-case-of-the-fifth-world` header says `FIFTH WORD`; summary says `FIFTH WORLD`.
- `The magic brush of dream` vs `dreams` varies between PDFs.
- `Somebody's Mother` QA header tags it `UNIT – 2 - Story` although a
  line-by-line poem explanation also exists for it.
- Harvest Hymn poem spells the creator `Bramha` throughout.
