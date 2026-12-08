import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Starfield from "@/components/Starfield";
import AlgoArtStudioFocus from "@/components/AlgoArtStudioFocus";

export const metadata: Metadata = {
  title: "PLATE 01 — AlgoArt Creator Studio | Lorraine Nguyen",
  description:
    "Summer research at Bryn Mawr College with Prof. Michael Wehar: co-authoring the algTartan generative weaving module and modernizing AlgoArt's Creator Studio.",
};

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
              PLATE 01 · FOLIO CASE STUDY
            </span>

            <h1
              id="case-title"
              className="font-serif text-5xl leading-[1.05] tracking-tight text-[#F4EFE6] md:text-[72px]"
            >
              AlgoArt Creator Studio
            </h1>

            <p className="max-w-prose font-serif text-2xl italic leading-snug text-[#9BA4C2] md:text-[30px]">
              Co-authoring an algorithmic tartan module and updating workspace
              tooling for an open creative coding platform.
            </p>
          </div>

          {/* 4-Column Monospace Metadata Ledger */}
          <div className="mt-10 grid grid-cols-2 divide-y divide-[#E8D5B5]/20 border-y border-[#E8D5B5]/20 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="flex flex-col gap-1 py-4 lg:pr-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                TIMELINE
              </span>
              <span className="font-mono text-[13px] text-[#F4EFE6] tabular-nums">
                May – Aug 2026
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:px-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                ROLE
              </span>
              <span className="font-mono text-[13px] text-[#F4EFE6]">
                Student Researcher
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:px-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                FACULTY MENTOR
              </span>
              <span className="font-mono text-[13px] text-[#F4EFE6]">
                Prof. Michael Wehar (Bryn Mawr)
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:pl-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                INSTRUMENTS
              </span>
              <span className="font-mono text-[13px] text-[#E8D5B5]">
                JavaScript · HTML5 Canvas · jQuery
              </span>
            </div>
          </div>
        </section>

        {/* Full-Width Interactive Weave Studio */}
        <section aria-labelledby="plate-focus-heading" className="pb-24">
          <AlgoArtStudioFocus />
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
                Unifying Code &amp; Craft
              </h2>
            </div>

            <div className="flex max-w-prose flex-col gap-5 lg:col-span-8">
              <p className="text-lg leading-relaxed text-[#F4EFE6]">
                During Bryn Mawr College&apos;s Summer Science Research program
                with Prof. Michael Wehar, I worked on AlgoArt&apos;s Creator
                Studio—an educational web platform where students and artists
                experiment with generative art through code and live parameters.
              </p>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Our work focused on two areas: co-authoring{" "}
                <code className="font-mono text-xs text-[#E8D5B5]">algTartan</code>,
                a selectable algorithmic tartan module on HTML5 Canvas, and
                improving how users save, revisit, and restore session states in
                the Creator Studio.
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
              Core Instruments
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            <article className="relative flex h-full flex-col justify-between gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7">
              <CornerTicks />
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  ENGINE A · ALGTARTAN LAYOUT
                </span>
                <h3 className="font-serif text-2xl text-[#F4EFE6]">
                  Algorithmic Weave &amp; Canvas Mechanics
                </h3>
              </header>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Engineered 2/2 Twill and Basket weave rendering, dynamic thread
                spacing (<code className="font-mono text-xs text-[#E8D5B5]">threadWeight + threadGap</code>),
                warp/weft axis controls, and Fisher-Yates randomized thread
                sorting to avoid visual clumping. Used{" "}
                <code className="font-mono text-xs text-[#E8D5B5]">Uint8Array</code>{" "}
                grid structures to reduce memory overhead on dense weaves while
                fixing floating-point rendering bugs.
              </p>
            </article>

            <article className="relative flex h-full flex-col justify-between gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7">
              <CornerTicks />
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  ENGINE B · COLOR PIPELINE
                </span>
                <h3 className="font-serif text-2xl text-[#F4EFE6]">
                  O(1) Hex Dictionaries &amp; RGB Math
                </h3>
              </header>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Used pre-generated O(1) hex lookup tables (
                <code className="font-mono text-xs text-[#E8D5B5]">algTartan.colorMaps</code>)
                routed through a color wrapper, paired with isolated RGB
                channel math to avoid carry-over bleed during brightness
                adjustments, plus a deuteranomaly colorblind-safe shift and
                wool fuzziness filters.
              </p>
            </article>
          </div>
        </section>

        {/* 03 · Studio Workflow & State */}
        <section
          aria-labelledby="workflow-heading"
          className="border-t border-[#E8D5B5]/20 pt-10 pb-24"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-1 lg:col-span-4">
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
                03 · STUDIO WORKFLOW
              </span>
              <h2
                id="workflow-heading"
                className="font-serif text-4xl text-[#F4EFE6]"
              >
                Session History &amp; Auto-Save
              </h2>
            </div>

            <div className="flex max-w-prose flex-col gap-5 lg:col-span-8">
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Built a modular{" "}
                <strong className="font-medium text-[#F4EFE6]">Options</strong>{" "}
                panel in <code className="font-mono text-xs text-[#E8D5B5]">studio.js</code>{" "}
                with session snapshot cards (via{" "}
                <code className="font-mono text-xs text-[#E8D5B5]">toDataURL</code>)
                and one-click parameter restoration so users can compare
                iterations cleanly.
              </p>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Added <code className="font-mono text-xs text-[#E8D5B5]">isCanvasBlank()</code>{" "}
                checks so clearing an empty canvas never creates blank history
                entries, captured a deep JSON clone (
                <code className="font-mono text-xs text-[#E8D5B5]">activeDrawingParams</code>)
                on <code className="font-mono text-xs text-[#E8D5B5]">start()</code>{" "}
                so later UI changes do not overwrite saved snapshots, and wired{" "}
                <code className="font-mono text-xs text-[#E8D5B5]">localStorage</code>{" "}
                auto-save across reloads.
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
            href="/"
            className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-[13px] tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
          >
            ← Back to Portfolio
          </Link>

          <Link
            href="/works/swavi"
            className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-[13px] tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
          >
            Next: PLATE 02 — Swavi →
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