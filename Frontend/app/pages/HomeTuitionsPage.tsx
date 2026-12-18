import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Check,
  Gift,
  GraduationCap,
  House,
  MapPin,
  MonitorSmartphone,
  NotebookPen,
  Pencil,
  ShieldCheck,
  User,
  Users,
  ChevronDown,
} from "lucide-react";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";
import { SectionHeading } from "../components/typography";
import AreasSearch, { type TuitionRegion } from "./home-tuitions/AreasSearch";
import HowItWorks from "./home-tuitions/HowItWorks";
import heroImg from "../assets/images/home-tuitions.png";
import homeTutorImg from "../assets/images/personal-home-tutor.png";
import { CONTACT } from "../components/navbar/navbar-data";

export const TUITION_REGIONS: TuitionRegion[] = [
  {
    region: "West Delhi",
    localities: [
      "Punjabi Bagh",
      "Rajouri Garden",
      "Janakpuri",
      "Vikaspuri",
      "Paschim Vihar",
      "Uttam Nagar",
      "Tilak Nagar",
      "Kirti Nagar",
      "Moti Nagar",
      "Subhash Nagar",
      "Hari Nagar",
      "Tagore Garden",
      "Ramesh Nagar",
      "Bali Nagar",
      "Ashok Nagar",
      "Fateh Nagar",
      "Meera Bagh",
      "Nangloi",
      "Mundka",
      "Shadipur",
      "Shivaji Place",
      "Vikas Nagar",
      "Nawada",
      "Mohan Garden",
      "Keshopur",
      "Paschim Puri",
      "Shiv Ram Park",
      "Tihar Village",
    ],
  },
  {
    region: "North West Delhi",
    localities: [
      "Rohini",
      "Pitampura",
      "Shalimar Bagh",
      "Ashok Vihar",
      "Model Town",
      "Mukherjee Nagar",
      "Civil Lines",
      "Jahangirpuri",
      "Rani Bagh",
      "Prashant Vihar",
      "Mangolpuri",
      "Sultanpuri",
      "Kirari",
      "Nangloi Jat",
      "Keshav Puram",
      "Shakurpur",
      "Wazirpur",
      "Rithala",
      "Badli",
      "Samaypur",
      "Haiderpur",
      "Bawana",
      "Narela",
      "Alipur",
      "Begumpur",
      "Karala",
      "Sultanpur Dabas",
      "Pooth Khurd",
      "Rohini Sector 3",
      "Rohini Sector 5",
      "Rohini Sector 7",
      "Rohini Sector 8",
      "Rohini Sector 9",
      "Rohini Sector 11",
      "Rohini Sector 13",
      "Rohini Sector 14",
      "Rohini Sector 15",
      "Rohini Sector 16",
      "Rohini Sector 17",
      "Rohini Sector 18",
      "Rohini Sector 19",
      "Rohini Sector 21",
      "Rohini Sector 22",
      "Rohini Sector 24",
    ],
  },
  {
    region: "North Delhi",
    localities: [
      "Kamla Nagar",
      "GTB Nagar",
      "Kingsway Camp",
      "Burari",
      "Timarpur",
      "Adarsh Nagar",
      "Azadpur",
      "Shakti Nagar",
      "Gulabi Bagh",
      "Kashmere Gate",
      "Sadar Bazar",
      "Majnu Ka Tilla",
      "Derawal Nagar",
      "Sarai Rohilla",
      "Tis Hazari",
      "Wazirabad",
      "Shastri Nagar",
      "Roop Nagar",
      "Kamla Nagar Extension",
    ],
  },
  {
    region: "North East Delhi",
    localities: [
      "Yamuna Vihar",
      "Bhajanpura",
      "Seelampur",
      "Shahdara",
      "Dilshad Garden",
      "Vivek Vihar",
      "Laxmi Nagar",
      "Preet Vihar",
      "Nand Nagri",
      "Seemapuri",
      "Gokalpuri",
      "Karawal Nagar",
      "Mustafabad",
      "Babarpur",
      "Jaffrabad",
      "Shastri Park",
      "Sonia Vihar",
      "Khajuri Khas",
      "Johripur",
      "Ganga Vihar",
      "Mandoli",
      "Tahirpur",
      "Jyoti Nagar",
      "Yamuna Vihar Extension",
      "Maujpur",
      "Kardampuri",
    ],
  },
  {
    region: "East Delhi",
    localities: [
      "Mayur Vihar",
      "Patparganj",
      "IP Extension",
      "Anand Vihar",
      "Krishna Nagar",
      "Geeta Colony",
      "Pandav Nagar",
      "Vasundhara Enclave",
      "Shakarpur",
      "Nirman Vihar",
      "New Ashok Nagar",
      "Trilokpuri",
      "Kalyanpuri",
      "Kondli",
      "Ghazipur",
      "Mandawali",
      "East Vinod Nagar",
      "West Vinod Nagar",
      "Vishwas Nagar",
      "Surajmal Vihar",
      "Yojana Vihar",
      "Savita Vihar",
      "Swasthya Vihar",
      "Dayanand Vihar",
      "Jagriti Enclave",
      "Geeta Colony Extension",
      "Gandhi Nagar",
      "Jhilmil Colony",
    ],
  },
  {
    region: "South Delhi",
    localities: [
      "Saket",
      "Malviya Nagar",
      "Hauz Khas",
      "Green Park",
      "Greater Kailash",
      "Kalkaji",
      "CR Park",
      "Defence Colony",
      "Lajpat Nagar",
      "Vasant Kunj",
      "Mehrauli",
      "Chhatarpur",
      "Munirka",
      "Safdarjung Enclave",
      "Sarvodaya Enclave",
      "Siri Fort",
      "Shahpur Jat",
      "Panchsheel Park",
      "Gulmohar Park",
      "Yusuf Sarai",
      "Chirag Delhi",
      "Sheikh Sarai",
      "Khanpur",
      "Sangam Vihar",
      "Deoli",
      "Madangir",
      "Andrews Ganj",
      "Amar Colony",
      "East of Kailash",
      "Panchsheel Enclave",
      "Greater Kailash II",
      "Kailash Colony",
      "Nehru Place",
      "Ber Sarai",
      "Jia Sarai",
      "Katwaria Sarai",
    ],
  },
  {
    region: "South West Delhi",
    localities: [
      "Dwarka",
      "Palam",
      "Mahipalpur",
      "Vasant Vihar",
      "Najafgarh",
      "Dabri",
      "Kapashera",
      "Chhawla",
      "Mahavir Enclave",
      "Bindapur",
      "Matiala",
      "Kakrola",
      "Bijwasan",
      "Raj Nagar",
      "Palam Colony",
      "Sadh Nagar",
      "Manglapuri",
      "Dashrath Puri",
      "Nasirpur",
      "Sagarpur",
      "Goyla Dairy",
      "Chhawla Extension",
      "Dwarka Sector 6",
      "Dwarka Sector 7",
      "Dwarka Sector 10",
      "Dwarka Sector 12",
      "Dwarka Sector 13",
      "Dwarka Sector 14",
      "Dwarka Sector 19",
      "Dwarka Sector 21",
      "Dwarka Sector 22",
      "Dwarka Sector 23",
      "Dhaula Kuan",
      "Jharoda Kalan",
      "Dichaon Kalan",
    ],
  },
  {
    region: "Central Delhi",
    localities: [
      "Karol Bagh",
      "Patel Nagar",
      "Rajendra Place",
      "Paharganj",
      "Daryaganj",
      "Chandni Chowk",
      "Connaught Place",
      "Rajinder Nagar",
      "South Patel Nagar",
      "West Patel Nagar",
      "East Patel Nagar",
      "Mandi House",
      "ITO",
      "Pragati Maidan",
      "Motia Khan",
      "Pusa Road",
      "Dev Nagar",
      "Jhandewalan",
      "Anand Parbat",
      "Nabi Karim",
      "Jama Masjid",
      "Dariba Kalan",
      "Sadar Bazar Extension",
    ],
  },
  {
    region: "New Delhi",
    localities: [
      "Chanakyapuri",
      "Jor Bagh",
      "Lodhi Colony",
      "Golf Links",
      "Barakhamba Road",
      "Khan Market",
      "Gole Market",
      "Moti Bagh",
      "R.K. Puram",
      "Sarojini Nagar",
      "INA Colony",
      "Netaji Nagar",
      "Laxmibai Nagar",
      "Pragati Vihar",
      "Shankar Vihar",
      "Shanti Niketan",
      "Anand Niketan",
      "West End",
      "Vasant Enclave",
      "Diplomatic Enclave",
      "Jor Bagh Extension",
    ],
  },
];

const WHY_CARDS = [
  {
    icon: User,
    chip: "bg-[#E9EAFB]",
    title: "Individual Attention",
    text: "One tutor focuses entirely on your child's learning.",
  },
  {
    icon: Clock,
    chip: "bg-[#FDEBC8]",
    title: "Flexible Timings",
    text: "Choose convenient morning or evening classes.",
  },
  {
    icon: GraduationCap,
    chip: "bg-[#E3F1E8]",
    title: "Experienced Teaching",
    text: "Get guidance in Maths, Science, English and other subjects.",
  },
  {
    icon: BookOpen,
    chip: "bg-[#ECE9FA]",
    title: "Regular Practice",
    text: "Strengthen concepts with worksheets, revision and tests.",
  },
];

const CLASS_GROUPS = [
  {
    icon: Pencil,
    bg: "bg-[#FDEBC8]",
    band: "Classes 1–5",
    text: "Reading, writing, Maths foundations and good study habits at home. Patient home tutors who make young learners confident.",
  },
  {
    icon: BookOpen,
    bg: "bg-[#E3EDFA]",
    band: "Classes 6–8",
    text: "Concept clarity in Science, Maths and Social Science before board pressure begins. Daily doubt-solving and revision discipline.",
  },
  {
    icon: NotebookPen,
    bg: "bg-[#E3F1E8]",
    band: "Classes 9–10",
    text: "NCERT-first board strategy with sample papers, PYQs and timed practice. Home tutors in Delhi for high-scoring Class 10 boards.",
  },
  {
    icon: GraduationCap,
    bg: "bg-[#E9EAFB]",
    band: "Classes 11–12",
    text: "Science, Commerce and Humanities with school + JEE / NEET alignment. Structured plans for board and competitive goals together.",
  },
];

export const HOME_TUITION_FAQS = [
  {
    question: "How do I find reliable home tuitions in Delhi?",
    answer:
      "Share your class, subjects and locality with Hustle Learning. We match you with verified home tutors in Delhi near your area — for example Rohini, Dwarka, Laxmi Nagar, Saket or Karol Bagh — arrange a free demo at your home, and start only when you are satisfied with the tutor.",
  },
  {
    question: "What is the fee for home tutors in Delhi?",
    answer:
      "Personal home tuitions in Delhi with Hustle Learning start at ₹350 per hour or ₹5,000 per month, and include a FREE Hustle Learning subscription worth ₹199/month. Final pricing depends on the student's class, subjects, number of sessions per week, and your location in Delhi. Share your requirement and our counsellor will confirm the exact fee on WhatsApp before the demo.",
  },
  {
    question: "Which classes and subjects do your home tutors cover?",
    answer:
      "Our home tutors in Delhi teach Classes 1–12 across all major subjects — Maths, Science, English, Hindi, Social Science for junior classes, and Physics, Chemistry, Biology and Mathematics for senior classes. Support is available for CBSE and ICSE school syllabi, plus JEE / NEET foundations for Classes 11–12.",
  },
  {
    question: "Which areas in Delhi do you serve?",
    answer:
      "We provide home tuitions across West Delhi, North West Delhi, North Delhi, North East Delhi, East Delhi, South Delhi, South West Delhi, Central Delhi and New Delhi — including Rohini, Pitampura, Janakpuri, Dwarka, Saket, Malviya Nagar, Laxmi Nagar, Mayur Vihar, Karol Bagh and Connaught Place. Use the area search above to check your locality.",
  },
  {
    question: "Are your home tutors verified?",
    answer:
      "Yes. Every home tutor in Delhi goes through ID verification, subject assessment and a trial teaching check. We match tutors by class experience and subject expertise, and parents can take a free demo at home before confirming.",
  },
  {
    question: "Can I get a female home tutor or a tutor for a specific language?",
    answer:
      "Yes. While sharing your requirement, mention your preference for a male or female tutor and your preferred teaching language (English, Hindi or bilingual). We try our best to match a home tutor in Delhi who fits your family's comfort.",
  },
  {
    question: "How are parents kept involved in home tuitions?",
    answer:
      "Parents receive regular updates on classes completed, chapters covered, test performance and upcoming goals. Tutors also share practice work after sessions so parents can see exactly how their child is progressing between school exams.",
  },
  {
    question: "Can I switch tutors if the match does not work?",
    answer:
      "Yes. If the teaching style or schedule does not suit your child after the first few sessions, tell us on WhatsApp and we will arrange a replacement home tutor in Delhi at no extra matching charge.",
  },
  {
    question: "Do you offer online tuitions if home tuition slots are full?",
    answer:
      "Yes. If a home tutor is not immediately available in your locality, you can start with personal online tuitions (starting at ₹500 per hour) and move to home tuition later. Both follow the same personalised study plan and include a FREE Hustle Learning subscription worth ₹199/month. See all options on our pricing page.",
  },
];

export default function HomeTuitionsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <main className="flex flex-1 flex-col">
        {/* ---------- Hero ---------- */}
        <section
          aria-labelledby="home-tuition-heading"
          className="mx-auto w-full max-w-[var(--container-wide)] px-4 pt-8 md:px-6 md:pt-12"
        >
          <div className="rounded-md bg-brand-navy px-5 py-8 sm:px-8 sm:py-10">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <h1
                  id="home-tuition-heading"
                  className="max-w-[22ch] text-3xl leading-[1.1] text-balance text-brand-white sm:text-4xl lg:text-[44px]"
                >
                  Home Tuitions in Delhi with Verified Home Tutors
                </h1>
                <p className="mt-4 max-w-[62ch] text-base leading-[1.6] text-brand-white/75">
                  Looking for trusted{" "}
                  <strong className="font-semibold text-brand-white">
                    home tutors in Delhi
                  </strong>
                  ? Hustle Learning provides personalised{" "}
                  <strong className="font-semibold text-brand-white">
                    home tuitions in Delhi
                  </strong>{" "}
                  for Classes 1–12 in Maths, Science, English and all major
                  subjects — taught one-to-one at your home, matched to your
                  school syllabus and exam goals.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/hire-a-tutor"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-accent px-7 text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover active:bg-accent-pressed"
                  >
                    Book a free demo
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/join-as-tutor"
                    className="inline-flex h-12 items-center justify-center rounded-md border border-white/30 px-7 text-sm font-bold text-brand-white transition-colors hover:border-brand-white hover:bg-white/10"
                  >
                    Join as a tutor
                  </Link>
                </div>

              </div>

              <div className="mx-auto w-full max-w-[420px]">
                <div className="relative hidden h-52 w-full sm:h-64 md:block">
                  <Image
                    src={heroImg}
                    alt="Home tutor teaching a student one-to-one at home in Delhi"
                    fill
                    sizes="420px"
                    priority
                    className="rounded-md object-cover object-center"
                  />
                </div>
                <p className="flex items-center justify-center gap-2 px-4 py-2 text-center text-sm font-bold text-brand-white md:mt-2">
                  <ShieldCheck
                    size={17}
                    aria-hidden="true"
                    className="shrink-0 text-accent"
                  />
                  ID-verified tutors for maximum security
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Finder cards ---------- */}
        <section
          aria-label="Ways to find your home tutor"
          className="mx-auto w-full max-w-[var(--container-wide)] px-4 pt-8 pb-8 md:px-6 md:pb-10"
        >
          <div className="mx-auto grid max-w-[980px] gap-4 sm:grid-cols-3">
            <Link
              href="#areas"
              className="flex aspect-[16/10] flex-col sm:aspect-[4/3] items-center justify-center gap-2 rounded-md bg-[#FDEBC8] p-6 text-center transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy text-brand-white">
                <MapPin size={22} aria-hidden="true" />
              </span>
              <span className="text-lg font-bold text-brand-navy">
                Search tutors by area
              </span>
              <span className="max-w-[26ch] text-sm leading-snug text-brand-navy/70">
                Browse 250+ localities across 9 Delhi regions
              </span>
            </Link>
            <Link
              href="#how-it-works"
              className="flex aspect-[16/10] flex-col sm:aspect-[4/3] items-center justify-center gap-2 rounded-md bg-[#E4EDFA] p-6 text-center transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy text-brand-white">
                <Users size={22} aria-hidden="true" />
              </span>
              <span className="text-lg font-bold text-brand-navy">
                How booking works
              </span>
              <span className="max-w-[26ch] text-sm leading-snug text-brand-navy/70">
                Free demo to regular classes in 2–3 days
              </span>
            </Link>
            <Link
              href="#classes"
              className="flex aspect-[16/10] flex-col sm:aspect-[4/3] items-center justify-center gap-2 rounded-md bg-[#E3F1E8] p-6 text-center transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy text-brand-white">
                <GraduationCap size={22} aria-hidden="true" />
              </span>
              <span className="text-lg font-bold text-brand-navy">
                Find tutors by class
              </span>
              <span className="max-w-[26ch] text-sm leading-snug text-brand-navy/70">
                Classes 1–5, 6–8, 9–10 and 11–12 covered
              </span>
            </Link>
          </div>
        </section>

        {/* ---------- Classes covered ---------- */}
        <section
          aria-labelledby="classes-heading"
          id="classes"
          className="mx-auto w-full max-w-[var(--container-wide)] scroll-mt-24 px-4 py-10 md:px-6 md:py-14"
        >
          <Reveal>
            <SectionHeading
              titleId="classes-heading"
              title="Find home tutors by class"
              description="From primary foundations to board and competitive years — choose your band and find a home tutor in Delhi who specialises in exactly that stage."
            />
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {CLASS_GROUPS.map((group, i) => (
              <Reveal key={group.band} delay={Math.min(i, 3) * 80} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-md ${group.bg} p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-16px_rgba(20,33,61,0.3)]`}
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/80 text-brand-navy">
                      <group.icon size={20} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-brand-navy">
                      {group.band}
                    </h3>
                  </span>
                  <p className="mt-3 text-sm leading-[1.65] text-brand-navy/80">
                    {group.text}
                  </p>
                  <div className="mt-auto pt-4">
                    <Link
                      href="/hire-a-tutor"
                      aria-label={`Find a home tutor for ${group.band} in Delhi`}
                      className="inline-flex h-11 w-full items-center justify-center rounded-md bg-accent px-5 text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover active:bg-accent-pressed"
                    >
                      Find a tutor
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-text-secondary">
            Studying in Class 6–10? Pair home tuition with free{" "}
            <Link href="/resources" className="font-semibold text-text-primary underline underline-offset-2">
              study material
            </Link>{" "}
            and chapter-wise{" "}
            <Link href="/courses" className="font-semibold text-text-primary underline underline-offset-2">
              courses
            </Link>{" "}
            for faster revision.
          </p>
        </section>

        {/* ---------- How it works ---------- */}
        <section
          aria-labelledby="how-heading"
          id="how-it-works"
          className="scroll-mt-24 bg-brand-navy py-10 md:py-14"
        >
          <div className="mx-auto w-full max-w-[var(--container-wide)] px-4 md:px-6">
            <Reveal>
              <h2
                id="how-heading"
                className="max-w-[24ch] text-4xl leading-[1.05] text-balance text-brand-white sm:text-5xl"
              >
                How home tuition booking works
              </h2>
              <p className="mt-3 max-w-[68ch] text-base leading-[1.6] text-brand-white/70">
                Four simple steps from enquiry to regular classes — usually
                completed within 2–3 days in most Delhi localities. Tap a step
                to see details.
              </p>
            </Reveal>
            <HowItWorks />
            <Reveal>
              <div className="mt-8 flex justify-center">
                <Link
                  href="/hire-a-tutor"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-accent px-7 text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover active:bg-accent-pressed"
                >
                  Book a free demo
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Why choose us + teaching approach (combined) ---------- */}
        <section
          aria-labelledby="why-heading"
          id="why"
          className="scroll-mt-24 bg-[#F3F4F9]"
        >
          <div className="mx-auto w-full max-w-[var(--container-wide)] px-4 py-10 md:px-6 md:py-14">
            <Reveal variant="right">
              <SectionHeading
                titleId="why-heading"
                title="Personalised Home Tuition for Better Learning"
                description="One-to-one home tuition in Delhi with dedicated attention, experienced tutors and learning support tailored to your child's needs."
              />
            </Reveal>
            <div className="mt-10 grid items-center gap-10 lg:mt-12 lg:grid-cols-[42%_58%] lg:gap-12">
            <Reveal variant="left">
              <figure className="overflow-hidden rounded-md border border-border bg-surface">
                <span className="relative block aspect-[4/3] w-full">
                  <Image
                    src={homeTutorImg}
                    alt="Personal home tutor explaining a concept to a student during a one-to-one session"
                    fill
                    sizes="(max-width: 1024px) 100vw, 620px"
                    loading="lazy"
                    className="object-cover object-center"
                  />
                </span>
              </figure>
            </Reveal>
            <Reveal variant="right">
              <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {WHY_CARDS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${item.chip} text-brand-navy`}
                      >
                        <Icon size={19} strokeWidth={2} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[15px] font-bold text-text-primary">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[13px] leading-snug text-text-secondary">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-dashed border-border pt-5">
                <h3 className="text-lg font-bold text-text-primary">
                  How We Support Your Child
                </h3>
                <ul className="mt-2.5 flex flex-col gap-2">
                  {[
                    "Learning plans based on school syllabus and academic needs.",
                    "Regular practice through worksheets and chapter-wise tests.",
                    "Progress updates to parents through WhatsApp.",
                  ].map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check
                        aria-hidden="true"
                        size={16}
                        strokeWidth={2.5}
                        className="mt-0.5 shrink-0 text-brand-navy"
                      />
                      <span className="text-[13px] leading-snug text-text-secondary">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-3.5 border-t border-dashed border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-lg font-bold text-text-primary">
                  Looking for the right home tutor?
                </h3>
                <Link
                  href="/hire-a-tutor"
                  className="hl-directional inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-md bg-brand-navy px-7 text-sm font-bold text-brand-white transition-all duration-200 hover:bg-[#24365c] hover:shadow-[0_12px_28px_rgba(20,33,61,0.28)] active:scale-[0.98] sm:w-auto"
                >
                  Book a Free Demo
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- Areas ---------- */}
        <section
          aria-labelledby="areas-heading"
          id="areas"
          className="mx-auto w-full max-w-[var(--container-wide)] scroll-mt-24 px-4 py-10 md:px-6 md:py-14"
        >
          <Reveal>
            <SectionHeading
              titleId="areas-heading"
              title="Search home tutors by area in Delhi"
              description="We provide home tuitions in Delhi across 9 regions and 250+ localities — including individual Dwarka and Rohini sectors. Search your area below — if your locality is listed, a verified home tutor can usually reach your home for a free demo."
            />
          </Reveal>
          <AreasSearch regions={TUITION_REGIONS} />
          <p className="mt-6 text-sm leading-relaxed text-text-secondary">
            Serving{" "}
            {TUITION_REGIONS.map((r) => r.region).join(" · ")}. Popular searches:
            home tutors in Rohini, home tuitions in Dwarka, home tutors in
            Laxmi Nagar, home tuitions in Saket, home tutors in Karol Bagh and
            home tuitions in Mayur Vihar. Do not see your block?{" "}
            <Link href="/hire-a-tutor" className="font-semibold text-text-primary underline underline-offset-2">
              Enquire anyway
            </Link>{" "}
            — we regularly add tutors in new Delhi localities.
          </p>
        </section>

        {/* ---------- Pricing (Personalised Learning style) ---------- */}
        <section
          aria-labelledby="pricing-heading"
          id="pricing"
          className="scroll-mt-24 bg-[#EAF0FA]"
        >
          <div className="mx-auto w-full max-w-[var(--container-wide)] px-4 py-10 md:px-6 md:py-14">
          <Reveal>
            <SectionHeading
              titleId="pricing-heading"
              title="Simple, transparent home tuition pricing"
              description="No hidden charges. Know the starting price upfront — confirm the exact fee for your class and locality before the demo."
            />
          </Reveal>
          <div className="mx-auto mt-10 grid w-full max-w-[1020px] gap-6 md:grid-cols-2 lg:gap-8">
            <Reveal className="h-full">
              <article className="flex h-full flex-col rounded-md border border-border bg-surface p-6 sm:p-7">
                <div className="flex items-center gap-3.5">
                  <span aria-hidden="true" className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#FDEBC8] text-brand-navy">
                    <House size={22} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="text-[22px] leading-tight font-bold text-text-primary">
                    Personal Home Tutor
                  </h3>
                </div>
                <p className="mt-3 text-[15px] leading-[1.65] text-text-secondary">
                  One-to-one teaching at your home in Delhi with individual
                  attention and parent updates.
                </p>
                <div className="mt-5 border-t border-dashed border-border pt-4">
                  <p className="text-[11px] font-bold tracking-[0.12em] text-text-muted uppercase">
                    Starting from
                  </p>
                  <div className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-1">
                    <p className="text-text-primary">
                      <span className="text-[26px] leading-none font-extrabold tracking-tight">₹350</span>
                      <span className="ml-1 text-sm font-medium text-text-secondary">/hour</span>
                    </p>
                    <p className="text-text-primary">
                      <span className="text-[26px] leading-none font-extrabold tracking-tight">₹5,000</span>
                      <span className="ml-1 text-sm font-medium text-text-secondary">/month</span>
                    </p>
                  </div>
                </div>
                <ul className="mt-5 flex flex-col gap-3">
                  {[
                    "One-to-one attention at your home.",
                    "Plan based on school syllabus and exam dates.",
                    "Regular practice, tests and progress updates.",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100">
                        <Check size={12} strokeWidth={3} className="text-amber-700" />
                      </span>
                      <span className="text-sm leading-[1.6] text-text-secondary">{b}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 inline-flex items-center gap-2 self-start rounded-md border border-amber-200 bg-[#FFF3D6] px-3 py-1.5 text-[13px] leading-snug font-bold text-text-primary">
                  <Gift size={15} aria-hidden="true" className="shrink-0 text-amber-600" />
                  FREE Hustle Learning subscription worth ₹199/month
                </p>
                <div className="mt-6 flex justify-center">
                  <Link
                    href="/hire-a-tutor"
                    aria-label="Request a callback about personal home tutoring"
                    className="hl-directional inline-flex h-12 w-full max-w-[320px] items-center justify-center gap-2 rounded-md bg-brand-navy px-7 text-sm font-bold text-brand-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#24365c] hover:shadow-[0_12px_28px_rgba(20,33,61,0.28)] active:scale-[0.98] active:bg-[#0e1828]"
                  >
                    Request a callback
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
            <Reveal delay={100} className="h-full">
              <article className="flex h-full flex-col rounded-md border border-border bg-surface p-6 sm:p-7">
                <div className="flex items-center gap-3.5">
                  <span aria-hidden="true" className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#E3EDFA] text-brand-navy">
                    <MonitorSmartphone size={22} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="text-[22px] leading-tight font-bold text-text-primary">
                    Personal Online Tutor
                  </h3>
                </div>
                <p className="mt-3 text-[15px] leading-[1.65] text-text-secondary">
                  Learn from anywhere with dedicated one-to-one online
                  tutoring sessions.
                </p>
                <div className="mt-5 border-t border-dashed border-border pt-4">
                  <p className="text-[11px] font-bold tracking-[0.12em] text-text-muted uppercase">
                    Starting from
                  </p>
                  <div className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-1">
                    <p className="text-text-primary">
                      <span className="text-[26px] leading-none font-extrabold tracking-tight">₹500</span>
                      <span className="ml-1 text-sm font-medium text-text-secondary">/hour</span>
                    </p>
                  </div>
                </div>
                <ul className="mt-5 flex flex-col gap-3">
                  {[
                    "Personalised one-to-one teaching.",
                    "Flexible online learning, from anywhere.",
                    "Individual attention and doubt-solving.",
                    "Concept clarification and subject-focused guidance.",
                    "Learning at your own pace.",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100">
                        <Check size={12} strokeWidth={3} className="text-amber-700" />
                      </span>
                      <span className="text-sm leading-[1.6] text-text-secondary">{b}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 inline-flex items-center gap-2 self-start rounded-md border border-amber-200 bg-[#FFF3D6] px-3 py-1.5 text-[13px] leading-snug font-bold text-text-primary">
                  <Gift size={15} aria-hidden="true" className="shrink-0 text-amber-600" />
                  FREE Hustle Learning subscription worth ₹199/month
                </p>
                <div className="mt-6 flex justify-center">
                  <Link
                    href="/#hero-enquiry"
                    aria-label="Request a callback about personal online tutoring"
                    className="hl-directional inline-flex h-12 w-full max-w-[320px] items-center justify-center gap-2 rounded-md bg-brand-navy px-7 text-sm font-bold text-brand-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#24365c] hover:shadow-[0_12px_28px_rgba(20,33,61,0.28)] active:scale-[0.98] active:bg-[#0e1828]"
                  >
                    Request a callback
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
          <p className="mx-auto mt-6 max-w-[760px] text-center text-sm leading-relaxed text-text-secondary">
            The final fee depends on class and subjects, sessions per week and
            duration, locality and travel, and board vs competitive focus —
            your counsellor confirms the exact fee on WhatsApp before the demo.
          </p>
          </div>
        </section>

        {/* ---------- FAQs ---------- */}
        <section
          aria-labelledby="faqs-heading"
          id="faqs"
          className="mx-auto w-full max-w-[768px] scroll-mt-24 px-4 py-10 md:px-6 md:py-14"
        >
          <Reveal>
            <h2
              id="faqs-heading"
              className="max-w-[24ch] text-4xl leading-[1.05] text-balance text-text-primary sm:text-5xl"
            >
              Home tuitions in Delhi — FAQs
            </h2>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.6] text-text-secondary">
              Answers about fees, areas, tutor verification and how home tutors
              in Delhi work. Still unsure?{" "}
              <a
                href={CONTACT.telHref}
                className="font-semibold text-text-primary underline decoration-accent decoration-2 underline-offset-4"
              >
                Talk to our experts
              </a>
              .
            </p>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {HOME_TUITION_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-md border border-border bg-surface px-4 py-3"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-text-primary [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-text-muted transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-200 ease-out group-open:grid-rows-[1fr]">
                  <div className="overflow-hidden">
                    <p className="pt-2 text-sm leading-[1.65] text-text-secondary">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>

        <CtaBand />
      </main>
    </div>
  );
}
