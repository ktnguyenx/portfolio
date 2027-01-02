import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Starfield from "@/components/Starfield";
import AlgoArtStudioFocus from "@/components/AlgoArtStudioFocus";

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

export default function AlgoArtCaseStudy() {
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
              PLATE 01 · FOLIO CASE STUDY
            </span>

            <h1
              id="case-title"
              className="font-serif text-5xl leading-[1.05] tracking-tight text-[#F4EFE6] md:text-[72px]"
            >
              AlgoArt Creator Studio
            </h1>

            <p className="max-w-prose font-serif text-2xl italic leading-snug text-[#9BA4C2] md:text-[30px]">
              Generative tartan weaving module (algTartan) and modular web
              studio co-authored for exploring algorithmic textile patterns.
            </p>
          </div>

          {/* 4-Column Monospace Metadata Ledger */}
          <div className="mt-10 grid grid-cols-2 divide-y divide-[#E8D5B5]/20 border-y border-[#E8D5B5]/20 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="flex flex-col gap-1 py-4 lg:pr-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                TIMELINE
              </span>
              <span className="font-mono text-sm tabular-nums text-[#F4EFE6]">
                May – Aug 2026
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:px-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                ROLE
              </span>
              <span className="font-mono text-sm text-[#F4EFE6]">
                Student Researcher
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:px-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                COLLABORATION
              </span>
              <span className="font-mono text-sm text-[#F4EFE6]">
                Bryn Mawr · Prof. Michael Wehar
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:pl-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                INSTRUMENTS
              </span>
              <span className="font-mono text-sm text-[#E8D5B5]">
                JavaScript · HTML5 Canvas · jQuery
              </span>
            </div>
          </div>
        </section>

        {/* Celestial Plate Focus: Real Interactive HTML5 Canvas Studio */}
        <section aria-label="Interactive Weave Studio" className="pb-24">
          <AlgoArtStudioFocus />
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
              <h2 id="premise-heading" className="font-serif text-4xl text-[#F4EFE6]">
                Tactile Pattern Math
              </h2>
            </div>

            <div className="flex max-w-prose flex-col gap-6 lg:col-span-8">
              <p className="text-lg leading-relaxed text-[#F4EFE6]">
                Developed during summer science research with Prof. Michael
                Wehar at Bryn Mawr College, <code className="font-mono text-base text-[#E8D5B5]">algTartan</code>{" "}
                translates traditional Scottish Sett notation and over-under
                weave state machines into a progressive HTML5 Canvas module
                inside AlgoArt Creator Studio.
              </p>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Alongside the tartan generator, I engineered modular studio
                controls—adding dynamic thread spacing, axis isolation, and
                persistent session workflows—so students and creators can
                iterate on algorithmic artworks without losing state or hitting
                browser rendering bottlenecks.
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
            <h2 id="architecture-heading" className="font-serif text-4xl text-[#F4EFE6]">
              Core Instruments
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            <article className="relative flex h-full flex-col justify-between gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7">
              <CornerTicks />
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  ENGINE A · WEAVE &amp; COLOR MAPS
                </span>
                <h3 className="font-serif text-2xl text-[#F4EFE6]">
                  O(1) Color Lookup &amp; Grid Optimization
                </h3>
              </header>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Replaced costly runtime color filters with pre-generated O(1)
                hex dictionaries (<code className="font-mono text-xs text-[#E8D5B5]">algTartan.colorMaps</code>)
                and compact <code className="font-mono text-xs text-[#E8D5B5]">Uint8Array</code>{" "}
                grid buffers, eliminating frame drops and memory crashes across
                long-running Fisher-Yates animated weaves.
              </p>
            </article>

            <article className="relative flex h-full flex-col justify-between gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7">
              <CornerTicks />
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  ENGINE B · CREATOR STUDIO WORKFLOW
                </span>
                <h3 className="font-serif text-2xl text-[#F4EFE6]">
                  Modular Options &amp; State Integrity
                </h3>
              </header>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Built a modular Options panel with <code className="font-mono text-xs text-[#E8D5B5]">isCanvasBlank()</code>{" "}
                export validation, deep-cloned <code className="font-mono text-xs text-[#E8D5B5]">activeDrawingParams</code>{" "}
                to prevent parameter desync, isolated RGB brightness/deuteranomaly
                modes, and <code className="font-mono text-xs text-[#E8D5B5]">localStorage</code>{" "}
                auto-save.
              </p>
            </article>
          </div>
        </section>

        {/* 03 · Curated Gallery: Tartan Specimens */}
        <section
          aria-labelledby="gallery-heading"
          className="border-t border-[#E8D5B5]/20 pt-10 pb-24"
        >
          <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
                03 · CURATED GALLERY
              </span>
              <h2 id="gallery-heading" className="font-serif text-4xl text-[#F4EFE6]">
                Tartan Specimens
              </h2>
            </div>
            <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
              FIG. 1.2 // TARTAN SPECIMENS
            </span>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-3">
            {/* Specimen 1: Diagonal Twill */}
            <article className="relative flex h-full flex-col gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-5">
              <CornerTicks />
              <div className="aspect-square w-full overflow-hidden rounded-xs border border-[#E8D5B5]/20 bg-[#0B1021]">
                <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
                  <defs>
                    <pattern
                      id="spec-twill"
                      width="32"
                      height="32"
                      patternUnits="userSpaceOnUse"
                      patternTransform="rotate(45)"
                    >
                      <rect width="32" height="32" fill="#0B1021" />
                      <rect x="0" y="0" width="12" height="32" fill="#131A33" />
                      <rect x="14" y="0" width="4" height="32" fill="#282F49" />
                      <rect x="20" y="0" width="2" height="32" fill="#E8D5B5" fillOpacity="0.75" />
                      <rect x="25" y="0" width="1" height="32" fill="#F4EFE6" fillOpacity="0.55" />
                      <rect x="0" y="14" width="32" height="2" fill="#E8D5B5" fillOpacity="0.45" />
                    </pattern>
                  </defs>
                  <rect width="240" height="240" fill="url(#spec-twill)" />
                </svg>
              </div>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-wider uppercase tabular-nums">
                <span className="text-[#E8D5B5]">SPECIMEN 01 · DIAGONAL TWILL</span>
                <span className="text-[#9BA4C2]">ALG16-A</span>
              </div>
            </article>

            {/* Specimen 2: Houndstooth */}
            <article className="relative flex h-full flex-col gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-5">
              <CornerTicks />
              <div className="aspect-square w-full overflow-hidden rounded-xs border border-[#E8D5B5]/20 bg-[#0B1021]">
                <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
                  <defs>
                    <pattern id="spec-houndstooth" width="32" height="32" patternUnits="userSpaceOnUse">
                      <rect width="32" height="32" fill="#0B1021" />
                      <path
                        d="M0 0 H16 V8 L24 0 H32 V8 L16 24 V32 H8 L0 24 V16 L8 8 H0 Z"
                        fill="#E8D5B5"
                        fillOpacity="0.22"
                        stroke="#E8D5B5"
                        strokeOpacity="0.55"
                        strokeWidth="0.7"
                      />
                      <rect x="16" y="16" width="16" height="16" fill="#282F49" fillOpacity="0.5" />
                    </pattern>
                  </defs>
                  <rect width="240" height="240" fill="url(#spec-houndstooth)" />
                </svg>
              </div>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-wider uppercase tabular-nums">
                <span className="text-[#E8D5B5]">SPECIMEN 02 · HOUNDSTOOTH</span>
                <span className="text-[#9BA4C2]">ALG16-B</span>
              </div>
            </article>

            {/* Specimen 3: Multi-Thread */}
            <article className="relative flex h-full flex-col gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-5">
              <CornerTicks />
              <div className="aspect-square w-full overflow-hidden rounded-xs border border-[#E8D5B5]/20 bg-[#0B1021]">
                <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
                  <defs>
                    <pattern id="spec-multithread" width="48" height="48" patternUnits="userSpaceOnUse">
                      <rect width="48" height="48" fill="#0B1021" />
                      <rect x="4" y="0" width="12" height="48" fill="#131A33" fillOpacity="0.9" />
                      <rect x="20" y="0" width="6" height="48" fill="#282F49" fillOpacity="0.85" />
                      <rect x="30" y="0" width="3" height="48" fill="#E8D5B5" fillOpacity="0.85" />
                      <rect x="38" y="0" width="2" height="48" fill="#F4EFE6" fillOpacity="0.65" />
                      <rect x="0" y="4" width="48" height="12" fill="#131A33" fillOpacity="0.65" />
                      <rect x="0" y="20" width="48" height="6" fill="#282F49" fillOpacity="0.6" />
                      <rect x="0" y="30" width="48" height="3" fill="#E8D5B5" fillOpacity="0.8" />
                      <rect x="0" y="38" width="48" height="2" fill="#F4EFE6" fillOpacity="0.65" />
                    </pattern>
                  </defs>
                  <rect width="240" height="240" fill="url(#spec-multithread)" />
                </svg>
              </div>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-wider uppercase tabular-nums">
                <span className="text-[#E8D5B5]">SPECIMEN 03 · MULTI-THREAD</span>
                <span className="text-[#9BA4C2]">ALG16-C</span>
              </div>
            </article>
          </div>
        </section>

        {/* 04 · Live Platform Links */}
        <section
          aria-labelledby="platform-links-heading"
          className="border-t border-[#E8D5B5]/20 pt-10 pb-24"
        >
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-1 lg:col-span-4">
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
                04 · LIVE PLATFORM LINKS
              </span>
              <h2
                id="platform-links-heading"
                className="font-serif text-4xl text-[#F4EFE6]"
              >
                Open in Studio
              </h2>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://algoart.org/studio.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-[13px] tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
                >
                  Launch Creator Studio ↗
                </a>

                <a
                  href="https://algoart.org/gallery.html?algid=alg16"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-[13px] tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
                >
                  View Live Tartan Gallery ↗
                </a>
              </div>
              <p className="font-mono text-xs tracking-wider text-[#9BA4C2]">
                Select Tartan (alg16) from the Algorithm List in Creator Studio.
              </p>
            </div>
          </div>
        </section>

        {/* Plate Navigation Strip */}
        <section
          aria-label="Plate Navigation"
          className="flex flex-col items-center justify-between gap-4 border-t border-[#E8D5B5]/20 py-10 sm:flex-row"
        >
          <Link
            href="/#works"
            className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-xs tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
          >
            ← Back to All Plates
          </Link>

          <Link
            href="/works/fitway"
            className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-xs tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
          >
            Next: PLATE 02 — FitWay →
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