/** Primary school phase breakdown aligned to the South African CAPS structure. */
export interface AcademicPhase {
  readonly id: "foundation" | "intermediate" | "senior-entry";
  readonly title: string;
  readonly grades: string;
  readonly summary: string;
  readonly tone: "blue" | "pink" | "cream";
}

/** Verified DBE EMIS profile figure or institutional registration fact. */
export interface AcademicProfileFact {
  readonly label: string;
  readonly value: string;
}

export const academicPhases: readonly AcademicPhase[] = [
  {
    id: "foundation",
    title: "Foundation Phase",
    grades: "Grades R–3",
    summary:
      "Early literacy, foundational numeracy, and structured English-medium learning under CAPS, building smoothly from community early childhood preparation.",
    tone: "blue",
  },
  {
    id: "intermediate",
    title: "Intermediate Phase",
    grades: "Grades 4–6",
    summary:
      "Expanding core primary subjects in line with the South African CAPS curriculum while strengthening reading comprehension, reasoning, and study habits.",
    tone: "pink",
  },
  {
    id: "senior-entry",
    title: "Senior Phase Primary",
    grades: "Grade 7",
    summary:
      "Consolidating primary school mastery in the final primary year so learners transition confidently to secondary schooling.",
    tone: "cream",
  },
] as const;

export const academicProfileFacts: readonly AcademicProfileFact[] = [
  { label: "DBE Registered Name", value: "Arise English Medium" },
  { label: "National EMIS Number", value: "995503206" },
  { label: "Education District", value: "Mopani West (Greater Tzaneen Local Municipality)" },
  { label: "Enrolment & Staffing (DBE EMIS)", value: "Approximately 239 learners · 10 educators (~24:1 ratio)" },
  { label: "Curriculum Framework", value: "South African CAPS curriculum (Grades R–7)" },
  { label: "Boarding Status", value: "Day school only — does not offer boarding facilities" },
] as const;
