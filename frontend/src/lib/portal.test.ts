import { describe, expect, test } from "vitest";
import {
  calculateAttendanceRate,
  calculateFeeSummary,
  describeCapsLevel,
  filterFeeEntries,
  formatZarFromCents,
} from "./portal";
import { samplePortalLearners } from "./portalData";

describe("filterFeeEntries", () => {
  const sampleEntries = samplePortalLearners[0]?.feeEntries ?? [];

  test("returns all entries for 'all' and narrows to a specific category", () => {
    expect(filterFeeEntries(sampleEntries, "all")).toHaveLength(sampleEntries.length);
    expect(filterFeeEntries(sampleEntries, "registration")).toHaveLength(1);
    expect(filterFeeEntries(sampleEntries, "payment")).toHaveLength(2);
    expect(filterFeeEntries(sampleEntries, "tuition")).toHaveLength(2);
  });

  test("handles empty ledger input cleanly", () => {
    expect(filterFeeEntries([], "all")).toEqual([]);
    expect(filterFeeEntries([], "tuition")).toEqual([]);
  });
});

describe("calculateFeeSummary", () => {
  test("totals billed charges, payments, and remaining balance in integer cents", () => {
    const sampleEntries = samplePortalLearners[0]?.feeEntries ?? [];
    expect(calculateFeeSummary(sampleEntries)).toEqual({
      totalChargedCents: 545000,
      totalPaidCents: 425000,
      balanceDueCents: 120000,
    });
  });

  test("handles empty array and invalid non-finite/negative amounts safely", () => {
    expect(calculateFeeSummary([])).toEqual({
      totalChargedCents: 0,
      totalPaidCents: 0,
      balanceDueCents: 0,
    });
    expect(
      calculateFeeSummary([
        {
          id: "bad-1",
          date: "2026-01-01",
          description: "Invalid negative",
          category: "tuition",
          status: "due",
          amountCents: -500,
        },
        {
          id: "bad-2",
          date: "2026-01-01",
          description: "Invalid NaN",
          category: "payment",
          status: "paid",
          amountCents: Number.NaN,
        },
      ]),
    ).toEqual({
      totalChargedCents: 0,
      totalPaidCents: 0,
      balanceDueCents: 0,
    });
  });
});

describe("formatZarFromCents", () => {
  test("formats positive, zero, negative, and non-finite cent amounts", () => {
    expect(formatZarFromCents(125000)).toBe("R 1 250.00");
    expect(formatZarFromCents(0)).toBe("R 0.00");
    expect(formatZarFromCents(-4505)).toBe("-R 45.05");
    expect(formatZarFromCents(Number.POSITIVE_INFINITY)).toBe("R 0.00");
  });
});

describe("calculateAttendanceRate", () => {
  test("calculates rounded percentage and clamps invalid or boundary values", () => {
    expect(calculateAttendanceRate(50, 52)).toBe(96);
    expect(calculateAttendanceRate(0, 50)).toBe(0);
    expect(calculateAttendanceRate(10, 0)).toBe(0);
    expect(calculateAttendanceRate(-3, 50)).toBe(0);
    expect(calculateAttendanceRate(60, 50)).toBe(100);
  });
});

describe("describeCapsLevel", () => {
  test("returns official South African CAPS descriptor for all levels 1 through 7", () => {
    expect(describeCapsLevel(7)).toBe("Outstanding achievement");
    expect(describeCapsLevel(6)).toBe("Meritorious achievement");
    expect(describeCapsLevel(5)).toBe("Substantial achievement");
    expect(describeCapsLevel(4)).toBe("Adequate achievement");
    expect(describeCapsLevel(3)).toBe("Moderate achievement");
    expect(describeCapsLevel(2)).toBe("Elementary achievement");
    expect(describeCapsLevel(1)).toBe("Not achieved");
  });
});
