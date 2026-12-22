"use client";
import { useState } from "react";
import { lab } from "@/content/data";

export function LabList() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {lab.map((e) => (
        <button key={e.title} aria-expanded={open === e.title} onClick={() => setOpen(open === e.title ? null : e.title)} className="glass lift p-5 text-left">
          <span className="flex justify-between gap-3 font-semibold">{e.title}<span className="text-xs text-cyan">{e.status}</span></span>
          {open === e.title && <span className="mt-3 block text-muted">{e.text}</span>}
        </button>
      ))}
    </div>
  );
}
