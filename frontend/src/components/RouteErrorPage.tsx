import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { SiteLayout } from "./SiteLayout";

/** Fallback error boundary page displayed when a route throws unexpectedly. */
export function RouteErrorPage(): ReactNode {
  return (
    <SiteLayout>
      <main className="w-full px-5 py-20 sm:px-8 lg:px-16 xl:px-20" id="main-content">
        <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-muted uppercase">
          WE ARE SORRY
        </span>
        <h1 className="mt-4 mb-5 max-w-xl font-serif text-4xl leading-tight font-medium tracking-tight text-ink sm:text-5xl">
          Something interrupted this page.
        </h1>
        <p className="mb-7 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
          Please return to the school overview and try again.
        </p>
        <Link
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-blue-strong px-6 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
          to="/home"
        >
          <ArrowLeft aria-hidden="true" size={18} /> Back to home
        </Link>
      </main>
    </SiteLayout>
  );
}
