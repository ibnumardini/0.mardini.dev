"use client";

import Link from "next/link";
import { useState } from "react";
import type { BlogLanguage, BlogPost } from "@/lib/blog";
import { blogLanguageLabel, formatBlogDate } from "@/lib/blog";

const languageNames: Record<BlogLanguage, string> = {
  en: "English",
  id: "Indonesia",
};

export function BlogFilterView({ posts }: { posts: BlogPost[] }) {
  const [language, setLanguage] = useState<"" | BlogLanguage>("");
  const availableLanguages = [...new Set(posts.map((post) => post.language))];

  const filtered = language
    ? posts.filter((post) => post.language === language)
    : posts;

  return (
    <div className="space-y-6">
      <div
        role="group"
        aria-label="Filter posts by language"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          aria-pressed={language === ""}
          onClick={() => setLanguage("")}
          className={`min-h-11 rounded-full px-4 text-xs font-medium transition-colors ${
            language === ""
              ? "bg-[var(--accent-solid)] text-[var(--accent-solid-ink)]"
              : "bg-[var(--bg-muted)] text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]"
          }`}
        >
          All languages ({posts.length})
        </button>

        {availableLanguages.map((lang) => {
          const active = language === lang;
          return (
            <button
              key={lang}
              type="button"
              aria-pressed={active}
              onClick={() => setLanguage(active ? "" : lang)}
              className={`min-h-11 rounded-full px-4 text-xs font-medium transition-colors ${
                active
                  ? "bg-[var(--accent-solid)] text-[var(--accent-solid-ink)]"
                  : "bg-[var(--bg-muted)] text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {languageNames[lang]}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="squircle rounded-[28px] bg-[var(--bg-muted)] p-10 text-center">
          <p className="text-sm text-[var(--ink-secondary)]">
            No articles found for this language.
          </p>
          <button
            type="button"
            onClick={() => setLanguage("")}
            className="mt-4 inline-flex h-11 items-center rounded-full bg-[var(--bg-card)] px-5 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-hover)]"
          >
            Show all posts
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="squircle group grid gap-5 rounded-[28px] bg-[var(--bg-muted)] p-6 transition-colors duration-300 hover:bg-[var(--bg-hover)] sm:grid-cols-12 sm:items-center"
            >
              <div className={post.cover ? "sm:col-span-8" : "sm:col-span-12"}>
                <div className="flex flex-wrap items-center gap-2 font-code text-xs text-[var(--ink-tertiary)]">
                  <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                  <span aria-hidden="true">&middot;</span>
                  <span className="rounded-full bg-[var(--bg-card)] px-2.5 py-0.5 text-[11px] text-[var(--ink-secondary)]">
                    {blogLanguageLabel(post.language)}
                  </span>
                </div>
                <h2 className="type-card-title mt-2.5 text-[var(--ink-primary)] group-hover:underline">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {post.description}
                </p>
              </div>

              {post.cover && (
                <div className="overflow-hidden rounded-[20px] bg-[var(--bg-card)] sm:col-span-4">
                  <img
                    src={post.cover}
                    alt={post.title}
                    width={640}
                    height={360}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
