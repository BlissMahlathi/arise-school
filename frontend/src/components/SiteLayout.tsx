import type { ReactNode } from "react";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

interface SiteLayoutProps {
  readonly children: ReactNode;
}

/** Shared page frame with skip link, scroll progress cue, persistent header, and footer. */
export function SiteLayout({ children }: SiteLayoutProps): ReactNode {
  return (
    <div className="flex min-h-dvh w-full flex-col bg-paper text-ink">
      <ScrollProgressBar />
      <a
        className="fixed top-2 left-2 z-50 -translate-y-44 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-ink shadow-md transition-transform focus:translate-y-0"
        href="#main-content"
      >
        Skip to content
      </a>
      <SiteHeader />
      <div className="w-full flex-1">{children}</div>
      <SiteFooter />
    </div>
  );
}
