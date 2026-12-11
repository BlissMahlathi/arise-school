import { ArrowUpRight, BookOpen, Menu, X } from "lucide-react";
import type { KeyboardEvent, ReactNode } from "react";
import { useState } from "react";
import { Link, NavLink } from "react-router";
import { schoolInfo } from "../lib/school";

const navigation = [
  { to: "/home", label: "Home" },
  { to: "/academics", label: "Academics" },
  { to: "/admissions", label: "Admissions" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

/** Responsive primary header with accessible mobile menu drawer and portal link. */
export function SiteHeader(): ReactNode {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>): void {
    if (event.key === "Escape" && isMenuOpen) {
      setIsMenuOpen(false);
    }
  }

  return (
    <header className="relative z-20 w-full border-b border-line/70 bg-paper" onKeyDown={handleKeyDown}>
      <div className="flex min-h-18 w-full flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8 md:min-h-22 md:flex-nowrap md:gap-6 lg:px-16 xl:px-20">
        <Link
          aria-label={`${schoolInfo.name} home`}
          className="inline-flex min-h-11 min-w-0 flex-none items-center gap-2.5"
          onClick={() => setIsMenuOpen(false)}
          to="/"
        >
          <span
            aria-hidden="true"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-[50%_50%_46%_46%] bg-blue text-ink md:h-11 md:w-11"
          >
            <BookOpen size={21} strokeWidth={2.2} />
          </span>
          <span className="grid gap-0.5">
            <strong className="font-serif text-base leading-none tracking-[0.12em] text-ink sm:text-lg">
              ARISE
            </strong>
            <span className="text-[8px] font-bold tracking-[0.1em] text-muted uppercase sm:text-[9px]">
              INDEPENDENT ENGLISH MEDIUM
            </span>
          </span>
        </Link>

        <button
          aria-controls="site-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-transparent text-ink md:hidden"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          type="button"
        >
          {isMenuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>

        <nav
          aria-label="Main navigation"
          className={`${isMenuOpen ? "flex" : "hidden"} w-full flex-col items-stretch gap-1 pt-2 pb-1 md:flex md:w-auto md:flex-row md:items-center md:gap-5 md:pt-0 md:pb-0 lg:gap-7`}
          id="site-navigation"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) =>
                `flex min-h-11 items-center rounded-lg px-2.5 text-sm font-semibold transition-colors md:px-1 ${
                  isActive ? "text-blue-strong" : "text-muted hover:text-blue-strong"
                }`
              }
              onClick={() => setIsMenuOpen(false)}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            className="mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink px-4 text-xs font-bold text-white transition-transform hover:-translate-y-0.5 md:mt-0"
            onClick={() => setIsMenuOpen(false)}
            to="/auth"
          >
            Parent portal <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
