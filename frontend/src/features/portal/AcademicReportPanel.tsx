import { BookOpenCheck, CalendarCheck } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import {
  calculateAttendanceRate,
  describeCapsLevel,
  type CapsTermReport,
  type TermNumber,
} from "../../lib/portal";

interface AcademicReportPanelProps {
  readonly phaseLabel: string;
  readonly termReports: Readonly<Record<TermNumber, CapsTermReport | null>>;
}

const terms: readonly TermNumber[] = [1, 2, 3, 4];

/** Interactive CAPS Grades R-7 term assessment report and attendance summary preview panel. */
export function AcademicReportPanel({ phaseLabel, termReports }: AcademicReportPanelProps): ReactNode {
  const [selectedTerm, setSelectedTerm] = useState<TermNumber>(1);
  const report = termReports[selectedTerm];

  return (
    <section
      aria-labelledby="reports-heading"
      className="rounded-2xl border border-line bg-paper p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.16em] text-pink-strong uppercase">
            <BookOpenCheck aria-hidden="true" size={15} />
            CAPS PROGRESS &amp; ATTENDANCE (SAMPLE)
          </span>
          <h2 className="mt-1.5 mb-0 font-serif text-2xl font-medium text-ink" id="reports-heading">
            Term reports &amp; attendance
          </h2>
        </div>
        <span className="rounded-full bg-pink-soft px-3.5 py-1.5 text-xs font-bold text-pink-strong">
          {phaseLabel}
        </span>
      </div>

      <div aria-label="Select school term" className="mt-4 flex flex-wrap gap-2" role="group">
        {terms.map((term) => {
          const isSelected = selectedTerm === term;
          return (
            <button
              key={term}
              aria-pressed={isSelected}
              className={`min-h-11 cursor-pointer rounded-full px-4 text-xs font-bold transition-colors ${
                isSelected
                  ? "bg-blue-strong text-white"
                  : "border border-line bg-white text-muted hover:text-ink"
              }`}
              onClick={() => setSelectedTerm(term)}
              type="button"
            >
              Term {term}
            </button>
          );
        })}
      </div>

      {report === null ? (
        <div className="mt-5 rounded-xl border border-line bg-cream/50 p-6 text-center">
          <p className="m-0 font-serif text-lg font-medium text-ink">
            Term {selectedTerm} report not yet published in this preview
          </p>
          <p className="mt-1.5 mb-0 text-xs leading-relaxed text-muted">
            Select an earlier term above or switch sample learners to review published CAPS term
            results and attendance records.
          </p>
        </div>
      ) : (
        <div className="mt-5 space-y-5">
          <div className="rounded-xl border border-line bg-blue-soft/45 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-ink">
                <CalendarCheck aria-hidden="true" className="text-blue-strong" size={16} />
                Term {report.term} Attendance Summary
              </span>
              <span className="text-xs font-extrabold text-blue-strong">
                {calculateAttendanceRate(report.attendance.presentDays, report.attendance.schoolDays)}%
                attendance
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-4">
              <div className="rounded-lg bg-white p-2.5">
                <span className="block text-[10px] text-muted uppercase">Present</span>
                <strong className="text-sm text-ink">{report.attendance.presentDays} days</strong>
              </div>
              <div className="rounded-lg bg-white p-2.5">
                <span className="block text-[10px] text-muted uppercase">School days</span>
                <strong className="text-sm text-ink">{report.attendance.schoolDays} days</strong>
              </div>
              <div className="rounded-lg bg-white p-2.5">
                <span className="block text-[10px] text-muted uppercase">Absent</span>
                <strong className="text-sm text-ink">{report.attendance.absentDays} days</strong>
              </div>
              <div className="rounded-lg bg-white p-2.5">
                <span className="block text-[10px] text-muted uppercase">Late arrivals</span>
                <strong className="text-sm text-ink">{report.attendance.lateArrivals}</strong>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {report.subjects.map((subject) => (
              <article key={subject.subject} className="rounded-xl border border-line bg-white p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="m-0 text-sm font-bold text-ink">{subject.subject}</h3>
                  <span className="rounded-full bg-cream px-3 py-1 text-xs font-bold text-ink">
                    Level {subject.level} · {subject.percentage}%
                  </span>
                </div>
                <p className="mt-1 mb-1 text-[11px] font-semibold text-blue-strong">
                  {describeCapsLevel(subject.level)}
                </p>
                <p className="m-0 text-xs leading-relaxed text-muted">{subject.teacherNote}</p>
              </article>
            ))}
          </div>

          <p className="m-0 rounded-xl bg-cream px-4 py-3 text-xs leading-relaxed text-ink">
            {report.educatorSummary}
          </p>
        </div>
      )}
    </section>
  );
}
