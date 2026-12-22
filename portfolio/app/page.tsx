import Link from "next/link";
import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { Network } from "@/components/background";
import { Reveal } from "@/components/reveal";
import { Card, ghost, primary } from "@/components/ui";
import { Social } from "@/components/ui/social";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <Network />
        <div className="relative mx-auto grid min-h-[85vh] max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-sm uppercase tracking-[.3em] text-cyan">AI/ML Engineer</p>
            <Reveal delay={.1}><h1 className="mt-4 text-5xl font-bold leading-tight tracking-tight sm:text-6xl">Engineering Intelligence. <span className="grad">Building the Future.</span></h1></Reveal>
            <p className="mt-6 max-w-xl text-lg text-muted">AI/ML Engineer passionate about building intelligent systems, AI-powered applications, machine learning solutions and innovative software products.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link className={primary} href="/projects">View My Projects</Link><Link className={ghost} href="/contact">Contact Me</Link><Social /></div>
          </div>
          <div aria-hidden className="flex justify-center"><div className="orb"><i /><i /><i /><b /></div></div>
        </div>
        <a href="#intro" aria-label="Scroll to introduction" className="absolute bottom-4 left-1/2 -translate-x-1/2 text-muted"><ChevronDown className="animate-bounce" /></a>
      </section>
      <section id="intro" className="mx-auto grid max-w-6xl scroll-mt-24 gap-5 px-5 py-20 md:grid-cols-3">
        <Card title="What I build">AI applications, machine learning systems, chatbots, automation tools and software products.</Card>
        <Card title="What I work with">Python, AI/ML concepts, SQL and modern web development technologies.</Card>
        <Card title="What I want">To build useful AI-powered products and collaborate with international teams.</Card>
      </section>
    </>
  );
}
