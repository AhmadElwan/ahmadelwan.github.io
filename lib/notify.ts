import { profile } from "@/data/profile";
import { formConfig } from "@/lib/config";

const OWNER_KEY = "ae-owner";
const SEEN_KEY = "ae-links-seen";

type Store = "local" | "session";

function read(store: Store, key: string) {
  try {
    return (store === "local" ? window.localStorage : window.sessionStorage).getItem(key);
  } catch {
    return null;
  }
}

function write(store: Store, key: string, value: string) {
  try {
    (store === "local" ? window.localStorage : window.sessionStorage).setItem(key, value);
  } catch {
    return;
  }
}

function device() {
  const ua = navigator.userAgent;
  if (/iPhone/.test(ua)) return "iPhone";
  if (/iPad/.test(ua)) return "iPad";
  if (/Android/.test(ua)) return "Android";
  return "Desktop";
}

function source() {
  if (/Instagram/i.test(navigator.userAgent)) return "Instagram app";
  if (!document.referrer) return "Direct";
  try {
    return new URL(document.referrer).hostname.replace(/^www\./, "");
  } catch {
    return "Referral";
  }
}

function when() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Amman",
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
}

function detail() {
  return `${source()} · ${device()} · ${navigator.language} · ${when()} Amman time`;
}

function enabled() {
  if (read("local", OWNER_KEY) === "1") return false;
  const host = window.location.hostname;
  const local = host === "localhost" || host === "127.0.0.1";
  return !local || new URLSearchParams(window.location.search).has("notify");
}

function pushToPhone(title: string, message: string) {
  const topic = profile.notify.ntfyTopic;
  if (!topic) return;
  const query = new URLSearchParams({ title, tags: "link" });
  fetch(`https://ntfy.sh/${topic}?${query}`, {
    method: "POST",
    body: message,
    mode: "no-cors",
    keepalive: true,
  }).catch(() => undefined);
}

function sendEmail(title: string, message: string) {
  if (!formConfig.key) return;
  const body = new FormData();
  body.append("access_key", formConfig.key);
  body.append("subject", title);
  body.append("from_name", "Link page");
  body.append("message", message);
  if (navigator.sendBeacon(formConfig.endpoint, body)) return;
  fetch(formConfig.endpoint, { method: "POST", body, mode: "no-cors", keepalive: true }).catch(
    () => undefined,
  );
}

function send(title: string) {
  const message = detail();
  pushToPhone(title, message);
  sendEmail(title, message);
}

export function rememberOwner() {
  if (new URLSearchParams(window.location.search).has("me")) write("local", OWNER_KEY, "1");
}

export function notifyVisit() {
  if (!enabled() || read("session", SEEN_KEY)) return;
  write("session", SEEN_KEY, "1");
  send("Someone opened your link page");
}

export function notifyTap(label: string) {
  if (!enabled()) return;
  send(`Someone tapped ${label}`);
}
