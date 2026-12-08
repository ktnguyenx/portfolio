"use client";

import { useEffect, useState } from "react";

interface Star {
  id: number;
  x: number; // percentage 0–100
  y: number; // percentage 0–100
  size: number;
  opacity: number;
  isFourPoint: boolean;
}

function generateRandomStars(): Star[] {
  const cols = 15;
  const rows = 18;
  const generated: Star[] = [];
  let id = 0;

  for (let r = 0; r < rows; r++) {
    const t = r / (rows - 1);
    const yBandStart = Math.pow(t, 1.1) * 94.5;
    const yBandSpan = (100 / rows) * (0.72 + Math.random() * 0.6);

    // Balanced density with a mild rise toward lower bands
    const baseDensity = 0.34 + t * 0.14;

    for (let c = 0; c < cols; c++) {
      const inOuterMargin = c < 2 || c >= cols - 2;
      const densityFactor = inOuterMargin
        ? Math.min(0.68, baseDensity + 0.1)
        : baseDensity;

      if (Math.random() > densityFactor) continue;

      const jitterX = (Math.random() - 0.5) * 1.35;
      const jitterY = Math.random();
      const x = Math.min(
        98.5,
        Math.max(1.5, ((c + 0.5 + jitterX) / cols) * 100)
      );
      const y = Math.min(
        98.5,
        Math.max(1.5, yBandStart + jitterY * yBandSpan)
      );

      // Keep the central column mostly open while letting a few stars drift through
      const inCenterColumn = y > 22 && y < 88 && x > 18 && x < 82;
      if (inCenterColumn && Math.random() > 0.14) continue;

      // Subtle increase in four-point stars toward the bottom without overdoing it
      const fourPointChance = y > 68 ? 0.18 : 0.12;
      const isFourPoint = Math.random() < fourPointChance;

      const bottomFactor = y > 72 ? 1.06 : 0.95;
      const baseOpacity = isFourPoint
        ? 0.24 + Math.random() * 0.26
        : 0.18 + Math.random() * 0.32;

      generated.push({
        id: id++,
        x: Number(x.toFixed(2)),
        y: Number(y.toFixed(2)),
        size: isFourPoint
          ? 7.5 + Math.random() * 4.2
          : 1.0 + Math.random() * 1.35,
        opacity: Number(Math.min(0.72, baseOpacity * bottomFactor).toFixed(2)),
        isFourPoint,
      });
    }
  }

  return generated;
}

export default function Starfield() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    setStars(generateRandomStars());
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
              strokeWidth="0.85"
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