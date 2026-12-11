import { ArrowLeft, ArrowRight, Eye, LockKeyhole, Mail, Phone, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { Link } from "react-router";
import { SiteLayout } from "../../components/SiteLayout";
import type { AuthChannel } from "../../lib/portal";
import { schoolInfo } from "../../lib/school";

const channelDetails: Readonly<
  Record<AuthChannel, { label: string; headline: string; description: string; sampleTarget: string }>
> = {
  "magic-link": {
    label: "Email magic link",
    headline: "One-time sign-in link sent to your office-verified email",
    description:
      "When live authentication launches, parents whose email addresses are verified on file at Stand No. 104 will request a short-lived single-use sign-in link without managing a password.",
    sampleTarget: "Verified guardian email on school record (e.g. parent@example.org)",
  },
  "phone-otp": {
    label: "Phone OTP",
    headline: "One-time SMS verification code to your office-verified mobile",
    description:
      "When live authentication launches, parents whose South African mobile numbers are verified by the school office will sign in using a short-lived one-time passcode.",
    sampleTarget: "Verified guardian mobile on school record (e.g. +27 79 ••• ••••)",
  },
};

/** Informational portal entry and verified-contact sign-in preview; collects zero real inputs. */
export function AuthPage(): ReactNode {
  const [selectedChannel, setSelectedChannel] = useState<AuthChannel>("magic-link");
  const activeChannel = channelDetails[selectedChannel];

  return (
    <SiteLayout>
      <title>Parents Portal | Arise Independent English Medium</title>
      <meta content="noindex, nofollow" name="robots" />
      <main
        className="grid min-h-[min(700px,100dvh)] w-full place-items-center bg-[radial-gradient(ellipse_at_50%_20%,#edf7f8_0,#fffefa_65%)] px-5 py-12 sm:px-8"
        id="main-content"
      >
        <section
          aria-labelledby="portal-title"
          className="w-full max-w-2xl rounded-2xl border border-line bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-10"
        >
          <div className="text-center">
            <span
              aria-hidden="true"
              className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-blue-card text-blue-strong"
            >
              <LockKeyhole size={25} />
            </span>
            <span className="inline-flex items-center justify-center text-[11px] font-extrabold tracking-[0.16em] text-muted uppercase">
              PARENTS PORTAL ENTRY
            </span>
            <h1
              className="mt-2.5 mb-3 font-serif text-3xl leading-tight font-medium text-ink sm:text-4xl"
              id="portal-title"
            >
              Explore the <span className="text-pink-strong italic">Parents Portal preview.</span>
            </h1>
            <p className="mx-auto mb-5 max-w-xl text-sm leading-relaxed text-muted">
              Live sign-in is not yet connected for {schoolInfo.name}. This entry page collects zero
              usernames, emails, phone numbers, OTP codes, or personal learner records.
            </p>
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full bg-gold-soft px-4 py-2 text-xs font-bold text-gold-ink">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#d4a842]" />
              Preview mode only · Office-verified sign-in not yet live
            </div>
          </div>

          <div className="rounded-xl border border-line bg-paper p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.14em] text-blue-strong uppercase">
                <ShieldCheck aria-hidden="true" size={15} />
                PLANNED VERIFICATION METHOD
              </span>
              <div aria-label="Sign-in method preview" className="flex flex-wrap gap-2" role="tablist">
                <button
                  aria-controls="channel-panel"
                  aria-selected={selectedChannel === "magic-link"}
                  className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors ${
                    selectedChannel === "magic-link"
                      ? "bg-ink text-white"
                      : "border border-line bg-white text-muted hover:text-ink"
                  }`}
                  onClick={() => setSelectedChannel("magic-link")}
                  role="tab"
                  type="button"
                >
                  <Mail aria-hidden="true" size={14} /> Email magic link
                </button>
                <button
                  aria-controls="channel-panel"
                  aria-selected={selectedChannel === "phone-otp"}
                  className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors ${
                    selectedChannel === "phone-otp"
                      ? "bg-ink text-white"
                      : "border border-line bg-white text-muted hover:text-ink"
                  }`}
                  onClick={() => setSelectedChannel("phone-otp")}
                  role="tab"
                  type="button"
                >
                  <Phone aria-hidden="true" size={14} /> Phone OTP
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-2.5" id="channel-panel" role="tabpanel">
              <h2 className="m-0 font-serif text-xl font-medium text-ink">
                {activeChannel.headline}
              </h2>
              <p className="m-0 text-xs leading-relaxed text-muted sm:text-sm">
                {activeChannel.description}
              </p>
              <p className="m-0 rounded-lg bg-blue-soft/60 px-3.5 py-2.5 text-xs font-semibold text-ink">
                Access gate: {activeChannel.sampleTarget}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-blue-strong px-6 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
              to="/portal"
            >
              <Eye aria-hidden="true" size={17} /> Open Parents Portal preview{" "}
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <a
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-paper px-5 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
              href={schoolInfo.phoneHref}
            >
              <Phone aria-hidden="true" size={16} /> Verify contact: {schoolInfo.phone}
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-xs">
            <Link
              className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-muted hover:text-ink"
              to="/home"
            >
              <ArrowLeft aria-hidden="true" size={15} /> Back to home
            </Link>
            <a
              className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-muted hover:text-blue-strong"
              href={schoolInfo.emailHref}
            >
              Email {schoolInfo.email}
            </a>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
