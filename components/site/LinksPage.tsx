"use client";

import { useEffect } from "react";
import { profile } from "@/data/profile";
import { notifyTap, notifyVisit, rememberOwner } from "@/lib/notify";
import { Branch } from "./Branch";
import { Logo } from "./Logo";

const items = [
  { label: "LinkedIn", note: "Connect with me", href: profile.contact.linkedin },
  { label: "Portfolio", note: "My work, services and CV", href: "/" },
  { label: "Snapchat", note: "Add me, ahmad.elwan2", href: profile.contact.snapchat },
];

type LinksPageProps = { showPrivacy: boolean };

export function LinksPage({ showPrivacy }: LinksPageProps) {
  useEffect(() => {
    rememberOwner();
    notifyVisit();
  }, []);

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
              <a
                className="lk-card"
                href={item.href}
                data-cta={`links_${item.label.toLowerCase()}`}
                data-cta-loc="links"
                onClick={() => notifyTap(item.label)}
              >
                <span className="lk-label">{item.label}</span>
                <span className="lk-note">{item.note}</span>
              </a>
            </li>
          ))}
        </ul>
        {showPrivacy && (
          <button type="button" className="lk-privacy" data-consent-open>
            Privacy settings
          </button>
        )}
      </div>
    </main>
  );
}
