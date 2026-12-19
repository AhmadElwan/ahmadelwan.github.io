import { SitePage } from "@/components/site/SitePage";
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
        ...(lastModified ? { dateModified: lastModified.toISOString() } : {}),
      },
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
