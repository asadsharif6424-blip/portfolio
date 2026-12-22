"use client";
import { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { site } from "@/content/site";

type Msg = { from: "you" | "bot"; text: string };

export function Floating() {
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hi! Ask me about skills, projects or how to get in touch." }]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [msgs, busy, open]);

  async function send(text: string) {
    const message = text.trim();
    if (!message || busy) return;
    setMsgs((m) => [...m, { from: "you", text: message }]);
    setInput(""); setBusy(true);
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ message }) });
      const data = await res.json();
      setMsgs((m) => [...m, { from: "bot", text: data.reply ?? data.error ?? "Something went wrong." }]);
    } catch {
      setMsgs((m) => [...m, { from: "bot", text: "Network error. Please try again." }]);
    } finally { setBusy(false); }
  }

  const number = site.whatsapp.replace(/\D/g, "");
  const wa = "grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-bg shadow-lg";
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      {open && (
        <div role="dialog" aria-label="Portfolio chatbot" onKeyDown={(e) => e.key === "Escape" && setOpen(false)} className="flex h-[28rem] max-h-[65vh] w-[min(22rem,calc(100vw-2rem))] flex-col rounded-2xl border border-white/10 bg-bg2 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 p-3 font-semibold">Portfolio assistant<button aria-label="Close chat" onClick={() => setOpen(false)}><X size={18} /></button></div>
          <div className="flex-1 space-y-2 overflow-y-auto p-3 text-sm" aria-live="polite">
            {msgs.map((m, i) => <p key={i} className={`w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 ${m.from === "you" ? "ml-auto bg-blue text-bg" : "glass"}`}>{m.text}</p>)}
            {busy && <p className="text-muted">Typing…</p>}
            <div ref={end} />
          </div>
          <div className="flex gap-2 px-3">{["Skills", "Projects", "Contact"].map((q) => <button key={q} onClick={() => send(q)} className="rounded-full border border-white/15 px-3 py-1 text-xs">{q}</button>)}</div>
          <form className="flex gap-2 p-3" onSubmit={(e) => { e.preventDefault(); send(input); }}>
            <input autoFocus aria-label="Your question" className="field !py-2 text-sm" maxLength={500} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a question" />
            <button aria-label="Send" disabled={busy} className="rounded-xl bg-blue px-3 text-bg"><Send size={18} /></button>
          </form>
        </div>
      )}
      {notice && <p role="status" className="max-w-60 rounded-xl border border-white/10 bg-bg2 p-3 text-sm">WhatsApp number not set yet. Add it in content/site.ts.</p>}
      {number
        ? <a className={wa} href={`https://wa.me/${number}?text=${encodeURIComponent(site.whatsappMessage)}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><MessageCircle /></a>
        : <button className={wa} aria-label="Chat on WhatsApp" onClick={() => setNotice(!notice)}><MessageCircle /></button>}
      <button className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-blue to-violet text-bg shadow-lg" aria-label="Open chatbot" aria-expanded={open} onClick={() => { setOpen(!open); setNotice(false); }}><Bot /></button>
    </div>
  );
}
