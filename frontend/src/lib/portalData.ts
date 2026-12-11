import type { PortalLearnerProfile } from "./portal";

/**
 * Clearly labelled synthetic preview learners used only while live backend
 * integration and office-verified guardian authentication are pending.
 */
export const samplePortalLearners: readonly PortalLearnerProfile[] = [
  {
    id: "sample-grade-2",
    displayName: "Sample Learner 1",
    gradeLabel: "Grade 2",
    phaseLabel: "Foundation Phase (CAPS)",
    accountReference: "SAMPLE-995503206-G2",
    feeEntries: [
      {
        id: "f1",
        date: "2026-01-12",
        description: "Sample Annual Registration Fee",
        category: "registration",
        status: "paid",
        amountCents: 65000,
      },
      {
        id: "f2",
        date: "2026-01-15",
        description: "Sample Term 1 Tuition Fee",
        category: "tuition",
        status: "paid",
        amountCents: 240000,
      },
      {
        id: "f3",
        date: "2026-01-20",
        description: "Sample EFT Payment Received",
        category: "payment",
        status: "paid",
        amountCents: 305000,
      },
      {
        id: "f4",
        date: "2026-04-08",
        description: "Sample Term 2 Tuition Fee",
        category: "tuition",
        status: "due",
        amountCents: 240000,
      },
      {
        id: "f5",
        date: "2026-04-14",
        description: "Sample Part Payment Received",
        category: "payment",
        status: "paid",
        amountCents: 120000,
      },
    ],
    termReports: {
      1: {
        term: 1,
        publishedDate: "2026-03-27",
        subjects: [
          {
            subject: "English Home Language",
            level: 6,
            percentage: 76,
            teacherNote: "Reads grade-level passages aloud with steady fluency.",
          },
          {
            subject: "First Additional Language",
            level: 5,
            percentage: 68,
            teacherNote: "Participates enthusiastically in spoken vocabulary exercises.",
          },
          {
            subject: "Mathematics",
            level: 6,
            percentage: 74,
            teacherNote: "Confident with two-digit addition, subtraction, and number patterns.",
          },
          {
            subject: "Life Skills",
            level: 7,
            percentage: 84,
            teacherNote: "Cooperative classroom habits and neat project work.",
          },
        ],
        attendance: { presentDays: 50, schoolDays: 52, absentDays: 2, lateArrivals: 1 },
        educatorSummary: "Sample preview comment: Strong Foundation Phase start in Term 1.",
      },
      2: {
        term: 2,
        publishedDate: "2026-06-26",
        subjects: [
          {
            subject: "English Home Language",
            level: 6,
            percentage: 78,
            teacherNote: "Improving sentence punctuation and comprehension answers.",
          },
          {
            subject: "First Additional Language",
            level: 5,
            percentage: 69,
            teacherNote: "Steady progress with listening and reading tasks.",
          },
          {
            subject: "Mathematics",
            level: 6,
            percentage: 75,
            teacherNote: "Accurate mental strategies and word-problem layout.",
          },
          {
            subject: "Life Skills",
            level: 7,
            percentage: 86,
            teacherNote: "Curious participation during creative and physical activities.",
          },
        ],
        attendance: { presentDays: 49, schoolDays: 50, absentDays: 1, lateArrivals: 0 },
        educatorSummary: "Sample preview comment: Consistent classroom effort across Term 2.",
      },
      3: {
        term: 3,
        publishedDate: "2026-09-25",
        subjects: [
          {
            subject: "English Home Language",
            level: 7,
            percentage: 81,
            teacherNote: "Writing clear short paragraphs independently.",
          },
          {
            subject: "First Additional Language",
            level: 6,
            percentage: 72,
            teacherNote: "Growing confidence reading aloud in class.",
          },
          {
            subject: "Mathematics",
            level: 6,
            percentage: 77,
            teacherNote: "Strong understanding of place value and time.",
          },
          {
            subject: "Life Skills",
            level: 7,
            percentage: 88,
            teacherNote: "Helpful leader in group learning tasks.",
          },
        ],
        attendance: { presentDays: 52, schoolDays: 53, absentDays: 1, lateArrivals: 1 },
        educatorSummary: "Sample preview comment: Ready for final primary-year consolidation.",
      },
      4: null,
    },
  },
  {
    id: "sample-grade-6",
    displayName: "Sample Learner 2",
    gradeLabel: "Grade 6",
    phaseLabel: "Intermediate Phase (CAPS)",
    accountReference: "SAMPLE-995503206-G6",
    feeEntries: [
      {
        id: "g1",
        date: "2026-01-12",
        description: "Sample Re-Registration Fee",
        category: "registration",
        status: "paid",
        amountCents: 65000,
      },
      {
        id: "g2",
        date: "2026-01-15",
        description: "Sample Term 1 Tuition Fee",
        category: "tuition",
        status: "paid",
        amountCents: 260000,
      },
      {
        id: "g3",
        date: "2026-01-22",
        description: "Sample EFT Payment Received",
        category: "payment",
        status: "paid",
        amountCents: 325000,
      },
      {
        id: "g4",
        date: "2026-04-08",
        description: "Sample Term 2 Tuition Fee",
        category: "tuition",
        status: "pending",
        amountCents: 260000,
      },
    ],
    termReports: {
      1: {
        term: 1,
        publishedDate: "2026-03-27",
        subjects: [
          {
            subject: "English Home Language",
            level: 6,
            percentage: 74,
            teacherNote: "Well-structured descriptive paragraphs and summaries.",
          },
          {
            subject: "First Additional Language",
            level: 5,
            percentage: 66,
            teacherNote: "Consistent homework completion.",
          },
          {
            subject: "Mathematics",
            level: 5,
            percentage: 67,
            teacherNote: "Solid whole-number arithmetic; practice fraction equivalence.",
          },
          {
            subject: "Natural Sciences & Technology",
            level: 6,
            percentage: 75,
            teacherNote: "Thoughtful practical observations.",
          },
          {
            subject: "Social Sciences",
            level: 6,
            percentage: 73,
            teacherNote: "Clear mapwork and source responses.",
          },
          {
            subject: "Life Skills",
            level: 7,
            percentage: 82,
            teacherNote: "Responsible teamwork and steady focus.",
          },
        ],
        attendance: { presentDays: 51, schoolDays: 52, absentDays: 1, lateArrivals: 0 },
        educatorSummary: "Sample preview comment: Dependable start to Intermediate Phase Term 1.",
      },
      2: null,
      3: null,
      4: null,
    },
  },
] as const;
