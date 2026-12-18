import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/Icons";
import {
  blogLanguageLabel,
  clampTitle,
  formatBlogDate,
  getAllPosts,
  getPostBySlug,
} from "@/lib/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      images: post.cover ? [post.cover] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const posts = getAllPosts();
  const index = posts.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const post = posts[index];
  const newerPost = posts[index - 1];
  const olderPost = posts[index + 1];

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        href="/blog"
        className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[var(--bg-muted)] px-4 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]"
      >
        <ChevronLeftIcon size={15} />
        <span>Back to blog</span>
      </Link>

      <header className="mt-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2 font-code text-xs text-[var(--ink-tertiary)]">
          <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
          <span aria-hidden="true">&middot;</span>
          <span className="rounded-full bg-[var(--bg-card)] px-2.5 py-0.5 text-[11px] text-[var(--ink-secondary)]">
            {blogLanguageLabel(post.language)}
          </span>
        </div>

        <h1 className="font-editorial text-3xl leading-tight tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
          {post.title}
        </h1>
      </header>

      <div
        className="blog-prose mt-8"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      {(olderPost || newerPost) && (
        <nav
          aria-label="Adjacent posts"
          className="mt-14 grid gap-3 sm:grid-cols-2"
        >
          {olderPost ? (
            <Link
              href={`/blog/${olderPost.slug}`}
              className="squircle group flex flex-col gap-1 rounded-[24px] bg-[var(--bg-muted)] p-5 transition-colors hover:bg-[var(--bg-hover)]"
            >
              <span className="inline-flex items-center gap-1 font-code text-xs text-[var(--ink-tertiary)]">
                <ChevronLeftIcon size={14} />
                <span>Older post</span>
              </span>
              <span className="text-sm font-medium text-[var(--ink-primary)] group-hover:underline">
                {clampTitle(olderPost.title)}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {newerPost && (
            <Link
              href={`/blog/${newerPost.slug}`}
              className="squircle group flex flex-col items-end gap-1 rounded-[24px] bg-[var(--bg-muted)] p-5 text-right transition-colors hover:bg-[var(--bg-hover)]"
            >
              <span className="inline-flex items-center gap-1 font-code text-xs text-[var(--ink-tertiary)]">
                <span>Newer post</span>
                <ChevronRightIcon size={14} />
              </span>
              <span className="text-sm font-medium text-[var(--ink-primary)] group-hover:underline">
                {clampTitle(newerPost.title)}
              </span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
