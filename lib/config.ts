import { profile } from "@/data/profile";

const clean = (value?: string) => (value ?? "").trim();

export const siteUrl = (clean(process.env.SITE_URL) || profile.siteUrl).replace(/\/+$/, "");

export const isIndexable =
  clean(process.env.SITE_URL) !== "" &&
  process.env.VERCEL_ENV !== "preview" &&
  process.env.ALLOW_INDEXING !== "false";

export const web3formsKey = clean(process.env.WEB3FORMS_KEY) || profile.form.web3formsKey;
export const formEndpoint = clean(process.env.FORM_ENDPOINT) || profile.form.formEndpoint;

export const formConfig = {
  endpoint: web3formsKey ? "https://api.web3forms.com/submit" : formEndpoint,
  key: web3formsKey,
  to: profile.contact.email,
};

const rawGaId = clean(process.env.NEXT_PUBLIC_GA_ID) || clean(profile.analytics.ga4Id);

export const gaId = /^G-[A-Z0-9]{6,}$/.test(rawGaId) ? rawGaId : "";

const rawClarityId = clean(process.env.NEXT_PUBLIC_CLARITY_ID) || clean(profile.analytics.clarityId);

export const clarityId = /^[a-z0-9]{8,12}$/.test(rawClarityId) ? rawClarityId : "";

const rawCloudflareToken =
  clean(process.env.NEXT_PUBLIC_CLOUDFLARE_TOKEN) || clean(profile.analytics.cloudflareToken);

export const cloudflareToken = /^[a-f0-9]{32}$/.test(rawCloudflareToken) ? rawCloudflareToken : "";

export const ntfyTopic = clean(process.env.NEXT_PUBLIC_NTFY_TOPIC);
