"use client";

import { useEffect, useRef, useState } from "react";

type StudioPreset = {
  id: string;
  name: string;
  status: string;
  mode: "twill" | "basket";
  gap: number;
  sett: { color: string; width: number }[];
};

const STUDIO_PRESETS: StudioPreset[] = [
  {
    id: "01",
    name: "01 · CELESTIAL TWILL",
    status: "CELESTIAL TWILL · 2/2 WEAVE · GAP: 1PX",
    mode: "twill",
    gap: 1,
    sett: [
      { color: "#131A33", width: 22 },
      { color: "#282F49", width: 12 },
      { color: "#E8D5B5", width: 3 },
      { color: "#131A33", width: 8 },
      { color: "#F4EFE6", width: 2 },
    ],
  },
  {
    id: "02",
    name: "02 · MIDNIGHT BASKET",
    status: "MIDNIGHT BASKET · 2×2 WEAVE · GAP: 2PX",
    mode: "basket",
    gap: 2,
    sett: [
      { color: "#1B284F", width: 18 },
      { color: "#E8D5B5", width: 4 },
      { color: "#282F49", width: 14 },
      { color: "#F4EFE6", width: 2 },
    ],
  },
  {
    id: "03",
    name: "03 · GOLD WIDE SETT",
    status: "GOLD WIDE SETT · 2/2 WEAVE · GAP: 3PX",
    mode: "twill",
    gap: 3,
    sett: [
      { color: "#121A33", width: 26 },
      { color: "#9F8F72", width: 4 },
      { color: "#23335E", width: 12 },
      { color: "#E8D5B5", width: 3 },
    ],
  },
];

export default function AlgoArtStudioFocus() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const preset = STUDIO_PRESETS[activeIndex];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.fillStyle = "#0B1021";
    ctx.fillRect(0, 0, width, height);

    const threads: string[] = [];
    while (threads.length < Math.max(width, height)) {
      for (const band of preset.sett) {
        for (let i = 0; i < band.width; i++) {
          threads.push(band.color);
        }
      }
    }

    const threadWeight = 3;
    const spacing = threadWeight + preset.gap;

    for (let y = 0; y < height; y += spacing) {
      const row = Math.floor(y / spacing);
      for (let x = 0; x < width; x += spacing) {
        const col = Math.floor(x / spacing);
        const isWarpOnTop =
          preset.mode === "twill"
            ? (row + col) % 4 < 2
            : (Math.floor(row / 2) + Math.floor(col / 2)) % 2 === 0;

        ctx.fillStyle = isWarpOnTop
          ? threads[col % threads.length]
          : threads[row % threads.length];
        ctx.fillRect(x, y, threadWeight, threadWeight);
      }
    }
  }, [preset]);

  const cycleNext = () => {
    setActiveIndex((prev) => (prev + 1) % STUDIO_PRESETS.length);
  };

  return (
    <div className="relative rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-6 md:p-8">
      {/* Corner Crosshair Ticks */}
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

      {/* Centered Star on Top Rule */}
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
          FIG. 1.1 // ALGTARTAN — INTERACTIVE CANVAS WEAVE STUDIO
        </h2>
        <span className="font-mono text-xs tracking-wider text-[#9BA4C2] tabular-nums">
          PATTERN: {preset.status}
        </span>
      </header>

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Live HTML5 Canvas */}
        <div className="relative h-72 overflow-hidden rounded-xs border border-[#E8D5B5]/20 bg-[#0B1021] md:h-80 lg:col-span-9">
          <canvas
            ref={canvasRef}
            width={720}
            height={320}
            className="block h-full w-full object-cover"
          />
        </div>

        {/* Weave Wheel & Preset Controls */}
        <div className="flex flex-col items-center gap-6 lg:col-span-3 lg:items-start">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={cycleNext}
              aria-label="Rotate weave wheel to cycle tartan pattern"
              className="relative flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E8D5B5]/40 bg-[#0B1021] transition-colors hover:border-[#E8D5B5] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E8D5B5]"
            >
              <svg
                viewBox="0 0 64 64"
                className="h-16 w-16 transition-transform duration-500 ease-out"
                style={{ transform: `rotate(${activeIndex * 120}deg)` }}
                aria-hidden="true"
              >
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  fill="none"
                  stroke="#E8D5B5"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />
                <path d="M32 6 A26 26 0 0 1 58 32 L32 32 Z" fill="#131A33" />
                <path d="M58 32 A26 26 0 0 1 32 58 L32 32 Z" fill="#E8D5B5" fillOpacity="0.85" />
                <path d="M32 58 A26 26 0 0 1 6 32 L32 32 Z" fill="#282F49" />
                <path d="M6 32 A26 26 0 0 1 32 6 L32 32 Z" fill="#F4EFE6" fillOpacity="0.85" />
                <circle cx="32" cy="32" r="8" fill="#0B1021" stroke="#E8D5B5" strokeWidth="1.2" />
                <circle cx="32" cy="32" r="2" fill="#E8D5B5" />
              </svg>
            </button>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs tracking-wider uppercase text-[#E8D5B5]">
                WEAVE WHEEL
              </span>
              <span className="text-[13px] leading-snug text-[#9BA4C2]">
                Tap wheel to cycle thread ratios &amp; gaps
              </span>
            </div>
          </div>

          <div className="flex w-full flex-col gap-2 border-t border-[#E8D5B5]/20 pt-4">
            <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
              PRESET MATRICES
            </span>
            <div className="flex flex-col gap-1.5">
              {STUDIO_PRESETS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer rounded-xs border px-3 py-2 text-left font-mono text-xs tracking-wider transition-colors ${
                      isActive
                        ? "border-[#E8D5B5]/40 bg-[#0B1021]/80 text-[#E8D5B5]"
                        : "border-[#E8D5B5]/15 bg-transparent text-[#9BA4C2] hover:text-[#F4EFE6]"
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}