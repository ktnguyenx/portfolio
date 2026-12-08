import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Starfield from "@/components/Starfield";

export const metadata: Metadata = {
  title: "PLATE 02 — Swavi | Lorraine Nguyen",
  description:
    "Music-synced concert fashion and live-event outfit social platform featuring SMS venue boards, This-or-That polls, and ticket-stub collections.",
};

const SPECIMENS = [
  {
    src: "/assets/swavi/feed.png",
    alt: "Swavi Community Feed screen showing Vibe of the Day and This or That outfit poll",
    label: "FIG. 2.1A · FEED",
    caption: "Vibe of the Day & This-or-That polls",
  },
  {
    src: "/assets/swavi/drop-a-fit.png",
    alt: "Swavi Drop a Fit screen with song pairing, ticket-stub event tags, and outfit notes",
    label: "FIG. 2.1B · DROP A FIT",
    caption: "Song pairing & #SZIGET2026 tags",
  },
  {
    src: "/assets/swavi/events.png",
    alt: "Swavi Events screen showing Live Boards Tonight and SMS fit drop callout",
    label: "FIG. 2.1C · EVENTS",
    caption: "Live pit boards & SMS #EventTag",
  },
  {
    src: "/assets/swavi/profile.png",
    alt: "Swavi Profile screen showing Music and Event Compatibility and ticket-stub collections",
    label: "FIG. 2.1D · PASSPORT",
    caption: "Sound match & show collections",
  },
];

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

export default function SwaviCaseStudy() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0B1021] text-[#F4EFE6] selection:bg-[#E8D5B5] selection:text-[#0B1021]">
      <Starfield />

      {/* Subtle Astronomical Meridian Hairlines */}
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
              className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[#9BA4C2] transition-colors hover:text-[#E8D5B5]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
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
              PLATE 02 · FOLIO CASE STUDY
            </span>

            <h1
              id="case-title"
              className="font-serif text-5xl leading-[1.05] tracking-tight text-[#F4EFE6] md:text-[72px]"
            >
              Swavi
            </h1>

            <p className="max-w-prose font-serif text-2xl italic leading-snug text-[#9BA4C2] md:text-[30px]">
              Music-synced concert fashion and live-event outfit social platform
              featuring SMS venue boards and ticket-stub collections.
            </p>
          </div>

          {/* 4-Column Monospace Metadata Ledger */}
          <div className="mt-10 grid grid-cols-2 divide-y divide-[#E8D5B5]/20 border-y border-[#E8D5B5]/20 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="flex flex-col gap-1 py-4 lg:pr-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                TIMELINE
              </span>
              <span className="font-mono text-[13px] text-[#F4EFE6] tabular-nums">
                2026
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:px-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                ROLE
              </span>
              <span className="font-mono text-[13px] text-[#F4EFE6]">
                Brand &amp; Product Designer
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:px-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                DISCIPLINE
              </span>
              <span className="font-mono text-[13px] text-[#F4EFE6]">
                Branding · UI/UX · Next.js
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:pl-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                ARTIFACTS
              </span>
              <span className="font-mono text-[13px] text-[#E8D5B5]">
                4 Core Mobile Flows
              </span>
            </div>
          </div>
        </section>

        {/* 4-Up Mobile UI Specimen Plate */}
        <section aria-labelledby="plate-focus-heading" className="pb-24">
          <div className="relative rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-6 md:p-8">
            <CornerTicks />

            {/* Centered Outlined Four-Point Star on Plate Top Rule */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-1/2 flex -translate-x-1/2 items-center justify-center bg-[#0B1021] px-3"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#E8D5B5]/75">
                <path
                  d="M 12 2 Q 12 12 22 12 Q 12 12 12 22 Q 12 12 2 12 Q 12 12 12 2 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
            </div>

            <header className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <h2
                id="plate-focus-heading"
                className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]"
              >
                FIG. 2.1 // CONCERT PASSPORT &amp; LIVE FIT FEED SPECIMENS
              </h2>
              <span className="font-mono text-xs tracking-wider text-[#9BA4C2] tabular-nums">
                MOBILE SYSTEM · 4 SCREENS
              </span>
            </header>

            <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SPECIMENS.map((item) => (
                <figure
                  key={item.label}
                  className="flex flex-col gap-3 rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021] p-4"
                >
                  <div className="w-full overflow-hidden rounded-xs border border-[#E8D5B5]/10 bg-[#0B1021]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={402}
                      height={874}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                  <figcaption className="flex flex-col gap-1 pt-1">
                    <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                      {item.label}
                    </span>
                    <span className="text-[13px] leading-snug text-[#9BA4C2]">
                      {item.caption}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 01 · Premise */}
        <section
          aria-labelledby="premise-heading"
          className="border-t border-[#E8D5B5]/20 pt-10 pb-24"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-1 lg:col-span-4">
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
                01 · PREMISE
              </span>
              <h2
                id="premise-heading"
                className="font-serif text-4xl text-[#F4EFE6]"
              >
                Dressing for the Setlist
              </h2>
            </div>

            <div className="flex max-w-prose flex-col gap-5 lg:col-span-8">
              <p className="text-lg leading-relaxed text-[#F4EFE6]">
                Concert outfits carry as much memory as the setlist itself, yet
                most social feeds scatter them across ephemeral stories without
                musical or venue context.
              </p>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Swavi anchors every look to a track, a tour stop, and a shared
                community prompt—combining pre-show This-or-That polls with
                frictionless SMS pit boards and archival ticket-stub
                collections.
              </p>
            </div>
          </div>
        </section>

        {/* 02 · Product Mechanics */}
        <section
          aria-labelledby="flows-heading"
          className="border-t border-[#E8D5B5]/20 pt-10 pb-24"
        >
          <div className="mb-10 flex flex-col gap-1">
            <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
              02 · PRODUCT MECHANICS
            </span>
            <h2
              id="flows-heading"
              className="font-serif text-4xl text-[#F4EFE6]"
            >
              Key Interactions
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            <article className="relative flex h-full flex-col justify-between gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7">
              <CornerTicks />
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  FLOW A · LIVE VENUE BOARDS
                </span>
                <h3 className="font-serif text-2xl text-[#F4EFE6]">
                  SMS-to-Board Pit Drops
                </h3>
              </header>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Concertgoers text a fit photo with an{" "}
                <code className="font-mono text-xs text-[#E8D5B5]">#EventTag</code>
                —such as <code className="font-mono text-xs text-[#E8D5B5]">#SZIGET2026</code>
                —to post straight onto the live venue board without navigating a
                heavy upload flow in crowded signal.
              </p>
            </article>

            <article className="relative flex h-full flex-col justify-between gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7">
              <CornerTicks />
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  FLOW B · CONCERT PASSPORT
                </span>
                <h3 className="font-serif text-2xl text-[#F4EFE6]">
                  Sound Match &amp; Stub Archives
                </h3>
              </header>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Profiles pair Music &amp; Event Compatibility meters (Sound Match
                and Event Vibe Match) with stacked ticket-stub collections
                across Sziget Festival, Boiler Room, and Coachella.
              </p>
            </article>
          </div>
        </section>

        {/* Plate Navigation Strip */}
        <section
          aria-label="Plate Navigation"
          className="flex flex-col items-center justify-between gap-4 border-t border-[#E8D5B5]/20 py-10 sm:flex-row"
        >
          <Link
            href="/works/algoart"
            className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-[13px] tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
          >
            ← Previous: PLATE 01 — AlgoArt
          </Link>

          <Link
            href="/#works"
            className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-[13px] tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
          >
            Back to All Plates →
          </Link>
        </section>
      </main>

      <footer className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-[#E8D5B5]/20 px-6 py-8 sm:flex-row md:px-12">
        <span className="font-mono text-xs tracking-wider text-[#9BA4C2]">
          © 2026 LORRAINE NGUYEN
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