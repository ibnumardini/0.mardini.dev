import { profile } from "@/data/profile";
import { getAllPosts } from "@/lib/blog";

const SITE_URL = "https://0.mardini.dev";

export function GET() {
  const posts = getAllPosts();
  const projects = [...profile.projects].reverse();

  const lines: string[] = [
    `# ${profile.name} (${profile.username})`,
    "",
    `> ${profile.title}. ${profile.summary}`,
    "",
    `Location: ${profile.location}`,
    `Website: ${SITE_URL}`,
    `CV: ${profile.cvUrl}`,
    "",
    "## Pages",
    `- [Home](${SITE_URL}/): Introduction, live WIB status, featured projects, recent posts, and notes.`,
    `- [About](${SITE_URL}/about): Skills, work experience, education, and certifications.`,
    `- [Projects](${SITE_URL}/projects): Full archive of ${projects.length} projects with type filters and previews.`,
    `- [Blog](${SITE_URL}/blog): Articles on back-end engineering, tools, and development workflows.`,
    "",
    "## Blog Posts",
    ...posts.map(
      (post) =>
        `- [${post.title}](${SITE_URL}/blog/${post.slug}) (${post.date}, ${post.language.toUpperCase()}): ${post.description}`,
    ),
    "",
    "## Projects",
    ...projects.map((project) => {
      const targetUrl = project.liveUrl ?? project.repoUrl;
      return `- [${project.title}](${targetUrl}) (${project.type}): ${project.description}`;
    }),
    "",
    "## Skills",
    ...profile.skills.map(
      (group) => `- **${group.category}:** ${group.items.join(", ")}`,
    ),
    "",
    "## Elsewhere & Contact",
    ...profile.socials.map((social) => `- [${social.label}](${social.url})`),
    ...profile.elsewhere.map(
      (link) => `- [${link.title}](${link.url}): ${link.description}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
