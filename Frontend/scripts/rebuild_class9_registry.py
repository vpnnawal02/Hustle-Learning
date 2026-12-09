#!/usr/bin/env python3
"""Rebuild directory/class-9/_class.json from converted PDF chapters + Hindi drafts."""
import json
import pathlib

FRONTEND = pathlib.Path(__file__).resolve().parent.parent
CLS = FRONTEND / "directory" / "class-9" / "_class.json"

SCI = [
    ("exploration-entering-secondary-science", "Exploration: Entering the World of Secondary Science", 1),
    ("cell-the-building-block-of-life", "Cell: The Building Block of Life", 2),
    ("tissues-in-action", "Tissues in Action", 3),
    ("describing-motion-around-us", "Describing Motion Around Us", 4),
    ("exploring-mixtures-and-separation", "Exploring Mixtures and Their Separation", 5),
    ("how-forces-affect-motion", "How Forces Affect Motion", 6),
    ("work-energy-and-simple-machines", "Work, Energy and Simple Machines", 7),
    ("journey-inside-the-atom", "Journey Inside the Atom", 8),
    ("atomic-foundations-of-matter", "Atomic Foundations of Matter", 9),
    ("sound-waves-characteristics-and-applications", "Sound Waves: Characteristics and Applications", 10),
    ("reproduction-how-life-continues", "Reproduction: How Life Continues", 11),
    ("patterns-in-life-diversity-and-classification", "Patterns in Life: Diversity and Classification", 12),
    ("earth-as-a-system-energy-matter-and-life", "Earth as a System: Energy, Matter and Life", 13),
]
MAT = [
    ("orienting-yourself-the-use-of-coordinates", "Orienting Yourself: The Use of Coordinates", 1),
    ("introduction-to-linear-polynomials", "Introduction to Linear Polynomials", 2),
    ("the-world-of-numbers", "The World of Numbers", 3),
    ("exploring-algebraic-identities", "Exploring Algebraic Identities", 4),
    ("up-and-down-round-and-round", "Up and Down, Round and Round", 5),
    ("measuring-space-perimeter-and-area", "Measuring Space: Perimeter and Area", 6),
    ("mathematics-of-maybe-introduction-to-probability", "The Mathematics of Maybe: Introduction to Probability", 7),
    ("predicting-what-comes-next", "Predicting What Comes Next: Sequences and Progressions", 8),
    ("propositions-and-their-converses", "Propositions and Their Converses", 9),
    ("how-quantities-combine-understanding-data", "How Quantities Combine: Understanding Data", 10),
    ("the-world-of-algorithms", "The World of Algorithms", 11),
    ("quadrilaterals", "Quadrilaterals", 12),
    ("two-variables-one-line", "Two Variables, One Line", 13),
    ("math-of-space-surface-area-and-volume", "Math of Space: Surface Area and Volume", 14),
]
ENG = [
    ("how-i-taught-my-grandmother-to-read", "How I Taught My Grandmother to Read", 1),
    ("the-pot-maker", "The Pot Maker", 2),
    ("the-winds-of-change", "The Winds of Change", 3),
    ("vitamin-m", "Vitamin M", 4),
    ("the-world-of-limitless-possibilities", "The World of Limitless Possibilities", 5),
    ("twin-melodies", "Twin Melodies", 6),
    ("carrier-of-words", "Carrier of Words", 7),
    ("follow-that-dream", "Follow That Dream", 8),
    ("a-sea-of-foliage-girds-our-garden-round", "A Sea of Foliage Girds Our Garden Round", 9),
    ("always-believe-in-yourself", "Always Believe in Yourself", 10),
    ("bharat-our-land", "Bharat Our Land", 11),
    ("i-remember-i-remember", "I Remember, I Remember", 12),
    ("music", "Music", 13),
    ("nine-gold-medals", "Nine Gold Medals", 14),
    ("the-lamplighter", "The Lamplighter", 15),
    ("weigh-your-words", "Weigh Your Words", 16),
    ("canvas-of-soil", "Canvas of Soil", 17),
    ("gifts-of-grace-honouring-our-vocations", "Gifts of Grace: Honouring Our Vocations", 18),
    ("i-cannot-remember-my-mother", "I Cannot Remember My Mother", 19),
    ("words", "Words", 20),
    ("a-friend-found-in-music", "A Friend Found in Music", 21),
]
SST = [
    ("understanding-social-science", "Understanding Social Science", 1),
    ("oceans-and-life", "Oceans and Life", 2),
    ("shaping-of-earths-surface", "Shaping of the Earth's Surface", 3),
    ("life-on-earth", "Life on Earth", 4),
    ("atmosphere-and-climate", "Atmosphere and Climate", 5),
    ("resistance-and-resilience", "Resistance and Resilience", 6),
    ("early-humans-and-beginning-of-civilisation", "Early Humans and Beginning of Civilisation", 7),
    ("governance-and-public-policy", "Governance and Public Policy", 8),
    ("state-and-society-up-to-1000-ce", "State and Society up to 1000 CE", 9),
    ("managing-personal-finances", "Managing Personal Finances", 10),
    ("democracy", "Democracy", 11),
    ("from-ideas-to-startups", "From Ideas to Startups", 12),
    ("elections", "Elections", 13),
    ("building-blocks-in-economics", "Building Blocks in Economics: The Problem of Choice", 14),
    ("the-price-puzzle-what-drives-the-market", "The Price Puzzle: What Drives the Market", 15),
]
HIN = [
    ("do-bailon-ki-katha", "दो बैलों की कथा", 1),
    ("kya-likhun", "क्या लिखूँ?", 2),
    ("samvadheen", "संवादहीन", 3),
    ("aisi-bhi-baatein-hoti-hain", "ऐसी भी बातें होती हैं", 4),
    ("aakhiri-chattan-tak", "आखिरी चट्टान तक", 5),
    ("reedh-ki-haddi", "रीढ़ की हड्डी", 6),
    ("main-aur-mera-desh", "मैं और मेरा देश", 7),
    ("pad-sant-raidas", "पद – संत रैदास", 8),
    ("ram-lakshman-parshuram-samvad", "राम-लक्ष्मण-परशुराम संवाद", 9),
    ("bharat-jai-vijay-kare", "भारत, जय विजय करे!", 10),
    ("jhansi-ki-rani", "झाँसी की रानी", 11),
    ("ghar-ki-yaad", "घर की याद", 12),
]


def chap(slug, title, num, status):
    return {"slug": slug, "title": title, "number": num, "status": status}


def main():
    data = json.loads(CLS.read_text(encoding="utf-8"))
    by_slug = {s["slug"]: s for s in data["subjects"]}
    by_slug["science"]["chapters"] = [chap(*c, "published") for c in SCI]
    by_slug["mathematics"]["chapters"] = [chap(*c, "published") for c in MAT]
    by_slug["english"]["chapters"] = [chap(*c, "published") for c in ENG]
    by_slug["english"]["status"] = "published"
    by_slug["social-science"]["chapters"] = [chap(*c, "published") for c in SST]
    by_slug["social-science"]["status"] = "published"
    by_slug["hindi"]["chapters"] = [chap(*c, "draft") for c in HIN]
    by_slug["hindi"]["status"] = "published"
    data["subjects"] = [
        by_slug["science"],
        by_slug["mathematics"],
        by_slug["english"],
        by_slug["social-science"],
        by_slug["hindi"],
    ]
    CLS.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print("class-9 registry rebuilt:",
          {k: len(v) for k, v in
           [("sci", SCI), ("mat", MAT), ("eng", ENG), ("sst", SST), ("hin", HIN)]})


if __name__ == "__main__":
    main()
