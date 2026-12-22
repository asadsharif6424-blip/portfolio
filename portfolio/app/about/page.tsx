import type { Metadata } from "next";
import { Card, Page } from "@/components/ui";

export const metadata: Metadata = { title: "About", description: "Background, interests and goals of an AI/ML Engineer.", alternates: { canonical: "/about" } };

const sections = [
  ["Introduction", "I am an AI/ML Engineer interested in turning AI ideas into useful software."],
  ["Technical interests", "Generative AI, AI agents, machine learning, computer vision, NLP, full-stack development and financial data analytics."],
  ["Development philosophy", "Start with the problem, keep the design simple, test honestly and say clearly what is still experimental."],
  ["Learning journey", "Continuing to learn through hands-on projects. Add your own milestones here."],
  ["Specialization", "AI applications, chatbots and automation, with Python, SQL and modern web tools."],
  ["Career objectives", "Build useful AI-powered products and work with international clients and teams."],
];
export default function About() {
  return <Page title="About" intro="Who I am and how I work."><div className="grid gap-5 md:grid-cols-2">{sections.map(([t, x]) => <Card key={t} title={t}>{x}</Card>)}</div></Page>;
}
