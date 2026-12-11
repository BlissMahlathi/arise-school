import { GraduationCap, UserCheck } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { PageHero } from "../../components/PageHero";
import { RevealSection } from "../../components/RevealSection";
import { SiteLayout } from "../../components/SiteLayout";
import { samplePortalLearners } from "../../lib/portalData";
import { AcademicReportPanel } from "./AcademicReportPanel";
import { FeeStatementPanel } from "./FeeStatementPanel";
import { PortalBanner } from "./PortalBanner";

type PortalSectionView = "overview" | "fees" | "reports";

/**
 * Interactive Parents Portal preview covering independent fee statements and
 * CAPS Grades R-7 term reports & attendance using strictly synthetic sample profiles.
 */
export function PortalPage(): ReactNode {
  const defaultLearner = samplePortalLearners[0];
  const [selectedLearnerId, setSelectedLearnerId] = useState<string>(
    defaultLearner?.id ?? "sample-grade-2",
  );
  const [sectionView, setSectionView] = useState<PortalSectionView>("overview");

  const activeLearner =
    samplePortalLearners.find((learner) => learner.id === selectedLearnerId) ?? defaultLearner;

  return (
    <SiteLayout>
      <title>Parents Portal Preview | Arise Independent English Medium</title>
      <meta content="noindex, nofollow" name="robots" />
      <PortalBanner />
      <main id="main-content">
        <PageHero
          eyebrow="PARENTS PORTAL PREVIEW"
          lead="Review how independent fee statements, CAPS term reports, and attendance summaries will appear once office-verified Magic Link or Phone OTP login goes live."
          sticker={<GraduationCap size={44} strokeWidth={1.5} />}
          title={
            <>
              Family records &amp; <span className="text-blue-strong">learner progress.</span>
            </>
          }
          tone="blue"
        />

        <RevealSection className="w-full px-5 py-10 sm:px-8 lg:px-16 xl:px-20">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-cream p-4 sm:p-5 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.12em] text-muted uppercase">
                <UserCheck aria-hidden="true" className="text-blue-strong" size={16} />
                Sample learner:
              </span>
              {samplePortalLearners.map((learner) => {
                const isSelected = activeLearner?.id === learner.id;
                return (
                  <button
                    key={learner.id}
                    aria-pressed={isSelected}
                    className={`min-h-11 cursor-pointer rounded-full px-4 text-xs font-bold transition-colors ${
                      isSelected
                        ? "bg-ink text-white"
                        : "border border-line bg-white text-ink hover:border-blue-strong"
                    }`}
                    onClick={() => setSelectedLearnerId(learner.id)}
                    type="button"
                  >
                    {learner.displayName} · {learner.gradeLabel}
                  </button>
                );
              })}
            </div>

            <div aria-label="Portal section view" className="flex flex-wrap gap-2" role="group">
              {(
                [
                  { id: "overview", label: "All sections" },
                  { id: "fees", label: "Fee statement" },
                  { id: "reports", label: "CAPS & attendance" },
                ] as const
              ).map((tab) => {
                const isSelected = sectionView === tab.id;
                return (
                  <button
                    key={tab.id}
                    aria-pressed={isSelected}
                    className={`min-h-11 cursor-pointer rounded-full px-4 text-xs font-bold transition-colors ${
                      isSelected
                        ? "bg-blue-strong text-white"
                        : "border border-line bg-white text-muted hover:text-ink"
                    }`}
                    onClick={() => setSectionView(tab.id)}
                    type="button"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeLearner ? (
            <div
              className={`mt-6 grid grid-cols-1 gap-6 ${
                sectionView === "overview" ? "xl:grid-cols-2" : "grid-cols-1"
              }`}
            >
              {sectionView !== "reports" ? (
                <FeeStatementPanel
                  key={`fees-${activeLearner.id}`}
                  accountReference={activeLearner.accountReference}
                  entries={activeLearner.feeEntries}
                />
              ) : null}
              {sectionView !== "fees" ? (
                <AcademicReportPanel
                  key={`reports-${activeLearner.id}`}
                  phaseLabel={activeLearner.phaseLabel}
                  termReports={activeLearner.termReports}
                />
              ) : null}
            </div>
          ) : null}
        </RevealSection>
      </main>
    </SiteLayout>
  );
}
