import type { Metadata } from "next";
import { ProjectsFilterView } from "@/components/ProjectsFilterView";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Projects",
  description: "All projects built by Muhammad Fatkurozi.",
};

export default function ProjectsPage() {
  const newestFirst = [...profile.projects].reverse();

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="font-code text-xs uppercase tracking-wider text-[var(--ink-tertiary)]">
          Archive
        </p>
        <h1 className="type-section text-[var(--ink-primary)]">Projects</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          Production web apps, APIs, Go libraries, CLI utilities, and browser extensions.
        </p>
      </header>

      <ProjectsFilterView projects={newestFirst} />
    </div>
  );
}
