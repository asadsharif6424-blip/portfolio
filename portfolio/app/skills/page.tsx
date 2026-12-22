import type { Metadata } from "next";
import { Card, Page, Tags } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { skills } from "@/content/data";

export const metadata: Metadata = { title: "Skills", description: "AI, machine learning, programming, development and database skills.", alternates: { canonical: "/skills" } };

export default function Skills() {
  return <Page title="Skills" intro="Technology areas I work with and study."><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{skills.map(([t, items], i) => <Reveal key={t} delay={i * .06}><Card title={t}><Tags items={items} /></Card></Reveal>)}</div></Page>;
}
