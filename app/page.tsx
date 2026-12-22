import { SitePage } from "@/components/site/SitePage";
import { latestPosts, postedAt } from "@/data/posts";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/config";
import { lastModified } from "@/lib/lastmod";

export default function Page() {
  const sameAs = [profile.contact.linkedin, profile.contact.github].filter(Boolean);
  const personId = `${siteUrl}/#person`;
  const person = {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    jobTitle: profile.title,
    url: siteUrl,
    email: profile.contact.email ? `mailto:${profile.contact.email}` : undefined,
    ...(profile.photo ? { image: `${siteUrl}${profile.photo}` } : {}),
    description: profile.seo.description,
    address: { "@type": "PostalAddress", addressLocality: "Amman", addressCountry: "JO" },
    worksFor: { "@type": "Organization", name: profile.experience.org },
    knowsAbout: profile.seo.knowsAbout,
    knowsLanguage: "en",
    sameAs,
  };
  const recent = latestPosts().map((post) => ({
    "@type": "SocialMediaPosting",
    "@id": post.url,
    url: post.url,
    headline: post.title,
    description: post.summary,
    datePublished: postedAt(post),
    inLanguage: "en",
    author: { "@id": personId },
    ...(post.tags?.length ? { keywords: post.tags.join(", ") } : {}),
  }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: profile.name,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: `${profile.name} · ${profile.title}`,
        inLanguage: "en",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": personId },
        ...(recent.length ? { hasPart: recent.map((post) => ({ "@id": post["@id"] })) } : {}),
        ...(lastModified ? { dateModified: lastModified.toISOString() } : {}),
      },
      ...recent,
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"

        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SitePage />
    </>
  );
}
