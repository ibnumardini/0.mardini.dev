"use client";

import { useState } from "react";
import type { Project } from "@/data/profile";
import { ProjectCard } from "@/components/ProjectCard";

export function ProjectsFilterView({ projects }: { projects: Project[] }) {
  const [selectedType, setSelectedType] = useState("");
  const types = [...new Set(projects.map((project) => project.type))];

  const filtered = selectedType
    ? projects.filter((project) => project.type === selectedType)
    : projects;

  return (
    <div className="space-y-6">
      <div
        role="group"
        aria-label="Filter projects by type"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          aria-pressed={selectedType === ""}
          onClick={() => setSelectedType("")}
          className={`min-h-11 rounded-full px-4 text-xs font-medium transition-colors ${
            selectedType === ""
              ? "bg-[var(--accent-solid)] text-[var(--accent-solid-ink)]"
              : "bg-[var(--bg-muted)] text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]"
          }`}
        >
          All types ({projects.length})
        </button>

        {types.map((type) => {
          const active = selectedType === type;
          return (
            <button
              key={type}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedType(active ? "" : type)}
              className={`min-h-11 rounded-full px-4 text-xs font-medium transition-colors ${
                active
                  ? "bg-[var(--accent-solid)] text-[var(--accent-solid-ink)]"
                  : "bg-[var(--bg-muted)] text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {type}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="squircle rounded-[28px] bg-[var(--bg-muted)] p-10 text-center">
          <p className="text-sm text-[var(--ink-secondary)]">
            No projects match the selected filter.
          </p>
          <button
            type="button"
            onClick={() => setSelectedType("")}
            className="mt-4 inline-flex h-11 items-center rounded-full bg-[var(--bg-card)] px-5 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-hover)]"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              activeType={selectedType}
              onSelectType={setSelectedType}
            />
          ))}
        </div>
      )}
    </div>
  );
}
