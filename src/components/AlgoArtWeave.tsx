"use client";

import { useEffect, useRef, useState } from "react";

type WeavePreset = {
  id: string;
  label: string;
  mode: "twill" | "basket";
  gap: number;
  sett: { color: string; width: number }[];
};

const PRESETS: WeavePreset[] = [
  {
    id: "WEAVE 01",
    label: "2/2 TWILL",
    mode: "twill",
    gap: 1,
    sett: [
      { color: "#151F3D", width: 22 },
      { color: "#273A6B", width: 10 },
      { color: "#E8D5B5", width: 3 },
      { color: "#151F3D", width: 8 },
      { color: "#E8D5B5", width: 2 },
    ],
  },
  {
    id: "WEAVE 02",
    label: "BASKET",
    mode: "basket",
    gap: 2,
    sett: [
      { color: "#1B284F", width: 18 },
      { color: "#E8D5B5", width: 4 },
      { color: "#364B80", width: 14 },
      { color: "#F1EDE4", width: 2 },
    ],
  },
  {
    id: "WEAVE 03",
    label: "WIDE SETT",
    mode: "twill",
    gap: 3,
    sett: [
      { color: "#121A33", width: 26 },
      { color: "#C8A97E", width: 3 },
      { color: "#23335E", width: 12 },
      { color: "#E8D5B5", width: 2 },
    ],
  },
];

export default function AlgoArtWeave() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [presetIndex, setPresetIndex] = useState(0);
  const preset = PRESETS[presetIndex];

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

    const threadSize = 3;
    const step = threadSize + preset.gap;

    for (let y = 0; y < height; y += step) {
      const row = Math.floor(y / step);
      for (let x = 0; x < width; x += step) {
        const col = Math.floor(x / step);
        const isWarpOnTop =
          preset.mode === "twill"
            ? (row + col) % 4 < 2
            : (Math.floor(row / 2) + Math.floor(col / 2)) % 2 === 0;

        ctx.fillStyle = isWarpOnTop
          ? threads[col % threads.length]
          : threads[row % threads.length];
        ctx.fillRect(x, y, threadSize, threadSize);
      }
    }
  }, [preset]);

  const cyclePreset = () => {
    setPresetIndex((prev) => (prev + 1) % PRESETS.length);
  };

  return (
    <div className="relative flex h-44 items-center justify-between gap-4 rounded-xs border border-[#E8D5B5]/15 bg-[#0B1021] p-4 pb-8">
      <div className="flex-1 overflow-hidden border border-[#E8D5B5]/20">
        <canvas
          ref={canvasRef}
          width={360}
          height={150}
          className="block h-[140px] w-full object-cover"
        />
      </div>

      <button
        type="button"
        onClick={cyclePreset}
        aria-label="Cycle weave pattern"
        className="group flex flex-col items-center gap-2 focus:outline-none"
      >
        <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#E8D5B5]/35 bg-[#10162B] transition-colors group-hover:border-[#E8D5B5]">
          <svg
            viewBox="0 0 40 40"
            className="h-10 w-10 transition-transform duration-500 ease-out"
            style={{ transform: `rotate(${presetIndex * 120}deg)` }}
          >
            <path d="M20 20 L20 4 A16 16 0 0 1 36 20 Z" fill="#E8D5B5" opacity="0.85" />
            <path d="M20 20 L36 20 A16 16 0 0 1 20 36 Z" fill="#273A6B" />
            <path d="M20 20 L20 36 A16 16 0 0 1 4 20 Z" fill="#151F3D" />
            <path d="M20 20 L4 20 A16 16 0 0 1 20 4 Z" fill="#F1EDE4" opacity="0.25" />
            <circle cx="20" cy="20" r="4" fill="#0B1021" stroke="#E8D5B5" strokeWidth="1" />
          </svg>
        </div>
        <span className="font-mono text-[10px] tracking-widest text-[#E8D5B5]/80 group-hover:text-[#E8D5B5]">
          {preset.id}
        </span>
      </button>

      <span className="absolute bottom-1.5 left-4 font-mono text-[10px] tracking-wider text-[#94A3B8]">
        FIG 1.1 · WEAVE WHEEL ({preset.label})
      </span>
    </div>
  );
}