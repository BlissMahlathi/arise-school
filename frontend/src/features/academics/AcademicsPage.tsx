import { ArrowRight, Baby, BookOpenCheck, Building2 } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { PageHero } from "../../components/PageHero";
import { RevealSection } from "../../components/RevealSection";
import { SiteLayout } from "../../components/SiteLayout";
import { academicPhases, academicProfileFacts } from "../../lib/academics";
import { schoolInfo } from "../../lib/school";

const phaseStyles = {
  blue: "bg-blue-soft border-blue",
  pink: "bg-pink-soft border-pink",
  cream: "bg-cream border-line",
} as const;

/** Academics page covering Grades R-7 CAPS structure, DBE EMIS profile, and Arise Pre-School. */
export function AcademicsPage(): ReactNode {
  return (
    <SiteLayout>
      <title>Academics (Grades R-7) | Arise Independent English Medium</title>
      <main id="main-content">
        <PageHero
          eyebrow="SCHOOL PROFILE & ACADEMICS"
          lead="An independent primary school (Grades R–7) following the South African CAPS curriculum in Petanenge Village, Greater Tzaneen."
          sticker={<BookOpenCheck size={44} strokeWidth={1.5} />}
          title={
            <>
              Primary learning grounded in{" "}
              <span className="text-blue-strong">CAPS excellence.</span>
            </>
          }
          tone="blue"
        >
          <Link
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
            to="/admissions"
          >
            How to apply <ArrowRight aria-hidden="true" size={18} />
          </Link>
          <Link
            className="inline-flex min-h-12 items-center rounded-full bg-white px-6 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
            to="/contact"
          >
            Contact the office
          </Link>
        </PageHero>

        <RevealSection className="w-full px-5 py-14 sm:px-8 md:py-18 lg:px-16 xl:px-20">
          <div className="mb-8 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-muted uppercase">
              PRIMARY PHASES
            </span>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-medium tracking-tight text-ink sm:text-4xl">
              Step-by-step progression from Grade R to Grade 7.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {academicPhases.map((phase) => (
              <article
                key={phase.id}
                className={`rounded-2xl border p-6 ${phaseStyles[phase.tone]}`}
              >
                <span className="text-[11px] font-extrabold tracking-[0.14em] text-blue-strong uppercase">
                  {phase.grades}
                </span>
                <h3 className="mt-2 mb-3 font-serif text-2xl font-medium text-ink">
                  {phase.title}
                </h3>
                <p className="m-0 text-sm leading-relaxed text-muted">{phase.summary}</p>
              </article>
            ))}
          </div>
        </RevealSection>

        <section className="w-full border-y border-line bg-cream px-5 py-14 sm:px-8 lg:px-16 xl:px-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-muted uppercase">
                <Building2 aria-hidden="true" size={15} />
                REGISTRATION &amp; DISTRICT
              </span>
              <h2 className="font-serif text-3xl leading-tight font-medium text-ink sm:text-4xl">
                Official DBE and EMIS profile.
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Registered with the Department of Basic Education as{" "}
                <strong className="font-semibold text-ink">{schoolInfo.dbeRegisteredName}</strong>,
                the school operates as a day school without boarding facilities under the{" "}
                {schoolInfo.educationDistrict}.
              </p>
            </div>

            <dl className="m-0 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {academicProfileFacts.map((fact) => (
                <div key={fact.label} className="rounded-xl border border-line bg-paper p-4">
                  <dt className="text-[10px] font-extrabold tracking-[0.14em] text-muted uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 ml-0 text-sm font-semibold text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="w-full px-5 py-14 sm:px-8 lg:px-16 xl:px-20">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-line bg-pink-soft p-6 sm:p-8 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-pink-strong uppercase">
                <Baby aria-hidden="true" size={16} />
                ASSOCIATED EARLY CHILDHOOD CENTRE
              </span>
              <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
                {schoolInfo.associatedPreSchool} in Petanenge
              </h2>
              <p className="m-0 text-sm leading-relaxed text-muted">
                Nearby in Petanenge is {schoolInfo.associatedPreSchool}, serving early childhood
                learners in the local community before they begin primary school in Grade R or
                Grade 1.
              </p>
            </div>
            <Link
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
              to="/admissions"
            >
              Grade R &amp; 1 entry checklist <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
