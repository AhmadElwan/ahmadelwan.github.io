import { latestPosts } from "@/data/posts";
import { contactLinks, profile } from "@/data/profile";
import { siteUrl } from "@/lib/config";

export const dynamic = "force-static";

const bullet = (text: string) => `- ${text}`;

export function GET() {
  const e = profile.experience;
  const recent = latestPosts();
  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.title} in ${profile.location}. ${profile.seo.description}`,
    "",
    profile.intro,
    "",
    "This site is one static HTML page. Everything below is also in its text, with no JavaScript needed to read it.",
    "",
    "## Page",
    "",
    bullet(
      `[Portfolio](${siteUrl}): services, selected work, experience, about, skills, recent posts and contact`,
    ),
    "",
    "## Services",
    "",
    ...profile.services.map((s) => bullet(`${s.title}: ${s.body}`)),
    "",
    "## Selected work",
    "",
    profile.projectsNote,
    "",
    ...profile.projects.map((p) => bullet(`${p.title} (${p.kind}): ${p.summary}`)),
    "",
    "## Experience",
    "",
    bullet(`${e.role}, ${e.org}, ${e.place}, ${e.period}`),
    ...e.areas.map((a) => `  ${bullet(`${a.label} (${a.meta}): ${a.summary}`)}`),
    "",
    "## Skills",
    "",
    ...profile.skills.map((g) => bullet(`${g.group}: ${g.items.join(", ")}`)),
    "",
    ...(recent.length
      ? [
          "## Recent LinkedIn posts",
          "",
          ...recent.map((p) => bullet(`[${p.title}](${p.url}) (${p.date}): ${p.summary}`)),
          "",
        ]
      : []),
    "## Contact",
    "",
    ...contactLinks().map((l) => bullet(`[${l.label}](${new URL(l.href, siteUrl).href}): ${l.display}`)),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
