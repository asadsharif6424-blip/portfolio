"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/content/site";

const links = [["/", "Home"], ["/about", "About"], ["/skills", "Skills"], ["/projects", "Projects"], ["/lab", "Lab"], ["/resume", "Resume"], ["/contact", "Contact"]];

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-bg/80 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-4">
        <Link href="/" className="font-bold">{site.name}<span className="grad"> · AI/ML</span></Link>
        <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <ul id="menu" className={`${open ? "flex" : "hidden"} w-full flex-col gap-1 pt-3 md:flex md:w-auto md:flex-row md:gap-6 md:pt-0`}>
          {links.map(([href, label]) => {
            const active = href === "/" ? path === "/" : path.startsWith(href);
            return <li key={href}><Link href={href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={`block py-1 text-sm ${active ? "text-cyan" : "text-muted hover:text-ink"}`}>{label}</Link></li>;
          })}
        </ul>
      </nav>
    </header>
  );
}
