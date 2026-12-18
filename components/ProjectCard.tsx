"use client";

import { useEffect, useRef, useState } from "react";
import type { Project, ProjectImage } from "@/data/profile";
import {
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  GithubIcon,
  PhotoIcon,
} from "@/components/Icons";

interface ProjectCardProps {
  project: Project;
  index: number;
  activeType?: string;
  onSelectType?: (type: string) => void;
}

export function ProjectCard({
  project,
  index,
  activeType,
  onSelectType,
}: ProjectCardProps) {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const images = project.images ?? [];
  const formattedIndex = `#${String(index + 1).padStart(2, "0")}`;

  return (
    <>
      <article className="squircle group flex flex-col justify-between gap-5 rounded-[28px] bg-(--bg-muted) p-6 transition-colors duration-300 hover:bg-(--bg-hover)">
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-code text-xs text-(--ink-tertiary)">
              {formattedIndex}
            </span>
            {onSelectType ? (
              <button
                type="button"
                aria-pressed={activeType === project.type}
                onClick={() =>
                  onSelectType(activeType === project.type ? "" : project.type)
                }
                className={`min-h-11 rounded-xl px-3 font-code text-[11px] transition-colors ${
                  activeType === project.type
                    ? "bg-(--accent-solid) text-(--accent-solid-ink)"
                    : "bg-(--bg-card) text-(--ink-secondary) hover:bg-(--bg-frost) hover:text-(--ink-primary)"
                }`}
              >
                {project.type}
              </button>
            ) : (
              <span className="rounded-lg bg-(--bg-card) px-3 py-1 font-code text-[11px] text-(--ink-secondary)">
                {project.type}
              </span>
            )}
          </div>

          <div>
            <h3 className="type-card-title text-(--ink-primary)">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-(--ink-secondary)">
              {project.description}
            </p>
          </div>

          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-lg bg-(--bg-card) px-2.5 py-1 font-code text-[11px] text-(--ink-tertiary)"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-(--bg-card) px-4 text-xs font-medium text-(--ink-primary) transition-colors hover:bg-(--bg-frost)"
          >
            <GithubIcon size={15} />
            <span>Code</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-(--bg-card) px-4 text-xs font-medium text-(--ink-primary) transition-colors hover:bg-(--bg-frost)"
            >
              <span>Live</span>
              <ArrowUpRightIcon size={15} />
            </a>
          )}

          {images.length > 0 && (
            <button
              type="button"
              onClick={() => setGalleryIndex(0)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-(--bg-frost) px-4 text-xs font-medium text-(--ink-primary) transition-colors hover:bg-(--accent-solid) hover:text-(--accent-solid-ink)"
            >
              <PhotoIcon size={15} />
              <span>Preview ({images.length})</span>
            </button>
          )}
        </div>
      </article>

      {galleryIndex !== null && images.length > 0 && (
        <GalleryLightbox
          title={project.title}
          images={images}
          activeIndex={galleryIndex}
          onChangeIndex={setGalleryIndex}
          onClose={() => setGalleryIndex(null)}
        />
      )}
    </>
  );
}

function GalleryLightbox({
  title,
  images,
  activeIndex,
  onChangeIndex,
  onClose,
}: {
  title: string;
  images: ProjectImage[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}) {
  const current = images[activeIndex];
  const hasMultiple = images.length > 1;
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    return () => {
      previousFocusRef.current?.focus();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft" && hasMultiple) {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
      if (event.key === "ArrowRight" && hasMultiple) {
        onChangeIndex((activeIndex + 1) % images.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, hasMultiple, images.length, onChangeIndex, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${title} screenshot gallery`}
        className="squircle flex max-h-[90dvh] w-full max-w-4xl flex-col gap-4 rounded-[32px] bg-(--bg-canvas) p-5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h4 className="truncate text-base font-semibold text-(--ink-primary)">
              {title}
            </h4>
            <p className="font-code text-xs text-(--ink-tertiary)">
              {activeIndex + 1} / {images.length}
              {current.caption ? ` · ${current.caption}` : ""}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-(--bg-card) text-(--ink-primary) transition-colors hover:bg-(--bg-hover)"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[20px] bg-(--bg-muted)">
          <img
            src={current.src}
            alt={current.caption ? `${title} - ${current.caption}` : title}
            width={1200}
            height={750}
            className="max-h-[65dvh] w-auto max-w-full object-contain"
          />
        </div>

        {hasMultiple && (
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                onChangeIndex((activeIndex - 1 + images.length) % images.length)
              }
              className="inline-flex h-11 items-center gap-1.5 rounded-full bg-(--bg-card) px-4 text-xs font-medium text-(--ink-primary) transition-colors hover:bg-(--bg-hover)"
            >
              <ChevronLeftIcon size={16} />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
              className="inline-flex h-11 items-center gap-1.5 rounded-full bg-(--bg-card) px-4 text-xs font-medium text-(--ink-primary) transition-colors hover:bg-(--bg-hover)"
            >
              <span>Next</span>
              <ChevronRightIcon size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
