"use client";

import { useRef, useState } from "react";
import type { Note, NoteCategory } from "@/data/profile";
import {
  CheckIcon,
  CopyIcon,
  MaximizeIcon,
  RestoreIcon,
} from "@/components/Icons";

interface Position {
  x: number;
  y: number;
  z: number;
}

const categoryColors: Record<NoteCategory, string> = {
  quote: "bg-[var(--note-quote-bg)]",
  snippet: "bg-[var(--note-snippet-bg)]",
  config: "bg-[var(--note-config-bg)]",
};

const rotations = [-2, 1.5, -1, 2];

export function NotesBoard({ notes }: { notes: Note[] }) {
  const boardRef = useRef<HTMLElement | null>(null);
  const topZ = useRef(1);
  const [positions, setPositions] = useState<Position[]>(() =>
    notes.map(() => ({ x: 0, y: 0, z: 1 })),
  );
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  function resetAll() {
    topZ.current = 1;
    setPositions(notes.map(() => ({ x: 0, y: 0, z: 1 })));
    setPan({ x: 0, y: 0 });
  }

  async function copyNote(text: string, index: number) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => {
        setCopiedIndex((prev) => (prev === index ? null : prev));
      }, 1500);
    } catch {
      // Ignore clipboard failure when permission is denied.
    }
  }

  function startNoteDrag(index: number, event: React.PointerEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("button")) return;
    const target = event.currentTarget;
    target.setPointerCapture(event.pointerId);

    const startX = event.clientX - positions[index].x;
    const startY = event.clientY - positions[index].y;
    const nextZ = ++topZ.current;

    setPositions((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, z: nextZ } : item)),
    );

    const onMove = (moveEvent: PointerEvent) => {
      const nextX = moveEvent.clientX - startX;
      const nextY = moveEvent.clientY - startY;
      setPositions((prev) =>
        prev.map((item, idx) =>
          idx === index ? { ...item, x: nextX, y: nextY } : item,
        ),
      );
    };

    const onUp = () => {
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerup", onUp);
    };

    target.addEventListener("pointermove", onMove);
    target.addEventListener("pointerup", onUp);
  }

  function startBoardPan(event: React.PointerEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("[data-note], button")) return;
    const target = event.currentTarget;
    target.setPointerCapture(event.pointerId);

    const startX = event.clientX - pan.x;
    const startY = event.clientY - pan.y;

    const onMove = (moveEvent: PointerEvent) => {
      setPan({ x: moveEvent.clientX - startX, y: moveEvent.clientY - startY });
    };

    const onUp = () => {
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerup", onUp);
    };

    target.addEventListener("pointermove", onMove);
    target.addEventListener("pointerup", onUp);
  }

  function toggleFullscreen() {
    const board = boardRef.current;
    if (!board || !document.fullscreenEnabled) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void board.requestFullscreen();
    }
  }

  return (
    <section
      ref={boardRef}
      aria-labelledby="board-title"
      onPointerDown={startBoardPan}
      className="squircle relative min-h-72 cursor-grab touch-none overflow-hidden rounded-[32px] bg-[var(--bg-muted)] px-5 py-10 active:cursor-grabbing sm:px-8 sm:py-12 [&:fullscreen]:flex [&:fullscreen]:flex-col [&:fullscreen]:justify-center [&:fullscreen]:rounded-none"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-code text-xs uppercase tracking-wider text-[var(--ink-tertiary)]">
            Interactive pinboard
          </p>
          <h2 id="board-title" className="type-section mt-1 text-[var(--ink-primary)] select-none">
            Notes to Self
          </h2>
        </div>

        <div className="relative z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={resetAll}
            aria-label="Reset note positions"
            title="Reset note positions"
            className="inline-flex size-11 items-center justify-center rounded-full bg-[var(--bg-card)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-hover)]"
          >
            <RestoreIcon size={17} />
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Toggle fullscreen board"
            title="Toggle fullscreen board"
            className="inline-flex size-11 items-center justify-center rounded-full bg-[var(--bg-card)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-hover)]"
          >
            <MaximizeIcon size={17} />
          </button>
        </div>
      </div>

      <div
        className="mt-8 flex flex-wrap items-start justify-center gap-4 pb-2"
        style={{
          transform: pan.x || pan.y ? `translate(${pan.x}px, ${pan.y}px)` : undefined,
        }}
      >
        {notes.map((note, index) => {
          const pos = positions[index];
          const isCopied = copiedIndex === index;
          return (
            <div
              key={`${note.category}-${index}`}
              data-note
              onPointerDown={(event) => startNoteDrag(index, event)}
              style={{
                transform: `translate(${pos.x}px, ${pos.y}px) rotate(${rotations[index % rotations.length]}deg)`,
                zIndex: pos.z,
              }}
              className={`${categoryColors[note.category]} relative w-full max-w-64 cursor-grab touch-none rounded-2xl p-4 font-code text-xs text-[var(--ink-primary)] select-none active:cursor-grabbing`}
            >
              <div className="mb-2 flex items-center justify-between gap-3 text-[11px] text-[var(--ink-tertiary)]">
                <span>#{String(index + 1).padStart(2, "0")}</span>
                <div className="flex items-center gap-2">
                  <span>{note.category}</span>
                  <button
                    type="button"
                    onClick={() => copyNote(note.text, index)}
                    aria-label={isCopied ? "Copied note" : `Copy ${note.category} note`}
                    title={isCopied ? "Copied" : "Copy note"}
                    className="inline-flex size-7 items-center justify-center rounded-full bg-[var(--bg-canvas)]/40 text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-canvas)]/70"
                  >
                    {isCopied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                  </button>
                </div>
              </div>
              <p className="leading-relaxed whitespace-pre-wrap">{note.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
