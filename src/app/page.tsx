import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Starfield from "@/components/Starfield";
import AlgoArtWeave from "@/components/AlgoArtWeave";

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

      {/* Subtle astronomical meridian hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 mx-auto max-w-6xl px-6 opacity-20 md:px-12"
      >
        <div className="h-full w-full border-x border-[#E8D5B5]/15" />
      </div>

      {/* Minimal Top Navbar */}
      <header className="relative z-20 mx-auto max-w-6xl px-6 pt-8 pb-6 md:px-12">
        <nav aria-label="Primary Navigation" className="flex items-center justify-between">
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
            <a
              href="#works"
              className="text-[13px] text-[#9BA4C2] transition-colors hover:text-[#F4EFE6]"
            >
              Works
            </a>
            <a
              href="#field-notes"
              className="text-[13px] text-[#9BA4C2] transition-colors hover:text-[#F4EFE6]"
            >
              Field Notes
            </a>
            <a
              href="#about"
              className="text-[13px] text-[#9BA4C2] transition-colors hover:text-[#F4EFE6]"
            >
              About
            </a>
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
        {/* Hero with Floating Celestial Illustration */}
        <section
          aria-labelledby="hero-title"
          className="grid grid-cols-1 items-center gap-10 pt-8 pb-24 lg:grid-cols-12"
        >
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
              FOLIO I · CELESTIAL FIELD NOTES
            </span>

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
                CS & Statistics student building generative graphics, applied ML experiments, and interactive web tools.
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

          <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
            <div className="relative flex h-80 w-80 items-center justify-center md:h-[400px] md:w-[400px]">
              {/* Orbital reticle rings */}
              <svg
                aria-hidden="true"
                viewBox="0 0 440 440"
                className="absolute inset-0 h-full w-full text-[#E8D5B5]"
              >
                <circle cx="220" cy="220" r="210" fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="0.75" strokeDasharray="1.5 7" />
                <circle cx="220" cy="220" r="176" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="0.75" strokeDasharray="2 5" />
                <circle cx="220" cy="220" r="142" fill="none" stroke="currentColor" strokeOpacity="0.24" strokeWidth="0.6" strokeDasharray="1 4" />
                <circle cx="220" cy="220" r="108" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="0.5" />
                <line x1="16" y1="220" x2="424" y2="220" stroke="currentColor" strokeOpacity="0.14" strokeWidth="0.5" />
                <line x1="220" y1="16" x2="220" y2="424" stroke="currentColor" strokeOpacity="0.14" strokeWidth="0.5" />
                <circle cx="220" cy="44" r="1.5" fill="currentColor" fillOpacity="0.45" />
                <circle cx="396" cy="220" r="1.5" fill="currentColor" fillOpacity="0.45" />
                <circle cx="96" cy="96" r="1.2" fill="currentColor" fillOpacity="0.35" />
                <circle cx="344" cy="344" r="1.2" fill="currentColor" fillOpacity="0.35" />
              </svg>

              <Image
                src="/assets/celestial-moon.png"
                alt="Antique celestial engraving of a crescent moon above a four-pointed star"
                width={288}
                height={288}
                priority
                className="celestial-float relative z-10 h-56 w-56 object-contain md:h-72 md:w-72"
              />
            </div>
          </div>
        </section>

        {/* Selected Works: 4 Observational Plates in a 2×2 Grid */}
        <section
          id="works"
          aria-labelledby="works-heading"
          className="relative border-t border-[#E8D5B5]/20 pt-10 pb-24"
        >
          {/* Centered Four-Point Star on Hairline Rule */}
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
                SELECTED WORKS · 2023–2027
              </span>
              <h2 id="works-heading" className="font-serif text-4xl text-[#F4EFE6]">
                Observational Plates
              </h2>
            </div>
            <p className="max-w-sm text-[13px] leading-relaxed text-[#9BA4C2]">
              Four instruments and creative systems built across generative
              graphics, applied ML, interactive frontend apps, and personal
              knowledge archives.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            {/* PLATE 01 — AlgoArt Creator Studio (Live Interactive Canvas) */}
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

                {/* Unlinked so clicking the Weave Wheel doesn't navigate away */}
                <AlgoArtWeave />

                <Link href="/works/algoart" className="flex flex-col gap-2 pt-1">
                  <h3 className="font-serif text-2xl text-[#F4EFE6] transition-colors group-hover:text-[#E8D5B5]">
                    AlgoArt Creator Studio
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                    Generative tartan weaving tool (algTartan) and modular web
                    studio co-authored with Prof. Michael Wehar, featuring
                    Uint8Array grid optimization and O(1) pre-generated hex
                    dictionaries.
                  </p>
                </Link>
              </div>

              <footer className="flex items-center justify-between gap-4 border-t border-[#E8D5B5]/15 pt-4 font-mono text-xs tracking-wider">
                <span className="text-[#9BA4C2]">2026 · JS / HTML5 CANVAS</span>
                <Link href="/works/algoart" className="text-[#E8D5B5] hover:underline">
                  CASE STUDY →
                </Link>
              </footer>
            </article>

            {/* PLATE 02 — FitWay (Polyvore FITB) */}
            <Link
              href="/works/fitway"
              className="group relative flex h-full flex-col justify-between gap-6 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7 transition-colors hover:border-[#E8D5B5]/50"
            >
              <CornerTicks />
              <div className="flex flex-col gap-4">
                <header className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                    PLATE 02 — FitWay (Polyvore FITB)
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#E8D5B5]/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E8D5B5]" />
                </header>

                <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021] p-4 pb-8">
                  <svg viewBox="0 0 360 140" className="h-full w-full" aria-hidden="true">
                    <line x1="24" y1="102" x2="336" y2="102" stroke="#E8D5B5" strokeOpacity="0.35" strokeWidth="0.8" />
                    <line x1="24" y1="74" x2="336" y2="74" stroke="#E8D5B5" strokeOpacity="0.35" strokeWidth="0.8" strokeDasharray="3 4" />
                    <text x="26" y="68" fill="#9BA4C2" fontFamily="var(--font-mono), monospace" fontSize="7.5">
                      25.06% RANDOM
                    </text>

                    <rect x="44" y="74" width="40" height="28" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.4" strokeWidth="0.8" />
                    <text x="64" y="116" textAnchor="middle" fill="#9BA4C2" fontFamily="var(--font-mono), monospace" fontSize="7.5">
                      RANDOM
                    </text>

                    <rect x="118" y="72" width="40" height="30" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.5" strokeWidth="0.8" />
                    <text x="138" y="116" textAnchor="middle" fill="#9BA4C2" fontFamily="var(--font-mono), monospace" fontSize="7.5">
                      RN18 RAW
                    </text>

                    <rect x="192" y="48" width="40" height="54" fill="#282F49" fillOpacity="0.8" stroke="#E8D5B5" strokeOpacity="0.7" strokeWidth="0.9" />
                    <text x="212" y="41" textAnchor="middle" fill="#E8D5B5" fontFamily="var(--font-mono), monospace" fontSize="8">
                      43.39%
                    </text>
                    <text x="212" y="116" textAnchor="middle" fill="#9BA4C2" fontFamily="var(--font-mono), monospace" fontSize="7.5">
                      RN18 STD
                    </text>

                    <rect x="266" y="24" width="40" height="78" fill="#E8D5B5" fillOpacity="0.18" stroke="#E8D5B5" strokeOpacity="0.95" strokeWidth="1" />
                    <text x="286" y="17" textAnchor="middle" fill="#E8D5B5" fontFamily="var(--font-mono), monospace" fontSize="8.5">
                      57.28%
                    </text>
                    <text x="286" y="116" textAnchor="middle" fill="#E8D5B5" fontFamily="var(--font-mono), monospace" fontSize="7.5">
                      CLIP ViT-B/32
                    </text>
                  </svg>
                  <span className="absolute bottom-2.5 left-3 rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021]/85 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#9BA4C2] tabular-nums">
                    FIG. 2.1 · POLYVORE FITB BENCHMARK
                  </span>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <h3 className="font-serif text-2xl text-[#F4EFE6] transition-colors group-hover:text-[#E8D5B5]">
                    FitWay: Visual Outfit Compatibility
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                    Benchmarked frozen ResNet-18 and CLIP ViT-B/32 embeddings
                    with a shared MLP on Polyvore Fill-in-the-Blank (57.28% test
                    accuracy across 15,145 questions).
                  </p>
                </div>
              </div>

              <footer className="flex items-center justify-between gap-4 border-t border-[#E8D5B5]/15 pt-4 font-mono text-xs tracking-wider">
                <span className="text-[#9BA4C2]">2026 · PYTORCH / CLIP / EVAL</span>
                <span className="text-[#E8D5B5]">CASE STUDY →</span>
              </footer>
            </Link>

            {/* PLATE 03 — Nookery */}
            <Link
              href="/works/nookery"
              className="group relative flex h-full flex-col justify-between gap-6 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-7 transition-colors hover:border-[#E8D5B5]/50"
            >
              <CornerTicks />
              <div className="flex flex-col gap-4">
                <header className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                    PLATE 03 — Nookery
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#E8D5B5]/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E8D5B5]" />
                </header>

                <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021] p-4 pb-8">
                  <svg viewBox="0 0 360 140" className="h-full w-full" aria-hidden="true">
                    {/* Top Shelf */}
                    <line x1="36" y1="64" x2="324" y2="64" stroke="#E8D5B5" strokeOpacity="0.55" strokeWidth="1" />
                    <rect x="48" y="22" width="11" height="42" rx="1" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.7" strokeWidth="0.85" />
                    <rect x="61" y="16" width="16" height="48" rx="1" fill="#282F49" fillOpacity="0.7" stroke="#E8D5B5" strokeOpacity="0.8" strokeWidth="0.85" />
                    <line x1="65" y1="24" x2="73" y2="24" stroke="#E8D5B5" strokeOpacity="0.5" strokeWidth="0.7" />
                    <rect x="79" y="26" width="9" height="38" rx="1" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.65" strokeWidth="0.85" />
                    <rect x="90" y="18" width="14" height="46" rx="1" fill="#E8D5B5" fillOpacity="0.14" stroke="#E8D5B5" strokeOpacity="0.85" strokeWidth="0.85" />
                    <rect x="106" y="28" width="12" height="36" rx="1" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.6" strokeWidth="0.85" />
                    <rect x="120" y="20" width="18" height="44" rx="1" fill="#282F49" fillOpacity="0.6" stroke="#E8D5B5" strokeOpacity="0.75" strokeWidth="0.85" />
                    <path d="M 142 64 L 149 26 L 158 28 L 151 64 Z" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.7" strokeWidth="0.85" />

                    {/* Potted Plant */}
                    <path d="M 222 50 H 238 L 235 64 H 225 Z" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.75" strokeWidth="0.85" />
                    <path d="M 230 50 Q 223 39 218 43 Q 225 46 230 50 Z" fill="none" stroke="#E8D5B5" strokeOpacity="0.75" strokeWidth="0.8" />
                    <path d="M 230 50 Q 230 34 231 37 Q 232 42 230 50 Z" fill="none" stroke="#E8D5B5" strokeOpacity="0.75" strokeWidth="0.8" />
                    <path d="M 230 50 Q 237 38 242 42 Q 236 46 230 50 Z" fill="none" stroke="#E8D5B5" strokeOpacity="0.75" strokeWidth="0.8" />

                    {/* Candle */}
                    <rect x="274" y="46" width="12" height="18" rx="1" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.75" strokeWidth="0.85" />
                    <line x1="280" y1="42" x2="280" y2="46" stroke="#E8D5B5" strokeOpacity="0.7" strokeWidth="0.7" />
                    <path d="M 280 35 Q 283 39 280 42 Q 277 39 280 35 Z" fill="#E8D5B5" fillOpacity="0.75" />

                    {/* Bottom Shelf */}
                    <line x1="36" y1="112" x2="324" y2="112" stroke="#E8D5B5" strokeOpacity="0.55" strokeWidth="1" />
                    {/* Mug */}
                    <rect x="52" y="96" width="15" height="16" rx="1.5" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.75" strokeWidth="0.85" />
                    <path d="M 67 99 C 73 99, 73 108, 67 108" fill="none" stroke="#E8D5B5" strokeOpacity="0.7" strokeWidth="0.85" />
                    <path d="M 57 92 Q 55 88 58 85" fill="none" stroke="#E8D5B5" strokeOpacity="0.4" strokeWidth="0.7" />
                    <path d="M 62 92 Q 64 88 61 85" fill="none" stroke="#E8D5B5" strokeOpacity="0.4" strokeWidth="0.7" />

                    {/* Sleeping Cat */}
                    <path d="M 98 112 C 98 100, 118 98, 125 104 C 128 106, 130 100, 133 98 L 135 102 L 139 98 C 141 102, 140 108, 136 112 Z" fill="#E8D5B5" fillOpacity="0.22" stroke="#E8D5B5" strokeOpacity="0.8" strokeWidth="0.85" />
                    <path d="M 100 112 C 93 112, 92 106, 97 105" fill="none" stroke="#E8D5B5" strokeOpacity="0.65" strokeWidth="0.85" />

                    {/* Bottom Shelf Books */}
                    <rect x="178" y="72" width="15" height="40" rx="1" fill="#282F49" fillOpacity="0.7" stroke="#E8D5B5" strokeOpacity="0.8" strokeWidth="0.85" />
                    <rect x="195" y="78" width="10" height="34" rx="1" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.65" strokeWidth="0.85" />
                    <rect x="207" y="68" width="19" height="44" rx="1" fill="#E8D5B5" fillOpacity="0.14" stroke="#E8D5B5" strokeOpacity="0.85" strokeWidth="0.85" />
                    <line x1="212" y1="76" x2="221" y2="76" stroke="#E8D5B5" strokeOpacity="0.55" strokeWidth="0.7" />
                    <rect x="228" y="76" width="12" height="36" rx="1" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.7" strokeWidth="0.85" />
                    <rect x="242" y="82" width="8" height="30" rx="1" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.6" strokeWidth="0.85" />
                    <rect x="252" y="74" width="16" height="38" rx="1" fill="#282F49" fillOpacity="0.6" stroke="#E8D5B5" strokeOpacity="0.75" strokeWidth="0.85" />
                  </svg>
                  <span className="absolute bottom-2.5 left-3 rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021]/85 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#9BA4C2] tabular-nums">
                    FIG. 3.1 · INTERACTIVE BOOKSHELF
                  </span>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <h3 className="font-serif text-2xl text-[#F4EFE6] transition-colors group-hover:text-[#E8D5B5]">
                    Nookery
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                    Cozy, interactive digital bookshelf built with React and
                    Vite featuring Open Library API search, page-scaled book
                    spines, drag-and-drop rearranging, and localStorage
                    persistence.
                  </p>
                </div>
              </div>

              <footer className="flex items-center justify-between gap-4 border-t border-[#E8D5B5]/15 pt-4 font-mono text-xs tracking-wider">
                <span className="text-[#9BA4C2]">2026–2027 · REACT / VITE</span>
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

                <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021] p-4 pb-8">
                  <svg viewBox="0 0 360 140" className="h-full w-full text-[#E8D5B5]/60" aria-hidden="true">
                    <line x1="90" y1="42" x2="176" y2="68" stroke="currentColor" strokeWidth="0.7" />
                    <line x1="176" y1="68" x2="262" y2="38" stroke="currentColor" strokeWidth="0.7" />
                    <line x1="176" y1="68" x2="236" y2="106" stroke="currentColor" strokeWidth="0.7" />
                    <line x1="90" y1="42" x2="120" y2="102" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 3" />
                    <circle cx="90" cy="42" r="5" fill="none" stroke="currentColor" strokeWidth="1" />
                    <circle cx="176" cy="68" r="7" fill="currentColor" />
                    <circle cx="262" cy="38" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
                    <circle cx="236" cy="106" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
                    <circle cx="120" cy="102" r="3" fill="currentColor" />
                  </svg>
                  <span className="absolute bottom-2.5 left-3 rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021]/85 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#9BA4C2] tabular-nums">
                    FIG. 4.1 · VAULT GRAPH
                  </span>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <h3 className="font-serif text-2xl text-[#F4EFE6] transition-colors group-hover:text-[#E8D5B5]">
                    Obsidian Phrase Linker
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#9BA4C2]">
                    Local-first TypeScript plugin automating bi-directional
                    [[wikilink]] discovery and incremental phrase caching across
                    500+ Markdown notes.
                  </p>
                </div>
              </div>

              <footer className="flex items-center justify-between gap-4 border-t border-[#E8D5B5]/15 pt-4 font-mono text-xs tracking-wider">
                <span className="text-[#9BA4C2]">2025 · TYPESCRIPT / OBSIDIAN API</span>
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
              <h2 id="notes-heading" className="font-serif text-4xl text-[#F4EFE6]">
                Field Notes
              </h2>
              <p className="max-w-prose pt-1 text-[13px] leading-relaxed text-[#9BA4C2]">
                Current academic coordinates, research notes, and what is
                keeping me curious outside the terminal.
              </p>
            </div>

            <div className="flex flex-col divide-y divide-[#E8D5B5]/20 border-y border-[#E8D5B5]/20 lg:col-span-8">
              <div className="grid grid-cols-1 items-center gap-2 px-4 py-6 sm:grid-cols-[144px_1fr_96px]">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5] tabular-nums">
                  FALL 2026
                </span>
                <span className="font-serif text-2xl text-[#F4EFE6]">
                  AIT Budapest — Study Abroad
                </span>
                <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2] sm:text-right">
                  BUDAPEST
                </span>
              </div>

              <div className="grid grid-cols-1 items-center gap-2 px-4 py-6 sm:grid-cols-[144px_1fr_96px]">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5] tabular-nums">
                  SUMMER 2026
                </span>
                <span className="font-serif text-2xl text-[#F4EFE6]">
                  AlgoArt Creator Studio — Student Researcher (w/ Prof. Wehar)
                </span>
                <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2] sm:text-right">
                  BRYN MAWR
                </span>
              </div>

              <div className="grid grid-cols-1 items-center gap-2 px-4 py-6 sm:grid-cols-[144px_1fr_96px]">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  ON REPEAT
                </span>
                <span className="font-serif text-2xl text-[#F4EFE6]">
                  Laufey, Malcolm Todd, Mac Ayres
                </span>
                <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2] sm:text-right">
                  LISTENING
                </span>
              </div>

              <div className="grid grid-cols-1 items-center gap-2 px-4 py-6 sm:grid-cols-[144px_1fr_96px]">
                <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                  RABBIT HOLES
                </span>
                <span className="font-serif text-2xl text-[#F4EFE6]">
                  Astrology, Psychology, Thrillers &amp; Video Essays
                </span>
                <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2] sm:text-right">
                  CURRENTLY
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* About & Resume Colophon */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-t border-[#E8D5B5]/20 pt-10 pb-24"
        >
          <div
            id="resume"
            className="grid grid-cols-1 items-center gap-8 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/60 p-8 lg:grid-cols-12"
          >
            <div className="flex items-center justify-center lg:col-span-2">
              <Image
                src="/assets/brass-key.png"
                alt="Antique brass key engraving adorned with small stars"
                width={96}
                height={96}
                className="h-24 w-24 object-contain"
              />
            </div>

            <div className="flex flex-col gap-2 lg:col-span-7">
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#E8D5B5]">
                ABOUT &amp; CURRICULUM VITAE
              </span>
              <h2 id="about-heading" className="font-serif text-3xl text-[#F4EFE6]">
                Lorraine Nguyen
              </h2>
              <p className="max-w-prose text-[15px] leading-relaxed text-[#9BA4C2]">
                Computer Science &amp; Statistics student at Bryn Mawr College
                (currently studying abroad at AIT Budapest). Exploring creative
                tools, applied AI, and calm software interfaces.
              </p>
            </div>

            <div className="flex lg:col-span-3 lg:justify-end">
              <a
                href="/Resume_Lorraine%20Nguyen.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xs border border-[#E8D5B5]/40 bg-[#0B1021]/70 px-6 py-3 font-mono text-[13px] tracking-wider text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span>View Resume</span>
              </a>
            </div>
          </div>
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