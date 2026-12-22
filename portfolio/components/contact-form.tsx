"use client";
import { useState, type FormEvent } from "react";
import { primary } from "./ui";

export function ContactForm() {
  const [state, setState] = useState<{ busy?: boolean; ok?: string; error?: string }>({});
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ busy: true });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const data = await res.json();
      if (!res.ok) return setState({ error: data.error ?? "Sending failed." });
      form.reset(); setState({ ok: "Thank you, your message was sent." });
    } catch { setState({ error: "Network error. Please try again." }); }
  }
  return (
    <form onSubmit={submit} className="glass space-y-4 p-6">
      {([["name", "Name", "text", 80], ["email", "Email", "email", 120], ["subject", "Subject", "text", 120]] as const).map(([n, l, t, m]) => (
        <label key={n} className="block text-sm">{l}<input name={n} type={t} required maxLength={m} className="field mt-1" /></label>
      ))}
      <label className="block text-sm">Message<textarea name="message" required minLength={10} maxLength={3000} rows={5} className="field mt-1" /></label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button disabled={state.busy} className={primary}>{state.busy ? "Sending…" : "Send message"}</button>
      <p role="status" className={state.error ? "text-red-400" : "text-cyan"}>{state.error ?? state.ok}</p>
    </form>
  );
}
