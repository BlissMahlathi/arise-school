/** Planned parent verification channels restricted to office-registered contacts. */
export type AuthChannel = "magic-link" | "phone-otp";

/** Independent fee ledger categories. */
export type FeeCategory = "tuition" | "registration" | "payment";

/** Active filter state in the fee statement view. */
export type FeeFilter = "all" | FeeCategory;

/** Settlement status of an individual ledger item. */
export type FeeEntryStatus = "paid" | "due" | "pending";

/** South African school term number (1 through 4). */
export type TermNumber = 1 | 2 | 3 | 4;

/** Official South African CAPS 7-point achievement scale. */
export type CapsAchievementLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface FeeLedgerEntry {
  readonly id: string;
  readonly date: string;
  readonly description: string;
  readonly category: FeeCategory;
  readonly status: FeeEntryStatus;
  readonly amountCents: number;
}

export interface FeeSummary {
  readonly totalChargedCents: number;
  readonly totalPaidCents: number;
  readonly balanceDueCents: number;
}

export interface CapsSubjectResult {
  readonly subject: string;
  readonly level: CapsAchievementLevel;
  readonly percentage: number;
  readonly teacherNote: string;
}

export interface AttendanceRecord {
  readonly presentDays: number;
  readonly schoolDays: number;
  readonly absentDays: number;
  readonly lateArrivals: number;
}

export interface CapsTermReport {
  readonly term: TermNumber;
  readonly publishedDate: string;
  readonly subjects: readonly CapsSubjectResult[];
  readonly attendance: AttendanceRecord;
  readonly educatorSummary: string;
}

export interface PortalLearnerProfile {
  readonly id: string;
  readonly displayName: string;
  readonly gradeLabel: string;
  readonly phaseLabel: string;
  readonly accountReference: string;
  readonly feeEntries: readonly FeeLedgerEntry[];
  readonly termReports: Readonly<Record<TermNumber, CapsTermReport | null>>;
}

function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${String(value)}`);
}

/** Filters fee ledger items by category using an exhaustive union check. */
export function filterFeeEntries(
  entries: readonly FeeLedgerEntry[],
  filter: FeeFilter,
): readonly FeeLedgerEntry[] {
  switch (filter) {
    case "all":
      return entries;
    case "tuition":
    case "registration":
    case "payment":
      return entries.filter((entry) => entry.category === filter);
    default:
      return assertNever(filter);
  }
}

/** Calculates total billed charges, payments received, and remaining balance in cents. */
export function calculateFeeSummary(entries: readonly FeeLedgerEntry[]): FeeSummary {
  let totalChargedCents = 0;
  let totalPaidCents = 0;

  for (const entry of entries) {
    const safeAmount = Number.isFinite(entry.amountCents) ? Math.max(Math.round(entry.amountCents), 0) : 0;
    switch (entry.category) {
      case "tuition":
      case "registration":
        totalChargedCents += safeAmount;
        break;
      case "payment":
        totalPaidCents += safeAmount;
        break;
      default:
        assertNever(entry.category);
    }
  }

  return {
    totalChargedCents,
    totalPaidCents,
    balanceDueCents: totalChargedCents - totalPaidCents,
  };
}

/** Formats integer ZAR cents deterministically (for example, `R 1 250.00`). */
export function formatZarFromCents(cents: number): string {
  if (!Number.isFinite(cents)) {
    return "R 0.00";
  }
  const rounded = Math.round(cents);
  const sign = rounded < 0 ? "-" : "";
  const abs = Math.abs(rounded);
  const whole = Math.floor(abs / 100)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const decimals = (abs % 100).toString().padStart(2, "0");
  return `${sign}R ${whole}.${decimals}`;
}

/** Computes rounded attendance percentage bounded to 0–100. */
export function calculateAttendanceRate(presentDays: number, schoolDays: number): number {
  if (!Number.isFinite(presentDays) || !Number.isFinite(schoolDays) || schoolDays <= 0 || presentDays <= 0) {
    return 0;
  }
  const boundedPresent = Math.min(presentDays, schoolDays);
  return Math.round((boundedPresent / schoolDays) * 100);
}

/** Maps a South African CAPS achievement level (1–7) to its official descriptor. */
export function describeCapsLevel(level: CapsAchievementLevel): string {
  switch (level) {
    case 7:
      return "Outstanding achievement";
    case 6:
      return "Meritorious achievement";
    case 5:
      return "Substantial achievement";
    case 4:
      return "Adequate achievement";
    case 3:
      return "Moderate achievement";
    case 2:
      return "Elementary achievement";
    case 1:
      return "Not achieved";
    default:
      return assertNever(level);
  }
}
