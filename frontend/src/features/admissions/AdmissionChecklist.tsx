import { Check, ClipboardList, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { admissionDocuments, countCheckedDocuments } from "../../lib/admissions";

/**
 * Interactive, client-only preparation checklist helping parents verify paper documents
 * before visiting Stand No. 104. Stores only transient boolean IDs in memory; collects no PII.
 */
export function AdmissionChecklist(): ReactNode {
  const [checkedIds, setCheckedIds] = useState<ReadonlySet<string>>(() => new Set());
  const readyCount = countCheckedDocuments(checkedIds, admissionDocuments);

  function toggleDocument(id: string): void {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div className="rounded-2xl border border-line bg-paper p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
        <div>
          <span className="inline-flex items-center gap-2 text-[10px] font-extrabold tracking-[0.16em] text-blue-strong uppercase">
            <ClipboardList aria-hidden="true" size={15} />
            DOCUMENT PREPARATION CHECKLIST
          </span>
          <h3 className="mt-1.5 mb-0 font-serif text-2xl font-medium text-ink">
            Supporting documents to bring
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-blue-soft px-3 py-1.5 text-xs font-bold text-blue-strong">
            {readyCount} of {admissionDocuments.length} ready
          </span>
          <button
            aria-label="Clear checklist"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-3.5 text-xs font-semibold text-muted hover:text-ink"
            onClick={() => setCheckedIds(new Set())}
            type="button"
          >
            <RotateCcw aria-hidden="true" size={14} /> Clear
          </button>
        </div>
      </div>

      <ul className="m-0 mt-4 grid list-none gap-2.5 p-0">
        {admissionDocuments.map((doc) => {
          const isChecked = checkedIds.has(doc.id);
          return (
            <li key={doc.id}>
              <button
                aria-pressed={isChecked}
                className={`flex min-h-14 w-full cursor-pointer items-start gap-3.5 rounded-xl border p-3.5 text-left transition-colors ${
                  isChecked
                    ? "border-blue-strong bg-blue-soft/60"
                    : "border-line bg-paper hover:bg-cream/50"
                }`}
                onClick={() => toggleDocument(doc.id)}
                type="button"
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border ${
                    isChecked
                      ? "border-blue-strong bg-blue-strong text-white"
                      : "border-muted/40 bg-white text-transparent"
                  }`}
                >
                  <Check size={14} strokeWidth={3} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-ink">{doc.label}</span>
                  <span className="mt-0.5 block text-xs text-muted">
                    <strong className="font-semibold text-pink-strong">{doc.applicability}:</strong>{" "}
                    {doc.detail}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 mb-0 rounded-xl bg-gold-soft px-4 py-3 text-xs leading-relaxed text-gold-ink">
        Personal preparation aid only — checking items here does not submit an online application
        or collect personal records. Bring certified paper copies directly to Stand No. 104 during
        office hours.
      </p>
    </div>
  );
}
