/** Required document item parents prepare before applying at the school office. */
export interface AdmissionDocument {
  readonly id: string;
  readonly label: string;
  readonly applicability: string;
  readonly detail: string;
}

/** Step in the in-person admissions process at Stand No. 104. */
export interface AdmissionStep {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

export const admissionDocuments: readonly AdmissionDocument[] = [
  {
    id: "birth-certificate",
    label: "Certified copy of learner's birth certificate",
    applicability: "All applicants",
    detail: "Ensure the copy carries an official certification stamp.",
  },
  {
    id: "parent-ids",
    label: "Certified copies of parents' or guardians' IDs",
    applicability: "All applicants",
    detail: "Certified identification documents for responsible parents or legal guardians.",
  },
  {
    id: "proof-of-residence",
    label: "Proof of residence",
    applicability: "All applicants",
    detail: "Current confirmation of family residential address.",
  },
  {
    id: "school-report",
    label: "Learner's latest school report",
    applicability: "Continuing & transfer learners",
    detail: "Most recent progress report from the learner's previous school or grade.",
  },
  {
    id: "immunisation-card",
    label: "Immunisation / Road-to-Health card",
    applicability: "Grade R or Grade 1 entry",
    detail: "Required specifically for learners entering Grade R or Grade 1.",
  },
] as const;

export const admissionSteps: readonly AdmissionStep[] = [
  {
    stepNumber: "01",
    title: "Request the current fee schedule",
    description:
      "As an independent, fee-charging primary school, Arise sets its own tuition and registration fees rather than following public school quintile exemptions. Ask the school office for the current fee schedule.",
  },
  {
    stepNumber: "02",
    title: "Prepare certified supporting documents",
    description:
      "Gather certified copies of the learner's birth certificate, parents' or guardians' IDs, proof of residence, latest school report, and the Road-to-Health card for Grade R or Grade 1 entry.",
  },
  {
    stepNumber: "03",
    title: "Apply in person at Stand No. 104",
    description:
      "Submit your application directly through the school office at Stand No. 104, Petanenge Village during office hours (Monday to Friday, 07:00 – 16:00). Follow the school's Facebook page for general announcements.",
  },
] as const;

/**
 * Counts how many listed admission documents are marked ready in a local checklist.
 */
export function countCheckedDocuments(
  checkedIds: ReadonlySet<string>,
  documents: readonly AdmissionDocument[],
): number {
  let count = 0;
  for (const doc of documents) {
    if (checkedIds.has(doc.id)) {
      count += 1;
    }
  }
  return count;
}
