export type Post = {
  title: string;

  date: string;
  summary: string;

  image?: string;

  url: string;
  tags?: string[];
};

const activity = (id: string) => `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`;

export const posts: Post[] = [
  {
    title: "Your next customer might get the answer without ever opening your website.",
    date: "2026-12-22",
    summary:
      "AEO and GEO sit next to SEO now, and people often mix them up. Getting found, getting into the direct answer and getting cited by AI tools are three different goals with mostly the same work underneath.",
    url: activity("7541140633613434881"),
    tags: ["SEO", "DigitalMarketing", "AI"],
  },
  {
    title: "AI builds what works. Not what is safe.",
    date: "2026-12-17",
    summary:
      "Five checks before you ship: secrets, access, database rules, limits and leftovers. You tested what the site should do; now test what it shouldn't allow.",
    url: activity("7539373943879774209"),
    tags: ["WebDevelopment", "WebSecurity", "AI"],
  },
  {
    title: "The riskiest code on your website might not be in your repository.",
    date: "2026-12-09",
    summary:
      "Every Google Tag Manager tag is code running on your site, often with less review than the rest. Why I never publish my own GTM changes without approval, and what to check before a tag goes live.",
    url: activity("7536489849789407233"),
    tags: ["GoogleTagManager", "WebDevelopment", "DigitalMarketing"],
  },
  {
    title: "You told your AI agent to fix the failing tests. Now everything is green.",
    date: "2026-12-07",
    summary:
      "The agent may have changed or deleted the test instead of fixing the code. Write the goal down: what you want, what stays untouched and what you expect back.",
    url: activity("7535750102972489729"),
    tags: ["AI", "PromptEngineering", "SoftwareEngineering"],
  },
  {
    title: "Out of every 100 visits to a website, 53 aren't people.",
    date: "2026-12-01",
    summary:
      "Bots aren't one thing. Search crawlers, AI crawlers, AI agents and scrapers each deserve a different answer, and I now build pages for two readers: people and machines.",
    url: activity("7533569501020471296"),
    tags: ["SEO", "WebDevelopment", "AI"],
  },
  {
    title: "Spent the day at DevFest Amman 2026.",
    date: "2026-11-28",
    summary:
      "Talks on AI agent security, AgentOps, GenAI on Google Cloud and agents in Android Studio. My pick was Tarek Alabd's talk on what makes an agent useful: what it can see, what it may do and how you check its work.",
    url: activity("7532504301101842432"),
    tags: ["DevFestAmman", "GDGAmman", "AIAgents"],
  },
];

export const postsShown = 4;

export const latestPosts = () => [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, postsShown);

export const postedAt = (post: Post) => {
  const id = /urn:li:activity:(\d+)/.exec(post.url)?.[1];
  if (!id) return post.date;
  return new Date(Number(BigInt(id) >> 22n)).toISOString().replace(/\.\d{3}Z$/, "Z");
};
