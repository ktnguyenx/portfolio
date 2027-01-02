import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Starfield from "@/components/Starfield";
import NookeryShelfFocus from "@/components/NookeryShelfFocus";

function CornerTicks() {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className="pointer-events-none absolute -top-1.5 -left-1.5 h-3 w-3 text-[#E8D5B5]/70"
      >
        <line x1="6" y1="0" x2="6" y2="12" stroke="currentColor" strokeWidth="0.9" />
        <line x1="0" y1="6" x2="12" y2="6" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="6" cy="6" r="1.2" fill="currentColor" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className="pointer-events-none absolute -right-1.5 -bottom-1.5 h-3 w-3 text-[#E8D5B5]/70"
      >
        <line x1="6" y1="0" x2="6" y2="12" stroke="currentColor" strokeWidth="0.9" />
        <line x1="0" y1="6" x2="12" y2="6" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="6" cy="6" r="1.2" fill="currentColor" />
      </svg>
    </>
  );
}

export default function NookeryCaseStudy() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0B1021] text-[#F4EFE6] selection:bg-[#E8D5B5] selection:text-[#0B1021]">
      <Starfield />

      {/* Subtle astronomical meridian hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 mx-auto max-w-6xl px-6 opacity-20 md:px-12"
      >
        <div className="h-full w-full border-x border-[#E8D5B5]/15" />
      </div>

      {/* Contextual Detail Header */}
      <header className="relative z-20 mx-auto max-w-6xl px-6 pt-8 pb-6 md:px-12">
        <nav aria-label="Case Study Navigation" className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#F4EFE6] transition-colors hover:text-[#E8D5B5]"
          >
            <span className="font-serif text-2xl tracking-tight">lorraine</span>
            <span className="text-sm text-[#E8D5B5]" aria-hidden="true">
              ✦
            </span>
          </Link>

          <div className="flex items-center gap-6 md:gap-8">
            <Link
              href="/#works"
              className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase text-[#9BA4C2] transition-colors hover:text-[#E8D5B5]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ALL PLATES</span>
            </Link>
            <a
              href="/Resume_Lorraine%20Nguyen.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-[#E8D5B5] transition-colors hover:text-[#F4EFE6]"
            >
              Resume
            </a>
          </div>
        </nav>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 md:px-12">
        {/* Plate Hero Header & Metadata Grid */}
        <section aria-labelledby="case-title" className="pt-8 pb-10">
          <div className="flex max-w-3xl flex-col gap-4">
            <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
              PLATE 03 · FOLIO CASE STUDY
            </span>

            <h1
              id="case-title"
              className="font-serif text-5xl leading-[1.05] tracking-tight text-[#F4EFE6] md:text-[72px]"
            >
              Nookery
            </h1>

            <p className="max-w-prose font-serif text-2xl italic leading-snug text-[#9BA4C2] md:text-[30px]">
              A cozy, interactive digital bookshelf for placing real books on
              wooden shelves, styling with trinkets, and rearranging by hand.
            </p>
          </div>

          {/* 4-Column Monospace Metadata Ledger */}
          <div className="mt-10 grid grid-cols-2 divide-y divide-[#E8D5B5]/20 border-y border-[#E8D5B5]/20 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="flex flex-col gap-1 py-4 lg:pr-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                TIMELINE
              </span>
              <span className="font-mono text-sm tabular-nums text-[#F4EFE6]">
                2026–2027
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:px-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                ROLE
              </span>
              <span className="font-mono text-sm text-[#F4EFE6]">
                Creator &amp; Developer
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:px-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                INTERACTIONS
              </span>
              <span className="font-mono text-sm text-[#F4EFE6]">
                HTML5 Drag &amp; Drop · localStorage
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:pl-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                INSTRUMENTS
              </span>
              <span className="font-mono text-sm text-[#E8D5B5]">
                React · Vite · CSS3 · Open Library API
              </span>
            </div>
          </div>
        </section>

        {/* Celestial Plate Focus: Interactive Bookshelf Workspace */}
        <section aria-labelledby="plate-focus-heading" className="pb-24">
            <NookeryShelfFocus />
        </section>

        {/* 01 · Premise */}
        <section
          aria-labelledby="premise-heading"
          className="border-t border-[#E8D5B5]/20 pt-10 pb-24"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-1 lg:col-span-4">
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
                01 · PREMISE
              </span>
              <h2
                id="premise-heading"
                className="font-serif text-4xl text-[#F4EFE6]"
              >
                Beyond Reading Spreadsheets
              </h2>
            </div>

            <div className="flex max-w-prose flex-col gap-6 lg:col-span-8">
              <p className="text-lg leading-relaxed text-[#F4EFE6]">
                Most reading trackers reduce a personal library to rows of
                dates, star ratings, and progress bars—stripping away the
                tactile warmth of browsing your own shelves.
              </p>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Nookery replaces rigid tables with a quiet, decoratable wooden
                shelf. Real books fetched from Open Library sit beside potted
                plants, candles, mugs, a sleeping cat, and a vintage clock,
                letting readers curate their collection visually and rearrange
                every item by hand.
              </p>
            </div>
          </div>
        </section>

        {/* 02 · System Architecture */}
        <section
          aria-labelledby="architecture-heading"
          className="border-t border-[#E8D5B5]/20 pt-10 pb-24"
        >
          <div className="mb-10 flex flex-col gap-1">
            <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
              02 · SYSTEM ARCHITECTURE
            </span>
            <h2
              id="architecture-heading"
              className="font-serif text-4xl text-[#F4EFE6]"
            >
              Shelf Mechanics
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            <article className="relative flex h-full flex-col justify-between gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7">
              <CornerTicks />
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  ENGINE A · LIVE METADATA &amp; SPINE SCALING
                </span>
                <h3 className="font-serif text-2xl text-[#F4EFE6]">
                  Open Library API &amp; Dynamic Spines
                </h3>
              </header>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Fetches titles, authors, page counts, and cover art in real
                time, automatically scaling each book&apos;s spine width
                proportionally to its page count.
              </p>
            </article>

            <article className="relative flex h-full flex-col justify-between gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7">
              <CornerTicks />
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  ENGINE B · SPATIAL STATE &amp; PERSISTENCE
                </span>
                <h3 className="font-serif text-2xl text-[#F4EFE6]">
                  Drag-and-Drop &amp; localStorage
                </h3>
              </header>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Uses the native HTML5 Drag and Drop API for reordering books and
                trinkets across shelves with live drop-target highlights,
                persisting custom layouts automatically in browser{" "}
                <code className="font-mono text-xs text-[#E8D5B5]">localStorage</code>.
              </p>
            </article>
          </div>
        </section>

        {/* 03 · Links */}
        <section
          aria-labelledby="links-heading"
          className="border-t border-[#E8D5B5]/20 pt-10 pb-20"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-1 lg:col-span-4">
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
                03 · LINKS
              </span>
              <h2
                id="links-heading"
                className="font-serif text-4xl text-[#F4EFE6]"
              >
                Explore Nookery
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:col-span-8">
              <a
                href="https://nookery-bookshelf.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-[13px] tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
              >
                Live Demo ↗
              </a>

              <a
                href="https://github.com/ktnguyenx/nookery-bookshelf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-[13px] tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
              >
                GitHub Repository ↗
              </a>
            </div>
          </div>
        </section>

        {/* Plate Navigation Strip */}
        <section
          aria-label="Plate Navigation"
          className="flex flex-col items-center justify-between gap-4 border-t border-[#E8D5B5]/20 py-10 sm:flex-row"
        >
          <Link
            href="/works/fitway"
            className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-xs tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
          >
            ← Previous: PLATE 02 — FitWay
          </Link>

          <Link
            href="/works/obsidian-plugin"
            className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-xs tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
          >
            Next: PLATE 04 — Obsidian →
          </Link>
        </section>
      </main>

      <footer className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-[#E8D5B5]/20 px-6 py-8 sm:flex-row md:px-12">
        <span className="font-mono text-xs tracking-wider text-[#9BA4C2]">
          © 2027 LORRAINE NGUYEN · CELESTIAL FIELD NOTES
        </span>
        <div className="flex items-center gap-6 font-mono text-xs tracking-wider text-[#9BA4C2]">
          <a
            href="mailto:khanhnta.work@gmail.com"
            className="transition-colors hover:text-[#E8D5B5]"
          >
            EMAIL
          </a>
          <a
            href="https://github.com/ktnguyenx"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#E8D5B5]"
          >
            GITHUB
          </a>
          <a
            href="https://linkedin.com/in/ktnguyenx"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#E8D5B5]"
          >
            LINKEDIN
          </a>
        </div>
      </footer>
    </div>
  );
}