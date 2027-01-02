import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Starfield from "@/components/Starfield";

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

export default function FitWayCaseStudy() {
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
              PLATE 02 · FOLIO CASE STUDY
            </span>

            <h1
              id="case-title"
              className="font-serif text-5xl leading-[1.05] tracking-tight text-[#F4EFE6] md:text-[72px]"
            >
              FitWay (Polyvore FITB)
            </h1>

            <p className="max-w-prose font-serif text-2xl italic leading-snug text-[#9BA4C2] md:text-[30px]">
              Benchmarking frozen ResNet-18 and CLIP ViT-B/32 embeddings with a
              shared MLP on four-choice outfit compatibility.
            </p>
          </div>

          {/* 4-Column Monospace Metadata Ledger */}
          <div className="mt-10 grid grid-cols-2 divide-y divide-[#E8D5B5]/20 border-y border-[#E8D5B5]/20 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="flex flex-col gap-1 py-4 lg:pr-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                TIMELINE
              </span>
              <span className="font-mono text-sm tabular-nums text-[#F4EFE6]">
                2026
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:px-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                COLLABORATION
              </span>
              <span className="font-mono text-sm text-[#F4EFE6]">
                5-Person ML Team
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:px-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                BENCHMARK
              </span>
              <span className="font-mono text-sm tabular-nums text-[#F4EFE6]">
                57.28% Acc · 1.0072 CE
              </span>
            </div>
            <div className="flex flex-col gap-1 py-4 lg:pl-6">
              <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
                INSTRUMENTS
              </span>
              <span className="font-mono text-sm text-[#E8D5B5]">
                PyTorch · ResNet-18 · CLIP
              </span>
            </div>
          </div>
        </section>

        {/* Celestial Plate Focus: Hero Benchmark Chart */}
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

            <header className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <h2
                id="plate-focus-heading"
                className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]"
              >
                FIG. 2.1 // POLYVORE FITB HELD-OUT TEST ACCURACY (N = 15,145)
              </h2>
              <span className="font-mono text-xs tracking-wider uppercase tabular-nums text-[#9BA4C2]">
                CLIP ViT-B/32: 57.28% · 1.0072 CE LOSS
              </span>
            </header>

            <div className="overflow-hidden rounded-xs border border-[#E8D5B5]/25 bg-[#F4EFE6] p-2">
              <img
                src="/assets/fitway/slide5_results_final.png"
                alt="Polyvore FITB Test Accuracy across 15,145 questions comparing Random Baseline, Unstandardized ResNet-18, Standardized ResNet-18, and CLIP ViT-B/32"
                className="block h-auto w-full rounded-xs"
              />
            </div>

            {/* 4-Stage Benchmark Progression Strip */}
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#E8D5B5]/15 pt-6 lg:grid-cols-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] tracking-wider uppercase text-[#9BA4C2]">
                  RANDOM BASELINE
                </span>
                <span className="font-mono text-sm tabular-nums text-[#F4EFE6]">
                  25.06%
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] tracking-wider uppercase text-[#9BA4C2]">
                  UNSTANDARDIZED RESNET-18
                </span>
                <span className="font-mono text-sm tabular-nums text-[#F4EFE6]">
                  25.88%
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] tracking-wider uppercase text-[#9BA4C2]">
                  STANDARDIZED RESNET-18
                </span>
                <span className="font-mono text-sm tabular-nums text-[#F4EFE6]">
                  43.39% ± 0.17%
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] tracking-wider uppercase text-[#E8D5B5]">
                  CLIP ViT-B/32 + MLP
                </span>
                <span className="font-mono text-sm tabular-nums text-[#E8D5B5]">
                  57.28%
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 01 · Methodology & Sanity Checks */}
        <section
          aria-labelledby="methodology-heading"
          className="border-t border-[#E8D5B5]/20 pt-10 pb-24"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-1 lg:col-span-4">
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
                01 · METHODOLOGY
              </span>
              <h2
                id="methodology-heading"
                className="font-serif text-4xl text-[#F4EFE6]"
              >
                Standardization &amp; Sanity Checks
              </h2>
            </div>

            <div className="flex max-w-prose flex-col gap-6 lg:col-span-8">
              <p className="text-lg leading-relaxed text-[#F4EFE6]">
                Each Polyvore FITB question pairs an incomplete outfit context
                with four candidate items, evaluated across 15,145 held-out test
                questions using frozen ResNet-18 and CLIP ViT-B/32 embeddings
                fed into a shared MLP.
              </p>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Applying train-only feature standardization lifted ResNet-18
                from near-random 25.88% to 43.39% ± 0.17%, while CLIP ViT-B/32
                reached 57.28% accuracy at 1.0072 cross-entropy loss. Before
                scaling up, our 5-person ML &amp; evaluation team verified
                optimization and split hygiene with two leakage/sanity checks.
              </p>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <div className="flex flex-col gap-1 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/60 p-4">
                  <span className="font-mono text-[11px] tracking-wider uppercase text-[#E8D5B5]">
                    SANITY CHECK A · CAPACITY
                  </span>
                  <span className="font-mono text-sm tabular-nums text-[#F4EFE6]">
                    32-Sample 100% Overfit
                  </span>
                  <span className="text-[13px] leading-relaxed text-[#9BA4C2]">
                    Confirmed the shared MLP cleanly memorizes a micro-batch
                    before full training.
                  </span>
                </div>

                <div className="flex flex-col gap-1 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/60 p-4">
                  <span className="font-mono text-[11px] tracking-wider uppercase text-[#E8D5B5]">
                    SANITY CHECK B · LEAKAGE
                  </span>
                  <span className="font-mono text-sm tabular-nums text-[#F4EFE6]">
                    23.43% Shuffled-Label Collapse
                  </span>
                  <span className="text-[13px] leading-relaxed text-[#9BA4C2]">
                    Accuracy collapsed to chance under randomized targets,
                    ruling out data leakage.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 · Error Analysis: Failure Modes Pair */}
        <section
          aria-labelledby="failure-heading"
          className="border-t border-[#E8D5B5]/20 pt-10 pb-24"
        >
          <div className="mb-10 flex flex-col gap-1">
            <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
              02 · ERROR ANALYSIS
            </span>
            <h2 id="failure-heading" className="font-serif text-4xl text-[#F4EFE6]">
              Failure Modes
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* FIG. 2.2 // Confusion Matrix */}
            <article className="relative flex h-full flex-col justify-between gap-5 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7 lg:col-span-5">
              <CornerTicks />
              <div className="flex flex-col gap-4">
                <header className="flex flex-col gap-1">
                  <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                    FIG. 2.2 // CONFUSION MATRIX
                  </span>
                  <h3 className="font-serif text-2xl text-[#F4EFE6]">
                    Balanced Candidate Errors
                  </h3>
                </header>
                <div className="overflow-hidden rounded-xs border border-[#E8D5B5]/20 bg-[#F4EFE6] p-2">
                  <img
                    src="/assets/fitway/confusion_matrix.png"
                    alt="4x4 confusion matrix across candidate slots 0 through 3 showing balanced diagonal accuracy and symmetric off-diagonal errors"
                    className="block h-auto w-full rounded-xs"
                  />
                </div>
              </div>
              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Off-diagonal errors distribute evenly across candidate slots
                0–3, confirming zero positional bias in the four-choice MLP
                scorer.
              </p>
            </article>

            {/* FIG. 2.3 // Qualitative Failure Case (Centered Stack) */}
            <article className="relative flex h-full flex-col justify-center gap-6 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7 lg:col-span-7">
              <CornerTicks />
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  FIG. 2.3 // QUALITATIVE FAILURE CASE
                </span>
                <h3 className="font-serif text-2xl text-[#F4EFE6]">
                  Visually Similar Distractors &amp; Mean-Pooling Limits
                </h3>
              </header>

              <div className="flex items-center justify-center rounded-xs border border-[#E8D5B5]/20 bg-[#F4EFE6] p-4">
                <img
                  src="/assets/fitway/slide6_failure_case.png"
                  alt="Incomplete outfit context with five items above four skirt candidates A through D where CLIP selects A over ground truth D"
                  className="block h-auto w-full rounded-xs object-contain"
                />
              </div>

              <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                Mean-pooling context embeddings compresses distinct garments
                into one vector, letting a color-matched distractor (A) outscore
                the true silhouette match (D).
              </p>
            </article>
          </div>
        </section>

        {/* 03 · Links & Credits */}
        <section
          aria-labelledby="links-heading"
          className="border-t border-[#E8D5B5]/20 pt-10 pb-20"
        >
          <div className="flex flex-col gap-5">
            <span
              id="links-heading"
              className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]"
            >
              03 · LINKS &amp; CREDITS
            </span>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://github.com/ktnguyenx/fitway-polyvore-fitb"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-5 py-2.5 font-mono text-xs tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
              >
                GitHub Repository ↗
              </a>
              <a
                href="https://colab.research.google.com/github/ktnguyenx/fitway-polyvore-fitb/blob/main/FitWay_Final_Notebook.ipynb"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-5 py-2.5 font-mono text-xs tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
              >
                Colab Notebook ↗
              </a>
            </div>

            <p className="text-[15px] text-[#9BA4C2]">
              Collaborative 5-person ML &amp; evaluation team.
            </p>
          </div>
        </section>

        {/* Plate Navigation Strip */}
        <section
          aria-label="Plate Navigation"
          className="flex flex-col items-center justify-between gap-4 border-t border-[#E8D5B5]/20 py-10 sm:flex-row"
        >
          <Link
            href="/works/algoart"
            className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-xs tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
          >
            ← Previous: PLATE 01 — AlgoArt
          </Link>

          <Link
            href="/works/nookery"
            className="inline-flex items-center justify-center rounded-xs border border-[#E8D5B5]/40 bg-[#131A33]/60 px-6 py-3 font-mono text-xs tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
          >
            Next: PLATE 03 — Nookery →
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