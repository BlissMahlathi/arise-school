import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { schoolInfo } from "../lib/school";

const currentYear = new Date().getFullYear();

/** Persistent site footer with registration details, navigation links, and school office contact. */
export function SiteFooter(): ReactNode {
  return (
    <footer className="w-full border-t border-line bg-cream text-ink">
      <div className="grid w-full grid-cols-1 gap-8 px-5 py-10 sm:px-8 md:grid-cols-3 md:gap-10 lg:px-16 xl:px-20">
        <div className="space-y-3">
          <Link aria-label={`${schoolInfo.name} home`} className="inline-flex min-h-11 items-center gap-2.5" to="/">
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-[50%_50%_46%_46%] bg-pink font-serif text-xl text-ink"
            >
              A
            </span>
            <span className="grid gap-0.5">
              <strong className="font-serif text-base leading-none tracking-[0.12em]">ARISE</strong>
              <span className="text-[8px] font-bold tracking-[0.1em] text-muted uppercase">
                INDEPENDENT ENGLISH MEDIUM
              </span>
            </span>
          </Link>
          <p className="max-w-sm text-xs leading-relaxed text-muted">
            {schoolInfo.tagline}. Registered with the Department of Basic Education as{" "}
            <strong className="font-semibold text-ink">{schoolInfo.dbeRegisteredName}</strong> (EMIS{" "}
            {schoolInfo.emisNumber}) in the {schoolInfo.educationDistrict}.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-sans text-[11px] font-extrabold tracking-[0.14em] text-ink uppercase">
            Explore
          </h2>
          <ul className="m-0 grid list-none grid-cols-2 gap-1 p-0 text-xs font-semibold text-muted">
            <li>
              <Link className="inline-flex min-h-11 items-center hover:text-blue-strong" to="/home">
                Home
              </Link>
            </li>
            <li>
              <Link className="inline-flex min-h-11 items-center hover:text-blue-strong" to="/academics">
                Academics (R–7)
              </Link>
            </li>
            <li>
              <Link className="inline-flex min-h-11 items-center hover:text-blue-strong" to="/admissions">
                Admissions &amp; Fees
              </Link>
            </li>
            <li>
              <Link className="inline-flex min-h-11 items-center hover:text-blue-strong" to="/about">
                About Us
              </Link>
            </li>
            <li>
              <Link className="inline-flex min-h-11 items-center hover:text-blue-strong" to="/contact">
                Contact &amp; Hours
              </Link>
            </li>
            <li>
              <Link className="inline-flex min-h-11 items-center hover:text-blue-strong" to="/portal">
                Portal Preview
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h2 className="font-sans text-[11px] font-extrabold tracking-[0.14em] text-ink uppercase">
            School Office
          </h2>
          <div className="grid gap-1 text-xs text-muted">
            <a
              className="inline-flex min-h-11 items-center gap-2 break-words text-ink hover:text-blue-strong"
              href={schoolInfo.phoneHref}
            >
              <Phone aria-hidden="true" className="shrink-0 text-blue-strong" size={16} />
              {schoolInfo.phone}
            </a>
            <a
              className="inline-flex min-h-11 items-center gap-2 break-all text-ink hover:text-blue-strong"
              href={schoolInfo.emailHref}
            >
              <Mail aria-hidden="true" className="shrink-0 text-blue-strong" size={16} />
              {schoolInfo.email}
            </a>
            <p className="m-0 flex items-start gap-2 py-1.5 leading-relaxed">
              <MapPin aria-hidden="true" className="mt-0.5 shrink-0 text-blue-strong" size={16} />
              <span>{schoolInfo.physicalAddress}</span>
            </p>
            <p className="m-0 flex items-start gap-2 py-1 leading-relaxed">
              <Clock aria-hidden="true" className="mt-0.5 shrink-0 text-blue-strong" size={16} />
              <span>{schoolInfo.officeHours}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col items-start justify-between gap-2 border-t border-line px-5 py-4 text-[11px] text-muted sm:px-8 md:flex-row md:items-center lg:px-16 xl:px-20">
        <span>
          © {currentYear} {schoolInfo.name} · {schoolInfo.postalAddress}
        </span>
        <Link className="inline-flex min-h-11 items-center gap-1.5 font-bold text-ink hover:text-blue-strong" to="/auth">
          Parent &amp; admin portal <ArrowUpRight aria-hidden="true" size={15} />
        </Link>
      </div>
    </footer>
  );
}
