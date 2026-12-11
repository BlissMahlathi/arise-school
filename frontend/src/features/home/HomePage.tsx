import { ArrowRight, BookOpen, Compass, Heart, Lightbulb } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { PageHero } from "../../components/PageHero";
import { RevealSection } from "../../components/RevealSection";
import { SiteLayout } from "../../components/SiteLayout";
import { schoolInfo } from "../../lib/school";

/** School community overview page at /home. */
export function HomePage(): ReactNode {
  return (
    <SiteLayout>
      <title>Welcome | Arise Independent English Medium</title>
      <main id="main-content">
        <PageHero
          eyebrow="A WARM WELCOME"
          lead={`${schoolInfo.tagline}. Serving families in Petanenge Village near Nkowankowa with Grades R–7 primary education under the South African CAPS curriculum.`}
          sticker={<BookOpen size={44} strokeWidth={1.5} />}
          title={
            <>
              Welcome to <span className="text-blue-strong">Arise.</span>
            </>
          }
          tone="blue"
        >
          <Link
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
            to="/academics"
          >
            Academics &amp; CAPS <ArrowRight aria-hidden="true" size={18} />
          </Link>
          <Link
            className="inline-flex min-h-12 items-center rounded-full bg-white px-6 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
            to="/admissions"
          >
            Admissions &amp; Fees
          </Link>
        </PageHero>

        <RevealSection className="w-full px-5 py-14 sm:px-8 md:py-18 lg:px-16 xl:px-20">
          <div className="mb-8 max-w-xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-muted uppercase">
              THE ARISE COMMUNITY
            </span>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-medium tracking-tight text-ink sm:text-4xl">
              Room to be curious. Space to grow.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <article className="rounded-xl border border-line bg-paper p-6">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 place-items-center rounded-full bg-blue-card text-blue-strong"
              >
                <BookOpen size={20} />
              </span>
              <h3 className="mt-5 mb-2 font-serif text-xl font-medium text-ink">
                Grades R–7 CAPS curriculum
              </h3>
              <p className="m-0 text-sm leading-relaxed text-muted">
                As an independent, fee-charging day school, we guide primary learners from Grade R
                through Grade 7 with no boarding facilities.
              </p>
            </article>

            <article className="rounded-xl border border-line bg-paper p-6">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 place-items-center rounded-full bg-pink-card text-pink-strong"
              >
                <Heart size={20} />
              </span>
              <h3 className="mt-5 mb-2 font-serif text-xl font-medium text-ink">
                Attentive classroom ratio
              </h3>
              <p className="m-0 text-sm leading-relaxed text-muted">
                DBE EMIS records reflect approximately 239 learners and 10 educators — a
                learner-to-educator ratio of roughly 24:1.
              </p>
            </article>

            <article className="rounded-xl border border-line bg-paper p-6">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 place-items-center rounded-full bg-cream-deep text-gold-ink"
              >
                <Lightbulb size={20} />
              </span>
              <h3 className="mt-5 mb-2 font-serif text-xl font-medium text-ink">
                Connected early learning
              </h3>
              <p className="m-0 text-sm leading-relaxed text-muted">
                Nearby {schoolInfo.associatedPreSchool} serves early childhood learners in Petanenge,
                helping young children prepare for primary school life.
              </p>
            </article>
          </div>
        </RevealSection>

        <section className="flex w-full flex-col items-start justify-between gap-4 border-t border-line bg-cream px-5 py-7 sm:px-8 md:flex-row md:items-center lg:px-16 xl:px-20">
          <div className="flex items-start gap-3 font-serif text-base text-ink sm:items-center sm:text-lg">
            <Compass aria-hidden="true" className="mt-0.5 shrink-0 text-gold-ink sm:mt-0" size={22} />
            <span>
              {schoolInfo.physicalAddress} · {schoolInfo.officeHours}
            </span>
          </div>
          <Link
            className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold text-ink hover:text-blue-strong"
            to="/contact"
          >
            Get directions &amp; contact details <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </section>
      </main>
    </SiteLayout>
  );
}
