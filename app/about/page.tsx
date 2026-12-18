import type { Metadata } from "next";
import {
  CertificationsSection,
  ExperienceSection,
} from "@/components/AboutExpandables";
import { ArrowUpRightIcon, FlagIdIcon, PrinterIcon } from "@/components/Icons";
import { profile, type ExperienceEntry } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: profile.summary,
};

export default function AboutPage() {
  const experienceGroups = profile.experience.reduce<
    { company: string; companyUrl?: string; positions: ExperienceEntry[] }[]
  >((groups, entry) => {
    const last = groups[groups.length - 1];
    if (last && last.company === entry.company) {
      last.positions.push(entry);
    } else {
      groups.push({
        company: entry.company,
        companyUrl: entry.companyUrl,
        positions: [entry],
      });
    }
    return groups;
  }, []);

  return (
    <div className="space-y-16 md:space-y-20">
      <section className="squircle rounded-[36px] bg-[var(--bg-muted)] p-6 sm:p-10 md:p-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          <img
            src="/images/avatar.png"
            alt={profile.name}
            width={128}
            height={128}
            fetchPriority="high"
            className="size-24 shrink-0 rounded-[24px] bg-[var(--bg-card)] object-cover sm:size-32"
          />
          <div>
            <p className="font-editorial italic text-2xl leading-none text-[var(--accent-text)]">
              @{profile.username}
            </p>
            <h1 className="font-editorial mt-2 text-4xl tracking-[-0.03em] text-[var(--ink-primary)] sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-2 text-sm font-medium text-[var(--ink-secondary)] sm:text-base">
              {profile.title}
            </p>
            <p className="mt-2 inline-flex items-center gap-2 font-code text-xs text-[var(--ink-tertiary)]">
              <span>{profile.location}</span>
              <FlagIdIcon className="h-3 w-4 rounded-[2px]" />
            </p>
          </div>
        </div>

        <p className="mt-7 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          {profile.summary}
        </p>

        <div className="mt-7">
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--accent-solid)] px-7 text-sm font-medium text-[var(--accent-solid-ink)] transition-colors hover:bg-[var(--accent-solid-hover)] active:scale-[0.98]"
          >
            <PrinterIcon size={16} />
            <span>Download / Print CV</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="skills-heading" className="space-y-6">
        <h2 id="skills-heading" className="type-section text-[var(--ink-primary)]">
          Skills
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.map((group) => (
            <div
              key={group.category}
              className="squircle rounded-[24px] bg-[var(--bg-muted)] p-5"
            >
              <h3 className="font-code text-xs uppercase tracking-wider text-[var(--accent-text)]">
                {group.category}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {group.items.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ExperienceSection
        groups={experienceGroups}
        totalRoles={profile.experience.length}
      />

      <section aria-labelledby="education-heading" className="space-y-6">
        <h2 id="education-heading" className="type-section text-[var(--ink-primary)]">
          Education
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {profile.education.map((entry) => (
            <article
              key={entry.institution}
              className="squircle flex flex-col justify-between gap-3 rounded-[24px] bg-[var(--bg-muted)] p-6"
            >
              <div>
                <p className="font-code text-xs text-[var(--ink-tertiary)]">
                  {entry.dates}
                </p>
                {entry.institutionUrl ? (
                  <a
                    href={entry.institutionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-start gap-1 text-base font-semibold text-[var(--ink-primary)] hover:underline"
                  >
                    <span>{entry.institution}</span>
                    <ArrowUpRightIcon
                      size={15}
                      className="mt-0.5 shrink-0 text-[var(--ink-tertiary)]"
                    />
                  </a>
                ) : (
                  <h3 className="mt-2 text-base font-semibold text-[var(--ink-primary)]">
                    {entry.institution}
                  </h3>
                )}
              </div>
              <p className="text-sm text-[var(--ink-secondary)]">{entry.program}</p>
            </article>
          ))}
        </div>
      </section>

      <CertificationsSection certifications={profile.certifications} />
    </div>
  );
}
