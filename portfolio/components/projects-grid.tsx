"use client";
import Link from "next/link";
import { useState } from "react";
import { categories, projects } from "@/content/data";

export function ProjectsGrid() {
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((p) => filter === "All" || p.category === filter);
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {["All", ...categories].map((c) => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)} className={`rounded-full border px-4 py-1.5 text-sm ${filter === c ? "border-blue bg-blue text-bg" : "border-white/15 text-muted"}`}>{c}</button>)}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className="glass lift block overflow-hidden">
            <div aria-hidden className="grid h-32 place-items-center bg-gradient-to-br from-blue/20 via-violet/20 to-cyan/10 text-3xl font-bold text-white/40">{p.title.split(" ")[0]}</div>
            <div className="p-5"><p className="text-xs text-cyan">{p.category} · {p.status}</p><h2 className="mt-2 text-lg font-semibold">{p.title}</h2><p className="mt-2 text-sm text-muted">{p.summary}</p></div>
          </Link>
        ))}
      </div>
    </>
  );
}
