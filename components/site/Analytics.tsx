"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { setTrackingLevel, track } from "@/lib/analytics";
import { isOwner, rememberOwner } from "@/lib/notify";
import { consentRequired } from "@/lib/region";

type Choice = "granted" | "essential" | "denied";

const STORAGE_KEY = "ae-consent";

function readChoice(): Choice | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "essential" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    return;
  }
}

function setDisabled(id: string, disabled: boolean) {
  (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = disabled;
}

function loadGtag(id: string) {
  if (document.getElementById("ga4-init")) return;
  const init = document.createElement("script");
  init.id = "ga4-init";
  init.text = [
    "window.dataLayer=window.dataLayer||[];",
    "function gtag(){dataLayer.push(arguments)}",
    'gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"granted"});',
    'gtag("js",new Date());',
    `gtag("config",${JSON.stringify(id)},{allow_google_signals:false,allow_ad_personalization_signals:false});`,
  ].join("");
  document.head.appendChild(init);
  const library = document.createElement("script");
  library.async = true;
  library.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(library);
}

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] };

function clarityApi(): ClarityFn {
  const w = window as unknown as { clarity?: ClarityFn };
  if (!w.clarity) {
    const queue: ClarityFn = (...args: unknown[]) => {
      (queue.q = queue.q ?? []).push(args);
    };
    w.clarity = queue;
  }
  return w.clarity;
}

function setClarityConsent(granted: boolean) {
  clarityApi()("consentv2", {
    ad_Storage: "denied",
    analytics_Storage: granted ? "granted" : "denied",
  });
}

function loadClarity(id: string) {
  if (document.getElementById("clarity-tag")) {
    setClarityConsent(true);
    return;
  }
  setClarityConsent(true);
  const tag = document.createElement("script");
  tag.id = "clarity-tag";
  tag.async = true;
  tag.src = `https://www.clarity.ms/tag/${encodeURIComponent(id)}`;
  document.head.appendChild(tag);
}

export function loadCloudflare(token: string) {
  if (document.getElementById("cf-beacon")) return;
  const tag = document.createElement("script");
  tag.id = "cf-beacon";
  tag.type = "module";
  tag.defer = true;
  tag.src = "https://static.cloudflareinsights.com/beacon.min.js";
  tag.setAttribute("data-cf-beacon", JSON.stringify({ token }));
  document.head.appendChild(tag);
}

type AnalyticsProps = { gaId: string; clarityId: string; cloudflareToken: string; liveHost: string };

export function Analytics({ gaId, clarityId, cloudflareToken, liveHost }: AnalyticsProps) {
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const [stored, setStored] = useState<Choice | null | undefined>(undefined);
  const [reopened, setReopened] = useState(false);
  const saved = mounted && stored === undefined ? readChoice() : stored;
  const required = !mounted || consentRequired();
  const choice: Choice | null = saved ?? (mounted && !required ? "granted" : null);
  if (mounted) rememberOwner();
  const live = mounted && window.location.hostname === liveHost && !isOwner();

  useEffect(() => {
    const onOpen = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest("[data-consent-open]")) setReopened(true);
    };
    document.addEventListener("click", onOpen);
    return () => document.removeEventListener("click", onOpen);
  }, []);

  useEffect(() => {
    if (live && cloudflareToken) loadCloudflare(cloudflareToken);
  }, [live, cloudflareToken]);

  useEffect(() => {
    if (!live) return;
    if (choice !== "granted" && document.getElementById("clarity-tag")) setClarityConsent(false);
    if (choice === "denied") {
      setDisabled(gaId, true);
      return;
    }
    if (choice !== "granted" && choice !== "essential") return;
    setDisabled(gaId, false);
    setTrackingLevel(choice === "essential" ? "essential" : "all");
    loadGtag(gaId);
    if (choice === "granted" && clarityId) loadClarity(clarityId);

    const onClick = (event: MouseEvent) => {
      const el = (event.target as Element | null)?.closest<HTMLElement>("[data-cta]");
      if (!el) return;
      const name = el.dataset.cta ?? "";
      const location = el.dataset.ctaLoc ?? "";
      if (name === "cv_download") track("cv_download", { cta_location: location });
      else track("cta_click", { cta_name: name, cta_location: location });
    };
    document.addEventListener("click", onClick);

    const seen = new Set<string>();
    const observer =
      choice === "granted" && "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting || seen.has(entry.target.id)) return;
                seen.add(entry.target.id);
                track("section_view", { section_id: entry.target.id });
              });
            },
            { rootMargin: "-45% 0px -45% 0px" },
          )
        : null;
    document.querySelectorAll("main section[id]").forEach((section) => observer?.observe(section));

    return () => {
      document.removeEventListener("click", onClick);
      observer?.disconnect();
    };
  }, [choice, live, gaId, clarityId]);

  const decide = (next: Choice) => {
    saveChoice(next);
    setStored(next);
    setReopened(false);
  };

  if (!mounted || (!reopened && (saved !== null || !required))) return null;

  return (
    <div className="s-consent" role="region" aria-label="Analytics consent">
      <p>
        {required
          ? "I use Google Analytics and Microsoft Clarity to improve this site. Nothing runs unless you allow it."
          : "I use Google Analytics and Microsoft Clarity to improve this site. You can limit or turn them off here."}
      </p>
      <div className="s-consent-btns">
        <button type="button" className="s-consent-yes" onClick={() => decide("granted")}>
          Allow all
        </button>
        <button
          type="button"
          className="s-consent-mid"
          title="Counts visits, CV downloads and form submissions only"
          onClick={() => decide("essential")}
        >
          Essentials only
        </button>
        <button type="button" className="s-consent-no" onClick={() => decide("denied")}>
          No thanks
        </button>
      </div>
    </div>
  );
}
