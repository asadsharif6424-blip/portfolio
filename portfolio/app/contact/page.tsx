import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Page } from "@/components/ui";
import { Social } from "@/components/ui/social";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: "Get in touch about projects and collaboration.", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <Page title="Contact" intro={site.availability || "Get in touch."}>
      <div className="grid gap-8 md:grid-cols-[2fr_1fr]"><ContactForm /><div className="flex flex-col items-start gap-3"><Social /><p className="text-sm text-muted">You can also use the WhatsApp button or the chatbot in the corner.</p></div></div>
    </Page>
  );
}
