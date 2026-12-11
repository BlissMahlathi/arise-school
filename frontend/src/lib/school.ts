/** Verified institutional, registration, location, and contact facts for the school. */
export const schoolInfo = {
  name: "Arise Independent English Medium",
  dbeRegisteredName: "Arise English Medium",
  shortName: "Arise",
  tagline: "Brighter learning outcomes",
  classification: "Independent, fee-charging primary school",
  phases: "Grades R–7",
  curriculum: "South African CAPS curriculum",
  boardingStatus: "Day school (does not offer boarding facilities)",
  emisNumber: "995503206",
  educationDistrict: "Mopani West education district",
  municipality: "Greater Tzaneen Local Municipality",
  province: "Limpopo",
  learnersEstimate: "Approximately 239 learners",
  educatorsCount: "10 educators",
  learnerEducatorRatio: "Roughly 24:1",
  associatedPreSchool: "Arise Pre-School",
  location: "Petanenge Village",
  physicalAddress: "Stand No. 104, Petanenge Village, Nkowankowa / Tzaneen, 0850",
  postalAddress: "P.O. Box 2765, Tzaneen, 0850",
  officeHours: "Monday to Friday, 07:00 – 16:00 (closed on weekends)",
  phone: "+27 79 444 9380",
  phoneHref: "tel:+27794449380",
  email: "blissmahlathi37@gmail.com",
  emailHref: "mailto:blissmahlathi37@gmail.com",
  announcementsChannel: "Facebook page for general announcements",
} as const;

/** Key institutional badge shown across landing and profile summaries. */
export interface SnapshotFact {
  readonly label: string;
  readonly value: string;
  readonly detail: string;
}

export const schoolSnapshots: readonly SnapshotFact[] = [
  {
    label: "Phase & Curriculum",
    value: "Grades R–7",
    detail: "South African CAPS curriculum · Day school",
  },
  {
    label: "DBE Registration",
    value: "EMIS 995503206",
    detail: "Mopani West district · Greater Tzaneen",
  },
  {
    label: "School Community",
    value: "~239 Learners",
    detail: "10 educators (~24:1 learner-to-educator ratio)",
  },
  {
    label: "Office Hours",
    value: "Mon–Fri · 07:00–16:00",
    detail: "Stand No. 104 · Closed on weekends",
  },
] as const;
