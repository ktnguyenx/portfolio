"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Starfield from "@/components/Starfield";

interface RoleSpec {
  id: number;
  label: string;
  summary: string;
  score: string;
  matched: Array<[string, string]>;
  missing: string;
}

const ROLE_SPECS: RoleSpec[] = [
  {
    id: 0,
    label: "01 · CREATIVE TECH",
    summary:
      "Seeking a Creative Technologist fluent in TypeScript, WebGL shaders, interactive canvas systems, and SVG plotting.",
    score: "84%",
    matched: [
      ["TypeScript", "0.44"],
      ["WebGL", "0.39"],
      ["Interactive Canvas", "0.31"],
    ],
    missing: "GLSL Shaders (0.28)",
  },
  {
    id: 1,
    label: "02 · APPLIED AI",
    summary:
      "Seeking an Applied AI Engineer experienced in Python, NLP pipelines, statistical modeling, and vector embeddings.",
    score: "79%",
    matched: [
      ["Python", "0.46"],
      ["NLP", "0.41"],
      ["Statistical Modeling", "0.35"],
    ],
    missing: "Vector Embeddings (0.33)",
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

export default function ResumeAnalyzerPlatePage() {
  const [selectedRoleIdx, setSelectedRoleIdx] = useState<number>(0);
  const activeSpec = ROLE_SPECS[selectedRoleIdx] ?? ROLE_SPECS[0];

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
        <nav
          aria-label="Case Study Navigation"
          className="flex items-center justify-between gap-4"
        >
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
              Resume Keyword Analyzer
            </h1>

            <p className="max-w-prose font-serif text-2xl italic leading-snug text-[#9BA4C2] md:text-[30px]">
              Client-side semantic parser comparing candidate manuscripts against
              role specifications with transparent TF-IDF scoring.
            </p>
          </div>

          {/* 4-Column Monospace Metadata Ledger */}
          <div className="mt-10 grid grid-cols-2 divide-y border-y border-[#E8D5B5]/20 divide-[#E8D5B5]/20 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="flex flex-col gap-1 py-4 lg:pr-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                TIMELINE
              </span>
              <span className="font-mono text-sm tabular-nums text-[#F4EFE6]">
                2024
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:px-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                ROLE
              </span>
              <span className="font-mono text-sm text-[#F4EFE6]">
                Creator &amp; Engineer
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:px-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                METHODOLOGY
              </span>
              <span className="font-mono text-sm text-[#F4EFE6]">
                TF-IDF · Cosine Similarity
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:pl-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                INSTRUMENTS
              </span>
              <span className="font-mono text-sm text-[#E8D5B5]">
                NLP · Python · TypeScript
              </span>
            </div>
          </div>
        </section>

        {/* Celestial Plate Focus: Interactive Lexical Diff & TF-IDF Workbench */}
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
                FIG. 3.1 // LEXICAL DIFF &amp; TF-IDF INSPECTOR
              </h2>

              <div className="flex items-center gap-2">
                {ROLE_SPECS.map((spec) => {
                  const isActive = spec.id === activeSpec.id;
                  return (
                    <button
                      key={spec.id}
                      type="button"
                      onClick={() => setSelectedRoleIdx(spec.id)}
                      className={`rounded-xs border px-3 py-1.5 font-mono text-xs tracking-wider transition-colors ${
                        isActive
                          ? "border-[#E8D5B5]/45 bg-[#0B1021]/80 text-[#E8D5B5]"
                          : "border-[#E8D5B5]/15 bg-transparent text-[#9BA4C2] hover:text-[#F4EFE6]"
                      }`}
                    >
                      {spec.label}
                    </button>
                  );
                })}
              </div>
            </header>

            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              {/* Left: Manuscript vs. Specification Comparison */}
              <div className="flex flex-col gap-4 rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021] p-6 lg:col-span-7">
                <div className="flex items-center justify-between border-b border-[#E8D5B5]/15 pb-3">
                  <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                    MANUSCRIPT EXCERPT
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#9BA4C2]">
                    TOKENS: 42
                  </span>
                </div>

                <p className="text-[15px] leading-relaxed text-[#F4EFE6]">
                  Computer Science &amp; Statistics student building interactive{" "}
                  <span className="border-b border-[#E8D5B5]/40 text-[#E8D5B5]">
                    TypeScript
                  </span>{" "}
                  interfaces,{" "}
                  <span className="border-b border-[#E8D5B5]/40 text-[#E8D5B5]">
                    WebGL
                  </span>{" "}
                  generative tools, and{" "}
                  <span className="border-b border-[#E8D5B5]/40 text-[#E8D5B5]">
                    Python
                  </span>{" "}
                  pipelines for{" "}
                  <span className="border-b border-[#E8D5B5]/40 text-[#E8D5B5]">
                    statistical modeling
                  </span>{" "}
                  and{" "}
                  <span className="border-b border-[#E8D5B5]/40 text-[#E8D5B5]">
                    NLP
                  </span>{" "}
                  text analysis.
                </p>

                <div className="flex flex-col gap-1 border-t border-[#E8D5B5]/15 pt-3">
                  <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                    TARGET SPECIFICATION SUMMARY
                  </span>
                  <p className="text-[13px] leading-relaxed text-[#9BA4C2]">
                    {activeSpec.summary}
                  </p>
                </div>
              </div>

              {/* Right: TF-IDF Scoring & Keyword Ledger */}
              <div className="flex flex-col justify-between gap-4 rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021] p-6 lg:col-span-5">
                <div className="flex items-baseline justify-between border-b border-[#E8D5B5]/15 pb-3">
                  <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                    COSINE ALIGNMENT
                  </span>
                  <span className="font-serif text-4xl tabular-nums text-[#E8D5B5]">
                    {activeSpec.score}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                    MATCHED TERMS (TF-IDF WEIGHT)
                  </span>
                  <div className="flex flex-col divide-y divide-[#E8D5B5]/10">
                    {activeSpec.matched.map(([term, weight]) => (
                      <div
                        key={term}
                        className="flex items-center justify-between py-1.5"
                      >
                        <span className="font-mono text-xs text-[#F4EFE6]">
                          {term}
                        </span>
                        <span className="font-mono text-xs tabular-nums text-[#E8D5B5]">
                          {weight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#E8D5B5]/15 pt-3">
                  <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                    MISSING SIGNAL
                  </span>
                  <span className="font-mono text-xs text-[#E8D5B5]">
                    {activeSpec.missing}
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
                Transparent Signal
              </h2>
            </div>

            <div className="flex max-w-prose flex-col gap-6 lg:col-span-8">
              <p className="text-lg leading-relaxed text-[#F4EFE6]">
                Most resume checkers return an opaque letter grade without
                explaining which technical terms actually carry weight in a job
                description.
              </p>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Resume Keyword Analyzer strips away black-box heuristics—computing
                inverse document frequency directly in the browser so candidates
                can inspect exact lexical gaps, compound skills, and cosine
                similarity scores in seconds.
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
              Parser Pipeline
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            <article className="relative flex h-full flex-col justify-between gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7">
              <CrosshairTicks />
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  ENGINE A · N-GRAM NORMALIZATION
                </span>
                <h3 className="font-serif text-2xl text-[#F4EFE6]">
                  Compound Skill Tokenization
                </h3>
              </header>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Preserves multi-word technical phrases—such as &ldquo;statistical
                modeling&rdquo; and &ldquo;Next.js&rdquo;—alongside lemmatized
                verbs before computing TF-IDF vectors.
              </p>
            </article>

            <article className="relative flex h-full flex-col justify-between gap-4 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7">
              <CrosshairTicks />
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  ENGINE B · LOCAL-FIRST PRIVACY
                </span>
                <h3 className="font-serif text-2xl text-[#F4EFE6]">
                  Zero-Upload PDF Parsing
                </h3>
              </header>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Extracts text and evaluates keyword coverage entirely on-device
                so personal career documents never touch an external server.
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
            href="/works/swavi"
            className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-xs tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
          >
            ← Previous: PLATE 02 — Swavi
          </Link>

          <Link
            href="/#works"
            className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-xs tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
          >
            Back to All Plates →
          </Link>
        </section>
      </main>

      {/* Bottom Footer */}
      <footer className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-[#E8D5B5]/20 px-6 py-8 sm:flex-row md:px-12">
        <span className="font-mono text-xs tracking-wider text-[#9BA4C2]">
          © 2026 LORRAINE NGUYEN · CELESTIAL FIELD NOTES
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