"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Starfield from "@/components/Starfield";

interface VaultSample {
  id: number;
  tabLabel: string;
  noteTitle: string;
  cacheStatus: string;
  rawSnippet: string;
  linkedSnippet: string;
  matchCount: string;
  cx: number;
  cy: number;
}

const VAULT_SAMPLES: VaultSample[] = [
  {
    id: 0,
    tabLabel: "01 · SHADER NOTES",
    noteTitle: "[[Shader Notes]]",
    cacheStatus: "CACHE HIT · 1.4ms",
    rawSnippet:
      "Signed distance fields pair cleanly with generative graphics and HTML5 Canvas anti-aliasing pipelines.",
    linkedSnippet:
      "[[Signed Distance Fields]] pair cleanly with [[Generative Graphics]] and [[HTML5 Canvas]] anti-aliasing pipelines.",
    matchCount: "3 PHRASES LINKED · BI-DIRECTIONAL",
    cx: 256,
    cy: 118,
  },
  {
    id: 1,
    tabLabel: "02 · ALGOART LOG",
    noteTitle: "[[AlgoArt Studio]]",
    cacheStatus: "CACHE HIT · 1.1ms",
    rawSnippet:
      "Replaced runtime color filters with O(1) hex dictionaries inside the tartan rendering engine.",
    linkedSnippet:
      "Replaced runtime color filters with [[O(1) Hex Dictionaries]] inside the [[Tartan Rendering Engine]].",
    matchCount: "2 PHRASES LINKED · BI-DIRECTIONAL",
    cx: 404,
    cy: 64,
  },
  {
    id: 2,
    tabLabel: "03 · COMBINATORICS",
    noteTitle: "[[Combinatorics]]",
    cacheStatus: "CACHE HIT · 1.6ms",
    rawSnippet:
      "Applied bipartite matching and network flow reductions to solve scheduling constraints.",
    linkedSnippet:
      "Applied [[Bipartite Matching]] and [[Network Flow]] reductions to solve scheduling constraints.",
    matchCount: "2 PHRASES LINKED · BI-DIRECTIONAL",
    cx: 364,
    cy: 184,
  },
];

function CrosshairTicks() {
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

export default function ObsidianPluginPage() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const activeSample = VAULT_SAMPLES[selectedIdx] ?? VAULT_SAMPLES[0];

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
              PLATE 04 · FOLIO CASE STUDY
            </span>

            <h1
              id="case-title"
              className="font-serif text-5xl leading-[1.05] tracking-tight text-[#F4EFE6] md:text-[72px]"
            >
              Obsidian Phrase Linker
            </h1>

            <p className="max-w-prose font-serif text-2xl italic leading-snug text-[#9BA4C2] md:text-[30px]">
              Local-first vault extension automating bi-directional{" "}
              <span className="not-italic font-mono text-xl text-[#E8D5B5] md:text-2xl">
                [[wikilink]]
              </span>{" "}
              discovery and phrase indexing across large Markdown knowledge graphs.
            </p>
          </div>

          {/* 4-Column Monospace Metadata Ledger */}
          <div className="mt-10 grid grid-cols-2 divide-y divide-[#E8D5B5]/20 border-y border-[#E8D5B5]/20 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="flex flex-col gap-1 py-4 lg:pr-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                TIMELINE
              </span>
              <span className="font-mono text-sm tabular-nums text-[#F4EFE6]">
                2025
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
                ARCHITECTURE
              </span>
              <span className="font-mono text-sm text-[#F4EFE6]">
                Local-First · Indexed Cache
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:pl-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                INSTRUMENTS
              </span>
              <span className="font-mono text-sm text-[#E8D5B5]">
                TypeScript · Obsidian API · Node.js
              </span>
            </div>
          </div>
        </section>

        {/* Celestial Plate Focus: Interactive Vault Graph & Phrase Linker */}
        <section aria-labelledby="plate-focus-heading" className="pb-24">
          <div className="relative rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7 sm:p-8">
            <CrosshairTicks />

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

            <header className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <h2
                id="plate-focus-heading"
                className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]"
              >
                FIG. 4.1 // PHRASE INDEXER &amp; WIKILINK RESOLVER
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                {VAULT_SAMPLES.map((sample) => {
                  const isActive = sample.id === activeSample.id;
                  return (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => setSelectedIdx(sample.id)}
                      className={`rounded-xs border px-3 py-1.5 font-mono text-xs tracking-wider transition-colors ${
                        isActive
                          ? "border-[#E8D5B5]/45 bg-[#0B1021]/80 text-[#E8D5B5]"
                          : "border-[#E8D5B5]/15 bg-transparent text-[#9BA4C2] hover:text-[#F4EFE6]"
                      }`}
                    >
                      {sample.tabLabel}
                    </button>
                  );
                })}
              </div>
            </header>

            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              {/* Left: Constellation Graph Index */}
              <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021] p-6 lg:col-span-7">
                <svg viewBox="0 0 520 240" className="h-full w-full" aria-hidden="true">
                  {/* Constellation Backlink Edges */}
                  <line
                    x1="110"
                    y1="68"
                    x2="256"
                    y2="118"
                    stroke="#E8D5B5"
                    strokeOpacity="0.35"
                    strokeWidth="0.85"
                  />
                  <line
                    x1="256"
                    y1="118"
                    x2="404"
                    y2="64"
                    stroke="#E8D5B5"
                    strokeOpacity="0.35"
                    strokeWidth="0.85"
                  />
                  <line
                    x1="256"
                    y1="118"
                    x2="364"
                    y2="184"
                    stroke="#E8D5B5"
                    strokeOpacity="0.35"
                    strokeWidth="0.85"
                  />
                  <line
                    x1="110"
                    y1="68"
                    x2="156"
                    y2="178"
                    stroke="#E8D5B5"
                    strokeOpacity="0.25"
                    strokeWidth="0.75"
                    strokeDasharray="2 3"
                  />
                  <line
                    x1="156"
                    y1="178"
                    x2="364"
                    y2="184"
                    stroke="#E8D5B5"
                    strokeOpacity="0.20"
                    strokeWidth="0.75"
                    strokeDasharray="2 4"
                  />

                  {/* Satellite Vault Nodes */}
                  <circle
                    cx="110"
                    cy="68"
                    r="6"
                    fill="#0B1021"
                    stroke="#E8D5B5"
                    strokeOpacity="0.7"
                    strokeWidth="1"
                  />
                  <circle
                    cx="404"
                    cy="64"
                    r="5"
                    fill="#0B1021"
                    stroke="#E8D5B5"
                    strokeOpacity="0.7"
                    strokeWidth="1"
                  />
                  <circle
                    cx="364"
                    cy="184"
                    r="5"
                    fill="#0B1021"
                    stroke="#E8D5B5"
                    strokeOpacity="0.6"
                    strokeWidth="1"
                  />
                  <circle cx="156" cy="178" r="4" fill="#E8D5B5" fillOpacity="0.5" />

                  {/* Active Focal Node */}
                  <circle
                    cx={activeSample.cx}
                    cy={activeSample.cy}
                    r="16"
                    fill="none"
                    stroke="#E8D5B5"
                    strokeOpacity="0.35"
                    strokeWidth="0.8"
                    strokeDasharray="2 3"
                  />
                  <circle cx={activeSample.cx} cy={activeSample.cy} r="8" fill="#E8D5B5" />

                  {/* Monospace Graph Labels */}
                  <text
                    x="72"
                    y="48"
                    fill="#9BA4C2"
                    fontFamily="'Space Mono', monospace"
                    fontSize="9"
                  >
                    [[Pattern Math]]
                  </text>
                  <text
                    x="218"
                    y="92"
                    fill={selectedIdx === 0 ? "#E8D5B5" : "#9BA4C2"}
                    fontFamily="'Space Mono', monospace"
                    fontSize="9.5"
                  >
                    [[Shader Notes]]
                  </text>
                  <text
                    x="366"
                    y="46"
                    fill={selectedIdx === 1 ? "#E8D5B5" : "#9BA4C2"}
                    fontFamily="'Space Mono', monospace"
                    fontSize="9"
                  >
                    [[AlgoArt Studio]]
                  </text>
                  <text
                    x="330"
                    y="206"
                    fill={selectedIdx === 2 ? "#E8D5B5" : "#9BA4C2"}
                    fontFamily="'Space Mono', monospace"
                    fontSize="9"
                  >
                    [[Combinatorics]]
                  </text>
                </svg>
                <span className="absolute bottom-3 left-4 font-mono text-xs tabular-nums text-[#9BA4C2]">
                  VAULT: 500+ MARKDOWN FILES · CACHED INDEX
                </span>
              </div>

              {/* Right: Phrase Linker Transformation Card */}
              <div className="flex flex-col justify-between gap-4 rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021] p-6 lg:col-span-5">
                <div className="flex items-center justify-between border-b border-[#E8D5B5]/15 pb-3">
                  <span className="font-mono text-xs uppercase text-[#E8D5B5]">
                    {activeSample.noteTitle}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#9BA4C2]">
                    {activeSample.cacheStatus}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[11px] tracking-wider uppercase text-[#9BA4C2]">
                      RAW MARKDOWN INPUT
                    </span>
                    <p className="text-[13px] leading-relaxed text-[#9BA4C2]">
                      {activeSample.rawSnippet}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1 border-t border-[#E8D5B5]/10 pt-3">
                    <span className="font-mono text-[11px] tracking-wider uppercase text-[#E8D5B5]">
                      RESOLVED WIKILINKS
                    </span>
                    <p className="text-[14px] leading-relaxed text-[#F4EFE6]">
                      {activeSample.linkedSnippet}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#E8D5B5]/15 pt-3">
                  <span className="font-mono text-xs uppercase text-[#9BA4C2]">
                    GRAPH STATUS
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#E8D5B5]">
                    {activeSample.matchCount}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Narrative: 01 Premise */}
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
                Frictionless Backlinks
              </h2>
            </div>

            <div className="flex max-w-prose flex-col gap-6 lg:col-span-8">
              <p className="text-lg leading-relaxed text-[#F4EFE6]">
                As a personal Markdown vault scales past hundreds of notes,
                manually remembering and wrapping every recurring concept in{" "}
                <code className="font-mono text-sm text-[#E8D5B5]">[[brackets]]</code>{" "}
                interrupts writing flow and leaves related ideas isolated.
              </p>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Obsidian Phrase Linker automates bi-directional relationship
                mapping directly inside the editor—scanning active notes against
                existing vault titles and aliases while maintaining a lightweight
                cache so linking stays instant even across 500+ Markdown files.
              </p>
            </div>
          </div>
        </section>

        {/* System Architecture: 2-Column Editorial Plates */}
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
              Vault Mechanics
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            <article className="relative flex h-full flex-col justify-between gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7">
              <CrosshairTicks />
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  ENGINE A · PHRASE RESOLUTION
                </span>
                <h3 className="font-serif text-2xl text-[#F4EFE6]">
                  Context-Aware Auto-Linking
                </h3>
              </header>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Matches multi-word phrases and note aliases against vault
                filenames, converting plain mentions into bi-directional{" "}
                <code className="font-mono text-xs text-[#E8D5B5]">[[wikilinks]]</code>{" "}
                while safely skipping fenced code blocks, frontmatter, and
                existing links.
              </p>
            </article>

            <article className="relative flex h-full flex-col justify-between gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7">
              <CrosshairTicks />
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  ENGINE B · INCREMENTAL CACHE
                </span>
                <h3 className="font-serif text-2xl text-[#F4EFE6]">
                  Low-Latency Vault Indexing
                </h3>
              </header>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Maintains an in-memory lookup index synchronized with Obsidian&apos;s
                vault events, avoiding redundant full-vault scans across 500+
                Markdown files whenever notes are edited or renamed.
              </p>
            </article>
          </div>
        </section>

        {/* Plate Navigation Strip */}
        <section
          aria-label="Plate Navigation"
          className="flex flex-col items-center justify-between gap-4 border-t border-[#E8D5B5]/20 py-8 sm:flex-row"
        >
          <Link
            href="/works/resume-analyzer"
            className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-xs tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
          >
            ← Previous: PLATE 03 — Resume Analyzer
          </Link>

          <Link
            href="/works/fitway"
            className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-xs tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
          >
            Next: PLATE 05 — FitWay →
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