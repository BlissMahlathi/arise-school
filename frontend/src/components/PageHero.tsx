import type { ReactNode } from "react";

interface PageHeroProps {
  readonly tone: "blue" | "pink" | "cream";
  readonly eyebrow: string;
  readonly title: ReactNode;
  readonly lead: string;
  readonly sticker?: ReactNode;
  readonly children?: ReactNode;
}

const toneClasses: Record<PageHeroProps["tone"], { bg: string; sticker: string }> = {
  blue: {
    bg: "bg-blue-soft",
    sticker: "bg-blue/60 text-blue-strong",
  },
  pink: {
    bg: "bg-pink-soft",
    sticker: "bg-pink/70 text-pink-strong",
  },
  cream: {
    bg: "bg-cream",
    sticker: "bg-cream-deep text-gold-ink",
  },
};

/** Full-width inner page hero banner using the school's soft pastel palette. */
export function PageHero({ tone, eyebrow, title, lead, sticker, children }: PageHeroProps): ReactNode {
  const styles = toneClasses[tone];
  return (
    <section className={`relative w-full overflow-hidden px-5 py-14 sm:px-8 md:py-18 lg:px-16 xl:px-20 ${styles.bg}`}>
      <div className="relative z-10 max-w-3xl">
        <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-muted uppercase">
          {eyebrow}
        </span>
        <h1 className="mt-3.5 mb-4 font-serif text-4xl leading-[1.03] font-medium tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{lead}</p>
        {children ? <div className="mt-6 flex flex-wrap items-center gap-4">{children}</div> : null}
      </div>
      {sticker ? (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-[4%] -bottom-8 hidden h-32 w-32 -rotate-12 place-items-center rounded-full sm:grid lg:h-36 lg:w-36 ${styles.sticker}`}
        >
          {sticker}
        </div>
      ) : null}
    </section>
  );
}
