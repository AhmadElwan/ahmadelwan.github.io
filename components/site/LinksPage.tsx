"use client";

import { useEffect } from "react";
import { profile } from "@/data/profile";
import { isOwner, notifyTap, notifyVisit, rememberOwner } from "@/lib/notify";
import { loadCloudflare } from "./Analytics";
import { Branch } from "./Branch";
import { Logo } from "./Logo";

const items = [
  { label: "LinkedIn", note: "Connect with me", href: profile.contact.linkedin },
  { label: "Portfolio", note: "My work, services and CV", href: "/" },
  { label: "Snapchat", note: "Add me, ahmad.elwan2", href: profile.contact.snapchat },
  { label: "Follow me", note: "Instagram, ahmadelwan", href: profile.contact.instagram },
  { label: "Say hi", note: "Opens a chat with me on Instagram", href: profile.contact.instagramChat },
];

type LinksPageProps = { cloudflareToken: string; liveHost: string };

export function LinksPage({ cloudflareToken, liveHost }: LinksPageProps) {
  useEffect(() => {
    rememberOwner();
    notifyVisit();
    if (cloudflareToken && window.location.hostname === liveHost && !isOwner()) {
      loadCloudflare(cloudflareToken);
    }
  }, [cloudflareToken, liveHost]);

  return (
    <main id="main" className="lk">
      <Branch className="lk-branch" />
      <div className="lk-in">
        <Logo className="lk-logo" />
        <h1 className="lk-name">{profile.name}</h1>
        <p className="lk-role">
          {profile.title} · {profile.location}
        </p>
        <ul className="lk-list">
          {items.map((item, i) => (
            <li key={item.label} style={{ animationDelay: `${120 + i * 90}ms` }}>
              <a className="lk-card" href={item.href} onClick={() => notifyTap(item.label)}>
                <span className="lk-label">{item.label}</span>
                <span className="lk-note">{item.note}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="lk-fine">
          Visits and taps on these links are counted, with device type and IP address.
        </p>
      </div>
    </main>
  );
}
