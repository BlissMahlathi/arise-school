import { AlertCircle, ArrowLeft, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { schoolInfo } from "../../lib/school";

/** Explicit preview disclaimer banner preventing confusion between sample data and live records. */
export function PortalBanner(): ReactNode {
  return (
    <div
      aria-label="Preview environment notice"
      className="flex w-full flex-col justify-between gap-3 border-b border-line bg-gold-soft px-5 py-3.5 text-xs text-gold-ink sm:px-8 md:flex-row md:items-center lg:px-16 xl:px-20"
      role="region"
    >
      <div className="flex items-start gap-2.5 sm:items-center">
        <AlertCircle aria-hidden="true" className="mt-0.5 shrink-0 sm:mt-0" size={17} />
        <p className="m-0 leading-relaxed">
          <strong className="font-bold">Sample Preview Data Only:</strong> Not connected to live
          school records. Live parent access will require an Email Magic Link or Phone OTP verified
          by the school office at Stand No. 104.
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-3">
        <Link
          className="inline-flex min-h-11 items-center gap-1.5 font-bold text-ink underline-offset-4 hover:underline"
          to="/auth"
        >
          <ArrowLeft aria-hidden="true" size={14} /> Sign-in preview
        </Link>
        <a
          className="inline-flex min-h-11 items-center gap-1.5 font-bold text-blue-strong underline-offset-4 hover:underline"
          href={schoolInfo.phoneHref}
        >
          <Phone aria-hidden="true" size={14} /> {schoolInfo.phone}
        </a>
      </div>
    </div>
  );
}
