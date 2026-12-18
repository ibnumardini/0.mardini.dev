import type { Metadata } from "next";
import { BlogFilterView } from "@/components/BlogFilterView";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on software engineering, tools I build, and development workflows.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="font-code text-xs uppercase tracking-wider text-[var(--ink-tertiary)]">
          Writing
        </p>
        <h1 className="type-section text-[var(--ink-primary)]">Blog</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          Notes on back-end engineering, small tools I build, and everyday development workflows.
        </p>
      </header>

      <BlogFilterView posts={posts} />
    </div>
  );
}
