import { ArrowDown, ArrowRight, Heart } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { RevealSection } from "../../components/RevealSection";
import { SiteLayout } from "../../components/SiteLayout";
import { schoolInfo, schoolSnapshots } from "../../lib/school";
import { HeroStage } from "./HeroStage";

const quickCards = [
  {
    number: "01",
    title: "Academics & CAPS",
    description: "Grades R–7 phases, EMIS 995503206, and Arise Pre-School pathway.",
    to: "/academics",
    bgClass: "bg-blue-card",
  },
  {
    number: "02",
    title: "Admissions & Fees",
    description: "Independent fee policy, Stand No. 104 process, and document checklist.",
    to: "/admissions",
    bgClass: "bg-pink-card",
  },
  {
    number: "03",
    title: "Contact & Hours",
    description: "Stand No. 104, office hours (07:00–16:00), phone, and postal address.",
    to: "/contact",
    bgClass: "bg-cream-deep",
  },
  {
    number: "04",
    title: "Family Portal",
    description: "Preview sample fee statements, CAPS term reports, and verification status.",
    to: "/auth",
    bgClass: "bg-blue-soft",
  },
] as const;

/** Public landing page introducing the school, key EMIS snapshots, and primary journeys. */
export function LandingPage(): ReactNode {
  return (
    <SiteLayout>
      <title>Arise Independent English Medium | Petanenge Village</title>
      <main id="main-content">
        <section className="relative grid w-full grid-cols-1 items-center gap-8 px-5 pt-10 pb-14 sm:px-8 md:grid-cols-[minmax(0,1.08fr)_minmax(300px,0.92fr)] md:gap-10 md:pt-16 md:pb-20 lg:px-16 xl:px-20">
          <RevealSection className="relative z-10 min-w-0 max-w-2xl" immediate>
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-muted uppercase">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-pink-strong" />
              Petanenge Village · Greater Tzaneen, Limpopo
            </span>
            <h1 className="mt-4 mb-4 font-serif text-4xl leading-[1.02] font-medium tracking-tight text-ink sm:text-5xl lg:text-6xl xl:text-7xl">
              Big dreams start with a{" "}
              <span className="text-blue-strong italic">bright beginning.</span>
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Welcome to <strong className="font-semibold text-ink">{schoolInfo.name}</strong>{" "}
              (registered with the Department of Basic Education as{" "}
              <strong className="font-semibold text-ink">{schoolInfo.dbeRegisteredName}</strong>) —
              an independent, fee-charging Grades R–7 primary school following the South African CAPS
              curriculum.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-blue-strong px-6 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:shadow-md"
                to="/admissions"
              >
                Admissions &amp; Fees <ArrowRight aria-hidden="true" size={18} />
              </Link>
              <Link
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink hover:text-blue-strong"
                to="/academics"
              >
                Explore CAPS academics
              </Link>
            </div>
            <div className="mt-7 flex items-center gap-2.5 text-xs text-muted">
              <span
                aria-hidden="true"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-pink text-pink-strong"
              >
                <Heart fill="currentColor" size={16} />
              </span>
              <span>{schoolInfo.tagline} — day schooling with no boarding facilities.</span>
            </div>
          </RevealSection>

          <HeroStage />

          <a
            className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-muted hover:text-ink md:col-span-2"
            href="#school-snapshot"
          >
            <span>Scroll to explore</span>
            <ArrowDown aria-hidden="true" size={16} />
          </a>
        </section>

        <section
          aria-label="School registration and community overview"
          className="grid w-full grid-cols-1 border-y border-line bg-cream sm:grid-cols-2 lg:grid-cols-4"
          id="school-snapshot"
        >
          {schoolSnapshots.map((item) => (
            <div
              key={item.label}
              className="border-b border-line px-5 py-6 sm:border-r sm:px-8 lg:border-b-0 lg:last:border-r-0"
            >
              <p className="m-0 text-[10px] font-extrabold tracking-[0.16em] text-muted uppercase">
                {item.label}
              </p>
              <p className="mt-1.5 mb-1 font-serif text-xl font-medium text-ink">{item.value}</p>
              <p className="m-0 text-xs leading-relaxed text-muted">{item.detail}</p>
            </div>
          ))}
        </section>

        <RevealSection className="grid w-full grid-cols-1 gap-6 px-5 py-14 sm:px-8 md:grid-cols-2 md:items-end md:gap-12 md:py-16 lg:px-16 xl:px-20">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-muted uppercase">
              WELCOME TO ARISE
            </span>
            <h2 className="mt-3 max-w-md font-serif text-3xl leading-tight font-medium tracking-tight text-ink sm:text-4xl">
              A primary school community rooted in Petanenge.
            </h2>
          </div>
          <div className="space-y-4">
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              Operating under the {schoolInfo.educationDistrict} in the {schoolInfo.municipality},
              we guide roughly 239 learners across Grades R–7 alongside nearby{" "}
              <strong className="font-semibold text-ink">{schoolInfo.associatedPreSchool}</strong>{" "}
              for early childhood learners in our community.
            </p>
            <Link
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink hover:text-blue-strong"
              to="/home"
            >
              Explore the school overview <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </RevealSection>

        <section className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {quickCards.map((card) => (
            <Link
              key={card.to}
              className={`group relative flex min-h-44 flex-col justify-between gap-3 p-6 text-ink transition-colors hover:brightness-97 sm:p-7 ${card.bgClass}`}
              to={card.to}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold tracking-[0.14em] text-muted">
                  {card.number}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                  size={20}
                />
              </div>
              <div>
                <h3 className="m-0 font-serif text-2xl font-medium text-ink">{card.title}</h3>
                <p className="mt-1.5 mb-0 text-xs leading-relaxed text-muted">{card.description}</p>
              </div>
            </Link>
          ))}
        </section>
      </main>
    </SiteLayout>
  );
}
