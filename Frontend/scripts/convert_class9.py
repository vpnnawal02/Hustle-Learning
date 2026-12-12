#!/usr/bin/env python3
"""Convert Class 9 Study Material PDFs to directory/ .mdx chapter files.

Source:  Study Material/class_9  (outside Frontend/)
Target:  Frontend/directory/class-9/<resource>/<subject>/<chapter>.mdx

- Skips: english/NCERT Book, science/Question Bank (No upload), empty worksheets,
  extensionless PNG/SVG assets, Hindi PDFs (broken font encoding -> draft placeholders).
- Faithful conversion: no invented answers. Q&A only from explicit Q/Answer pairs.
- Run:  py scripts/convert_class9.py  [--check-only]
"""
from __future__ import annotations

import pathlib
import re
import sys
import unicodedata

try:
    import pymupdf
except ImportError:
    print("ERROR: pymupdf not installed. Run: py -m pip install pymupdf")
    sys.exit(1)

FRONTEND = pathlib.Path(__file__).resolve().parent.parent
SRC = FRONTEND.parent / "Study Material" / "class_9"
OUT = FRONTEND / "directory" / "class-9"
TODAY = "2026-12-09"

CHECK_ONLY = "--check-only" in sys.argv
ONLY = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--only=")), None)

# ---------------------------------------------------------------- mappings

# (source subdir, subject slug, resource slug)
GROUPS = [
    ("english/Poem Explainations", "english", "poem-explanations"),
    ("english/Question Answers", "english", "important-questions"),
    ("english/Summary", "english", "notes"),
    ("maths/NCERT Solutions", "mathematics", "ncert-solutions"),
    ("science/NCERT Solutions", "science", "ncert-solutions"),
    ("science/notes", "science", "notes"),
    ("social_science/Important Questions", "social-science", "important-questions"),
    ("social_science/Notes", "social-science", "notes"),
]

RESOURCE_LABEL = {
    "notes": "Notes",
    "poem-explanations": "Poem Explanation",
    "important-questions": "Important Questions",
    "ncert-solutions": "NCERT Solutions",
}
ENG_NOTES_TITLE_SUFFIX = "Chapter Summary"  # per display-names override

ID_PREFIX = {
    ("english", "notes"): "c9-eng-notes",
    ("english", "important-questions"): "c9-eng-imp",
    ("english", "poem-explanations"): "c9-eng-poem",
    ("mathematics", "ncert-solutions"): "c9-mat-ncert",
    ("science", "notes"): "c9-sci-notes",
    ("science", "ncert-solutions"): "c9-sci-ncert",
    ("social-science", "notes"): "c9-sst-notes",
    ("social-science", "important-questions"): "c9-sst-imp",
}

# filename -> (chapter slug, chapter title, chapter number)
SCI = {
    "Exploration - Entering the world of secondary science.pdf": ("exploration-entering-secondary-science", "Exploration: Entering the World of Secondary Science", 1),
    "Cell.pdf": ("cell-the-building-block-of-life", "Cell: The Building Block of Life", 2),
    "Tissues in action.pdf": ("tissues-in-action", "Tissues in Action", 3),
    "Describing Motion Around Us.pdf": ("describing-motion-around-us", "Describing Motion Around Us", 4),
    "Exploring Mixtures and their separation.pdf": ("exploring-mixtures-and-separation", "Exploring Mixtures and Their Separation", 5),
    "How forces affect motion.pdf": ("how-forces-affect-motion", "How Forces Affect Motion", 6),
    "Work energy and simple machines.pdf": ("work-energy-and-simple-machines", "Work, Energy and Simple Machines", 7),
    "Journey Inside the atom.pdf": ("journey-inside-the-atom", "Journey Inside the Atom", 8),
    "Atomic Foundations of Matter.pdf": ("atomic-foundations-of-matter", "Atomic Foundations of Matter", 9),
    "Sound waves - characteristics and applications.pdf": ("sound-waves-characteristics-and-applications", "Sound Waves: Characteristics and Applications", 10),
    "Reproduction -  how life continues.pdf": ("reproduction-how-life-continues", "Reproduction: How Life Continues", 11),
    "Patterns in Life - Diversity and classification.pdf": ("patterns-in-life-diversity-and-classification", "Patterns in Life: Diversity and Classification", 12),
    "Earth as a system - Energy, Matter and Life.pdf": ("earth-as-a-system-energy-matter-and-life", "Earth as a System: Energy, Matter and Life", 13),
    "Chapter - 1.pdf": ("exploration-entering-secondary-science", "Exploration: Entering the World of Secondary Science", 1),
    "Chapter - 2.pdf": ("cell-the-building-block-of-life", "Cell: The Building Block of Life", 2),
    "Chapter - 3.pdf": ("tissues-in-action", "Tissues in Action", 3),
    "Chapter - 4.pdf": ("describing-motion-around-us", "Describing Motion Around Us", 4),
    "Chapter - 5.pdf": ("exploring-mixtures-and-separation", "Exploring Mixtures and Their Separation", 5),
    "Chapter - 6.pdf": ("how-forces-affect-motion", "How Forces Affect Motion", 6),
    "Chapter - 7.pdf": ("work-energy-and-simple-machines", "Work, Energy and Simple Machines", 7),
    "Chapter - 8.pdf": ("journey-inside-the-atom", "Journey Inside the Atom", 8),
    "Chapter - 9.pdf": ("atomic-foundations-of-matter", "Atomic Foundations of Matter", 9),
    "Chapter - 10.pdf": ("sound-waves-characteristics-and-applications", "Sound Waves: Characteristics and Applications", 10),
    "Chapter - 11.pdf": ("reproductio7n-how-life-continues", "Reproduction: How Life Continues", 11),
    "Chapter - 12.pdf": ("patterns-in-life-diversity-and-classification", "Patterns in Life: Diversity and Classification", 12),
    "Chapter - 13.pdf": ("earth-as-a-system-energy-matter-and-life", "Earth as a System: Energy, Matter and Life", 13),
}

SST = {
    "Understanding Social Science.pdf": ("understanding-social-science", "Understanding Social Science", 1),
    "Oceans.pdf": ("oceans-and-life", "Oceans and Life", 2),
    "Shaping of the Earth's Surface.pdf": ("shaping-of-earths-surface", "Shaping of the Earth's Surface", 3),
    "Life On Earth.pdf": ("life-on-earth", "Life on Earth", 4),
    "Atmosphere and climate.pdf": ("atmosphere-and-climate", "Atmosphere and Climate", 5),
    "Resistance and Resillience.pdf": ("resistance-and-resilience", "Resistance and Resilience", 6),
    "Early Humans and beginning of civilisation.pdf": ("early-humans-and-beginning-of-civilisation", "Early Humans and Beginning of Civilisation", 7),
    "Governance and public policy.pdf": ("governance-and-public-policy", "Governance and Public Policy", 8),
    "State and society up to 1000 CE.pdf": ("state-and-society-up-to-1000-ce", "State and Society up to 1000 CE", 9),
    "Managing you Personal Finances.pdf": ("managing-personal-finances", "Managing Personal Finances", 10),
    "Democracy.pdf": ("democracy", "Democracy", 11),
    "From Ideas to Startups.pdf": ("from-ideas-to-startups", "From Ideas to Startups", 12),
    "Elections.pdf": ("elections", "Elections", 13),
    "Building Blocks in Economics.pdf": ("building-blocks-in-economics", "Building Blocks in Economics: The Problem of Choice", 14),
    "The price puzzle. What drives the market.pdf": ("the-price-puzzle-what-drives-the-market", "The Price Puzzle: What Drives the Market", 15),
    "Chapter - 1.pdf": ("understanding-social-science", "Understanding Social Science", 1),
    "Chapter - 1(PART - II).pdf": ("oceans-and-life", "Oceans and Life", 2),
    "Chapter - 2.pdf": ("shaping-of-earths-surface", "Shaping of the Earth's Surface", 3),
    "Chapter - 2(PART - II).pdf": ("life-on-earth", "Life on Earth", 4),
    "Chapter - 3.pdf": ("atmosphere-and-climate", "Atmosphere and Climate", 5),
    "Chapter - 3(PART - II).pdf": ("resistance-and-resilience", "Resistance and Resilience", 6),
    "Chapter - 4.pdf": ("early-humans-and-beginning-of-civilisation", "Early Humans and Beginning of Civilisation", 7),
    "Chapter - 4 (PART-II).pdf": ("governance-and-public-policy", "Governance and Public Policy", 8),
    "Chapter - 5.pdf": ("state-and-society-up-to-1000-ce", "State and Society up to 1000 CE", 9),
    "Chapter - 5(PART - II).pdf": ("managing-personal-finances", "Managing Personal Finances", 10),
    "Chapter - 6.pdf": ("democracy", "Democracy", 11),
    "Chapter - 6 (PART II).pdf": ("from-ideas-to-startups", "From Ideas to Startups", 12),
    "Chapter - 7.pdf": ("elections", "Elections", 13),
    "Chapter - 8.pdf": ("building-blocks-in-economics", "Building Blocks in Economics: The Problem of Choice", 14),
    "Chapter - 9.pdf": ("the-price-puzzle-what-drives-the-market", "The Price Puzzle: What Drives the Market", 15),
}

MAT = {
    "Chapter - 1.pdf": ("orienting-yourself-the-use-of-coordinates", "Orienting Yourself: The Use of Coordinates", 1),
    "chapter - 2 solutions.pdf": ("introduction-to-linear-polynomials", "Introduction to Linear Polynomials", 2),
    "Chapter - 3.pdf": ("the-world-of-numbers", "The World of Numbers", 3),
    "Chapter - 4.pdf": ("exploring-algebraic-identities", "Exploring Algebraic Identities", 4),
    "Chapter - 5.pdf": ("up-and-down-round-and-round", "Up and Down, Round and Round", 5),
    "Chapter - 6.pdf": ("measuring-space-perimeter-and-area", "Measuring Space: Perimeter and Area", 6),
    "Chapter - 7.pdf": ("mathematics-of-maybe-introduction-to-probability", "The Mathematics of Maybe: Introduction to Probability", 7),
    "Chapter - 8.pdf": ("predicting-what-comes-next", "Predicting What Comes Next: Sequences and Progressions", 8),
    "chapter - 9.pdf": ("propositions-and-their-converses", "Propositions and Their Converses", 9),
    "chapter - 10.pdf": ("how-quantities-combine-understanding-data", "How Quantities Combine: Understanding Data", 10),
    "chapter - 11.pdf": ("the-world-of-algorithms", "The World of Algorithms", 11),
    "chapter - 12.pdf": ("quadrilaterals", "Quadrilaterals", 12),
    "chapter - 13.pdf": ("two-variables-one-line", "Two Variables, One Line", 13),
    "chapter - 14.pdf": ("math-of-space-surface-area-and-volume", "Math of Space: Surface Area and Volume", 14),
}

ENG_PROSE = {
    "How I taught my grandmother to read.pdf": ("how-i-taught-my-grandmother-to-read", "How I Taught My Grandmother to Read", 1),
    "The pot maker.pdf": ("the-pot-maker", "The Pot Maker", 2),
    "The winds of change.pdf": ("the-winds-of-change", "The Winds of Change", 3),
    "Vitamin - M.pdf": ("vitamin-m", "Vitamin M", 4),
    "The world of limitless possibilities.pdf": ("the-world-of-limitless-possibilities", "The World of Limitless Possibilities", 5),
    "Twin Melodies.pdf": ("twin-melodies", "Twin Melodies", 6),
    "Carrier of words.pdf": ("carrier-of-words", "Carrier of Words", 7),
    "Follow that dream.pdf": ("follow-that-dream", "Follow That Dream", 8),
    "A Carrier of words.pdf": ("carrier-of-words", "Carrier of Words", 7),
    "Follow that dream.pdf": ("follow-that-dream", "Follow That Dream", 8),
    # NOTE: source file mislabeled by author (header says Sea of Foliage,
    # body is Grandmother Q&A) — mapped by body content.
    "How I thought my Grandmother to read.pdf": ("how-i-taught-my-grandmother-to-read", "How I Taught My Grandmother to Read", 1),
    "The pot maker.pdf": ("the-pot-maker", "The Pot Maker", 2),
    "The world of limitless possibilities.pdf": ("the-world-of-limitless-possibilities", "The World of Limitless Possibilities", 5),
    "Twin Melodies.pdf": ("twin-melodies", "Twin Melodies", 6),
    "Vitamin M.pdf": ("vitamin-m", "Vitamin M", 4),
    "Winds of Change.pdf": ("the-winds-of-change", "The Winds of Change", 3),
    "A friend found in music.pdf": ("a-friend-found-in-music", "A Friend Found in Music", 21),
}

ENG_POEM = {
    "A sea of foliage girds our garden round.pdf": ("a-sea-of-foliage-girds-our-garden-round", "A Sea of Foliage Girds Our Garden Round", 9),
    "Always Belive in Yourself.pdf": ("always-believe-in-yourself", "Always Believe in Yourself", 10),
    "Bharat Our Land.pdf": ("bharat-our-land", "Bharat Our Land", 11),
    "I remember, I remember.pdf": ("i-remember-i-remember", "I Remember, I Remember", 12),
    "Music.pdf": ("music", "Music", 13),
    "Nine Gold Medals.pdf": ("nine-gold-medals", "Nine Gold Medals", 14),
    "The Lamplighter.pdf": ("the-lamplighter", "The Lamplighter", 15),
    "Weigh Your Words.pdf": ("weigh-your-words", "Weigh Your Words", 16),
    "Believe in yourslef.pdf": ("always-believe-in-yourself", "Always Believe in Yourself", 10),
    "Believe in yourslef.pdfs.pdf": ("always-believe-in-yourself", "Always Believe in Yourself", 10),
    "Bharat our land.pdf": ("bharat-our-land", "Bharat Our Land", 11),
    "Canvas of soil.pdf": ("canvas-of-soil", "Canvas of Soil", 17),
    "Gifts of Grace Honouring Our Vocations.pdf": ("gifts-of-grace-honouring-our-vocations", "Gifts of Grace: Honouring Our Vocations", 18),
    "I cannot remember my mother.pdf": ("i-cannot-remember-my-mother", "I Cannot Remember My Mother", 19),
    "Nine Gold Medals.pdf": ("nine-gold-medals", "Nine Gold Medals", 14),
    "Words.pdf": ("words", "Words", 20),
}

# PDFs whose body content belongs to a DIFFERENT chapter than the file's
# title/header (author mislabels). Never publish these under their filename's
# chapter — the academic team must supply corrected sources.
EXCLUDED_QA = {
    # Entire body is Follow That Dream (Ming) Q&A, not Pot Maker.
    "english/Question Answers/The pot maker.pdf",
}

FILE_MAP: dict[tuple[str, str], dict[str, tuple[str, str, int]]] = {
    ("science", "notes"): SCI,
    ("science", "ncert-solutions"): SCI,
    ("social-science", "notes"): SST,
    ("social-science", "important-questions"): SST,
    ("mathematics", "ncert-solutions"): MAT,
    ("english", "notes"): ENG_PROSE,
}


def eng_qa_map(filename: str) -> tuple[str, str, int]:
    if filename in ENG_PROSE:
        return ENG_PROSE[filename]
    if filename in ENG_POEM:
        return ENG_POEM[filename]
    raise KeyError(filename)


# ---------------------------------------------------------------- cleaning

LIGATURE_FIX = {
    "ﬀ": "ff",
    "ﬁ": "fi",
    "ﬂ": "fl",
    "ﬃ": "ffi",
    "ﬄ": "ffl",
    "ﬁ": "fi",
    "ﬂ": "fl",
    "\u01af": "ff",  # Ư private-use ligature for "ff"
    "\u2212": "-",
    "\u2013": "-",
    "\u2014": "-",
    "\u2026": "...",
    "\u00a0": " ",
    "\u200b": "",
    "\uf0b7": "- ",  # private-use bullet
    "\u2022": "- ",
    "\u25aa": "- ",
    "\u25cf": "- ",
    "": "- ",
}

SKIP_RES = [
    re.compile(r"^www\.hustlelearning\.in$"),
    re.compile(r"^(Notes|Solutions|Questions|Explaination)s?\s+by\s+Hustle\s+Learning$", re.I),
    re.compile(r"^\d{1,3}$"),
    re.compile(r"^(SCIENCE|MATHEMATICS|SOCIAL SCIENCE|ENGLISH|HINDI)$"),
    re.compile(r"^CLASS\s*[–-]\s*(IX|X)(\s*-\s*[A-Z ]+)?$"),
    re.compile(r"^(SUMMARY|NCERT Solutions|QUESTION ANSWERS|LINE-BY-LINE POEM EXPLAINATION)$", re.I),
    re.compile(r"^(MATHEMATICS|SCIENCE|SOCIAL SCIENCE)\s*[–-]\s*CHAPTER\s*\d+.*$", re.I),
    re.compile(r"^CHAPTER\s*[–-]\s*\d+(\s*\(.*\))?(\s*\(PART.*\))?$", re.I),
]

TITLE_SKIP_RES = [
    re.compile(r"^(CARRIER OF WORDS|A SEA OF FOLIAGE.*|FOLLOW THAT DREAM|HOW I TAUGHT.*|THE POT MAKER|THE WINDS OF CHANGE|THE WORLD OF LIMITLESS.*|TWIN MELODIES|VITAMIN.*M?|MUSIC|NINE GOLD MEDALS|BHARAT OUR LAND|I REMEMBER.*|THE LAMPLIGHTER|WEIGH YOUR WORDS|CANVAS OF SOIL|GIFTS OF GRACE.*|I CANNOT REMEMBER.*|WORDS|A FRIEND FOUND IN MUSIC|BELIEVE IN YOURSELF|A CARRIER OF WORDS)$", re.I),
    re.compile(r"^(EXPLORATION|CELL|TISSUES|DESCRIBING MOTION|EXPLORING MIXTURES|HOW FORCES|WORK.?ENERGY|JOURNEY INSIDE|ATOMIC FOUNDATIONS|SOUND WAVES|REPRODUCTION|PATTERNS IN LIFE|EARTH AS A SYSTEM|UNDERSTANDING SOCIAL SCIENCE|OCEANS.*|SHAPING OF.*|LIFE ON EARTH|ATMOSPHERE.*|RESISTANCE.*|EARLY HUMAN.*|GOVERNANCE.*|STATE AND SOCIETY.*|MANAGING.*|DEMOCRACY|FROM IDEAS.*|ELECTIONS|BUILDING BLOCK.*|PRICE PUZZLE|ORIENTING YOURSELF|INTRODUCTION TO LINEAR|THE WORLD OF NUMBERS|EXPLORING ALGEBRAIC|UP AND DOWN|MEASURING SPACE|MATHEMATICS OF MAYBE|PREDICTING WHAT|PROPOSITIONS|HOW QUANTITIES|THE WORLD OF ALGORITHMS|QUADRILATERALS|TWO VARIABLES|MATH OF SPACE).*$", re.I),
]


FOOTER_INLINE_RE = re.compile(
    r"\s*www\.hustlelearning\.in\s*\d*\s*(Notes|Solutions|Questions|Explaination)s?\s+by\s+Hustle\s+Learning\s*",
    re.I,
)
BYLINE_RE = re.compile(
    r"\s*\b(Notes|Solutions|Questions|Explaination)s?\s+by\s+Hustle\s+Learning\b\s*",
    re.I,
)


def fix_text(s: str) -> str:
    for k, v in LIGATURE_FIX.items():
        s = s.replace(k, v)
    s = FOOTER_INLINE_RE.sub(" ", s)
    s = BYLINE_RE.sub(" ", s)
    s = re.sub(r"\bwww\.hustlelearning\.in\b", " ", s)
    s = unicodedata.normalize("NFC", s)
    s = re.sub(r"[ \t]+", " ", s)
    return s.strip()


def plain(t: str) -> str:
    """Decision text: strip **bold** markers (font-aware extraction adds
    them; all structural checks run on the plain form)."""
    return t.replace("**", "").strip()


def is_skip(line: str) -> bool:
    t = plain(line.strip())
    if not t:
        return True
    return any(r.match(t) for r in SKIP_RES)


HEADING_RES = [
    re.compile(r"^(EXERCISE|STANZA|SECTION|PAUSE AND PONDER|THINK IT OVER|THINK AND REFLECT|END OF CHAPTER|LET'S RECALL|LET\u2019S RECALL)\b.*$", re.I),
    re.compile(r"^PART \d+:.*$"),
    re.compile(r"^\d+\.\s+[A-Z][^?]{2,48}$"),
    re.compile(r"^Stanza Summary$", re.I),
    re.compile(r"^Line-by-Line Explanation$", re.I),
    re.compile(r"^Word Meanings$", re.I),
    re.compile(r"^Central Idea$", re.I),
    re.compile(r"^Overall Summary$", re.I),
    re.compile(r"^Important (People|Themes|Points|Terms|CBSE Questions).*$", re.I),
    re.compile(r"^CBSE (Exam Focus|.*Examination)$", re.I),
    re.compile(r"^Key Takeaways?$", re.I),
]

QA_START_RE = re.compile(
    r"^(?:Question\s*\d+[.:]?|Q\s*\d*\s*[.:]|Q\d+\.)\s*(.*)$", re.I
)
LBL_RE = re.compile(r"^line-by-line explanation$", re.I)
STANZA_RE = re.compile(r"^STANZA\s+\d+$", re.I)


def norm_verse(s: str) -> str:
    """Canonical form for matching explanation lines back to stanza verses."""
    return re.sub(r"\s+", " ", s.strip()).strip(",;:.!?\"'“”")
NUMBERED_RE = re.compile(r"^(\d+)\.\s+(.+?)\s*$")
SUBPART_RE = re.compile(r"^\((i{1,3}|iv|vi{0,3}|vii|viii|ix|x|[a-z])\)\s*(.*)$", re.I)
ANSWER_RE = re.compile(r"^(?:Answer|Solution)\s*:\s*(.*)$", re.I)
OPTION_RE = re.compile(r"^\([a-eA-E]\)\s+\S.*$")
TERM_RE = re.compile(r'[.?!:]\s*["\'”’)\]]?$')
FRAG_END_RE = re.compile(
    r"\b(and|or|the|a|an|of|to|in|on|for|with|as|that|which|who|whom|whose|"
    r"where|when|while|is|are|was|were|be|been|being|by|from|at|into|through|"
    r"per|than|so|such|no|any|each|every|both|few|more|most|other|another|"
    r"some|what|how|why|do|does|did|can|could|will|would|shall|should|may|"
    r"might|must|have|has|had)\s*[\"'”’)\]]?$",
    re.I,
)


def _next_content(lines: list[str], i: int, n: int):
    j = i
    while j < n and (not lines[j].strip() or is_skip(lines[j].strip())):
        j += 1
    return j


def _is_struct(u: str) -> bool:
    u = plain(u)
    return bool(
        ANSWER_RE.match(u) or QA_START_RE.match(u) or NUMBERED_RE.match(u)
        or looks_heading(u) or OPTION_RE.match(u) or SUBPART_RE.match(u)
    )


def _join_runs(a: str, b: str) -> str:
    """Join two strings, merging a bold boundary ('**A**' + '**B**' becomes
    '**A B**') so separately-closed visual lines re-form one run."""
    if a.rstrip().endswith("**") and b.lstrip().startswith("**"):
        return (a.rstrip()[:-2] + " " + b.lstrip()[2:]).strip()
    return f"{a} {b}".strip()


def _join_many(parts: list[str]) -> str:
    out = ""
    for p in parts:
        out = _join_runs(out, p) if out else p.strip()
    return out.strip()


def _balance_line(s: str) -> str:
    """Drop a dangling ** marker so bold runs never leak across lines."""
    if s.count("**") % 2 == 0:
        return s
    k = s.rfind("**")
    return (s[:k] + s[k + 2:]).strip()


def _balance_markers(head: str, tail: str) -> tuple[str, str]:
    """Split rich text at a '?' without stranding **bold** markers: if the
    head ends up with an unmatched opener, close it and strip the dangling
    opener from the tail."""
    if head.count("**") % 2 == 1:
        head += "**"
        tail = re.sub(r"^\*\*\s*", "", tail)
    return (head, tail)


def _split_rich_at(rich: str, plain_len: int) -> tuple[str, str]:
    """Split rich text so the head's plain-text length is plain_len."""
    out: list[str] = []
    pcount = 0
    idx = 0
    while idx < len(rich) and pcount < plain_len:
        if rich.startswith("**", idx):
            out.append("**")
            idx += 2
        else:
            out.append(rich[idx])
            pcount += 1
            idx += 1
    head = "".join(out).strip()
    tail = rich[idx:].strip()
    return _balance_markers(head, tail)


def finish_question(lines: list[str], i: int, n: int, question: str):
    """Complete a page-split question from following lines. Returns
    (question, i, n). Merges '?' splits (looping, so multi-part questions
    complete) and short fragment tails; complete-sentence leftovers are
    inserted back as the answer's first lines."""
    merges = 0
    carry = ""
    while merges < 5:
        if not carry and TERM_RE.search(plain(question).strip()):
            break
        j = _next_content(lines, i, n)
        if j >= n:
            break
        u = lines[j].strip()
        if _is_struct(u):
            break
        if carry:
            u = f"{carry} {u}".strip()
            carry = ""
        pu = plain(u)
        qm = re.search(r"\?", pu)
        if qm:
            add = pu[:qm.start() + 1].strip()
            rem = pu[qm.start() + 1:].strip()
            if not add:
                break
            # re-slice the rich line at the same plain-text boundary
            add_r, rem_r = _split_rich_at(u, len(add))
            question = _join_runs(question, add_r)
            i = j + 1
            merges += 1
            if rem and not TERM_RE.search(rem):
                carry = rem_r if rem_r else rem
                continue
            if rem:
                lines.insert(j + 1, rem_r if rem_r else rem)
                n += 1
            continue
        if (
            len(pu) < 120
            and "=" not in pu
            and (
                FRAG_END_RE.search(plain(question).strip())
                or (len(pu) < 60 and re.match(r"^\(.*\)[. .]?$", pu))
                or (len(pu) < 60 and pu[:1].islower())
                or (len(pu) < 120 and re.match(r"^[0-9]", pu))
            )
        ):
            question = _join_runs(question, u)
            i = j + 1
            merges += 1
            continue
        break
    if carry:
        # dangling fragment: keep it with the question, not the answer.
        question = _join_runs(question, carry)
    return (question, i, n)


def ans_item(t: str) -> tuple[str, bool]:
    """Normalize one answer line: dash/o bullets become item tokens."""
    s = t.strip()
    if s.startswith("- ") or s.startswith("* "):
        return ("• " + s[2:].strip(), True)
    m = re.match(r"^o\s+(\S.*)$", s)
    if m:
        return ("• " + m.group(1).strip(), True)
    return (s, False)


def _continues(prev: str, nxt: str) -> bool:
    """Does a wrapped PDF line continue the previous line? (lowercase or
    digit start, previous line unterminated, no formulas involved.)"""
    prev, nxt = plain(prev), plain(nxt)
    if not prev or not nxt:
        return False
    if prev[-1] in ".!?:;," or "=" in prev or "=" in nxt:
        return False
    return nxt[0].islower() or nxt[0].isdigit()


def _stands_alone(text: str) -> bool:
    """Answer lines that own their visual line in the PDF: real bullets,
    label lines (Given:/Step N:/Final Answer:/Answer:/Note:) and standalone
    equations — never fused into flowing prose."""
    p = plain(text).strip()
    if re.match(r"^[•\-]\s+\S", p):
        return True
    if re.match(r"^(Given|Final Answer|Answer|Step \d+|Note):", p):
        return True
    return "=" in p and not p.rstrip().endswith((".", "?", "!"))


class AnswerAcc:
    """Collect answer chunks in source order.

    Legacy pages join everything with spaces (byte-identical output);
    structured pages break lines around item points and bold lead terms.
    """

    def __init__(self) -> None:
        self.toks: list[tuple[str, bool]] = []

    def add(self, text: str, is_item: bool = False) -> None:
        text = text.strip()
        if text:
            self.toks.append((text, is_item))

    def flat(self) -> str:
        return " ".join(t for t, _ in self.toks)

    def structured(self) -> str:
        lines: list[str] = []
        cur = ""
        prev_stands = False
        for text, is_item in self.toks:
            stands = is_item or _stands_alone(text)
            if stands:
                if cur:
                    lines.append(cur)
                cur = text
            elif prev_stands and _continues(cur, text):
                # wrapped PDF line continuing the previous line: fuse.
                cur = _join_runs(cur, text)
            elif prev_stands:
                lines.append(cur)
                cur = text
            else:
                # flowing prose (intro/conclusion): join, like the PDF paragraph.
                cur = _join_runs(cur, text) if cur else text
            prev_stands = stands
        if cur:
            lines.append(cur)
        return "\n".join(_balance_line(ln) for ln in lines)
SMALL_WORDS = {
    "and", "or", "of", "the", "in", "on", "for", "with", "to", "a", "an",
    "as", "at", "by", "vs", "from", "into", "around", "up",
}


def is_title_case_heading(t: str) -> bool:
    if len(t) > 65 or len(t) < 4:
        return False
    if t[-1] in ".!?;:," or "=" in t or "?" in t:
        return False
    words = t.split()
    if len(words) < 2 or len(words) > 8:
        return False
    for w in words:
        core = w.strip("()'\"-")
        if not core:
            return False
        if core[0].isupper() or core.lower() in SMALL_WORDS or core[0].isdigit():
            continue
        return False
    if not t[0].isupper():
        return False
    return True


def looks_heading(line: str) -> bool:
    t = plain(line.strip())
    if len(t) < 3 or len(t) > 110:
        return False
    if any(r.match(t) for r in HEADING_RES):
        return True
    if t.isupper() and len(t.split()) <= 10 and not t.endswith("?") and "=" not in t and (" " in t or len(t) >= 10) and sum(ch.isalpha() for ch in t) >= 4:
        return True
    m = re.match(r"^(\d+)\.\s+(.+)$", t)
    if m and len(m.group(2)) < 50 and not m.group(2).strip().endswith("?"):
        # numbered section heading (not a question)
        return True
    return False


def title_case_heading(t: str) -> str:
    if t.isupper():
        return t.title()
    return t


# ---------------------------------------------------------------- extract

def pdf_blocks(path: pathlib.Path, rich: bool = False) -> list[str]:
    doc = pymupdf.open(str(path))
    out: list[str] = []
    if not rich:
        for page in doc:
            for b in page.get_text("blocks"):
                if b[6] != 0:
                    continue
                txt = fix_text(b[4])
                if txt:
                    out.append(txt)
        return out
    # Font-aware extraction: **bold** spans (flags & 16) keep their markers so
    # pages reproduce the PDF's own emphasis instead of guessed bolds.
    for page in doc:
        for b in page.get_text("dict")["blocks"]:
            for ln in b.get("lines", []):
                segs: list[list] = []
                for s in ln.get("spans", []):
                    t = s["text"].replace("\n", " ")
                    if not t.strip():
                        if segs and not segs[-1][0].endswith(" "):
                            segs[-1][0] += " "
                        continue
                    bold = bool(s["flags"] & 16)
                    if segs and segs[-1][1] == bold:
                        segs[-1][0] += t
                    else:
                        segs.append([t, bold])
                parts: list[str] = []
                for tx, is_b in segs:
                    if is_b:
                        tx = tx.strip()
                        if tx:
                            parts.append("**" + tx + "**")
                    else:
                        parts.append(tx)
                txt = fix_text("".join(parts))
                if txt:
                    out.append(txt)
    return out


def blocks_to_lines(blocks: list[str], join_wraps: bool = True) -> list[str]:
    raw: list[str] = []
    for b in blocks:
        for ln in b.split("\n"):
            ln = fix_text(ln)
            if ln == "- o":
                continue
            raw.append(ln)
    # Join lone bullet markers ("-", "o", "•") with the following content line:
    # PyMuPDF often puts the glyph and its text on separate lines.
    lines: list[str] = []
    i = 0
    while i < len(raw):
        t = raw[i].strip()
        if t in ("-", "o", "O", "*", ">", "–", "•"):
            j = i + 1
            while j < len(raw) and not raw[j].strip():
                j += 1
            if j < len(raw):
                nxt = raw[j].strip()
                if nxt and not looks_heading(nxt) and not QA_START_RE.match(nxt) and not ANSWER_RE.match(nxt):
                    lines.append(f"- {nxt}")
                    i = j + 1
                    continue
            i += 1
            continue
        lines.append(raw[i])
        i += 1
    if join_wraps:
        # Join wrapped lines: a line starting lowercase continues the previous
        # line (PDF line-wrap splits). Never join into/out of lines with "="
        # (formulas). QA files skip this: answers join later, and joining here
        # would fuse page-split questions with their answers.
        joined: list[str] = []
        for ln in lines:
            t = ln.strip()
            if (
                joined
                and t
                and t[0].islower()
                and "=" not in t
                and not t.startswith(("- ", "* "))
                and not QA_START_RE.match(t)
                and not ANSWER_RE.match(t)
                and not NUMBERED_RE.match(t)
                and not OPTION_RE.match(t)
            ):
                prev = joined[-1]
                if prev and prev[-1] not in ".!?:;," and "=" not in prev:
                    joined[-1] = f"{prev} {t}"
                    continue
            joined.append(ln)
        lines = joined
    return lines


# ---------------------------------------------------------------- build mdx

def build_body(lines: list[str], poem_mode: bool, qa_mode: bool = False, sci: bool = False) -> tuple[str, dict]:
    stats = {"headings": 0, "qa": 0, "lists": 0, "paras": 0, "stanzas": 0}
    md: list[str] = []
    para: list[str] = []
    lst: list[str] = []
    intro_done = False
    # Last top-level question number seen (qa_mode). Answer sub-lists restart
    # at 1 ("1. It is essential..."), so a bare "N." line only starts a new
    # question when sequential; otherwise it is an answer sub-point.
    last_qnum: list[int | None] = [None]
    # Number of the last answer sub-point (None = no sub-list in this answer).
    last_sub: list[int | None] = [None]

    IMPERATIVES = {
        "describe", "explain", "discuss", "justify", "state", "list", "name",
        "give", "write", "draw", "compare", "analyse", "analyze", "evaluate",
        "examine", "illustrate", "elucidate", "enumerate", "outline",
        "summarise", "summarize", "comment", "interpret", "infer", "predict",
        "suggest", "prove", "derive", "define", "differentiate", "distinguish",
        "classify", "identify", "mention", "calculate", "find", "solve",
        "show", "trace", "highlight", "support", "account", "assess",
        "fill", "tick", "plot", "complete", "arrange", "match", "label",
        "observe", "perform", "carry", "look", "visit", "explore", "make",
        "choose", "tell", "consider", "suppose", "imagine", "think", "read",
        "refer", "study", "use", "take", "put", "answer",
    }

    def note_qnum(t: str) -> None:
        t = plain(t.strip())
        mmm = re.match(r"^(?:Question\s*|Q\s*)(\d+)", t, re.I)
        if mmm:
            last_qnum[0] = int(mmm.group(1))
        else:
            m2 = NUMBERED_RE.match(t)
            if m2:
                last_qnum[0] = int(m2.group(1))
        last_sub[0] = None

    def _has_answer_ahead(idx: int) -> bool:
        """Does an Answer:/Solution: label follow within 2 content lines?
        Bare 'N.' lines that open a labeled answer are new questions; answer
        sub-points never precede their own answer label."""
        seen = 0
        j = idx + 1
        while j < n and seen < 2:
            t = plain(lines[j].strip())
            if not t or is_skip(t):
                j += 1
                continue
            if ANSWER_RE.match(t):
                return True
            if (QA_START_RE.match(t) or NUMBERED_RE.match(t)
                    or looks_heading(t) or SUBPART_RE.match(t)
                    or OPTION_RE.match(t)):
                return False
            seen += 1
            j += 1
        return False

    def _subpart_has_answer(idx: int) -> bool:
        """Does an Answer:/Solution: label follow a '(x)' sub-part line
        within 4 content lines (before the next structural marker)? Only
        then is it a genuine sub-question; otherwise options/steps."""
        seen = 0
        j = idx + 1
        while j < n and seen < 4:
            t = plain(lines[j].strip())
            if not t or is_skip(t):
                j += 1
                continue
            if ANSWER_RE.match(t):
                return True
            if (QA_START_RE.match(t) or NUMBERED_RE.match(t)
                    or looks_heading(t) or SUBPART_RE.match(t)
                    or OPTION_RE.match(t)):
                return False
            seen += 1
            j += 1
        return False

    def _fuse_lone_marker(idx: int):
        """A lone '(i)'/'(a)' marker line fuses with its following prose line
        ('(i)' + 'If blood behaved...' -> one item). Returns (text, next_idx)
        or None when the next line is structural or missing."""
        m0 = SUBPART_RE.match(plain(lines[idx].strip()))
        if not m0 or len(m0.group(2).strip()) >= 8:
            return None
        j = idx + 1
        while j < n and (not plain(lines[j].strip()) or is_skip(lines[j].strip())):
            j += 1
        if j >= n:
            return None
        u = lines[j].strip()
        pu = plain(u)
        if (SUBPART_RE.match(pu) or QA_START_RE.match(pu) or NUMBERED_RE.match(pu)
                or looks_heading(pu) or ANSWER_RE.match(pu) or OPTION_RE.match(pu)):
            return None
        return (_join_runs(lines[idx].strip(), u), j + 1)

    def sub_point_or_break(t: str, idx: int, in_answer: bool) -> str:
        """Classify a bare 'N.' line: 'new' (question) or 'sub' (sub-point).

        Inside answers, imperative/sequential rules are OFF (activity steps
        like 'Take ...' must stay sub-points); only a following Answer: label
        or a '?' ending promotes to a question.
        """
        t = plain(t)
        if _has_answer_ahead(idx):
            return "new"
        m4 = NUMBERED_RE.match(t.strip())
        if not m4:
            return "new"
        try:
            num = int(m4.group(1))
        except ValueError:
            return "new"
        body = m4.group(2).strip()
        if not in_answer:
            first = re.split(r"\s+", body, maxsplit=1)[0].strip("()'\"").lower()
            if first in IMPERATIVES:
                return "new"
            if len(t.strip()) > 30 and t.strip().endswith("?"):
                return "new"
        if not in_answer:
            if last_sub[0] is not None and num == last_sub[0] + 1:
                return "sub"
            if (last_qnum[0] is not None and num == last_qnum[0] + 1
                    and last_sub[0] is None):
                return "new"
        return "sub"

    # Poem mode: stanza verses collected so far (for bolding verse repetitions
    # inside Line-by-Line Explanation sections) + whether we are inside one.
    # verse_pairs handles wrapped verses: consecutive stanza fragments joined,
    # matched as a prefix when the PDF fuses verse + explanation on one line.
    verse_set: set[str] = set()
    verse_pairs: list[tuple[str, str]] = []
    pair_norms: set[str] = set()
    in_lbl = False

    def flush_para() -> None:
        nonlocal intro_done
        if not para:
            return
        text = _join_many(para)
        para.clear()
        if not text or is_skip(text):
            return
        if text.startswith(("```", "## ", "Q: ", "|", "> [!")):
            text = "\\" + text
        md.append(text)
        md.append("")
        stats["paras"] += 1
        intro_done = True

    def flush_list() -> None:
        if not lst:
            return
        for item in lst:
            md.append(f"- {item}")
        md.append("")
        stats["lists"] += len(lst)
        lst.clear()

    def push_qa(question: str, options: list[str], acc: AnswerAcc, top: bool = True) -> None:
        if sci and top:
            # PDF bolds top-level questions in full: normalize to one run.
            question = "**" + plain(question).strip() + "**"
        else:
            question = question.strip()
        # Page-split question whose second half landed at the answer's start:
        # if the answer opens with a short run of prose ending in "?" (and the
        # question itself has none), that run belongs to the question.
        if "?" not in plain(question):
            run: list[str] = []
            for t, is_item in acc.toks:
                if is_item:
                    break
                run.append(t)
                if plain(t).rstrip().endswith("?"):
                    break
            run_chars = sum(len(plain(t)) for t in run)
            if (
                run
                and plain(run[-1]).rstrip().endswith("?")
                and len(run) <= 3
                and run_chars > 30
                and len(acc.toks) > len(run)
            ):
                question = _join_runs(question, _join_many(run))
                acc.toks = acc.toks[len(run):]
        answer = acc.structured() if sci else acc.flat()
        answer = answer.strip()
        if not answer and not options and len(question) < 30:
            # figure label / activity fragment with no answer in source:
            # plain text instead of an empty accordion.
            md.append(_balance_line(question))
            md.append("")
            stats["paras"] += 1
            return
        md.append(f"Q: {_balance_line(question)}")
        md.append("")
        if options:
            for o in options:
                md.append(_balance_line(o))
            md.append("")
        md.append(f"A: {answer}")
        md.append("")
        stats["qa"] += 1

    i = 0
    n = len(lines)
    in_word_meanings = False

    def emit_subparts(parent_acc=None) -> None:
        """Emit consecutive '(i)/(a)' sub-part lines.

        Legacy mode (parent_acc None, e.g. maths): each sub-part becomes its
        own Q&A accordion. Grouped mode (science mid-answer sub-parts):
        each sub-part is inlined into the parent answer as a bold header
        with its answer lines, so one question stays one box.
        Caller must have positioned i at (or before) the first sub-part."""
        nonlocal i, n
        while i < n:
            while i < n and (not lines[i].strip() or is_skip(lines[i].strip())):
                i += 1
            if i >= n:
                break
            sm = SUBPART_RE.match(plain(lines[i].strip()))
            if not sm:
                break
            if sci and len(sm.group(2).strip()) < 8:
                fused0 = _fuse_lone_marker(i)
                if fused0:
                    if parent_acc is not None:
                        parent_acc.add(fused0[0], True)
                    else:
                        flush_para()
                        md.append(f"- {fused0[0]}")
                        md.append("")
                        stats["lists"] += 1
                    i = fused0[1]
                    continue
            if sci and not _subpart_has_answer(i):
                if parent_acc is not None:
                    parent_acc.add(lines[i].strip(), True)
                else:
                    flush_para()
                    md.append(f"- {lines[i].strip()}")
                    md.append("")
                    stats["lists"] += 1
                i += 1
                continue
            sq = lines[i].strip()
            i += 1
            sq, i, n = finish_question(lines, i, n, sq)
            while i < n and (not lines[i].strip() or is_skip(lines[i].strip())):
                i += 1
            sans = AnswerAcc()
            if i < n:
                am0 = ANSWER_RE.match(plain(lines[i].strip()))
                if am0:
                    sans.add(lines[i].strip() if sci else am0.group(1))
                    i += 1
            while i < n:
                t3 = lines[i].strip()
                if not t3 or is_skip(t3):
                    i += 1
                    continue
                pt3 = plain(t3)
                nm4 = NUMBERED_RE.match(pt3)
                if nm4:
                    if sub_point_or_break(t3, i, True) == "new":
                        break
                    last_sub[0] = int(nm4.group(1))
                    sans.add(t3 if sci else f"- {nm4.group(2).strip()}", True)
                    i += 1
                    continue
                sm4 = SUBPART_RE.match(pt3)
                if sm4 and len(sm4.group(2).strip()) < 8:
                    fused4 = _fuse_lone_marker(i)
                    if fused4:
                        sans.add(fused4[0] if sci else f"- {fused4[0]}", True)
                        i = fused4[1]
                        continue
                sm5 = SUBPART_RE.match(pt3)
                if sm5 and sci and not _subpart_has_answer(i):
                    # answer-internal sub-label without its own answer:
                    # keep as its own line, don't split.
                    sans.add(t3, True)
                    i += 1
                    continue
                if SUBPART_RE.match(pt3) or QA_START_RE.match(pt3) or NUMBERED_RE.match(pt3) or looks_heading(t3) or ANSWER_RE.match(pt3):
                    break
                sans.add(*ans_item(t3)) if sci else sans.add(t3)
                i += 1
            if parent_acc is not None and sci:
                parent_acc.add(sq, True)
                for t, it in sans.toks:
                    parent_acc.add(t, it)
            else:
                push_qa(sq, [], sans, top=False)
    while i < n:
        line = lines[i].strip()
        if not line or is_skip(line):
            i += 1
            continue

        # poem verses after STANZA heading
        if poem_mode and STANZA_RE.match(line):
            flush_para()
            flush_list()
            in_lbl = False
            md.append(f"## {title_case_heading(line)}")
            md.append("")
            stats["headings"] += 1
            i += 1
            verse: list[str] = []
            while i < n and len(verse) < 8:
                v = lines[i].strip()
                if not v or is_skip(v):
                    i += 1
                    continue
                if re.match(r"^(Line-by-Line Explanation|Stanza Summary|Word Meanings)$", v, re.I):
                    break
                if looks_heading(v) or QA_START_RE.match(v) or ANSWER_RE.match(v):
                    break
                verse.append(v)
                nv = norm_verse(v)
                if nv:
                    verse_set.add(nv)
                i += 1
            for k in range(len(verse) - 1):
                raw_pair = f"{verse[k].strip()} {verse[k + 1].strip()}"
                npair = norm_verse(raw_pair)
                if len(npair) >= 25:
                    verse_pairs.append((npair, raw_pair))
                    pair_norms.add(npair)
            if verse:
                md.append("```stanza")
                md.extend(verse)
                md.append("```")
                md.append("")
                stats["stanzas"] += 1
            in_word_meanings = False
            continue

        if re.match(r"^Word Meanings$", line, re.I):
            flush_para()
            flush_list()
            in_lbl = False
            md.append("## Word Meanings")
            md.append("")
            stats["headings"] += 1
            in_word_meanings = True
            i += 1
            continue

        if poem_mode and in_lbl:
            nv = norm_verse(line)
            hit = bool(nv and (nv in verse_set or nv in pair_norms))
            split_at = -1
            split_raw = ""
            if not hit:
                # some poems number the repeated verses ("1. The mighty ..."):
                # match with the number stripped, keep it in the bold line.
                mnum = re.match(r"^(\d+)\.\s*(.+)$", line.strip())
                if mnum:
                    nv2 = norm_verse(mnum.group(2))
                    hit = bool(nv2 and nv2 in verse_set)
            if not hit:
                # wrapped verses fused with their explanation on one PDF line:
                # split at the verse prefix, bold it, keep the rest as prose.
                nl = norm_verse(line)
                for npair, raw_pair in verse_pairs:
                    if len(nl) - len(npair) >= 10 and nl.startswith(npair):
                        rest = line.strip()[len(raw_pair):].strip()
                        if len(rest) >= 10:
                            hit = True
                            split_at = len(raw_pair)
                            split_raw = raw_pair
                            break
            if hit:
                # verse repetition inside Line-by-Line Explanation: bold poem
                # line, visually distinct from the explanation below it.
                flush_para()
                flush_list()
                if split_at > 0:
                    md.append(f"**{split_raw}**")
                    md.append("")
                    stats["paras"] += 1
                    para.append(line.strip()[split_at:].strip())
                else:
                    md.append(f"**{line.strip()}**")
                    md.append("")
                    stats["paras"] += 1
                in_word_meanings = False
                i += 1
                continue

        if looks_heading(line) and not (
            qa_mode and (NUMBERED_RE.match(plain(line)) or QA_START_RE.match(plain(line)))
        ):
            flush_para()
            flush_list()
            in_lbl = bool(poem_mode and LBL_RE.match(line.strip()))
            md.append(f"## {title_case_heading(plain(line))}")
            md.append("")
            stats["headings"] += 1
            in_word_meanings = False
            last_qnum[0] = None
            i += 1
            continue

        if qa_mode and not poem_mode:
            nm = NUMBERED_RE.match(plain(line))
            if nm and len(nm.group(2)) > 3:
                if sub_point_or_break(line, i, False) == "sub":
                    # stray answer sub-point (its parent broke early on a
                    # heading): keep its number, not a fake question.
                    flush_para()
                    if sci:
                        md.append(line.strip())
                        md.append("")
                        stats["paras"] += 1
                    else:
                        lst.append(nm.group(2).strip())
                    i += 1
                    continue
                flush_para()
                flush_list()
                question = line.strip() if sci else nm.group(2).strip()
                note_qnum(line)
                acc = AnswerAcc()
                i += 1
                # page-split question continued on following lines: merge the
                # question through '?' splits and short fragment tails.
                question, i, n = finish_question(lines, i, n, question)
                while i < n:
                    nxt = lines[i].strip()
                    if not nxt or is_skip(nxt):
                        i += 1
                        continue
                    pn = plain(nxt)
                    nm2 = NUMBERED_RE.match(pn)
                    if nm2:
                        if sub_point_or_break(nxt, i, True) == "new":
                            break
                        last_sub[0] = int(nm2.group(1))
                        acc.add(nxt if sci else f"- {nm2.group(2).strip()}", True)
                        i += 1
                        continue
                    if SUBPART_RE.match(pn):
                        # genuine sub-questions (own Answer: ahead) inline into
                        # this answer under one box; options/steps stay as-is.
                        if _subpart_has_answer(i):
                            emit_subparts(acc)
                            break
                        if sci:
                            fused = _fuse_lone_marker(i)
                            if fused:
                                acc.add(fused[0], True)
                                i = fused[1]
                                continue
                            acc.add(nxt, True)
                            i += 1
                            continue
                    if QA_START_RE.match(pn) or looks_heading(nxt):
                        break
                    am2 = ANSWER_RE.match(pn)
                    if am2:
                        acc.add(nxt if sci else am2.group(1))
                        i += 1
                        continue
                    if OPTION_RE.match(pn):
                        acc.add(nxt)
                        i += 1
                        continue
                    acc.add(*ans_item(nxt)) if sci else acc.add(nxt)
                    i += 1
                push_qa(question, [], acc)
                in_word_meanings = False
                continue

        if not qa_mode and is_title_case_heading(line):
            flush_para()
            flush_list()
            md.append(f"## {title_case_heading(plain(line))}")
            md.append("")
            stats["headings"] += 1
            in_word_meanings = False
            i += 1
            continue

        m = QA_START_RE.match(plain(line))
        if m and (m.group(1).strip() or True):
            flush_para()
            flush_list()
            question = line.strip() if sci else m.group(1).strip()
            note_qnum(line)
            options: list[str] = []
            acc = AnswerAcc()
            i += 1
            while i < n and not lines[i].strip():
                i += 1
            if not question:
                # bare marker ("Q1.", "Question 1.") — sub-parts ("(i)", "(a)")
                # follow? emit one Q&A per sub-part (maths style).
                k = i
                while k < n and (not lines[k].strip() or is_skip(lines[k].strip())):
                    k += 1
                if k < n and SUBPART_RE.match(lines[k].strip()):
                    i = k
                    emit_subparts()
                    in_word_meanings = False
                    continue
                # otherwise the question text follows on next lines.
                # keep the bare marker ("Question 8.") as the question prefix.
                marker = line.strip()
                qbuf: list[str] = []
                while i < n:
                    nxt = lines[i].strip()
                    if not nxt or is_skip(nxt):
                        i += 1
                        continue
                    pn = plain(nxt)
                    if ANSWER_RE.match(pn) or QA_START_RE.match(pn) or looks_heading(nxt) or OPTION_RE.match(pn):
                        break
                    if NUMBERED_RE.match(pn):
                        break
                    qbuf.append(nxt)
                    i += 1
                    if pn.endswith("?") or len(_join_many(qbuf)) > 300:
                        break
                question = _join_runs(marker, _join_many(qbuf)) if sci else " ".join(qbuf).strip()
            question, i, n = finish_question(lines, i, n, question)
            while i < n and (not lines[i].strip() or is_skip(lines[i].strip())):
                i += 1
            while i < n and OPTION_RE.match(plain(lines[i].strip())):
                options.append(lines[i].strip())
                i += 1
            while i < n and (not lines[i].strip() or is_skip(lines[i].strip())):
                i += 1
            if i < n:
                am = ANSWER_RE.match(plain(lines[i].strip()))
                if am:
                    acc.add(lines[i].strip() if sci else am.group(1))
                    i += 1
                while i < n:
                    nxt = lines[i].strip()
                    if not nxt or is_skip(nxt):
                        i += 1
                        continue
                    pn = plain(nxt)
                    nm3 = NUMBERED_RE.match(pn)
                    if nm3:
                        if sub_point_or_break(nxt, i, True) == "new":
                            break
                        last_sub[0] = int(nm3.group(1))
                        acc.add(nxt if sci else f"- {nm3.group(2).strip()}", True)
                        i += 1
                        continue
                    if SUBPART_RE.match(pn):
                        # genuine sub-questions (own Answer: ahead) inline into
                        # this answer under one box; options/steps stay as-is.
                        if _subpart_has_answer(i):
                            emit_subparts(acc)
                            break
                        if sci:
                            fused = _fuse_lone_marker(i)
                            if fused:
                                acc.add(fused[0], True)
                                i = fused[1]
                                continue
                            acc.add(nxt, True)
                            i += 1
                            continue
                    if QA_START_RE.match(pn) or looks_heading(nxt):
                        break
                    am3 = ANSWER_RE.match(pn)
                    if am3:
                        acc.add(nxt if sci else am3.group(1))
                        i += 1
                        continue
                    acc.add(*ans_item(nxt)) if sci else acc.add(nxt)
                    i += 1
            push_qa(question, options, acc)
            in_word_meanings = False
            continue

        am = ANSWER_RE.match(plain(line))
        if am:
            # orphan answer without question marker: keep as paragraph
            flush_list()
            para.append(line)
            i += 1
            continue

        if line.startswith("- ") or line.startswith("* ") or re.match(r"^o\s+\S", line):
            flush_para()
            item = re.sub(r"^[-*]\s+", "", line).strip()
            item = re.sub(r"^o\s+", "", item).strip()
            if item:
                lst.append(item)
            i += 1
            # NOTE: do not reset in_word_meanings here — a bulleted meaning
            # must not end the Word Meanings section for following items.
            continue

        if in_word_meanings and ("-" in line or ":" in line) and len(line) < 160:
            flush_para()
            lst.append(line)
            i += 1
            # peek: keep collecting meanings into the list
            while i < n:
                nxt = lines[i].strip()
                if not nxt or is_skip(nxt):
                    i += 1
                    continue
                if looks_heading(nxt) or QA_START_RE.match(nxt):
                    break
                if len(nxt) > 200:
                    break
                lst.append(nxt)
                i += 1
            flush_list()
            # NOTE: keep in_word_meanings True — meanings often continue after
            # a page break; the next heading ends the section instead.
            continue

        # numbered question list without answers (e.g. "Important CBSE Questions")
        # notes-mode only: in qa_mode numbered lines are Q&A (handled above).
        mnum = NUMBERED_RE.match(line) if not qa_mode else None
        if mnum and i + 1 < n:
            nxt = lines[i + 1].strip() if i + 1 < n else ""
            if not ANSWER_RE.match(nxt) and not QA_START_RE.match(nxt):
                # collect run of numbered questions -> ordered list
                flush_para()
                flush_list()
                ol: list[str] = []
                while i < n:
                    mm = re.match(r"^(\d+)\.\s+(.+)\s*$", lines[i].strip())
                    if not mm:
                        break
                    if ANSWER_RE.match(lines[i].strip()):
                        break
                    ol.append(mm.group(2).strip())
                    i += 1
                    if i < n and (QA_START_RE.match(lines[i].strip()) or looks_heading(lines[i].strip()) or ANSWER_RE.match(lines[i].strip())):
                        break
                    if len(ol) > 40:
                        break
                for k, q in enumerate(ol, 1):
                    md.append(f"{k}. {q}")
                md.append("")
                stats["lists"] += len(ol)
                continue

        para.append(line)
        i += 1

    flush_para()
    flush_list()
    body = "\n".join(md).strip() + "\n"
    return body, stats


def make_frontmatter(id_: str, chapter: str, title: str, description: str, status: str) -> str:
    return (
        "---\n"
        f"id: {id_}\n"
        f"chapter: {chapter}\n"
        f"title: {title}\n"
        f"description: {description}\n"
        f"status: {status}\n"
        f"updatedAt: {TODAY}\n"
        "---\n"
    )


def description_for(title: str, subject: str, resource: str) -> str:
    subj = {"english": "English", "mathematics": "Mathematics", "science": "Science", "social-science": "Social Science"}[subject]
    r = RESOURCE_LABEL[resource]
    base = f"Class 9 {subj} {r.lower()} on {title} with exam-focused explanations and practice."
    return base[:180]


def title_for(chapter_title: str, subject: str, resource: str) -> str:
    if subject == "english" and resource == "notes":
        return f"{chapter_title} — {ENG_NOTES_TITLE_SUFFIX}"
    return f"{chapter_title} — {RESOURCE_LABEL[resource]}"


# ---------------------------------------------------------------- main

def main() -> int:
    report: list[str] = []
    targets: dict[tuple[str, str, str], list[pathlib.Path]] = {}
    unmapped: list[str] = []

    for subdir, subject, resource in GROUPS:
        if ONLY and ONLY not in (resource, subject, f"{subject}/{resource}"):
            continue
        d = SRC / subdir
        if subdir == "maths/NCERT Solutions":
            pdfs = sorted([p for p in d.glob("*.pdf") if p.is_file()])
            ch2 = d / "Chapter - 2"
            if ch2.is_dir():
                for p in sorted(ch2.glob("*.pdf")):
                    pdfs.append(p)
        else:
            pdfs = sorted([p for p in d.glob("*.pdf") if p.is_file()])
        for pdf in pdfs:
            rel = f"{subdir}/{pdf.name}"
            if rel in EXCLUDED_QA:
                print(f"EXCLUDED (mislabeled source, needs corrected PDF): {rel}")
                continue
            try:
                if subject == "english" and resource in ("important-questions", "poem-explanations"):
                    slug, ctitle, num = eng_qa_map(pdf.name) if resource == "important-questions" else ENG_POEM[pdf.name]
                else:
                    slug, ctitle, num = FILE_MAP[(subject, resource)][pdf.name]
            except KeyError:
                unmapped.append(f"{subdir}/{pdf.name}")
                continue
            targets.setdefault((subject, resource, slug), []).append(pdf)

    print(f"Planned targets: {len(targets)} chapter-files from {sum(len(v) for v in targets.values())} PDFs")
    if unmapped:
        print("UNMAPPED:")
        for u in unmapped:
            print(f"  - {u}")
        return 1

    if CHECK_ONLY:
        for (subject, resource, slug), pdfs in sorted(targets.items()):
            print(f"{subject}/{resource}/{slug} <- {len(pdfs)} pdf(s): {[p.name for p in pdfs]}")
        return 0

    written = 0
    warnings: list[str] = []
    for (subject, resource, slug), pdfs in sorted(targets.items()):
        if subject == "english" and resource == "important-questions":
            # find canonical title/number from either map
            ctitle = num = None
            for pdf in pdfs:
                try:
                    s2, t2, n2 = eng_qa_map(pdf.name)
                except KeyError:
                    continue
                ctitle, num = t2, n2
                break
        elif subject == "english" and resource == "poem-explanations":
            ctitle = num = None
            for pdf in pdfs:
                if pdf.name in ENG_POEM:
                    _, ctitle, num = ENG_POEM[pdf.name]
                    break
        else:
            # canonical from map via first pdf name
            first = pdfs[0].name
            _, ctitle, num = FILE_MAP[(subject, resource)][first]
        poem_mode = resource == "poem-explanations"
        qa_mode = resource in ("important-questions", "ncert-solutions")
        sci_doc = subject == "science" and resource == "ncert-solutions"
        merged_lines: list[str] = []
        for pdf in pdfs:
            blocks = pdf_blocks(pdf, rich=sci_doc)
            lines = blocks_to_lines(blocks, join_wraps=(not qa_mode and not poem_mode))
            # drop leading header residue: page numbers, bylines, chapter banners
            cleaned: list[str] = []
            for ln in lines:
                if not cleaned and (is_skip(ln) or any(r.match(plain(ln.strip())) for r in TITLE_SKIP_RES)):
                    continue
                cleaned.append(ln)
            if pdfs.index(pdf) > 0:
                merged_lines.append(f"PART {pdfs.index(pdf) + 1}: {pdf.name}")
            merged_lines.extend(cleaned)
        body, stats = build_body(
            merged_lines, poem_mode, qa_mode,
            sci=sci_doc,
        )
        if stats["qa"] == 0 and resource in ("important-questions", "ncert-solutions"):
            warnings.append(f"{subject}/{resource}/{slug}: no Q&A detected ({len(pdfs)} pdfs)")
        if len(body) < 400:
            warnings.append(f"{subject}/{resource}/{slug}: very short body ({len(body)} chars)")
        id_ = f"{ID_PREFIX[(subject, resource)]}-{slug}"
        title = title_for(ctitle, subject, resource)
        desc = description_for(ctitle, subject, resource)
        fm = make_frontmatter(id_, slug, title, desc, "published")
        intro_hint = ""
        if resource == "important-questions":
            intro = f"Complete question bank on {ctitle} with model answers. Tap any question to reveal its answer."
        elif resource == "ncert-solutions":
            intro = f"Step-by-step NCERT solutions for {ctitle}. Attempt each question yourself first, then compare methods."
        elif resource == "poem-explanations":
            intro = f"Stanza-by-stanza explanation of {ctitle}: meanings, devices and exam takeaways."
        else:
            intro = f"Revision-ready notes for {ctitle}. Read the key ideas, then test yourself with the checkpoints."
        content = fm + "\n" + intro + "\n\n" + body
        dest_dir = OUT / resource / subject
        dest_dir.mkdir(parents=True, exist_ok=True)
        dest = dest_dir / f"{slug}.mdx"
        dest.write_text(content, encoding="utf-8")
        written += 1
        report.append(f"{subject}/{resource}/{slug}: {stats} <- {[p.name for p in pdfs]}")

    # remove stale .gitkeep where content now exists
    for dest_dir in OUT.rglob(".gitkeep"):
        siblings = [p for p in dest_dir.parent.glob("*.mdx")]
        if siblings:
            dest_dir.unlink()

    print(f"\nWrote {written} .mdx files.")
    print("\n".join(report))
    if warnings:
        print("\nWARNINGS:")
        for w in warnings:
            print(f"  ! {w}")
    # registry summary for _class.json
    print("\n--- registry chapters ---")
    by_subj: dict[str, dict[str, tuple[str, int]]] = {}
    for (subject, resource, slug) in sorted(targets):
        if subject == "english" and resource == "important-questions":
            _, ctitle, num = eng_qa_map(targets[(subject, resource, slug)][0].name)
        elif subject == "english" and resource == "poem-explanations":
            _, ctitle, num = ENG_POEM[targets[(subject, resource, slug)][0].name]
        else:
            _, ctitle, num = FILE_MAP[(subject, resource)][targets[(subject, resource, slug)][0].name]
        by_subj.setdefault(subject, {})[slug] = (ctitle, num)
    import json as _json
    print(_json.dumps(by_subj, indent=1, ensure_ascii=False)[:4000])
    return 0


if __name__ == "__main__":
    sys.exit(main())
