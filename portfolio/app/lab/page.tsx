import type { Metadata } from "next";
import { Page } from "@/components/ui";
import { LabList } from "@/components/lab-list";

export const metadata: Metadata = { title: "AI & Engineering Lab", description: "Technical experiments and notes.", alternates: { canonical: "/lab" } };

export default function Lab() {
  return <Page title="AI & Engineering Lab" intro="Experiments and notes, labelled by status."><LabList /></Page>;
}
