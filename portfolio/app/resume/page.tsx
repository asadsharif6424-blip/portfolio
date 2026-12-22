import type { Metadata } from "next";
import Link from "next/link";
import { Card, Page, primary, Tags } from "@/components/ui";
import { site } from "@/content/site";
import { projects, skills } from "@/content/data";

export const metadata: Metadata = { title: "Resume", description: "Professional summary, skills and projects.", alternates: { canonical: "/resume" } };

const items = (a: string[]) => a.length ? <ul className="list-disc pl-5">{a.map((x) => <li key={x}>{x}</li>)}</ul> : "Not added yet.";

export default function Resume() {
  return (
    <Page title="Resume" intro={`${site.name}, ${site.title}`}>
      <div className="grid gap-5">
        <Card title="Professional summary">AI/ML Engineer focused on AI applications, machine learning, automation and software development.</Card>
        <Card title="Technical skills"><Tags items={skills.flatMap(([, v]) => v)} /></Card>
        <Card title="Projects">{projects.map((p) => <p key={p.slug}><Link className="text-blue underline" href={`/projects/${p.slug}`}>{p.title}</Link> ({p.status})</p>)}</Card>
        <Card title="Education">{items(site.education)}</Card>
        <Card title="Experience">{items(site.experience)}</Card>
        <Card title="Certifications">{items(site.certifications)}</Card>
      </div>
      <p className="mt-8">{site.resumeFile ? <a className={primary} href={site.resumeFile} download>Download CV</a> : <span className="text-muted">A downloadable CV has not been uploaded yet.</span>}</p>
    </Page>
  );
}
