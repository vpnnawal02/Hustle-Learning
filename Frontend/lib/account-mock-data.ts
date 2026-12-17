/**
 * Centralized mock data for the Student Profile / My Account frontend.
 *
 * DEMONSTRATION DATA ONLY. Every value here is a placeholder shaped like
 * a future API response so components never hardcode student information.
 * Replace these exports with API calls (Supabase) without touching pages.
 *
 * Subscription pricing is intentionally NOT duplicated here — it comes
 * from lib/subscription-plans.ts (single source of truth, aligned with
 * the site pricing cards: Foundation ₹99 / Advanced ₹129 / Aspirant ₹149).
 */

export interface MockStudent {
  fullName: string;
  email: string;
  phone: string;
  classLevel: string;
  board: string;
  session: string;
  schoolName: string;
  stream: string | null;
  subjects: string[];
  avatarUrl: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  memberSinceLabel: string;
  lastLoginLabel: string;
  accountCreatedLabel: string;
}

export const MOCK_STUDENT: MockStudent = {
  fullName: "Vipin Sharma",
  email: "vipin@example.com",
  phone: "9876543210",
  classLevel: "Class 10",
  board: "CBSE",
  session: "2026–27",
  schoolName: "City Convent School",
  stream: null,
  subjects: ["Mathematics", "Science", "English", "Social Science"],
  avatarUrl: null,
  emailVerified: true,
  phoneVerified: false,
  memberSinceLabel: "January 2026",
  lastLoginLabel: "Today, 9:41 AM",
  accountCreatedLabel: "12 January 2026",
};

export interface LearningStats {
  questionsAttempted: number;
  drillsCompleted: number;
  assignmentsCompleted: number;
  averageAccuracy: number;
}

export const MOCK_LEARNING_STATS: LearningStats = {
  questionsAttempted: 1240,
  drillsCompleted: 38,
  assignmentsCompleted: 12,
  averageAccuracy: 82,
};

export type ActivityType = "Drill" | "Assignment" | "Question Bank";

export interface RecentActivityItem {
  id: string;
  title: string;
  type: ActivityType;
  dateLabel: string;
  status?: string;
}

export const MOCK_RECENT_ACTIVITY: RecentActivityItem[] = [
  {
    id: "act-1",
    title: "Mathematics Drill – Real Numbers",
    type: "Drill",
    dateLabel: "Today",
    status: "Completed · 86% accuracy",
  },
  {
    id: "act-2",
    title: "Science Drill – Life Processes",
    type: "Drill",
    dateLabel: "Yesterday",
    status: "Completed · 78% accuracy",
  },
  {
    id: "act-3",
    title: "Weekly Assignment – Mathematics",
    type: "Assignment",
    dateLabel: "12 Dec 2026",
    status: "Submitted",
  },
  {
    id: "act-4",
    title: "Science Question Bank – Electricity",
    type: "Question Bank",
    dateLabel: "10 Dec 2026",
    status: "Attempted",
  },
];

export interface DrillRecord {
  id: string;
  name: string;
  subject: string;
  chapter: string;
  questionsAttempted: number;
  accuracy: number;
  completionDate: string; // ISO YYYY-MM-DD
}

export const MOCK_DRILLS: DrillRecord[] = [
  { id: "drill-1", name: "Real Numbers Drill", subject: "Mathematics", chapter: "Real Numbers", questionsAttempted: 25, accuracy: 86, completionDate: "2026-12-16" },
  { id: "drill-2", name: "Life Processes Drill", subject: "Science", chapter: "Life Processes", questionsAttempted: 20, accuracy: 78, completionDate: "2026-12-15" },
  { id: "drill-3", name: "Light – Reflection Drill", subject: "Science", chapter: "Light – Reflection and Refraction", questionsAttempted: 30, accuracy: 83, completionDate: "2026-12-08" },
  { id: "drill-4", name: "Polynomials Drill", subject: "Mathematics", chapter: "Polynomials", questionsAttempted: 25, accuracy: 72, completionDate: "2026-11-28" },
  { id: "drill-5", name: "Chemical Reactions Drill", subject: "Science", chapter: "Chemical Reactions and Equations", questionsAttempted: 20, accuracy: 90, completionDate: "2026-11-20" },
];

export type AssignmentStatus = "Pending" | "Submitted" | "Evaluated" | "Overdue";

export interface AssignmentRecord {
  id: string;
  name: string;
  subject: string;
  assignedDate: string; // ISO
  submissionDate: string | null; // ISO or null
  status: AssignmentStatus;
}

export const MOCK_ASSIGNMENTS: AssignmentRecord[] = [
  { id: "asg-1", name: "Weekly Assignment – Mathematics (Ch. 1)", subject: "Mathematics", assignedDate: "2026-12-08", submissionDate: "2026-12-12", status: "Evaluated" },
  { id: "asg-2", name: "Weekly Assignment – Science (Ch. 5)", subject: "Science", assignedDate: "2026-12-15", submissionDate: null, status: "Pending" },
  { id: "asg-3", name: "Weekly Assignment – English (Literature)", subject: "English", assignedDate: "2026-11-24", submissionDate: "2026-11-27", status: "Submitted" },
  { id: "asg-4", name: "Weekly Assignment – Social Science", subject: "Social Science", assignedDate: "2026-11-10", submissionDate: null, status: "Overdue" },
];

export type SubscriptionStatus =
  | "Active"
  | "Pending Payment"
  | "Payment Failed"
  | "Expired"
  | "Cancelled"
  | "Pending Cancellation";

export interface MockSubscription {
  /** PlanId from lib/subscription-plans.ts */
  planId: "foundation" | "advanced" | "aspirant";
  classCategoryLabel: string;
  status: SubscriptionStatus;
  purchaseDateLabel: string;
  startDateLabel: string;
  renewalDateLabel: string | null;
  billingCycleLabel: string;
}

export const MOCK_SUBSCRIPTION: MockSubscription = {
  planId: "foundation",
  classCategoryLabel: "Class 10",
  status: "Active",
  purchaseDateLabel: "1 December 2026",
  startDateLabel: "1 December 2026",
  renewalDateLabel: "1 January 2027",
  billingCycleLabel: "Monthly",
};

export type PaymentStatus = "Successful" | "Pending" | "Failed" | "Refunded";

export interface PaymentRecord {
  id: string;
  transactionId: string;
  planName: string;
  amount: number;
  paymentDate: string; // ISO YYYY-MM-DD
  method: string;
  status: PaymentStatus;
}

export const MOCK_PAYMENTS: PaymentRecord[] = [
  { id: "pay-1", transactionId: "TXN20261201001", planName: "Foundation (Classes 6–10)", amount: 99, paymentDate: "2026-12-01", method: "UPI", status: "Successful" },
  { id: "pay-2", transactionId: "TXN20261101002", planName: "Foundation (Classes 6–10)", amount: 99, paymentDate: "2026-11-01", method: "UPI", status: "Successful" },
  { id: "pay-3", transactionId: "TXN20261001003", planName: "Foundation (Classes 6–10)", amount: 99, paymentDate: "2026-10-01", method: "Card", status: "Successful" },
  { id: "pay-4", transactionId: "TXN20260901004", planName: "Foundation (Classes 6–10)", amount: 99, paymentDate: "2026-09-01", method: "UPI", status: "Failed" },
];

export type EnrolledCourseStatus = "Active" | "Completed" | "Paused";

export interface EnrolledCourse {
  id: string;
  /** Course id from lib/components/class-courses.ts (getAllClassCourses). */
  courseId: string;
  billingPlan: "Monthly" | "Yearly";
  status: EnrolledCourseStatus;
  enrolledDateLabel: string;
  /** Demonstration progress 0–100 (future backend value). */
  progressPercent: number;
}

export const MOCK_ENROLLED_COURSES: EnrolledCourse[] = [
  {
    id: "enr-1",
    courseId: "class-10-mathematics",
    billingPlan: "Monthly",
    status: "Active",
    enrolledDateLabel: "1 December 2026",
    progressPercent: 42,
  },
  {
    id: "enr-2",
    courseId: "class-10-science",
    billingPlan: "Monthly",
    status: "Active",
    enrolledDateLabel: "1 December 2026",
    progressPercent: 35,
  },
];

/** Class / preparation options for the Academic Profile form. */
export const ACADEMIC_CLASS_OPTIONS = [
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
  "JEE",
  "NEET",
] as const;

export const BOARD_OPTIONS = ["CBSE", "ICSE", "State Board", "Other"] as const;

export const STREAM_OPTIONS_11_12 = ["Science", "Commerce", "Humanities"] as const;

const SUBJECTS_6_10 = ["English", "Hindi", "Mathematics", "Science", "Social Science"];

const SUBJECTS_11_12_BY_STREAM: Record<string, string[]> = {
  Science: ["Physics", "Chemistry", "Mathematics", "Biology"],
  Commerce: ["Accountancy", "Business Studies", "Economics", "Mathematics"],
  Humanities: ["History", "Political Science", "Economics", "Geography", "English"],
};

const SUBJECTS_JEE = ["Physics", "Chemistry", "Mathematics"];
const SUBJECTS_NEET = ["Physics", "Chemistry", "Biology"];

/** Subject choices depend on class/preparation (and stream for 11–12). */
export function getSubjectsFor(classLevel: string, stream: string | null): string[] {
  if (classLevel === "JEE") return SUBJECTS_JEE;
  if (classLevel === "NEET") return SUBJECTS_NEET;
  if (classLevel === "Class 11" || classLevel === "Class 12") {
    if (stream && SUBJECTS_11_12_BY_STREAM[stream]) {
      return SUBJECTS_11_12_BY_STREAM[stream];
    }
    // No stream picked yet: union so the form can still render options.
    return Array.from(new Set(Object.values(SUBJECTS_11_12_BY_STREAM).flat()));
  }
  return SUBJECTS_6_10;
}

export function needsStream(classLevel: string): boolean {
  return classLevel === "Class 11" || classLevel === "Class 12";
}

/**
 * Academic sessions around the current year, e.g. 2026–27.
 * Generated dynamically — never hardcode a fixed session list.
 */
export function getAcademicSessionOptions(): string[] {
  const year = new Date().getFullYear();
  const options: string[] = [];
  for (let y = year - 2; y <= year + 2; y += 1) {
    options.push(`${y}–${String((y + 1) % 100).padStart(2, "0")}`);
  }
  return options;
}

export interface HelpFaqCategory {
  id: string;
  title: string;
  faqs: { question: string; answer: string }[];
}

/**
 * Generic help content only — no invented official policies.
 * Link out to the real Terms/Privacy/Subscription pages where relevant.
 */
export const MOCK_HELP_FAQS: HelpFaqCategory[] = [
  {
    id: "account",
    title: "Account & Registration",
    faqs: [
      {
        question: "How do I create a student account?",
        answer:
          "Use Login → Register on this website and complete the registration form. Our team will verify your details and share sign-in details with you (see the Terms of Use for account rules).",
      },
      {
        question: "I forgot my password. What should I do?",
        answer:
          "Use “Forgot password?” on the Login page. If you still cannot sign in, contact support using the options below.",
      },
    ],
  },
  {
    id: "subscriptions",
    title: "Subscriptions",
    faqs: [
      {
        question: "What subscription plans are available?",
        answer:
          "Foundation (Classes 6–10) at ₹99/month, Advanced (Classes 11–12) at ₹129/month, and Aspirant (JEE & NEET) at ₹149/month. See My Subscription for the plan comparison.",
      },
      {
        question: "How do I change my plan?",
        answer:
          "Changing your academic profile does not change your subscription. To switch plans, go to My Subscription and choose an available plan, or start again from the Subscribe page.",
      },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    faqs: [
      {
        question: "Where can I see my payment history?",
        answer:
          "Open Payment History in My Account to view transaction records, amounts and statuses. This demo shows sample records only.",
      },
      {
        question: "Can I download an invoice?",
        answer:
          "Successful transactions in Payment History offer a sample invoice download in this frontend demo. Real invoices will be issued after payment integration.",
      },
    ],
  },
  {
    id: "study-material",
    title: "Study Material",
    faqs: [
      {
        question: "How is study material organised?",
        answer:
          "Resources are organised by class, subject and chapter — notes, NCERT solutions, important questions, sample papers and more. Use Study Material in the top navigation to browse.",
      },
    ],
  },
  {
    id: "drill-mode",
    title: "Drill Mode",
    faqs: [
      {
        question: "What is Drill Mode?",
        answer:
          "Drill Mode is timer-based MCQ practice with instant feedback. Completed drills appear under Learning Activity.",
      },
    ],
  },
  {
    id: "technical",
    title: "Technical Issues",
    faqs: [
      {
        question: "A page is not loading correctly. What can I try?",
        answer:
          "Refresh the page, check your connection, and try again. If the problem continues, report it below with the page name and a short description.",
      },
    ],
  },
];

export function formatDateLabel(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatCount(n: number): string {
  return n.toLocaleString("en-IN");
}
