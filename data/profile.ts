export type Link = { label: string; href: string };

export type WorkArea = {
  label: string;
  meta: string;
  summary: string;
  points: string[];
};

export type Project = {
  title: string;
  kind: string;
  summary: string;
  tags: string[];
  confidential?: boolean;
  status?: string;
};

export type SkillGroup = { group: string; items: string[] };

export const profile = {
  name: "Ahmad Elwan",
  title: "Software Engineer",
  location: "Amman, Jordan",

  photo: "",

  siteUrl: "https://ahmadelwan.dev",

  contact: {
    email: "ahmadmelwan02@gmail.com",
    linkedin: "https://www.linkedin.com/in/ahmadelwan/",
    github: "https://github.com/AhmadElwan",
    snapchat: "https://www.snapchat.com/add/ahmad.elwan2",
    instagram: "https://www.instagram.com/ahmadelwan/",
    instagramChat: "https://ig.me/m/ahmadelwan",
    cv: "/ahmad-elwan-cv.pdf",
  },

  analytics: {
    ga4Id: "G-3VT4CK8WSZ",
    clarityId: "zvnfuudb16",
    cloudflareToken: "ef3b996aad5c47bd81f650d5c15b7a53",
    searchConsole: "8zQn5vv_HxEw0MnXfWRIZQl3VB9lcjwYBMnjFQFvFgM",
  },

  form: {
    web3formsKey: "a1f3af4d-92e2-44e5-9607-6a626eb4e63c",
    formEndpoint: "",
  },

  headline: "I build for the web end to end, and I understand *what makes it grow*.",
  intro:
    "Software engineer at Optimum Partners in Amman. I work on the content-heavy Next.js site of a large US media publisher, and I've also built backend microservices, WordPress sites, and the SEO, ads and CRM systems behind a company's growth.",

  facts: [
    { value: "Next.js", label: "my main stack at work" },
    { value: "2.5 years", label: "building software professionally" },
    { value: "3 fields", label: "front-end, back-end, digital growth" },
  ],

  services: [
    {
      title: "Websites & web apps",
      body: "Front ends in Next.js and React, from marketing pages to content-heavy sites like the publisher platform I work on.",
      tags: ["Next.js", "React"],
    },
    {
      title: "APIs & backends",
      body: "Python (FastAPI) or .NET services on PostgreSQL, structured with Clean Architecture and shipped in Docker.",
      tags: ["FastAPI", ".NET", "PostgreSQL", "Docker"],
    },
    {
      title: "WordPress sites",
      body: "Business websites on WordPress, as I've built them for clients and for the company's websites.",
      tags: ["WordPress", "ACF"],
    },
    {
      title: "SEO, ads & CRM",
      body: "SEO work, paid campaigns on Google Ads, LinkedIn Ads and Outbrain, and sales funnels set up in HubSpot.",
      tags: ["SEO", "Google Ads", "HubSpot"],
    },
  ],

  about: [
    "I'm a Mid-Level Software Engineer with 2.5 years of professional experience. I've moved across the stack: backend services in .NET and later Python, WordPress sites, and front-end work with a large US media publisher on their content-heavy Next.js site.",
    "Alongside engineering I worked on the company's digital marketing team: improving SEO, running paid campaigns, and building the sales funnel in HubSpot for the leadership team and stakeholders. That mix means I think about the reader, the business goal and the code at the same time.",
    "These days I work in weekly sprints with product and editorial teams, shipping features, fixing bugs and acting on feedback. I also build proofs of concept for new ideas and help come up with them, and I built an agentic newsletter system in collaboration with the AI team.",
  ],

  experience: {
    org: "Optimum Partners",
    role: "Mid-Level Software Engineer",
    place: "Amman, Jordan",
    period: "Jul 2024 – Present",
    areasLabel: "What I've worked on",
    areas: [
      {
        label: "Front-end",
        meta: "Client: a large US media publisher with a content-heavy Next.js site",
        summary: "Part of the client's team, working mostly on their Next.js website.",
        points: [
          "Ship new features and fix bugs in weekly sprints, driven by requests from the product and editorial teams.",
          "Worked on consent management with Ketch and on optimizing the site's ads system.",
          "Worked with Google Cloud Platform (GCP) as part of the client's stack.",
          "Contributed to special projects on the website: the online games and a registration wall.",
          "Build proofs of concept for new ideas and help come up with them.",
          "Built an agentic newsletter system in collaboration with the AI team.",
        ],
      },
      {
        label: "Digital marketing",
        meta: "Internal marketing team",
        summary:
          "Worked with the marketing team alongside engineering, covering organic and paid growth plus the CRM behind it.",
        points: [
          "Performed SEO optimization for the company's websites.",
          "Managed paid advertising campaigns on Outbrain, LinkedIn Ads and Google Ads.",
          "Built the company's sales funnel in HubSpot, configuring the objects, properties and views required by the leadership team and stakeholders.",
        ],
      },
      {
        label: "Back-end",
        meta: "HR & employee-management product",
        summary:
          "Part of the backend team on an HR product covering attendance tracking and leave management.",
        points: [
          "Built services with .NET and Entity Framework, then helped move the platform to Python with FastAPI, SQLAlchemy and Pydantic.",
          "Worked in a microservices setup, containerized with Docker.",
          "Followed Clean Architecture and Domain-Driven Design on top of PostgreSQL.",
        ],
      },
      {
        label: "WordPress",
        meta: "Client and company websites",
        summary: "Delivered WordPress work for clients and the company's websites.",
        points: [
          "Worked on a WordPress website for a client's project.",
          "Built two websites for Optimum Partners using WordPress.",
        ],
      },
    ] satisfies WorkArea[],
  },

  projectsNote: "Client work is described in general terms because of client confidentiality.",

  projects: [
    {
      title: "Publisher website",
      kind: "Front-end · Next.js",
      summary:
        "Day-to-day feature development on the content-heavy Next.js site of a large US media publisher, working from a steady flow of product and editorial requests.",
      tags: ["Next.js", "React", "GraphQL", "GCP"],
      confidential: true,
    },
    {
      title: "Online games",
      kind: "Special project",
      summary:
        "Worked on the online games that are part of the publisher's Next.js website, as a special project.",
      tags: ["Next.js", "Games"],
      confidential: true,
    },
    {
      title: "Registration wall",
      kind: "Special project",
      summary: "Worked on a registration wall as a special project on the publisher's Next.js website.",
      tags: ["Next.js", "User flows"],
      confidential: true,
    },
    {
      title: "Consent & ads",
      kind: "Platform work",
      summary: "Worked on consent management with Ketch and on optimizing the site's ads system.",
      tags: ["Ketch", "Ads", "GAM"],
      confidential: true,
    },
    {
      title: "Agentic newsletters",
      kind: "AI",
      summary:
        "A newsletter system built around AI agents, developed in collaboration with the AI team. The details are kept private.",
      tags: ["AI agents", "Newsletters"],
      confidential: true,
    },
    {
      title: "HR & attendance platform",
      kind: "Back-end · Microservices",
      summary:
        "Attendance tracking and leave management for an employee-management product, from .NET and Entity Framework to Python FastAPI microservices built with Clean Architecture and DDD.",
      tags: ["FastAPI", "SQLAlchemy", "Pydantic", "PostgreSQL", "Docker", ".NET", "Entity Framework"],
    },
    {
      title: "CRM and Sales Funnel Management",
      kind: "CRM · Growth",
      summary:
        "Built the sales funnel in HubSpot and configured the objects, properties and views required by the leadership team and stakeholders.",
      tags: ["HubSpot", "CRM", "Sales ops"],
    },
    {
      title: "SEO & paid acquisition",
      kind: "Digital marketing",
      summary:
        "SEO optimization for the company's websites, plus paid campaigns across Outbrain, LinkedIn Ads and Google Ads.",
      tags: ["SEO", "GA4", "GTM", "GSC"],
    },
  ] satisfies Project[],

  skills: [
    {
      group: "Front-end",
      items: ["Next.js", "React", "Consent management (Ketch)", "Ads optimization"],
    },
    {
      group: "Back-end",
      items: ["Python", "FastAPI", "SQLAlchemy", "Pydantic", ".NET", "Entity Framework", "PostgreSQL"],
    },
    {
      group: "Architecture & infra",
      items: ["Microservices", "Clean Architecture", "Domain-Driven Design", "Docker", "Google Cloud (GCP)"],
    },
    {
      group: "Growth & CRM",
      items: ["SEO", "Google Ads", "LinkedIn Ads", "Outbrain", "HubSpot"],
    },
    {
      group: "Also",
      items: ["WordPress", "ACF", "Agentic AI systems", "GA4", "GTM", "GSC"],
    },
  ] satisfies SkillGroup[],

  seo: {
    description:
      "Ahmad Elwan is a software engineer in Amman, Jordan working across Next.js front-end, Python and .NET back-end, and digital growth (SEO, paid ads, HubSpot).",
    keywords: [
      "Ahmad Elwan",
      "software engineer",
      "Next.js developer",
      "FastAPI",
      "Amman Jordan",
      "SEO",
      "HubSpot",
    ],
    knowsAbout: [
      "Next.js",
      "React",
      "Python",
      "FastAPI",
      ".NET",
      "PostgreSQL",
      "Docker",
      "WordPress",
      "SEO",
      "Google Ads",
      "HubSpot",
    ],
  },
};

export type Profile = typeof profile;

export type ContactLink = Link & { display: string };

export function contactLinks(): ContactLink[] {
  const c = profile.contact;
  const links: ContactLink[] = [];
  if (c.email) links.push({ label: "Email", href: `mailto:${c.email}`, display: c.email });
  if (c.linkedin)
    links.push({
      label: "LinkedIn",
      href: c.linkedin,
      display: c.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
    });
  if (c.github)
    links.push({
      label: "GitHub",
      href: c.github,
      display: c.github.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
    });
  if (c.cv) links.push({ label: "CV", href: c.cv, display: "Download my CV" });
  return links;
}
