import { describe, expect, test } from "vitest";
import { admissionDocuments, countCheckedDocuments } from "./admissions";

describe("countCheckedDocuments", () => {
  test("counts matching checked document IDs in normal usage", () => {
    const selected = new Set(["birth-certificate", "proof-of-residence"]);
    expect(countCheckedDocuments(selected, admissionDocuments)).toBe(2);
  });

  test("returns zero for an empty selection or empty document list", () => {
    expect(countCheckedDocuments(new Set(), admissionDocuments)).toBe(0);
    expect(countCheckedDocuments(new Set(["birth-certificate"]), [])).toBe(0);
  });

  test("handles boundary when all listed documents are selected", () => {
    const allIds = new Set(admissionDocuments.map((doc) => doc.id));
    expect(countCheckedDocuments(allIds, admissionDocuments)).toBe(admissionDocuments.length);
  });

  test("ignores unknown or invalid document IDs", () => {
    const mixed = new Set(["birth-certificate", "unrecognized-id", "']); DROP TABLE"]);
    expect(countCheckedDocuments(mixed, admissionDocuments)).toBe(1);
  });
});
