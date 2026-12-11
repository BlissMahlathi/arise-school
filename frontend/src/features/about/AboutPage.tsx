import { ArrowRight, Heart, Lightbulb, Sprout } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { PageHero } from "../../components/PageHero";
import { RevealSection } from "../../components/RevealSection";
import { SiteLayout } from "../../components/SiteLayout";
import { schoolInfo } from "../../lib/school";

/** School identity, history context, community profile, and core values page at /about. */
export function AboutPage(): ReactNode {
  return (
    <SiteLayout>
      <title>About Our School | Arise Independent English Medium</title>
      <main id="main-content">
        <PageHero
          eyebrow="ABOUT OUR SCHOOL"
          lead={`${schoolInfo.name} (registered with the Department of Basic Education as ${schoolInfo.dbeRegisteredName}) is an independent, fee-charging primary school located in ${schoolInfo.location} near Nkowankowa in Greater Tzaneen, Limpopo.`}
          sticker={<Heart size={42} />}
          title={
            <>
              Every learner has a story{" "}
              <span className="text-pink-strong">waiting to unfold.</span>
            </>
          }
          tone="pink"
        >
          <Link
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
            to="/contact"
          >
            Visit or call our office <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </PageHero>

        <RevealSection className="grid w-full grid-cols-1 gap-8 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-14 md:py-18 lg:px-16 xl:px-20">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-muted uppercase">
              OUR SCHOOL COMMUNITY
            </span>
            <h2 className="mt-3 max-w-md font-serif text-3xl leading-tight font-medium text-ink sm:text-4xl">
              Learning begins with feeling known and supported.
            </h2>
          </div>
          <div className="max-w-2xl space-y-4 text-sm leading-relaxed text-muted sm:text-base">
            <p>
              Operating under the {schoolInfo.educationDistrict} ({schoolInfo.municipality}) with
              national EMIS number <strong className="font-semibold text-ink">{schoolInfo.emisNumber}</strong>,
              we serve learners from Grade R through Grade 7 following the South African CAPS
              curriculum as a day school with no boarding facilities.
            </p>
            <p>
              According to DBE EMIS data, our community includes approximately 239 learners taught
              by 10 educators — a learner-to-educator ratio of roughly 24:1. Nearby in Petanenge,{" "}
              <strong className="font-semibold text-ink">{schoolInfo.associatedPreSchool}</strong>{" "}
              serves early childhood learners in the community.
            </p>
          </div>
        </RevealSection>

        <section className="grid w-full grid-cols-1 border-y border-line bg-cream md:grid-cols-3">
          <article className="border-b border-line px-5 py-8 sm:px-8 md:border-r md:border-b-0 lg:px-12">
            <span aria-hidden="true" className="text-blue-strong">
              <Sprout size={24} />
            </span>
            <h2 className="mt-4 mb-2 font-serif text-2xl font-medium text-ink">Keep growing</h2>
            <p className="m-0 max-w-xs text-xs leading-relaxed text-muted sm:text-sm">
              Structured primary progression from Grade R to Grade 7 builds confidence step by step.
            </p>
          </article>
          <article className="border-b border-line px-5 py-8 sm:px-8 md:border-r md:border-b-0 lg:px-12">
            <span aria-hidden="true" className="text-pink-strong">
              <Heart size={24} />
            </span>
            <h2 className="mt-4 mb-2 font-serif text-2xl font-medium text-ink">Lead with care</h2>
            <p className="m-0 max-w-xs text-xs leading-relaxed text-muted sm:text-sm">
              A supportive, roughly 24:1 classroom ratio keeps families and educators closely connected.
            </p>
          </article>
          <article className="px-5 py-8 sm:px-8 lg:px-12">
            <span aria-hidden="true" className="text-gold-ink">
              <Lightbulb size={24} />
            </span>
            <h2 className="mt-4 mb-2 font-serif text-2xl font-medium text-ink">Stay curious</h2>
            <p className="m-0 max-w-xs text-xs leading-relaxed text-muted sm:text-sm">
              Questions, ideas, and active discovery guide learners toward brighter outcomes.
            </p>
          </article>
        </section>
      </main>
    </SiteLayout>
  );
}
