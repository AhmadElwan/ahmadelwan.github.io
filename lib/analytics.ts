type Params = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type TrackingLevel = "all" | "essential";

const essentialEvents = new Set(["cv_download", "generate_lead"]);

let level: TrackingLevel = "all";

export function setTrackingLevel(next: TrackingLevel) {
  level = next;
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  if (level === "essential" && !essentialEvents.has(event)) return;
  window.gtag("event", event, params);
}

export type FormJourney = { complete: () => void; stop: () => void };

const isField = (target: EventTarget | null): target is HTMLInputElement | HTMLTextAreaElement =>
  (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) &&
  target.name !== "" &&
  target.name !== "botcheck";

export function trackFormJourney(form: HTMLFormElement | null, formId: string): FormJourney {
  if (!form) return { complete: () => undefined, stop: () => undefined };

  const filled = new Set<string>();
  let started = false;
  let finished = false;
  let lastField = "";

  const onFocus = (event: FocusEvent) => {
    if (!isField(event.target)) return;
    lastField = event.target.name;
    if (started) return;
    started = true;
    finished = false;
    track("contact_form_start", { form_id: formId, field: lastField });
  };

  const onInput = (event: Event) => {
    if (!isField(event.target)) return;
    if (event.target.value.trim()) filled.add(event.target.name);
    else filled.delete(event.target.name);
  };

  const leave = (trigger: string) => {
    if (!started || finished) return;
    finished = true;
    track("contact_form_abandon", {
      form_id: formId,
      last_field: lastField,
      fields_filled: filled.size,
      trigger,
      transport_type: "beacon",
    });
  };

  const onVisibility = () => {
    if (document.visibilityState === "hidden") leave("hidden");
  };
  const onPageHide = () => leave("pagehide");

  form.addEventListener("focusin", onFocus);
  form.addEventListener("input", onInput);
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("pagehide", onPageHide);

  return {
    complete: () => {
      finished = true;
      started = false;
      filled.clear();
    },
    stop: () => {
      form.removeEventListener("focusin", onFocus);
      form.removeEventListener("input", onInput);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
    },
  };
}
