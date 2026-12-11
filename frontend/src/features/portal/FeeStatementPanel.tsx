import { Banknote, Receipt } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import {
  calculateFeeSummary,
  filterFeeEntries,
  formatZarFromCents,
  type FeeEntryStatus,
  type FeeFilter,
  type FeeLedgerEntry,
} from "../../lib/portal";

interface FeeStatementPanelProps {
  readonly accountReference: string;
  readonly entries: readonly FeeLedgerEntry[];
}

const filterOptions: readonly { value: FeeFilter; label: string }[] = [
  { value: "all", label: "All entries" },
  { value: "tuition", label: "Tuition" },
  { value: "registration", label: "Registration" },
  { value: "payment", label: "Payments" },
];

const statusClasses: Record<FeeEntryStatus, string> = {
  paid: "bg-blue-soft text-blue-strong",
  due: "bg-pink-soft text-pink-strong",
  pending: "bg-gold-soft text-gold-ink",
};

/** Interactive independent tuition and registration fee statement preview panel. */
export function FeeStatementPanel({ accountReference, entries }: FeeStatementPanelProps): ReactNode {
  const [activeFilter, setActiveFilter] = useState<FeeFilter>("all");
  const summary = calculateFeeSummary(entries);
  const visibleEntries = filterFeeEntries(entries, activeFilter);

  return (
    <section
      aria-labelledby="fees-heading"
      className="rounded-2xl border border-line bg-paper p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.16em] text-blue-strong uppercase">
            <Banknote aria-hidden="true" size={15} />
            INDEPENDENT FEE STATEMENT (SAMPLE)
          </span>
          <h2 className="mt-1.5 mb-0 font-serif text-2xl font-medium text-ink" id="fees-heading">
            Tuition &amp; registration ledger
          </h2>
        </div>
        <span className="rounded-full bg-cream px-3.5 py-1.5 text-xs font-bold text-ink">
          Ref: {accountReference}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-line bg-cream/60 p-4">
          <p className="m-0 text-[10px] font-extrabold tracking-[0.14em] text-muted uppercase">
            Sample billed
          </p>
          <p className="mt-1 mb-0 font-serif text-xl font-medium text-ink">
            {formatZarFromCents(summary.totalChargedCents)}
          </p>
        </div>
        <div className="rounded-xl border border-line bg-blue-soft/50 p-4">
          <p className="m-0 text-[10px] font-extrabold tracking-[0.14em] text-muted uppercase">
            Sample paid
          </p>
          <p className="mt-1 mb-0 font-serif text-xl font-medium text-blue-strong">
            {formatZarFromCents(summary.totalPaidCents)}
          </p>
        </div>
        <div className="rounded-xl border border-line bg-pink-soft/50 p-4">
          <p className="m-0 text-[10px] font-extrabold tracking-[0.14em] text-muted uppercase">
            Sample balance due
          </p>
          <p className="mt-1 mb-0 font-serif text-xl font-medium text-pink-strong">
            {formatZarFromCents(summary.balanceDueCents)}
          </p>
        </div>
      </div>

      <div aria-label="Filter fee ledger entries" className="mt-5 flex flex-wrap gap-2" role="group">
        {filterOptions.map((option) => {
          const isSelected = activeFilter === option.value;
          return (
            <button
              key={option.value}
              aria-pressed={isSelected}
              className={`min-h-11 cursor-pointer rounded-full px-4 text-xs font-bold transition-colors ${
                isSelected
                  ? "bg-ink text-white"
                  : "border border-line bg-white text-muted hover:text-ink"
              }`}
              onClick={() => setActiveFilter(option.value)}
              type="button"
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {visibleEntries.length === 0 ? (
        <div className="mt-4 rounded-xl border border-line bg-cream/40 p-6 text-center text-sm text-muted">
          No fee entries match this filter for the selected sample learner.
        </div>
      ) : (
        <>
          <ul className="m-0 mt-4 grid list-none gap-2.5 p-0 md:hidden">
            {visibleEntries.map((entry) => (
              <li key={entry.id} className="rounded-xl border border-line bg-white p-4">
                <div className="flex items-start justify-between gap-2">
                  <strong className="text-sm font-bold text-ink">{entry.description}</strong>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase ${statusClasses[entry.status]}`}
                  >
                    {entry.status}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-muted">
                  <span>{entry.date}</span>
                  <span className="font-bold text-ink">{formatZarFromCents(entry.amountCents)}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line text-[10px] font-extrabold tracking-[0.14em] text-muted uppercase">
                  <th className="py-2.5 pr-4">Date</th>
                  <th className="py-2.5 pr-4">Item</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {visibleEntries.map((entry) => (
                  <tr key={entry.id} className="border-b border-line/60 last:border-b-0">
                    <td className="py-3 pr-4 text-xs text-muted">{entry.date}</td>
                    <td className="py-3 pr-4 font-semibold text-ink">{entry.description}</td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase ${statusClasses[entry.status]}`}
                      >
                        {entry.status}
                      </span>
                    </td>
                    <td className="py-3 text-right font-bold text-ink">
                      {formatZarFromCents(entry.amountCents)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <p className="mt-4 mb-0 flex items-start gap-2 rounded-xl bg-cream px-4 py-3 text-xs leading-relaxed text-muted">
        <Receipt aria-hidden="true" className="mt-0.5 shrink-0 text-blue-strong" size={15} />
        <span>
          Illustrative sample figures only. As an independent school, Arise sets its own tuition and
          registration fees rather than following public school quintile exemptions — request the
          current fee schedule directly from Stand No. 104.
        </span>
      </p>
    </section>
  );
}
