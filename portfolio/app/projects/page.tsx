import type { Metadata } from "next";
import { Page } from "@/components/ui";
import { ProjectsGrid } from "@/components/projects-grid";

export const metadata: Metadata = { title: "Projects", description: "AI applications, chatbots, machine learning, analytics and SQL projects.", alternates: { canonical: "/projects" } };

export default function Projects() {
  return <Page title="Projects" intro="Work in progress and focus areas, each labelled with its real status."><ProjectsGrid /></Page>;
}
