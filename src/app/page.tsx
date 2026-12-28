import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Starfield from "@/components/Starfield";
import AlgoArtWeave from "@/components/AlgoArtWeave";

const FIELD_NOTES = [
  {
    label: "FALL 2026",
    title: "AIT Budapest — Study Abroad (Algo&DS, CombOpt, Deep Learning)",
    tag: "BUDAPEST",
  },
  {
    label: "SUMMER 2026",
    title: "AlgoArt Creator Studio — Researcher & algTartan Co-Author (w/ Prof. Michael Wehar)",
    tag: "BRYN MAWR",
  },
  {
    label: "ON REPEAT",
    title: "Laufey, Malcolm Todd, Mac Ayres",
    tag: "LISTENING",
  },
  {
    label: "RABBIT HOLES",
    title: "Astrology, Psychology, Thrillers & Video Essays",
    tag: "CURRENTLY",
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

export default function Home() {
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

      {/* Minimal Transparent Top Navbar */}
      <header className="relative z-20 mx-auto max-w-6xl px-6 pt-8 pb-6 md:px-12">
        <nav
            aria-label="Primary"
            className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            >
                <Link
                    href="/"
                    className="inline-flex shrink-0 items-center gap-2 text-[#F4EFE6] transition-colors hover:text-[#E8D5B5]"
                >
                    <span className="font-serif text-2xl tracking-tight">lorraine</span>
                    <span className="text-sm text-[#E8D5B5]" aria-hidden="true">✦</span>
                </Link>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#9BA4C2] sm:gap-7">
                    <a href="#works" className="transition-colors hover:text-[#E8D5B5]">Works</a>
                    <a href="#field-notes" className="transition-colors hover:text-[#E8D5B5]">Field Notes</a>
                    <a href="#about" className="transition-colors hover:text-[#E8D5B5]">About</a>
                    <a
                    href="/Resume_Lorraine%20Nguyen.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E8D5B5] transition-colors hover:text-[#F4EFE6]"
                    >
                    Resume
                    </a>
                </div>
        </nav>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 md:px-12">
        {/* Hero Section */}
        <section
          aria-labelledby="hero-title"
          className="grid grid-cols-1 items-center gap-10 pt-10 pb-24 lg:grid-cols-12"
        >
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <h1
              id="hero-title"
              className="font-serif text-5xl leading-[1.05] tracking-tight text-[#F4EFE6] md:text-[72px]"
            >
              Lorraine Nguyen
            </h1>

            <p className="max-w-prose font-serif text-2xl italic leading-snug text-[#9BA4C2] md:text-[30px]">
              Creative programming, generative systems, and thoughtful interfaces. 
            </p>

            <p className="max-w-prose text-[15px] leading-relaxed text-[#9BA4C2]">
              CS &amp; Statistics student at Bryn Mawr College, currently studying abroad at AIT Budapest. I like building things at the intersection of algorithms, creative coding, and product design.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#works"
                className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-[13px] tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
              >
                Explore Works
              </a>
              <a
                href="/Resume_Lorraine%20Nguyen.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-[13px] tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
              >
                Resume
              </a>
            </div>
          </div>

          {/* Floating Crescent Moon with Orbital Reticle */}
          <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
            <div className="relative flex h-80 w-80 items-center justify-center md:h-[400px] md:w-[400px]">
              <svg
                aria-hidden="true"
                viewBox="0 0 440 440"
                className="absolute inset-0 h-full w-full text-[#E8D5B5]"
              >
                <circle
                  cx="220"
                  cy="220"
                  r="210"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.14"
                  strokeWidth="0.75"
                  strokeDasharray="1.5 7"
                />
                <circle
                  cx="220"
                  cy="220"
                  r="176"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.2"
                  strokeWidth="0.75"
                  strokeDasharray="2 5"
                />
                <circle
                  cx="220"
                  cy="220"
                  r="142"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.24"
                  strokeWidth="0.6"
                  strokeDasharray="1 4"
                />
                <circle
                  cx="220"
                  cy="220"
                  r="108"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.15"
                  strokeWidth="0.5"
                />
                <line
                  x1="16"
                  y1="220"
                  x2="424"
                  y2="220"
                  stroke="currentColor"
                  strokeOpacity="0.14"
                  strokeWidth="0.5"
                />
                <line
                  x1="220"
                  y1="16"
                  x2="220"
                  y2="424"
                  stroke="currentColor"
                  strokeOpacity="0.14"
                  strokeWidth="0.5"
                />
                <circle cx="220" cy="44" r="1.5" fill="currentColor" fillOpacity="0.45" />
                <circle cx="396" cy="220" r="1.5" fill="currentColor" fillOpacity="0.45" />
                <circle cx="96" cy="96" r="1.2" fill="currentColor" fillOpacity="0.35" />
                <circle cx="344" cy="344" r="1.2" fill="currentColor" fillOpacity="0.35" />
              </svg>

              <Image
                src="/assets/celestial-moon.png"
                alt="Celestial engraving of a crescent moon above a four-pointed star"
                width={260}
                height={260}
                priority
                className="celestial-float relative z-10 h-56 w-56 object-contain md:h-68 md:w-68"
              />
            </div>
          </div>
        </section>

        {/* Selected Works: Numbered Observational Plates */}
        <section
          id="works"
          aria-labelledby="works-heading"
          className="relative border-t border-[#E8D5B5]/20 pt-10 pb-24"
        >
          {/* Centered Outlined Four-Point Star on Hairline Rule */}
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

          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
                SELECTED WORKS · 2024–2026
              </span>
              <h2
                id="works-heading"
                className="font-serif text-4xl text-[#F4EFE6] md:text-[40px]"
              >
                Observational Plates
              </h2>
            </div>
            <p className="max-w-sm text-[13px] leading-relaxed text-[#9BA4C2]">
              Projects built across generative graphics, social product
              design, NLP pipelines, and personal knowledge archives.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            {/* PLATE 01 — AlgoArt Creator Studio */}
            <article className="group relative flex h-full flex-col justify-between gap-6 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7 transition-colors hover:border-[#E8D5B5]/50">
              <CornerTicks />
              <div className="flex flex-col gap-4">
                <header className="flex items-center justify-between gap-4">
                  <Link
                    href="/works/algoart"
                    className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5] hover:underline"
                  >
                    PLATE 01 — AlgoArt Creator Studio
                  </Link>
                  <Link
                    href="/works/algoart"
                    aria-label="Read AlgoArt Creator Studio case study"
                  >
                    <ArrowUpRight className="h-4 w-4 text-[#E8D5B5]/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E8D5B5]" />
                  </Link>
                </header>

                <AlgoArtWeave />

                <Link href="/works/algoart" className="flex flex-col gap-2 pt-1">
                  <h3 className="font-serif text-2xl text-[#F4EFE6] transition-colors group-hover:text-[#E8D5B5]">
                    AlgoArt Creator Studio
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                    Generative tartan module (algTartan) and Creator Studio
                    updates co-authored with Prof. Michael Wehar, including
                    Uint8Array grid optimization and O(1) hex lookup tables.
                  </p>
                </Link>
              </div>

              <footer className="flex items-center justify-between gap-4 border-t border-[#E8D5B5]/15 pt-4 font-mono text-xs tracking-wider">
                <span className="text-[#9BA4C2]">2026 · JS / HTML5 CANVAS</span>
                <Link
                  href="/works/algoart"
                  className="text-[#E8D5B5] hover:underline"
                >
                  CASE STUDY →
                </Link>
              </footer>
            </article>

            {/* PLATE 02 — Swavi */}
            <Link
              href="/works/swavi"
              className="group relative flex h-full flex-col justify-between gap-6 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7 transition-colors hover:border-[#E8D5B5]/50"
            >
              <CornerTicks />
              <div className="flex flex-col gap-4">
                    <header className="flex items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                        PLATE 02 — Swavi
                        </span>
                        <span className="rounded-xs border border-[#E8D5B5]/30 bg-[#E8D5B5]/10 px-1.5 py-0.5 font-mono text-[10px] tracking-wider uppercase text-[#E8D5B5]/85">
                        MVP / IN PROGRESS
                        </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#E8D5B5]/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E8D5B5]" />
                    </header>

               <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021] p-5 pb-7">
                  <svg viewBox="0 0 360 140" className="h-full w-full" aria-hidden="true">
                    {/* Notched Concert Ticket Stub (#SZIGET2026) */}
                    <path
                      d="M 28 30 H 152 V 54 A 6 6 0 0 0 152 66 V 92 H 28 V 66 A 6 6 0 0 0 28 54 Z"
                      fill="#131A33"
                      fillOpacity="0.45"
                      stroke="#E8D5B5"
                      strokeOpacity="0.75"
                      strokeWidth="0.9"
                    />
                    <line
                      x1="124"
                      y1="32"
                      x2="124"
                      y2="90"
                      stroke="#E8D5B5"
                      strokeOpacity="0.35"
                      strokeWidth="0.7"
                      strokeDasharray="2 3"
                    />
                    <text
                      x="40"
                      y="54"
                      fill="#E8D5B5"
                      fontFamily="var(--font-mono), monospace"
                      fontSize="9.5"
                      letterSpacing="0.8"
                    >
                      #SZIGET2026
                    </text>
                    <line x1="40" y1="64" x2="108" y2="64" stroke="#E8D5B5" strokeOpacity="0.45" strokeWidth="0.75" />
                    <line x1="40" y1="72" x2="88" y2="72" stroke="#E8D5B5" strokeOpacity="0.3" strokeWidth="0.75" />
                    <line x1="134" y1="42" x2="142" y2="42" stroke="#E8D5B5" strokeOpacity="0.55" strokeWidth="1" />
                    <line x1="134" y1="47" x2="142" y2="47" stroke="#E8D5B5" strokeOpacity="0.35" strokeWidth="0.7" />
                    <line x1="134" y1="52" x2="142" y2="52" stroke="#E8D5B5" strokeOpacity="0.6" strokeWidth="1.2" />
                    <line x1="134" y1="58" x2="142" y2="58" stroke="#E8D5B5" strokeOpacity="0.4" strokeWidth="0.7" />
                    <line x1="134" y1="64" x2="142" y2="64" stroke="#E8D5B5" strokeOpacity="0.55" strokeWidth="1" />
                    <line x1="134" y1="70" x2="142" y2="70" stroke="#E8D5B5" strokeOpacity="0.35" strokeWidth="0.7" />
                    <line x1="134" y1="76" x2="142" y2="76" stroke="#E8D5B5" strokeOpacity="0.5" strokeWidth="0.9" />

                    {/* Connecting Axis */}
                    <line
                      x1="158"
                      y1="60"
                      x2="188"
                      y2="60"
                      stroke="#E8D5B5"
                      strokeOpacity="0.35"
                      strokeWidth="0.75"
                      strokeDasharray="2 3"
                    />
                    <circle cx="173" cy="60" r="2" fill="#E8D5B5" fillOpacity="0.7" />

                    {/* 2-Column Mobile Outfit Feed Wireframe */}
                    <rect
                      x="192"
                      y="10"
                      width="136"
                      height="118"
                      rx="4"
                      fill="#131A33"
                      fillOpacity="0.35"
                      stroke="#E8D5B5"
                      strokeOpacity="0.75"
                      strokeWidth="0.9"
                    />
                    <line x1="192" y1="24" x2="328" y2="24" stroke="#E8D5B5" strokeOpacity="0.35" strokeWidth="0.7" />
                    <circle cx="202" cy="17" r="1.5" fill="#E8D5B5" fillOpacity="0.7" />
                    <line x1="208" y1="17" x2="246" y2="17" stroke="#E8D5B5" strokeOpacity="0.5" strokeWidth="0.8" />
                    <rect x="298" y="14" width="20" height="6" rx="1" fill="none" stroke="#E8D5B5" strokeOpacity="0.45" strokeWidth="0.6" />

                    <rect x="200" y="31" width="56" height="44" rx="2" fill="none" stroke="#E8D5B5" strokeOpacity="0.65" strokeWidth="0.8" />
                    <path d="M 222 46 L 228 41 L 234 46 M 224 46 V 60 H 232 V 46" fill="none" stroke="#E8D5B5" strokeOpacity="0.55" strokeWidth="0.75" />
                    <line x1="200" y1="81" x2="242" y2="81" stroke="#E8D5B5" strokeOpacity="0.45" strokeWidth="0.75" />
                    <rect x="200" y="88" width="56" height="32" rx="2" fill="none" stroke="#E8D5B5" strokeOpacity="0.4" strokeWidth="0.75" strokeDasharray="2 2" />

                    <rect x="264" y="31" width="56" height="34" rx="2" fill="none" stroke="#E8D5B5" strokeOpacity="0.65" strokeWidth="0.8" />
                    <circle cx="292" cy="48" r="6" fill="none" stroke="#E8D5B5" strokeOpacity="0.5" strokeWidth="0.75" />
                    <line x1="264" y1="71" x2="304" y2="71" stroke="#E8D5B5" strokeOpacity="0.45" strokeWidth="0.75" />
                    <rect x="264" y="78" width="56" height="42" rx="2" fill="none" stroke="#E8D5B5" strokeOpacity="0.65" strokeWidth="0.8" />
                    <line x1="272" y1="94" x2="312" y2="94" stroke="#E8D5B5" strokeOpacity="0.4" strokeWidth="0.7" />
                    <line x1="272" y1="102" x2="298" y2="102" stroke="#E8D5B5" strokeOpacity="0.3" strokeWidth="0.7" />
                  </svg>
                  <span className="absolute bottom-2 left-3 font-mono text-[10px] tracking-wider text-[#9BA4C2]">
                    FIG. 2.1 · CONCERT PASSPORT
                  </span>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <h3 className="font-serif text-2xl text-[#F4EFE6] transition-colors group-hover:text-[#E8D5B5]">
                    Swavi
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                    Concert and live-music outfit social platform with daily
                    song/theme challenges, This-or-That polls, and event/artist
                    collections.
                  </p>
                </div>
              </div>

              <footer className="flex items-center justify-between gap-4 border-t border-[#E8D5B5]/15 pt-4 font-mono text-xs tracking-wider">
                <span className="text-[#9BA4C2]">2026 · BRANDING / UI-UX / FRONT-END</span>
                <span className="text-[#E8D5B5]">CASE STUDY →</span>
              </footer>
            </Link>

           {/* PLATE 03 — Resume Keyword Analyzer */}
            <Link
              href="/works/resume-analyzer"
              className="group relative flex h-full flex-col justify-between gap-6 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7 transition-colors hover:border-[#E8D5B5]/50"
            >
              <CornerTicks />
              <div className="flex flex-col gap-4">
                <header className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                    PLATE 03 — Resume Keyword Analyzer
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#E8D5B5]/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E8D5B5]" />
                </header>

                <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021] p-5">
                  <svg
                    viewBox="0 0 360 140"
                    className="h-full w-full text-[#E8D5B5]/55"
                    aria-hidden="true"
                  >
                    <rect x="48" y="22" width="108" height="84" fill="none" stroke="currentColor" strokeWidth="0.8" />
                    <rect
                      x="204"
                      y="22"
                      width="108"
                      height="84"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.8"
                      strokeDasharray="3 3"
                    />
                    <line x1="156" y1="44" x2="204" y2="44" stroke="currentColor" strokeWidth="0.8" />
                    <line x1="156" y1="64" x2="204" y2="84" stroke="currentColor" strokeWidth="0.8" />
                    <line x1="156" y1="84" x2="204" y2="64" stroke="currentColor" strokeWidth="0.8" />
                    <circle cx="156" cy="44" r="2.5" fill="currentColor" />
                    <circle cx="204" cy="44" r="2.5" fill="currentColor" />
                  </svg>
                  <span className="absolute bottom-2 left-3 font-mono text-[10px] tracking-wider text-[#9BA4C2]">
                    FIG. 3.1 · LEXICAL DIFF
                  </span>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <h3 className="font-serif text-2xl text-[#F4EFE6] transition-colors group-hover:text-[#E8D5B5]">
                    Resume Keyword Analyzer
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                    NLP document parser and fuzzy concept matcher built with
                    Python, Streamlit, and spaCy to score resume alignment
                    against job descriptions.
                  </p>
                </div>
              </div>

              <footer className="flex items-center justify-between gap-4 border-t border-[#E8D5B5]/15 pt-4 font-mono text-xs tracking-wider">
                <span className="text-[#9BA4C2]">2025 · PYTHON / STREAMLIT / SPACY</span>
                <span className="text-[#E8D5B5]">CASE STUDY →</span>
              </footer>
            </Link>

            {/* PLATE 04 — Obsidian Phrase Linker */}
            <Link
            href="/works/obsidian-plugin"
            className="group relative flex h-full flex-col justify-between gap-6 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7 transition-colors hover:border-[#E8D5B5]/50"
            >
            <CornerTicks />
            <div className="flex flex-col gap-4">
                <header className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                        PLATE 04 — Obsidian Phrase Linker
                    </span>
                <ArrowUpRight className="h-4 w-4 text-[#E8D5B5]/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E8D5B5]" />
                </header>

                <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021] p-5">
                <svg
                    viewBox="0 0 360 140"
                    className="h-full w-full text-[#E8D5B5]/55"
                    aria-hidden="true"
                >
                    <circle cx="96" cy="46" r="6" fill="none" stroke="currentColor" strokeWidth="0.9" />
                    <circle cx="180" cy="88" r="8" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="0.9" />
                    <circle cx="268" cy="48" r="6" fill="none" stroke="currentColor" strokeWidth="0.9" />
                    <circle cx="252" cy="108" r="5" fill="none" stroke="currentColor" strokeWidth="0.9" />
                    <line x1="102" y1="49" x2="172" y2="84" stroke="currentColor" strokeWidth="0.8" />
                    <line x1="188" y1="84" x2="262" y2="51" stroke="currentColor" strokeWidth="0.8" />
                    <line x1="187" y1="92" x2="247" y2="106" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 3" />
                </svg>
                    <span className="absolute bottom-2 left-3 font-mono text-[10px] tracking-wider text-[#9BA4C2]">
                        FIG. 4.1 · VAULT GRAPH
                    </span>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                    <h3 className="font-serif text-2xl text-[#F4EFE6] transition-colors group-hover:text-[#E8D5B5]">
                        Obsidian Phrase Linker
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                        Local-first Obsidian plugin automating phrase indexing and
                        bi-directional [[wikilink]] discovery across Markdown vaults.
                    </p>
                </div>
            </div>

                <footer className="flex items-center justify-between gap-4 border-t border-[#E8D5B5]/15 pt-4 font-mono text-xs tracking-wider">
                    <span className="text-[#9BA4C2]">TYPESCRIPT · OBSIDIAN API</span>
                    <span className="text-[#E8D5B5]">CASE STUDY →</span>
                </footer>
            </Link>

            {/* PLATE 05 — FitWay (Polyvore FITB) */}
            <Link
            href="/works/fitway"
            className="group relative flex h-full flex-col justify-between gap-6 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7 transition-colors hover:border-[#E8D5B5]/50 md:col-span-2"
            >
            <CornerTicks />
            <div className="flex flex-col gap-4">
                <header className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                    PLATE 05 — FitWay (Polyvore FITB)
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#E8D5B5]/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E8D5B5]" />
                </header>

                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021] p-4 pb-7 lg:col-span-7">
                    <svg viewBox="0 0 420 140" className="h-full w-full" aria-hidden="true">
                    <line x1="36" y1="108" x2="388" y2="108" stroke="#E8D5B5" strokeOpacity="0.35" strokeWidth="0.8" />
                    <line x1="36" y1="78" x2="388" y2="78" stroke="#E8D5B5" strokeOpacity="0.35" strokeWidth="0.8" strokeDasharray="3 4" />
                    <text x="38" y="72" fill="#9BA4C2" fontFamily="var(--font-mono), monospace" fontSize="8">
                        25.00% RANDOM
                    </text>

                    <rect x="64" y="78" width="44" height="30" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.4" strokeWidth="0.8" />
                    <text x="86" y="122" textAnchor="middle" fill="#9BA4C2" fontFamily="var(--font-mono), monospace" fontSize="8">
                        RANDOM
                    </text>

                    <rect x="148" y="76" width="44" height="32" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.5" strokeWidth="0.8" />
                    <text x="170" y="122" textAnchor="middle" fill="#9BA4C2" fontFamily="var(--font-mono), monospace" fontSize="8">
                        RN18 RAW
                    </text>

                    <rect x="232" y="52" width="44" height="56" fill="#282F49" fillOpacity="0.8" stroke="#E8D5B5" strokeOpacity="0.7" strokeWidth="0.9" />
                    <text x="254" y="45" textAnchor="middle" fill="#E8D5B5" fontFamily="var(--font-mono), monospace" fontSize="8.5">
                        43.39%
                    </text>
                    <text x="254" y="122" textAnchor="middle" fill="#9BA4C2" fontFamily="var(--font-mono), monospace" fontSize="8">
                        RN18 STD
                    </text>

                    <rect x="316" y="28" width="44" height="80" fill="#E8D5B5" fillOpacity="0.18" stroke="#E8D5B5" strokeOpacity="0.95" strokeWidth="1" />
                    <text x="338" y="21" textAnchor="middle" fill="#E8D5B5" fontFamily="var(--font-mono), monospace" fontSize="9">
                        57.28%
                    </text>
                    <text x="338" y="122" textAnchor="middle" fill="#E8D5B5" fontFamily="var(--font-mono), monospace" fontSize="8">
                        CLIP ViT-B/32
                    </text>
                    </svg>
                    <span className="absolute bottom-2 left-3 font-mono text-[10px] tracking-wider text-[#9BA4C2]">
                    FIG. 5.1 · POLYVORE FITB BENCHMARK
                    </span>
                </div>

                <div className="flex flex-col gap-2 lg:col-span-5">
                    <h3 className="font-serif text-2xl text-[#F4EFE6] transition-colors group-hover:text-[#E8D5B5]">
                    FitWay: Visual Outfit Compatibility
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                    Benchmarked frozen ResNet-18 and CLIP ViT-B/32 embeddings with a
                    shared MLP on the Polyvore Fill-in-the-Blank benchmark (57.28% test
                    accuracy across 15,145 questions), pairing train-only standardization
                    with leakage and error analysis.
                    </p>
                </div>
                </div>
            </div>

            <footer className="flex items-center justify-between gap-4 border-t border-[#E8D5B5]/15 pt-4 font-mono text-xs tracking-wider">
                <span className="text-[#9BA4C2]">2026 · PYTORCH / CLIP / EVAL</span>
                <span className="text-[#E8D5B5]">CASE STUDY →</span>
            </footer>
            </Link>
          </div>
        </section>

        {/* Experience & Marginalia: 4-Row Hairline Table */}
        <section
          id="field-notes"
          aria-labelledby="notes-heading"
          className="border-t border-[#E8D5B5]/20 pt-10 pb-24"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-2 lg:col-span-4">
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
                EXPERIENCE &amp; MARGINALIA
              </span>
              <h2
                id="notes-heading"
                className="font-serif text-4xl text-[#F4EFE6]"
              >
                Field Notes
              </h2>
              <p className="pt-1 text-[13px] leading-relaxed text-[#9BA4C2]">
                Current academic coordinates, research notes, and what is keeping
                me curious outside the terminal.
              </p>
            </div>

            <div className="flex flex-col divide-y divide-[#E8D5B5]/20 border-y border-[#E8D5B5]/20 lg:col-span-8">
              {FIELD_NOTES.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 items-center gap-2 px-4 py-5 sm:grid-cols-[140px_1fr_96px]"
                >
                  <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                    {item.label}
                  </span>
                  <span className="font-serif text-xl text-[#F4EFE6]">
                    {item.title}
                  </span>
                  <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2] sm:text-right">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About & Resume Colophon */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-t border-[#E8D5B5]/20 pt-10 pb-20"
        >
          <div className="grid grid-cols-1 items-center gap-8 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/60 p-8 lg:grid-cols-12">
            <div className="flex items-center justify-center lg:col-span-2">
              <Image
                src="/assets/brass-key.png"
                alt="Antique brass key illustration adorned with small stars"
                width={80}
                height={96}
                className="h-24 w-24 object-contain"
              />
            </div>

            <div className="flex flex-col gap-2 lg:col-span-7">
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
                ABOUT &amp; CURRICULUM VITAE
              </span>
              <h2
                id="about-heading"
                className="font-serif text-3xl text-[#F4EFE6]"
              >
                Lorraine Nguyen
              </h2>
              <p className="max-w-prose text-[15px] leading-relaxed text-[#9BA4C2]">
                CS &amp; Statistics student at Bryn Mawr College, currently studying abroad at AIT Budapest. I like working at the intersection of algorithms, creative coding, and product design, turning technical ideas into expressive, usable tools.
              </p>
            </div>

            <div className="flex lg:col-span-3 lg:justify-end">
              <a
                href="/Resume_Lorraine%20Nguyen.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xs border border-[#E8D5B5]/40 bg-[#0B1021]/70 px-6 py-3 font-mono text-[13px] tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
              >
                <ArrowUpRight className="h-4 w-4" />
                <span>View Resume</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Footer */}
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