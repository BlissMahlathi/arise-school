import { ArrowRight, Banknote, Clock, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { PageHero } from "../../components/PageHero";
import { RevealSection } from "../../components/RevealSection";
import { SiteLayout } from "../../components/SiteLayout";
import { admissionSteps } from "../../lib/admissions";
import { schoolInfo } from "../../lib/school";
import { AdmissionChecklist } from "./AdmissionChecklist";

/** Admissions and fees page detailing independent tuition policy and in-person application steps. */
export function AdmissionsPage(): ReactNode {
  return (
    <SiteLayout>
      <title>Admissions & Fees | Arise Independent English Medium</title>
      <main id="main-content">
        <PageHero
          eyebrow="ADMISSIONS & FEES"
          lead="Applications are handled directly through the school office at Stand No. 104 during weekday office hours, with general announcements shared via the school's Facebook page."
          sticker={<Banknote size={44} strokeWidth={1.5} />}
          title={
            <>
              Clear guidance for{" "}
              <span className="text-pink-strong">joining Arise.</span>
            </>
          }
          tone="pink"
        >
          <a
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
            href={schoolInfo.phoneHref}
          >
            <Phone aria-hidden="true" size={17} /> Call {schoolInfo.phone}
          </a>
          <Link
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
            to="/contact"
          >
            Office hours &amp; address <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </PageHero>

        <RevealSection className="grid w-full grid-cols-1 gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:px-16 xl:px-20">
          <div className="space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-muted uppercase">
                INDEPENDENT FEE POLICY
              </span>
              <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-ink sm:text-4xl">
                Independent tuition and registration fees.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Because <strong className="font-semibold text-ink">{schoolInfo.name}</strong> is an
                independent, fee-charging primary school, it sets its own tuition and registration
                fees rather than following public school quintile exemptions. Families can obtain the
                current fee schedule directly from the school office.
              </p>
            </div>

            <div className="space-y-3">
              {admissionSteps.map((step) => (
                <article key={step.stepNumber} className="rounded-xl border border-line bg-cream p-5">
                  <span className="text-[11px] font-extrabold tracking-[0.14em] text-blue-strong">
                    STEP {step.stepNumber}
                  </span>
                  <h3 className="mt-1 mb-1.5 font-serif text-xl font-medium text-ink">
                    {step.title}
                  </h3>
                  <p className="m-0 text-xs leading-relaxed text-muted sm:text-sm">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="space-y-2 rounded-xl border border-line bg-blue-soft/60 p-5 text-xs leading-relaxed text-ink">
              <p className="m-0 flex items-start gap-2 font-semibold">
                <MapPin aria-hidden="true" className="mt-0.5 shrink-0 text-blue-strong" size={16} />
                <span>{schoolInfo.physicalAddress}</span>
              </p>
              <p className="m-0 flex items-start gap-2 text-muted">
                <Clock aria-hidden="true" className="mt-0.5 shrink-0 text-blue-strong" size={16} />
                <span>{schoolInfo.officeHours}</span>
              </p>
            </div>
          </div>

          <AdmissionChecklist />
        </RevealSection>
      </main>
    </SiteLayout>
  );
}
