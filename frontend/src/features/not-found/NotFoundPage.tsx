import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { SiteLayout } from "../../components/SiteLayout";

/** Catch-all 404 page linking visitors back to the landing route. */
export function NotFoundPage(): ReactNode {
  return (
    <SiteLayout>
      <title>Page Not Found | Arise Independent English Medium</title>
      <main className="w-full px-5 py-20 sm:px-8 lg:px-16 xl:px-20" id="main-content">
        <span className="inline-flex items-center text-[11px] font-extrabold tracking-[0.16em] text-muted uppercase">
          404 · PAGE NOT FOUND
        </span>
        <h1 className="mt-4 mb-6 max-w-xl font-serif text-4xl leading-tight font-medium text-ink sm:text-5xl">
          Looks like this page took a little detour.
        </h1>
        <Link
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-blue-strong px-6 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
          to="/"
        >
          <ArrowLeft aria-hidden="true" size={18} /> Back to the beginning
        </Link>
      </main>
    </SiteLayout>
  );
}
