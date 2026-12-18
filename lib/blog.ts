import { marked } from "marked";

export type BlogLanguage = "en" | "id";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  description: string;
  language: BlogLanguage;
  cover?: string;
  html: string;
}

const languageLabels: Record<BlogLanguage, string> = {
  en: "EN",
  id: "ID",
};

// Bundle markdown files at build time because Cloudflare Workers has no runtime filesystem.
const rawModules = import.meta.glob("../content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function stripQuotes(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseFrontmatter(raw: string): {
  meta: Record<string, string>;
  body: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: raw };
  }

  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = stripQuotes(line.slice(idx + 1));
    meta[key] = val;
  }

  return { meta, body: match[2].trim() };
}

const allPosts: BlogPost[] = Object.entries(rawModules)
  .map(([path, raw]) => {
    const slug = path.split("/").pop()?.replace(/\.md$/, "") ?? "";
    const { meta, body } = parseFrontmatter(raw);
    const language: BlogLanguage = meta.language === "id" ? "id" : "en";
    const html = marked.parse(body, { async: false });

    return {
      slug,
      title: meta.title || slug,
      date: meta.date || "2026-01-01",
      description: meta.description || "",
      language,
      cover: meta.cover || undefined,
      html,
    };
  })
  .sort((a, b) => new Date(b.date).valueOf() - new Date(a.date).valueOf());

export function getAllPosts(): BlogPost[] {
  return allPosts;
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return allPosts.find((post) => post.slug === slug);
}

export function formatBlogDate(dateStr: string): string {
  return new Date(`${dateStr}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function blogLanguageLabel(language: BlogLanguage): string {
  return languageLabels[language];
}

// Keep previous and next links short when titles exceed ten words.
export function clampTitle(title: string, head = 8, tail = 2): string {
  const words = title.trim().split(/\s+/);
  if (words.length <= head + tail) return title;
  return `${words.slice(0, head).join(" ")} ... ${words.slice(-tail).join(" ")}`;
}
