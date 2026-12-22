import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, ghost, Page, Tags } from "@/components/ui";
import { projects } from "@/content/data";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/projects/${slug}` } } : {};
}

export default async function Detail({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <Page title={p.title} intro={p.summary}>
      <p className="mb-6 text-cyan">Status: {p.status}</p>
      <div className="grid gap-5 md:grid-cols-2">
        <Card title="Overview">{p.overview}</Card>
        <Card title="Architecture">{p.architecture}</Card>
        <Card title="Technology stack">{p.stack.length ? <Tags items={p.stack} /> : "To be added."}</Card>
        <Card title="Features and scope"><ul className="list-disc pl-5">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></Card>
        <Card title="Development notes">{p.notes.map((n) => <p key={n}>{n}</p>)}</Card>
        <Card title="Screenshots">{p.screenshots.length ? p.screenshots.map((s) => <Image key={s} src={s} alt={`${p.title} screenshot`} width={800} height={500} className="mb-3 h-auto w-full rounded-lg" />) : "No screenshots added yet."}</Card>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link className={ghost} href="/projects">Back to projects</Link>
        {p.repo && <a className={ghost} href={p.repo} target="_blank" rel="noopener noreferrer">GitHub repository</a>}
        {p.demo && <a className={ghost} href={p.demo} target="_blank" rel="noopener noreferrer">Live demo</a>}
      </div>
    </Page>
  );
}
