import { ArrowUpRight, Clock, Mail, Mailbox, MapPin, Megaphone, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { PageHero } from "../../components/PageHero";
import { RevealSection } from "../../components/RevealSection";
import { SiteLayout } from "../../components/SiteLayout";
import { schoolInfo } from "../../lib/school";

/** Contact, address, office hours, and announcements page at /contact. */
export function ContactPage(): ReactNode {
  return (
    <SiteLayout>
      <title>Contact & Hours | Arise Independent English Medium</title>
      <main id="main-content">
        <PageHero
          eyebrow="LOCATION, HOURS & CONTACT"
          lead="Reach our school office by phone or email, or visit Stand No. 104 in Petanenge Village during weekday office hours."
          title={
            <>
              Let&apos;s start a <span className="text-blue-strong">conversation.</span>
            </>
          }
          tone="blue"
        />

        <RevealSection className="grid w-full grid-cols-1 gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-14 lg:px-16 xl:px-20">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-muted uppercase">
              SCHOOL OFFICE
            </span>
            <h2 className="font-serif text-3xl leading-tight font-medium text-ink sm:text-4xl">
              We&apos;d love to welcome your family.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Admissions, fee schedules, and parent enquiries are handled directly through our
              office at Stand No. 104 during Monday–Friday office hours.
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              <Link
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-ink hover:text-blue-strong"
                to="/admissions"
              >
                Admissions &amp; required documents <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <Link
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-ink hover:text-blue-strong"
                to="/about"
              >
                About our school <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              className="flex min-h-28 min-w-0 items-center gap-4 rounded-xl border border-line bg-paper p-5 transition-colors hover:border-blue-strong"
              href={schoolInfo.phoneHref}
            >
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue-card text-blue-strong"
              >
                <Phone size={20} />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-extrabold tracking-[0.14em] text-muted uppercase">
                  CALL THE OFFICE
                </span>
                <strong className="mt-1 block text-base font-bold text-ink">{schoolInfo.phone}</strong>
                <span className="mt-1 inline-flex items-center gap-1 text-xs text-muted">
                  Tap to call <ArrowUpRight aria-hidden="true" size={14} />
                </span>
              </span>
            </a>

            <a
              className="flex min-h-28 min-w-0 items-center gap-4 rounded-xl border border-line bg-paper p-5 transition-colors hover:border-pink-strong"
              href={schoolInfo.emailHref}
            >
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-pink-card text-pink-strong"
              >
                <Mail size={20} />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-extrabold tracking-[0.14em] text-muted uppercase">
                  SEND AN EMAIL
                </span>
                <strong className="mt-1 block break-all text-sm font-bold text-ink">
                  {schoolInfo.email}
                </strong>
                <span className="mt-1 inline-flex items-center gap-1 text-xs text-muted">
                  Open email app <ArrowUpRight aria-hidden="true" size={14} />
                </span>
              </span>
            </a>

            <div className="flex min-h-28 min-w-0 items-start gap-4 rounded-xl border border-line bg-paper p-5">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream-deep text-gold-ink"
              >
                <MapPin size={20} />
              </span>
              <div className="min-w-0">
                <span className="block text-[10px] font-extrabold tracking-[0.14em] text-muted uppercase">
                  PHYSICAL ADDRESS
                </span>
                <strong className="mt-1 block text-sm font-bold text-ink">
                  {schoolInfo.physicalAddress}
                </strong>
                <span className="mt-1 block text-xs text-muted">
                  {schoolInfo.educationDistrict} · {schoolInfo.municipality}
                </span>
              </div>
            </div>

            <div className="flex min-h-28 min-w-0 items-start gap-4 rounded-xl border border-line bg-paper p-5">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue-card text-blue-strong"
              >
                <Clock size={20} />
              </span>
              <div className="min-w-0">
                <span className="block text-[10px] font-extrabold tracking-[0.14em] text-muted uppercase">
                  OFFICE HOURS
                </span>
                <strong className="mt-1 block text-sm font-bold text-ink">
                  Monday to Friday, 07:00 – 16:00
                </strong>
                <span className="mt-1 block text-xs text-muted">Closed on weekends</span>
              </div>
            </div>

            <div className="flex min-h-28 min-w-0 items-start gap-4 rounded-xl border border-line bg-paper p-5">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-pink-card text-pink-strong"
              >
                <Mailbox size={20} />
              </span>
              <div className="min-w-0">
                <span className="block text-[10px] font-extrabold tracking-[0.14em] text-muted uppercase">
                  POSTAL ADDRESS
                </span>
                <strong className="mt-1 block text-sm font-bold text-ink">
                  {schoolInfo.postalAddress}
                </strong>
                <span className="mt-1 block text-xs text-muted">Limpopo, South Africa</span>
              </div>
            </div>

            <div className="flex min-h-28 min-w-0 items-start gap-4 rounded-xl border border-line bg-paper p-5">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream-deep text-gold-ink"
              >
                <Megaphone size={20} />
              </span>
              <div className="min-w-0">
                <span className="block text-[10px] font-extrabold tracking-[0.14em] text-muted uppercase">
                  GENERAL ANNOUNCEMENTS
                </span>
                <strong className="mt-1 block text-sm font-bold text-ink">
                  School Facebook page &amp; office noticeboard
                </strong>
                <span className="mt-1 block text-xs text-muted">
                  Ask the office at Stand No. 104 for current notices and announcements.
                </span>
              </div>
            </div>
          </div>
        </RevealSection>
      </main>
    </SiteLayout>
  );
}
