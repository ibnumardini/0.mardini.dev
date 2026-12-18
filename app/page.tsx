import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  DownloadIcon,
  ElsewhereIcon,
  FlagIdIcon,
  SocialIcon,
} from "@/components/Icons";
import { NotesBoard } from "@/components/NotesBoard";
import { ProjectCard } from "@/components/ProjectCard";
import { WibHeroStatus } from "@/components/WibHeroStatus";
import { profile } from "@/data/profile";
import { blogLanguageLabel, formatBlogDate, getAllPosts } from "@/lib/blog";

export default function HomePage() {
  const pinnedProjects = profile.projects.filter((project) => project.pinned);
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <div className="space-y-16 md:space-y-24">
      <section
        aria-label="Introduction"
        className="squircle relative overflow-hidden rounded-[36px] bg-(--bg-muted) px-6 py-12 sm:px-10 sm:py-16 md:rounded-[44px] md:px-14 md:py-20"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/images/hero-calm-dark.jpg"
            alt=""
            width={1600}
            height={900}
            fetchPriority="high"
            className="h-full w-full -scale-x-100 object-cover object-[80%_75%] opacity-35"
          />
          <div className="absolute inset-0 bg-linear-to-r from-(--bg-muted) via-(--bg-muted)/92 to-(--bg-muted)/55" />
          <div className="absolute inset-0 bg-linear-to-t from-(--bg-muted) via-transparent to-(--bg-muted)/40" />
        </div>

        <div className="relative z-10 max-w-2xl">
          <WibHeroStatus />

          <p className="mt-6 text-base leading-relaxed text-pretty text-(--ink-secondary) sm:text-lg md:text-xl">
            I&apos;m{" "}
            <strong className="font-semibold text-(--ink-primary)">
              {profile.name}
            </strong>{" "}
            (aka.{" "}
            <span className="font-editorial italic text-[1.22em] leading-none text-(--accent-text)">
              {profile.username}
            </span>
            ), a software engineer from Yogyakarta, Indonesia{" "}
            <FlagIdIcon className="inline-block h-[0.8em] w-[1.2em] rounded-[2px] align-[-0.05em]" />
            . I spend my days on APIs and my nights wondering why they broke.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/about"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-(--accent-solid) px-7 text-sm font-medium text-(--accent-solid-ink) transition-colors duration-200 hover:bg-(--accent-solid-hover) active:scale-[0.98]"
            >
              <span>About &amp; experience</span>
              <ArrowRightIcon size={16} />
            </Link>

            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-(--bg-card) px-7 text-sm font-medium text-(--ink-primary) transition-colors duration-200 hover:bg-(--bg-hover) active:scale-[0.98]"
            >
              <DownloadIcon size={16} />
              <span>Download CV</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target={social.url.startsWith("mailto:") ? undefined : "_blank"}
                rel={social.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={social.label}
                title={social.label}
                className="inline-flex size-11 items-center justify-center rounded-full bg-(--bg-card) text-(--ink-secondary) transition-colors hover:bg-(--bg-hover) hover:text-(--ink-primary)"
              >
                <SocialIcon name={social.icon} size={18} />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-projects-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-code text-xs uppercase tracking-wider text-(--ink-tertiary)">
              Selected work
            </p>
            <h2
              id="featured-projects-heading"
              className="type-section mt-1 text-(--ink-primary)"
            >
              Featured Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-(--bg-card) px-5 text-sm font-medium text-(--ink-primary) transition-colors hover:bg-(--bg-hover)"
          >
            <span>All projects</span>
            <ArrowRightIcon size={15} />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {pinnedProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </section>

      <section aria-labelledby="recent-posts-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-code text-xs uppercase tracking-wider text-(--ink-tertiary)">
              Writing
            </p>
            <h2
              id="recent-posts-heading"
              className="type-section mt-1 text-(--ink-primary)"
            >
              Recent Posts
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-(--bg-card) px-5 text-sm font-medium text-(--ink-primary) transition-colors hover:bg-(--bg-hover)"
          >
            <span>All posts</span>
            <ArrowRightIcon size={15} />
          </Link>
        </div>

        <div className="space-y-3">
          {recentPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="squircle group flex flex-col justify-between gap-4 rounded-[28px] bg-(--bg-muted) p-6 transition-colors duration-300 hover:bg-(--bg-hover) sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 font-code text-xs text-(--ink-tertiary)">
                  <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                  <span aria-hidden="true">&middot;</span>
                  <span className="rounded-full bg-(--bg-card) px-2.5 py-0.5 text-[11px] text-(--ink-secondary)">
                    {blogLanguageLabel(post.language)}
                  </span>
                </div>
                <h3 className="type-card-title mt-2 text-(--ink-primary) group-hover:underline">
                  {post.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-(--ink-secondary)">
                  {post.description}
                </p>
              </div>
              {post.cover && (
                <img
                  src={post.cover}
                  alt={post.title}
                  width={220}
                  height={138}
                  loading="lazy"
                  className="aspect-16/10 w-full shrink-0 rounded-2xl object-cover sm:w-44"
                />
              )}
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="elsewhere-heading" className="space-y-6">
        <div>
          <p className="font-code text-xs uppercase tracking-wider text-(--ink-tertiary)">
            Around the web
          </p>
          <h2 id="elsewhere-heading" className="type-section mt-1 text-(--ink-primary)">
            Elsewhere
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {profile.elsewhere.map((item) => (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="squircle group flex flex-col justify-between gap-4 rounded-[28px] bg-(--bg-muted) p-6 transition-colors duration-300 hover:bg-(--bg-hover)"
            >
              <div className="flex items-center justify-between text-(--ink-tertiary)">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-(--bg-card) text-(--ink-primary)">
                  <ElsewhereIcon name={item.icon} size={18} />
                </span>
                <ArrowUpRightIcon
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
              <div>
                <h3 className="type-card-title text-(--ink-primary) group-hover:underline">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-(--ink-secondary)">
                  {item.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <NotesBoard notes={profile.notes} />
    </div>
  );
}
