"use client";

import { useState, type FormEvent } from "react";
import { formConfig } from "@/lib/config";

type Status = { message: string; kind: "" | "ok" | "error" };

export function SayHi() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>({ message: "", kind: "" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) {
      form.reset();
      return;
    }
    const name = String(data.get("name") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name) {
      setStatus({ message: "Please add your name or Instagram handle.", kind: "error" });
      return;
    }
    setSending(true);
    setStatus({ message: "Sending…", kind: "" });
    try {
      const response = await fetch(formConfig.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: formConfig.key,
          subject: `Link page: hi from ${name}`,
          from_name: "Link page",
          name,
          message: message || "(no message)",
        }),
      });
      const result: { success?: boolean } = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) throw new Error("Request failed");
      setStatus({ message: "Thanks for saying hi.", kind: "ok" });
      form.reset();
    } catch {
      setStatus({ message: "Something went wrong. Please try again.", kind: "error" });
    } finally {
      setSending(false);
    }
  }

  if (!open) {
    return (
      <button type="button" className="lk-card lk-hi-btn" onClick={() => setOpen(true)}>
        <span className="lk-label">Say hi</span>
        <span className="lk-note">Leave your name and a message, only if you want to</span>
      </button>
    );
  }

  return (
    <form className="lk-form" onSubmit={onSubmit}>
      <label>
        <span>Your name or Instagram handle</span>
        <input name="name" type="text" required maxLength={80} autoComplete="off" />
      </label>
      <label>
        <span>Message (optional)</span>
        <textarea name="message" rows={3} maxLength={1000} />
      </label>
      <label className="hp" aria-hidden="true">
        <span>Leave this empty</span>
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
      </label>
      <button type="submit" className="lk-send" disabled={sending}>
        Send
      </button>
      <p className="lk-status" role="status" aria-live="polite" data-kind={status.kind}>
        {status.message || "Only what you type here is sent."}
      </p>
    </form>
  );
}
