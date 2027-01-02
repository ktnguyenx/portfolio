"use client";

import { useState } from "react";
import { RotateCcw, Search } from "lucide-react";

type TrinketType = "clock" | "plant" | "candle" | "mug" | "cat";

interface ShelfItem {
  id: string;
  kind: "book" | "trinket";
  title: string;
  author?: string;
  pages?: number;
  trinketType?: TrinketType;
  height: number;
  tone?: "navy" | "elevated" | "gold";
}

const CATALOG_BOOKS: Omit<ShelfItem, "id">[] = [
  {
    kind: "book",
    title: "Piranesi",
    author: "Susanna Clarke",
    pages: 245,
    height: 82,
    tone: "gold",
  },
  {
    kind: "book",
    title: "The Secret History",
    author: "Donna Tartt",
    pages: 559,
    height: 94,
    tone: "elevated",
  },
  {
    kind: "book",
    title: "If We Were Villains",
    author: "M. L. Rio",
    pages: 368,
    height: 86,
    tone: "navy",
  },
  {
    kind: "book",
    title: "Kitchen",
    author: "Banana Yoshimoto",
    pages: 160,
    height: 70,
    tone: "gold",
  },
];

const INITIAL_SHELF_1: ShelfItem[] = [
  { id: "b1", kind: "book", title: "Invisible Cities", author: "Italo Calvino", pages: 165, height: 74, tone: "navy" },
  { id: "b2", kind: "book", title: "Pachinko", author: "Min Jin Lee", pages: 490, height: 92, tone: "elevated" },
  { id: "b3", kind: "book", title: "The Bell Jar", author: "Sylvia Plath", pages: 244, height: 80, tone: "gold" },
  { id: "b4", kind: "book", title: "Babel", author: "R. F. Kuang", pages: 545, height: 90, tone: "elevated" },
  { id: "t-clock", kind: "trinket", title: "Vintage Clock", trinketType: "clock", height: 48 },
  { id: "t-plant", kind: "trinket", title: "Potted Plant", trinketType: "plant", height: 54 },
  { id: "t-candle", kind: "trinket", title: "Taper Candle", trinketType: "candle", height: 52 },
];

const INITIAL_SHELF_2: ShelfItem[] = [
  { id: "t-mug", kind: "trinket", title: "Warm Mug", trinketType: "mug", height: 46 },
  { id: "t-cat", kind: "trinket", title: "Sleeping Cat", trinketType: "cat", height: 42 },
  { id: "b5", kind: "book", title: "Norwegian Wood", author: "Haruki Murakami", pages: 296, height: 82, tone: "navy" },
  { id: "b6", kind: "book", title: "Dune", author: "Frank Herbert", pages: 612, height: 94, tone: "gold" },
  { id: "b7", kind: "book", title: "The Picture of Dorian Gray", author: "Oscar Wilde", pages: 254, height: 76, tone: "elevated" },
];

function getSpineWidth(pages = 250) {
  return Math.max(22, Math.min(44, Math.round(pages / 12)));
}

function TrinketSvg({ type }: { type: TrinketType }) {
  switch (type) {
    case "clock":
      return (
        <svg viewBox="0 0 48 52" className="h-12 w-11" aria-hidden="true">
          <circle cx="24" cy="24" r="17" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.85" strokeWidth="1.2" />
          <circle cx="24" cy="24" r="13" fill="none" stroke="#E8D5B5" strokeOpacity="0.35" strokeWidth="0.8" />
          <line x1="24" y1="24" x2="24" y2="14" stroke="#E8D5B5" strokeWidth="1.2" />
          <line x1="24" y1="24" x2="31" y2="27" stroke="#E8D5B5" strokeWidth="1.2" />
          <path d="M 13 40 L 10 48 M 35 40 L 38 48" stroke="#E8D5B5" strokeOpacity="0.8" strokeWidth="1.2" />
        </svg>
      );
    case "plant":
      return (
        <svg viewBox="0 0 56 58" className="h-14 w-13" aria-hidden="true">
          <path d="M 15 34 H 41 L 36 55 H 20 Z" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.85" strokeWidth="1.2" />
          <path d="M 28 34 Q 14 16 6 23 Q 18 27 28 34 Z" fill="none" stroke="#E8D5B5" strokeOpacity="0.85" strokeWidth="1.1" />
          <path d="M 28 34 Q 28 8 30 14 Q 32 22 28 34 Z" fill="none" stroke="#E8D5B5" strokeOpacity="0.85" strokeWidth="1.1" />
          <path d="M 28 34 Q 42 15 50 22 Q 38 27 28 34 Z" fill="none" stroke="#E8D5B5" strokeOpacity="0.85" strokeWidth="1.1" />
        </svg>
      );
    case "candle":
      return (
        <svg viewBox="0 0 32 54" className="h-13 w-8" aria-hidden="true">
          <rect x="6" y="22" width="20" height="30" rx="1.5" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.85" strokeWidth="1.2" />
          <line x1="16" y1="15" x2="16" y2="22" stroke="#E8D5B5" strokeOpacity="0.7" strokeWidth="1" />
          <path d="M 16 4 Q 21 10 16 15 Q 11 10 16 4 Z" fill="#E8D5B5" fillOpacity="0.85" />
        </svg>
      );
    case "mug":
      return (
        <svg viewBox="0 0 46 48" className="h-11 w-11" aria-hidden="true">
          <rect x="6" y="18" width="24" height="27" rx="2" fill="#131A33" stroke="#E8D5B5" strokeOpacity="0.85" strokeWidth="1.2" />
          <path d="M 30 23 C 39 23, 39 38, 30 38" fill="none" stroke="#E8D5B5" strokeOpacity="0.8" strokeWidth="1.2" />
          <path d="M 14 13 Q 11 7 16 3" fill="none" stroke="#E8D5B5" strokeOpacity="0.5" strokeWidth="1" />
          <path d="M 22 13 Q 25 7 20 3" fill="none" stroke="#E8D5B5" strokeOpacity="0.5" strokeWidth="1" />
        </svg>
      );
    case "cat":
      return (
        <svg viewBox="0 0 84 44" className="h-10 w-20" aria-hidden="true">
          <path
            d="M 14 40 C 14 18, 48 14, 60 25 C 65 28, 69 18, 74 14 L 77 21 L 82 15 C 84 22, 82 33, 75 40 Z"
            fill="#E8D5B5"
            fillOpacity="0.2"
            stroke="#E8D5B5"
            strokeOpacity="0.85"
            strokeWidth="1.2"
          />
          <path d="M 18 40 C 6 40, 4 29, 13 27" fill="none" stroke="#E8D5B5" strokeOpacity="0.75" strokeWidth="1.2" />
        </svg>
      );
  }
}

export default function NookeryShelfFocus() {
  const [shelf1, setShelf1] = useState<ShelfItem[]>(INITIAL_SHELF_1);
  const [shelf2, setShelf2] = useState<ShelfItem[]>(INITIAL_SHELF_2);
  const [catalogIdx, setCatalogIdx] = useState(0);
  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [dragged, setDragged] = useState<{ id: string; from: 1 | 2 } | null>(null);
  const [overShelf, setOverShelf] = useState<1 | 2 | null>(null);
  const [overItemId, setOverItemId] = useState<string | null>(null);
  const [selected, setSelected] = useState<ShelfItem | null>(INITIAL_SHELF_1[2]);

  const activeBook = CATALOG_BOOKS[catalogIdx];
  const activeBookWidth = getSpineWidth(activeBook.pages);
  const alreadyPlaced = placedIds.includes(activeBook.title);

  const handlePlaceBook = () => {
    if (alreadyPlaced) return;
    const newItem: ShelfItem = {
      ...activeBook,
      id: `placed-${Date.now()}`,
    };
    if (shelf1.length <= shelf2.length + 1) {
      setShelf1((prev) => [newItem, ...prev]);
    } else {
      setShelf2((prev) => [...prev, newItem]);
    }
    setPlacedIds((prev) => [...prev, activeBook.title]);
    setSelected(newItem);
    setCatalogIdx((prev) => (prev + 1) % CATALOG_BOOKS.length);
  };

  const handleReset = () => {
    setShelf1(INITIAL_SHELF_1);
    setShelf2(INITIAL_SHELF_2);
    setPlacedIds([]);
    setCatalogIdx(0);
    setSelected(INITIAL_SHELF_1[2]);
  };

  const moveItem = (targetShelf: 1 | 2, targetItemId?: string) => {
    if (!dragged) return;
    const sourceList = dragged.from === 1 ? shelf1 : shelf2;
    const item = sourceList.find((x) => x.id === dragged.id);
    if (!item) return;
    if (targetItemId === dragged.id) return;

    const next1 = shelf1.filter((x) => x.id !== dragged.id);
    const next2 = shelf2.filter((x) => x.id !== dragged.id);
    const dest = targetShelf === 1 ? next1 : next2;

    if (targetItemId) {
      const idx = dest.findIndex((x) => x.id === targetItemId);
      if (idx >= 0) dest.splice(idx, 0, item);
      else dest.push(item);
    } else {
      dest.push(item);
    }

    setShelf1(next1);
    setShelf2(next2);
    setSelected(item);
    setDragged(null);
    setOverShelf(null);
    setOverItemId(null);
  };

  const renderShelf = (items: ShelfItem[], shelfNum: 1 | 2) => {
    const isDropZone = overShelf === shelfNum;
    return (
      <div className="flex flex-col">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setOverShelf(shelfNum);
          }}
          onDragLeave={() => setOverShelf(null)}
          onDrop={(e) => {
            e.preventDefault();
            moveItem(shelfNum);
          }}
          className={`flex min-h-[118px] flex-wrap items-end gap-2.5 rounded-t-xs px-4 pt-4 pb-1 transition-colors ${
            isDropZone ? "bg-[#E8D5B5]/5" : "bg-transparent"
          }`}
        >
          {items.map((item) => {
            const isTarget = overItemId === item.id;
            const isSelected = selected?.id === item.id;
            const isDragging = dragged?.id === item.id;

            if (item.kind === "trinket" && item.trinketType) {
              return (
                <div
                  key={item.id}
                  draggable
                  onClick={() => setSelected(item)}
                  onDragStart={() => setDragged({ id: item.id, from: shelfNum })}
                  onDragEnd={() => {
                    setDragged(null);
                    setOverShelf(null);
                    setOverItemId(null);
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setOverShelf(shelfNum);
                    setOverItemId(item.id);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    moveItem(shelfNum, item.id);
                  }}
                  title={`${item.title} — drag to rearrange`}
                  className={`cursor-grab rounded-xs p-1 transition-all active:cursor-grabbing ${
                    isDragging ? "opacity-35" : "opacity-100 hover:-translate-y-1"
                  } ${isTarget ? "ring-1 ring-dashed ring-[#E8D5B5]" : ""} ${
                    isSelected ? "bg-[#E8D5B5]/10" : ""
                  }`}
                >
                  <TrinketSvg type={item.trinketType} />
                </div>
              );
            }

            const width = getSpineWidth(item.pages);
            const toneClass =
              item.tone === "gold"
                ? "bg-[#E8D5B5]/15 border-[#E8D5B5]/90"
                : item.tone === "elevated"
                ? "bg-[#282F49]/80 border-[#E8D5B5]/75"
                : "bg-[#131A33] border-[#E8D5B5]/60";

            return (
              <div
                key={item.id}
                draggable
                onClick={() => setSelected(item)}
                onDragStart={() => setDragged({ id: item.id, from: shelfNum })}
                onDragEnd={() => {
                  setDragged(null);
                  setOverShelf(null);
                  setOverItemId(null);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setOverShelf(shelfNum);
                  setOverItemId(item.id);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  moveItem(shelfNum, item.id);
                }}
                style={{ width: `${width}px`, height: `${item.height}px` }}
                title={`${item.title} (${item.pages} pp.) — drag to rearrange`}
                className={`relative flex cursor-grab flex-col justify-between rounded-[2px] border px-1 py-2 transition-all active:cursor-grabbing ${toneClass} ${
                  isDragging ? "opacity-35" : "opacity-100 hover:-translate-y-1"
                } ${isTarget ? "ring-2 ring-dashed ring-[#E8D5B5]" : ""} ${
                  isSelected ? "border-[#E8D5B5] shadow-[0_0_12px_rgba(232,213,181,0.2)]" : ""
                }`}
              >
                <span className="block h-px w-full bg-[#E8D5B5]/45" />
                <span className="block h-px w-full bg-[#E8D5B5]/35" />
              </div>
            );
          })}
        </div>

        {/* Wooden Shelf Plank */}
        <div
          className={`h-2 w-full rounded-[1px] border transition-colors ${
            isDropZone
              ? "border-[#E8D5B5] bg-[#E8D5B5]/25"
              : "border-[#E8D5B5]/50 bg-[#282F49]/70"
          }`}
        />
      </div>
    );
  };

  return (
    <div className="relative rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/80 p-6 md:p-8">
      {/* Corner crosshairs */}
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

      {/* Centered Star */}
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
          FIG. 3.1 // INTERACTIVE BOOKSHELF WORKSPACE
        </h2>
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs tracking-wider uppercase text-[#9BA4C2]">
            DRAG ITEMS TO REARRANGE
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 font-mono text-xs tracking-wider uppercase text-[#9BA4C2] transition-colors hover:text-[#E8D5B5]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </header>

      <div className="flex flex-col gap-6 rounded-xs border border-[#E8D5B5]/20 bg-[#0B1021] p-5 md:p-6">
        {/* Interactive Open Library Book Picker */}
        <div className="flex flex-col items-stretch justify-between gap-3 rounded-xs border border-[#E8D5B5]/20 bg-[#131A33]/60 p-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => setCatalogIdx((prev) => (prev + 1) % CATALOG_BOOKS.length)}
            className="flex min-w-0 flex-1 items-center gap-2.5 text-left transition-colors hover:text-[#E8D5B5]"
            title="Click to cycle sample books"
          >
            <Search className="h-4 w-4 shrink-0 text-[#E8D5B5]" aria-hidden="true" />
            <span className="truncate font-mono text-xs tracking-wider text-[#F4EFE6]">
              SAMPLE QUERY: &quot;{activeBook.title} — {activeBook.author}&quot;
            </span>
          </button>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] tracking-wider tabular-nums text-[#9BA4C2]">
              {activeBook.pages} PP. · SPINE {activeBookWidth}PX
            </span>
            <button
              type="button"
              onClick={handlePlaceBook}
              disabled={alreadyPlaced}
              className="rounded-xs border border-[#E8D5B5]/45 bg-[#0B1021]/80 px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#E8D5B5]/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {alreadyPlaced ? "ON SHELF ✓" : "+ PLACE ON SHELF"}
            </button>
          </div>
        </div>

        {/* Two Interactive Drag-and-Drop Shelves */}
        <div className="flex flex-col gap-8">
          {renderShelf(shelf1, 1)}
          {renderShelf(shelf2, 2)}
        </div>

        {/* Selected Item Telemetry Footer */}
        <div className="flex flex-col justify-between gap-2 border-t border-[#E8D5B5]/15 pt-4 font-mono text-xs sm:flex-row sm:items-center">
          <span className="text-[#E8D5B5]">
            {selected
              ? selected.kind === "book"
                ? `SELECTED: ${selected.title} — ${selected.author} (${selected.pages} pp.)`
                : `SELECTED TRINKET: ${selected.title}`
              : "CLICK OR DRAG ANY BOOK OR TRINKET"}
          </span>
          <span className="text-[#9BA4C2] tabular-nums">
            {shelf1.length + shelf2.length} ITEMS ON SHELVES
          </span>
        </div>
      </div>
    </div>
  );
}