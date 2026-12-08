"use client";

import { useMemo } from "react";

interface Star {
  id: number;
  x: number; // percentage 0–100
  y: number; // percentage 0–100
  size: number;
  opacity: number;
  isFourPoint: boolean;
}

// Deterministic PRNG so server & client render identical coordinates
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function Starfield() {
  const stars = useMemo<Star[]>(() => {
    const rand = mulberry32(2028);
    const cols = 12;
    const rows = 14;
    const generated: Star[] = [];
    let id = 0;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Only populate ~32% of cells to keep the sky airy
        if (rand() > 0.32) continue;

        // Jitter inside each cell so stars never share a straight line
        const x = ((c + 0.15 + rand() * 0.7) / cols) * 100;
        const y = ((r + 0.15 + rand() * 0.7) / rows) * 100;

        // Exclusion zone: keep the center Plate grid gutters completely clean
        const inPlateGrid = y > 28 && y < 88 && x > 14 && x < 86;
        if (inPlateGrid) continue;

        const isFourPoint = rand() > 0.84;
        generated.push({
          id: id++,
          x: Number(x.toFixed(2)),
          y: Number(y.toFixed(2)),
          size: isFourPoint ? 9 + rand() * 5 : 1.2 + rand() * 1.4,
          opacity: isFourPoint ? 0.35 + rand() * 0.35 : 0.2 + rand() * 0.35,
          isFourPoint,
        });
      }
    }
    return generated;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {stars.map((star) =>
        star.isFourPoint ? (
          <svg
            key={star.id}
            width={star.size}
            height={star.size}
            viewBox="0 0 16 16"
            fill="none"
            style={{
              position: "absolute",
              left: `${star.x}%`,
              top: `${star.y}%`,
              opacity: star.opacity,
            }}
          >
            <path
              d="M8 0.5C8.3 5.2 10.8 7.7 15.5 8C10.8 8.3 8.3 10.8 8 15.5C7.7 10.8 5.2 8.3 0.5 8C5.2 7.7 7.7 5.2 8 0.5Z"
              stroke="#E8D5B5"
              strokeWidth="0.9"
            />
          </svg>
        ) : (
          <span
            key={star.id}
            style={{
              position: "absolute",
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
            }}
            className="rounded-full bg-[#E8D5B5]"
          />
        )
      )}
    </div>
  );
}