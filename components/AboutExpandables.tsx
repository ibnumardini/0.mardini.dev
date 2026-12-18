"use client";

import { useState } from "react";
import type { CertificationEntry, ExperienceEntry } from "@/data/profile";
import { ArrowUpRightIcon, ChevronDownIcon } from "@/components/Icons";

interface ExperienceGroupData {
  company: string;
  companyUrl?: string;
  positions: ExperienceEntry[];
}

export function ExperienceSection({
  groups,
  totalRoles,
}: {
  groups: ExperienceGroupData[];
  totalRoles: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const visibleGroups = expanded ? groups : groups.slice(0, 3);

  return (
    <section aria-labelledby="experience-heading" className="space-y-6">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="experience-heading" className="type-section text-[var(--ink-primary)]">
          Experiences{" "}
          <span className="font-code text-base text-[var(--ink-tertiary)]">
            ({totalRoles})
          </span>
        </h2>
      </div>

      <div className="space-y-4">
        {visibleGroups.map((group) => (
          <article
            key={group.company}
            className="squircle rounded-[28px] bg-[var(--bg-muted)] p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              {group.companyUrl ? (
                <a
                  href={group.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-lg font-semibold text-[var(--ink-primary)] hover:underline"
                >
                  <span>{group.company}</span>
                  <ArrowUpRightIcon size={16} className="text-[var(--ink-tertiary)]" />
                </a>
              ) : (
                <h3 className="text-lg font-semibold text-[var(--ink-primary)]">
                  {group.company}
                </h3>
              )}
              {group.positions.length > 1 && (
                <span className="rounded-full bg-[var(--bg-card)] px-3 py-1 font-code text-[11px] text-[var(--ink-tertiary)]">
                  {group.positions.length} roles
                </span>
              )}
            </div>

            <div className="mt-4 space-y-5">
              {group.positions.map((pos) => (
                <div
                  key={`${pos.role}-${pos.dates}`}
                  className={
                    group.positions.length > 1
                      ? "rounded-2xl bg-[var(--bg-card)] p-4 sm:p-5"
                      : ""
                  }
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
                      {pos.role}
                    </h4>
                    <span className="font-code text-xs text-[var(--ink-tertiary)]">
                      {pos.dates}
                    </span>
                  </div>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {pos.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      {groups.length > 3 && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--bg-card)] px-6 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-hover)]"
          >
            <span>{expanded ? "Show fewer roles" : "Show all experiences"}</span>
            <ChevronDownIcon
              size={16}
              className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      )}
    </section>
  );
}

export function CertificationsSection({
  certifications,
}: {
  certifications: CertificationEntry[];
}) {
  const [expanded, setExpanded] = useState(false);
  const newestFirst = [...certifications].reverse();
  const visibleCerts = expanded ? newestFirst : newestFirst.slice(0, 6);

  return (
    <section aria-labelledby="certifications-heading" className="space-y-6">
      <h2 id="certifications-heading" className="type-section text-[var(--ink-primary)]">
        Certifications{" "}
        <span className="font-code text-base text-[var(--ink-tertiary)]">
          ({certifications.length})
        </span>
      </h2>

      <div className="grid gap-3 sm:grid-cols-2">
        {visibleCerts.map((cert) => (
          <article
            key={`${cert.name}-${cert.year}`}
            className="squircle flex flex-col justify-between gap-3 rounded-[24px] bg-[var(--bg-muted)] p-5 transition-colors hover:bg-[var(--bg-hover)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-code text-xs text-[var(--ink-tertiary)]">
                <span>{cert.issuer}</span>
                <span>{cert.year}</span>
              </div>
              <h3 className="mt-2 text-sm font-semibold leading-snug text-[var(--ink-primary)] sm:text-base">
                {cert.name}
              </h3>
            </div>
            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 w-fit items-center gap-1.5 text-xs font-medium text-[var(--accent-text)] hover:underline"
              >
                <span>View credential</span>
                <ArrowUpRightIcon size={14} />
              </a>
            )}
          </article>
        ))}
      </div>

      {certifications.length > 6 && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--bg-card)] px-6 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-hover)]"
          >
            <span>
              {expanded
                ? "Show fewer certifications"
                : `Show all ${certifications.length} certifications`}
            </span>
            <ChevronDownIcon
              size={16}
              className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      )}
    </section>
  );
}
